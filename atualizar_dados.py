#!/usr/bin/env python3
"""
SafeStats - Gerador Automático de Dados Estáticos (schedule.json, trends.json, news.json)
Usa apenas biblioteca padrão do Python (sem pip install) para rodar rápido no GitHub Actions.

Uso:
    python3 atualizar_dados.py --all
    python3 atualizar_dados.py --schedule
    python3 atualizar_dados.py --trends
    python3 atualizar_dados.py --news
"""

import argparse
import concurrent.futures
import datetime
import json
import os
import re
import sys
import unicodedata
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BRT_TZ = datetime.timezone(datetime.timedelta(hours=-3))

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "application/json, application/xml, text/xml, */*",
    "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
}


def http_get_text(url: str, timeout: int = 15, retries: int = 2) -> str:
    last_err = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except Exception as ex:
            last_err = ex
            if attempt < retries:
                import time
                time.sleep(1.2 * (attempt + 1))
    raise last_err


def http_get_json(url: str, timeout: int = 15, retries: int = 2):
    txt = http_get_text(url, timeout=timeout, retries=retries)
    return json.loads(txt)


def norm_name(s: str) -> str:
    s = unicodedata.normalize("NFD", str(s or ""))
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    s = re.sub(r"[^a-zA-Z0-9\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", str(s or ""))
    s = s.replace("&amp;", "&").replace("&quot;", '"').replace("&#39;", "'").replace("&lt;", "<").replace("&gt;", ">")
    return re.sub(r"\s+", " ", s).strip()


def write_json(filename: str, payload: dict):
    path = os.path.join(BASE_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    size_kb = os.path.getsize(path) / 1024
    print(f"[OK] {filename} salvo ({size_kb:.1f} KB)")


def brt_now() -> datetime.datetime:
    return datetime.datetime.now(BRT_TZ)


def parse_espn_event_compact(ev: dict, today_iso: str, tomorrow_iso: str) -> dict:
    comp = (ev.get("competitions") or [{}])[0]
    competitors = comp.get("competitors") or []
    away = next((c for c in competitors if c.get("homeAway") == "away"), {})
    home = next((c for c in competitors if c.get("homeAway") == "home"), {})

    raw_date = ev.get("date") or ""
    brt_day_iso = ""
    time_brt = "--:-- BRT"
    try:
        dt_utc = datetime.datetime.fromisoformat(raw_date.replace("Z", "+00:00"))
        dt_brt = dt_utc.astimezone(BRT_TZ)
        brt_day_iso = dt_brt.strftime("%Y-%m-%d")
        time_brt = dt_brt.strftime("%H:%M") + " BRT"
    except Exception:
        pass

    bucket = "today" if brt_day_iso == today_iso else ("tomorrow" if brt_day_iso == tomorrow_iso else "month")
    st_type = (ev.get("status") or {}).get("type", {}).get("state", "pre")
    short_detail = (ev.get("status") or {}).get("type", {}).get("shortDetail", "")
    a_score = away.get("score", "0")
    h_score = home.get("score", "0")
    score_line = f"{a_score} – {h_score}" if st_type != "pre" else ""
    live_score = f"{a_score}–{h_score} ({short_detail})" if st_type != "pre" else ""

    odds = (comp.get("odds") or [{}])[0] if isinstance(comp.get("odds"), list) and comp.get("odds") else {}
    spread_str = odds.get("details") or "N/D"
    m_sp = re.search(r"-?\d+(?:\.\d+)?", str(spread_str))
    spread_num = abs(float(m_sp.group(0))) if m_sp else 0
    ou = str(odds.get("overUnder")) if odds.get("overUnder") else "N/D"

    a_team = away.get("team") or {}
    h_team = home.get("team") or {}
    ev_id = str(ev.get("id") or "")

    return {
        "id": f"s2627-{ev_id}",
        "eventId": ev_id,
        "dateBucket": bucket,
        "brtDayIso": brt_day_iso,
        "timeBRT": time_brt,
        "gameState": st_type,
        "scoreLine": score_line,
        "clockLabel": short_detail,
        "liveScore": live_score,
        "away": a_team.get("displayName") or "Visitante",
        "home": h_team.get("displayName") or "Mandante",
        "awayAbbr": a_team.get("abbreviation") or "",
        "homeAbbr": h_team.get("abbreviation") or "",
        "awayId": str(a_team.get("id") or ""),
        "homeId": str(h_team.get("id") or ""),
        "awayLogo": a_team.get("logo") or "",
        "homeLogo": h_team.get("logo") or "",
        "spread": spread_str,
        "spreadNum": spread_num,
        "ou": ou,
    }


# ==============================================================================
# 1) SCHEDULE.JSON (Temporada 2026-27 inteira)
# ==============================================================================
def build_schedule():
    print("[Schedule] Buscando temporada NBA 2026-27 completa...")
    now_b = brt_now()
    today_iso = now_b.strftime("%Y-%m-%d")
    tomorrow_iso = (now_b + datetime.timedelta(days=1)).strftime("%Y-%m-%d")

    # ESPN bloqueia intervalos (dates=YYYYMMDD-YYYYMMDD) com HTTP 400; buscar dia a dia é estável
    start_dt = datetime.date(2026, 10, 20)
    end_dt = datetime.date(2027, 4, 18)
    all_days = []
    cur_dt = start_dt
    while cur_dt <= end_dt:
        all_days.append(cur_dt.strftime("%Y%m%d"))
        cur_dt += datetime.timedelta(days=1)

    def fetch_day(day_str):
        url = f"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates={day_str}"
        try:
            data = http_get_json(url, timeout=12)
            return data.get("events") or []
        except Exception as ex:
            print(f"  [Aviso] Falha no dia {day_str}: {ex}")
            return []

    by_ev = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        for evs in ex.map(fetch_day, all_days):
            for ev in evs:
                ev_id = str(ev.get("id") or "")
                if not ev_id:
                    continue
                by_ev[ev_id] = parse_espn_event_compact(ev, today_iso, tomorrow_iso)

    games = sorted(by_ev.values(), key=lambda g: (g.get("brtDayIso") or "9999-99-99", g.get("timeBRT") or ""))
    if games:
        write_json("schedule.json", {
            "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "season": "2026-27",
            "count": len(games),
            "games": games,
        })
    else:
        print("[Aviso] Nenhum jogo retornado para schedule.json; mantendo anterior.")


# ==============================================================================
# 2) TRENDS.JSON (Elencos + Desfalques OUT + Gamelogs da rodada)
# ==============================================================================
def parse_gamelog(data: dict) -> list:
    names = data.get("names") or []
    def idx(k):
        return names.index(k) if k in names else -1

    i_min = idx("minutes")
    i_pts = idx("points")
    i_reb = idx("totalRebounds")
    i_ast = idx("assists")
    i_fg = idx("fieldGoalsMade-fieldGoalsAttempted")
    i_3p = idx("threePointFieldGoalsMade-threePointFieldGoalsAttempted")
    i_ft = idx("freeThrowsMade-freeThrowsAttempted")
    i_stl = idx("steals")
    i_blk = idx("blocks")
    i_to = idx("turnovers")
    i_pf = idx("fouls")

    events_map = data.get("events") or {}
    parsed = []

    def safe_int(arr, i):
        if i < 0 or i >= len(arr):
            return 0
        try:
            return int(float(arr[i]))
        except Exception:
            return 0

    def split_pair(arr, i):
        if i < 0 or i >= len(arr):
            return 0, 0
        parts = str(arr[i] or "0-0").split("-")
        try:
            return int(parts[0]), int(parts[1])
        except Exception:
            return 0, 0

    for st in (data.get("seasonTypes") or []):
        for cat in (st.get("categories") or []):
            for ev in (cat.get("events") or []):
                stats = ev.get("stats") or []
                ev_id = str(ev.get("eventId") or "")
                meta = events_map.get(ev_id) or {}
                fgm, fga = split_pair(stats, i_fg)
                tpm, tpa = split_pair(stats, i_3p)
                ftm, fta = split_pair(stats, i_ft)
                raw_dt = meta.get("gameDate") or ""
                date_str = "--/--"
                raw_ms = 0
                if raw_dt:
                    try:
                        dt = datetime.datetime.fromisoformat(raw_dt.replace("Z", "+00:00"))
                        raw_ms = int(dt.timestamp() * 1000)
                        date_str = dt.strftime("%d/%m")
                    except Exception:
                        pass
                opp_abbr = (meta.get("opponent") or {}).get("abbreviation") or "NBA"
                is_home = meta.get("atVs") != "@"
                mins = safe_int(stats, i_min)
                parsed.append({
                    "eventId": ev_id,
                    "date": date_str,
                    "rawDate": raw_ms,
                    "opp": f"{'vs' if is_home else '@'} {opp_abbr}",
                    "isHome": is_home,
                    "ot": ("OT" in str(meta.get("score") or "").upper()) or mins >= 43,
                    "min": mins,
                    "pts": safe_int(stats, i_pts),
                    "reb": safe_int(stats, i_reb),
                    "ast": safe_int(stats, i_ast),
                    "fgm": fgm, "fga": fga,
                    "tpm": tpm, "tpa": tpa,
                    "ftm": ftm, "fta": fta,
                    "stl": safe_int(stats, i_stl),
                    "blk": safe_int(stats, i_blk),
                    "to": safe_int(stats, i_to),
                    "pf": safe_int(stats, i_pf),
                })

    parsed.sort(key=lambda x: x["rawDate"], reverse=True)
    return parsed[:20]


def is_available_athlete(status_str: str) -> bool:
    st = str(status_str or "").lower()
    if not st or any(w in st for w in ("active", "available", "healthy", "probable")):
        return True
    return not bool(re.search(r"\b(out|doubtful|questionable|day-to-day|day to day|dtd|suspended|suspension|inactive|injured|g-league|two-way)\b", st))


def build_trends():
    print("[Trends] Buscando jogos da rodada, elencos, desfalques e gamelogs...")
    now_b = brt_now()
    d0 = now_b.strftime("%Y%m%d")
    d1 = (now_b + datetime.timedelta(days=1)).strftime("%Y%m%d")

    events = []
    for day_str in (d0, d1):
        try:
            sb = http_get_json(f"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates={day_str}", timeout=14)
            events.extend(sb.get("events") or [])
        except Exception as ex:
            print(f"  [Aviso] Falha ao buscar scoreboard ({day_str}) para trends: {ex}")

    teams = {}
    event_ids = []
    for ev in events:
        comp = (ev.get("competitions") or [{}])[0]
        st_state = ((comp.get("status") or {}).get("type") or {}).get("state") or ""
        if st_state == "post":
            continue
        if ev.get("id"):
            event_ids.append(str(ev["id"]))
        for c in (comp.get("competitors") or []):
            t = c.get("team") or {}
            abbr = str(t.get("abbreviation") or "").upper().strip()
            tid = str(t.get("id") or "").strip()
            if abbr and tid:
                teams[abbr] = tid

    if not teams:
        try:
            sb_fallback = http_get_json("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?limit=50", timeout=14)
            for ev in (sb_fallback.get("events") or []):
                if ev.get("id"):
                    event_ids.append(str(ev["id"]))
                for c in ((ev.get("competitions") or [{}])[0].get("competitors") or []):
                    t = c.get("team") or {}
                    abbr = str(t.get("abbreviation") or "").upper().strip()
                    tid = str(t.get("id") or "").strip()
                    if abbr and tid:
                        teams[abbr] = tid
        except Exception:
            pass
    if not teams:
        print("  [Aviso] Nenhum time encontrado na rodada para trends.json.")
        return

    team_outs = {abbr: [] for abbr in teams}
    seen_out = set()

    def add_out(abbr, aid, name, pos, status):
        k = (abbr, aid or norm_name(name))
        if not name or k in seen_out:
            return
        seen_out.add(k)
        parts = name.strip().split()
        short_name = f"{parts[0][0]}. {' '.join(parts[1:])}" if len(parts) >= 2 else name
        team_outs.setdefault(abbr, []).append({
            "id": str(aid or ""),
            "name": name,
            "shortName": short_name,
            "pos": pos or "",
            "status": status or "OUT",
        })

    # 1) Buscar elencos em paralelo
    athletes = []
    seen_ath = set()

    def fetch_roster(item):
        abbr, tid = item
        try:
            data = http_get_json(f"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/{tid}/roster", timeout=12)
            return abbr, (data.get("athletes") or [])
        except Exception:
            return abbr, []

    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        for abbr, ath_list in ex.map(fetch_roster, teams.items()):
            for ath in ath_list:
                aid = str(ath.get("id") or "")
                if not aid or aid in seen_ath:
                    continue
                inj = (ath.get("injuries") or [None])[0]
                inj_label = (inj or {}).get("status") or ((inj or {}).get("type") or {}).get("description") or ""
                name = ath.get("displayName") or ath.get("fullName") or "Atleta"
                pos = (ath.get("position") or {}).get("abbreviation") or "-"
                if inj_label and re.search(r"\b(out|suspended|suspension|ir)\b", inj_label, re.I):
                    add_out(abbr, aid, name, pos, inj_label)
                if not is_available_athlete(inj_label):
                    continue
                seen_ath.add(aid)
                headshot = (ath.get("headshot") or {}).get("href") or f"https://a.espncdn.com/i/headshots/nba/players/full/{aid}.png"
                athletes.append({
                    "id": aid,
                    "name": name,
                    "team": abbr,
                    "pos": pos,
                    "headshot": headshot,
                    "status": inj_label or "Active",
                    "statusDetail": f"Status: {inj_label}" if inj_label else "Disponível para jogar.",
                    "teammatesOut": [],
                    "oppInfo": f"Rodada {abbr}",
                    "spread": 0,
                    "b2b": False,
                    "games": [],
                })

    # 2) Complementar OUTs direto dos summaries dos jogos
    def fetch_summary_inj(ev_id):
        try:
            s = http_get_json(f"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event={ev_id}", timeout=10)
            return s.get("injuries") or []
        except Exception:
            return []

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        for inj_blocks in ex.map(fetch_summary_inj, event_ids[:15]):
            for blk in inj_blocks:
                abbr = str((blk.get("team") or {}).get("abbreviation") or "").upper()
                if not abbr:
                    continue
                for it in (blk.get("injuries") or []):
                    st = str(it.get("status") or (it.get("type") or {}).get("description") or "")
                    if re.search(r"\b(out|suspended|suspension|ir)\b", st, re.I):
                        ath = it.get("athlete") or {}
                        add_out(abbr, str(ath.get("id") or ""), ath.get("displayName") or ath.get("shortName") or "", (ath.get("position") or {}).get("abbreviation") or "", st)

    # 3) Buscar gamelogs em paralelo (rápido no servidor do GitHub)
    def fetch_gamelog_for_player(p):
        try:
            data = http_get_json(f"https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/{p['id']}/gamelog", timeout=10)
            p["games"] = parse_gamelog(data)
        except Exception:
            p["games"] = []
        return p

    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as ex:
        athletes = list(ex.map(fetch_gamelog_for_player, athletes))

    valid_players = [p for p in athletes if len(p.get("games") or []) >= 3]
    if valid_players:
        write_json("trends.json", {
            "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "slate_teams": sorted(list(teams.keys())),
            "count": len(valid_players),
            "team_outs": team_outs,
            "players": valid_players,
        })
    else:
        print("  [Aviso] Nenhum atleta com gamelog válido retornado para trends.json.")


# ==============================================================================
# 3) NEWS.JSON (UnderdogNBA 24h + Notícias NBA + Lesões oficiais)
# ==============================================================================
def parse_pub_ts(pub_str: str) -> int:
    if not pub_str:
        return 0
    try:
        dt = datetime.datetime.fromisoformat(pub_str.replace("Z", "+00:00"))
        return int(dt.timestamp() * 1000)
    except Exception:
        pass
    try:
        dt = parsedate_to_datetime(pub_str)
        return int(dt.timestamp() * 1000)
    except Exception:
        return 0


def build_news():
    print("[News] Coletando @UnderdogNBA (24h), notícias NBA e lesões...")
    now_ms = int(datetime.datetime.now(datetime.timezone.utc).timestamp() * 1000)
    max_age_ms = 24 * 3600 * 1000

    underdog_map = {}

    def add_ud(uid, text, pub_str, url, image=""):
        clean = re.sub(r"\s*https?://t\.co/\S+", "", strip_html(text), flags=re.I)
        clean = re.sub(r"^RT\s+@\w+:\s*", "", clean, flags=re.I).strip()
        if len(clean) < 6:
            return
        ts = parse_pub_ts(pub_str)
        if not ts or (now_ms - ts) > max_age_ms or (now_ms - ts) < -300000:
            return
        k = norm_name(clean)[:72]
        if not k or k in underdog_map:
            return
        underdog_map[k] = {
            "id": str(uid or f"ud:{ts}"),
            "headline": clean,
            "description": "",
            "published": datetime.datetime.fromtimestamp(ts / 1000, tz=datetime.timezone.utc).isoformat(),
            "_ts": ts,
            "image": image or "",
            "url": url if (url and url.startswith("http")) else "https://x.com/UnderdogNBA",
            "source": "@UnderdogNBA",
            "isNativePt": False,
            "isTweet": True,
        }

    # Fonte 1: Perfis abertos no Bluesky (Underdog + FantasyLabs + Injury Report + Shams)
    bsky_actors = [
        ("underdognba.bsky.social", 2),
        ("underdog-nba.bsky.social", 2),
        ("fantasylabsnba.bsky.social", 1),
        ("nbainjuryreport.bsky.social", 1),
        ("shamscharania.bsky.social", 1),
    ]
    for actor, max_pages in bsky_actors:
        cursor = ""
        for _ in range(max_pages):
            qs = f"actor={urllib.parse.quote(actor)}&filter=posts_no_replies&limit=100" + (f"&cursor={urllib.parse.quote(cursor)}" if cursor else "")
            try:
                data = http_get_json(f"https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?{qs}", timeout=8, retries=0)
                feed = data.get("feed") or []
                if not feed:
                    break
                oldest = now_ms
                for entry in feed:
                    post = entry.get("post") or {}
                    rec = post.get("record") or {}
                    txt = rec.get("text") or ""
                    pub = rec.get("createdAt") or post.get("indexedAt") or ""
                    ts = parse_pub_ts(pub)
                    if ts and ts < oldest:
                        oldest = ts
                    embed = post.get("embed") or {}
                    imgs = embed.get("images") or (embed.get("media") or {}).get("images") or []
                    img = (imgs[0].get("thumb") or imgs[0].get("fullsize") or "") if imgs else ""
                    rkey = str(post.get("uri") or "").split("/")[-1]
                    purl = f"https://bsky.app/profile/{actor}/post/{rkey}" if rkey else "https://x.com/UnderdogNBA"
                    add_ud(post.get("cid") or post.get("uri"), txt, pub, purl, img)
                cursor = data.get("cursor") or ""
                if not cursor or (now_ms - oldest) > max_age_ms:
                    break
            except Exception:
                break

    # Fonte 2: FxTwitter API
    try:
        fx = http_get_json("https://api.fxtwitter.com/2/profile/UnderdogNBA/statuses?count=100", timeout=10)
        lst = fx.get("results") or fx.get("statuses") or fx.get("tweets") or []
        for tw in lst:
            txt = tw.get("text") or (tw.get("raw_text") or {}).get("text") or ""
            ts_sec = tw.get("created_timestamp")
            pub = datetime.datetime.fromtimestamp(int(ts_sec), tz=datetime.timezone.utc).isoformat() if ts_sec else (tw.get("created_at") or "")
            u = tw.get("url") or (f"https://x.com/UnderdogNBA/status/{tw.get('id')}" if tw.get("id") else "https://x.com/UnderdogNBA")
            media = tw.get("media") or {}
            photos = media.get("photos") or []
            img = photos[0].get("url", "") if photos else ""
            add_ud(tw.get("id") or u, txt, pub, u, img)
    except Exception:
        pass

    # Notícias NBA (GE + ESPN)
    articles = []
    seen_art = set()

    def add_art(aid, headline, desc, pub_str, url, image, source, is_pt):
        hl = strip_html(headline)
        if len(hl) < 8:
            return
        k = norm_name(hl)[:64]
        if k in seen_art:
            return
        seen_art.add(k)
        ts = parse_pub_ts(pub_str) or now_ms
        articles.append({
            "id": str(aid or k),
            "headline": hl,
            "description": strip_html(desc)[:240],
            "published": datetime.datetime.fromtimestamp(ts / 1000, tz=datetime.timezone.utc).isoformat(),
            "_ts": ts,
            "image": image or "",
            "url": url or "",
            "source": source,
            "isNativePt": is_pt,
        })

    try:
        ge_xml = http_get_text("https://pox.globo.com/rss/ge/basquete/nba/", timeout=10)
        root = ET.fromstring(ge_xml)
        for item in root.findall(".//item")[:20]:
            title = item.findtext("title") or ""
            desc = item.findtext("description") or ""
            link = item.findtext("link") or ""
            pub = item.findtext("pubDate") or ""
            m_img = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', desc, re.I)
            add_art(link or title, title, desc, pub, link, m_img.group(1) if m_img else "", "ge.globo", True)
    except Exception:
        pass

    try:
        espn_news = http_get_json("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news?limit=20", timeout=10)
        for a in (espn_news.get("articles") or []):
            imgs = a.get("images") or []
            img = imgs[0].get("url", "") if imgs else ""
            link = ((a.get("links") or {}).get("web") or {}).get("href") or ""
            add_art(a.get("id") or link, a.get("headline") or "", a.get("description") or "", a.get("published") or "", link, img, "ESPN", False)
    except Exception:
        pass

    # Fonte extra de notícias/lesões: Rotowire NBA RSS (sem depender do X)
    try:
        rw_xml = http_get_text("https://www.rotowire.com/rss/news.php?sport=NBA", timeout=10, retries=1)
        rw_root = ET.fromstring(rw_xml)
        for item in rw_root.findall(".//item")[:25]:
            title = item.findtext("title") or ""
            desc = item.findtext("description") or ""
            link = item.findtext("link") or ""
            pub = item.findtext("pubDate") or ""
            add_art(link or title, title, desc, pub, link, "", "Rotowire", False)
    except Exception:
        pass

    # Relatório oficial de lesões NBA (ESPN) salvo direto no news.json
    injuries_list = []
    try:
        inj_data = http_get_json("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries", timeout=12, retries=1)
        for t in (inj_data.get("injuries") or []):
            t_name = str(t.get("displayName") or "").strip()
            t_abbr = str((t.get("team") or {}).get("abbreviation") or "").upper().strip()
            for item in (t.get("injuries") or []):
                ath = item.get("athlete") or {}
                name = str(ath.get("displayName") or ath.get("fullName") or "").strip()
                if not name:
                    continue
                st_raw = str(item.get("status") or (item.get("type") or {}).get("description") or "Questionable").strip()
                st_low = st_raw.lower()
                sev = "out" if ("out" in st_low or "susp" in st_low) else ("dd" if "day" in st_low else "q")
                detail = str(item.get("shortComment") or item.get("longComment") or "").strip()
                injuries_list.append({
                    "athleteId": str(ath.get("id") or ""),
                    "name": name,
                    "pos": str((ath.get("position") or {}).get("abbreviation") or "").strip(),
                    "headshot": str((ath.get("headshot") or {}).get("href") or ""),
                    "teamName": t_name,
                    "teamAbbr": t_abbr or "NBA",
                    "statusRaw": st_raw,
                    "sev": sev,
                    "detail": detail,
                })
    except Exception:
        pass

    # Os posts coletados em underdog_map precisam ir para o JSON
    # (antes ficavam só na memória e o news.json saía com underdog vazio).
    underdog_list = sorted(
        underdog_map.values(),
        key=lambda x: x.get("_ts") or 0,
        reverse=True,
    )[:80]
    for _ud in underdog_list:
        _ud.pop("_ts", None)
    articles.sort(key=lambda x: x["_ts"], reverse=True)

    write_json("news.json", {
        "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "underdog_count": len(underdog_list),
        "articles_count": len(articles[:45]),
        "injuries_count": len(injuries_list),
        "underdog": underdog_list,
        "articles": articles[:45],
        "injuries": injuries_list,
    })


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--schedule", action="store_true")
    parser.add_argument("--trends", action="store_true")
    parser.add_argument("--news", action="store_true")
    args = parser.parse_args()

    run_all = args.all or not (args.schedule or args.trends or args.news)
    if run_all or args.schedule:
        build_schedule()
    if run_all or args.trends:
        build_trends()
    if run_all or args.news:
        build_news()


if __name__ == "__main__":
    main()
