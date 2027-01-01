#!/usr/bin/env python3
"""
SafeStats - Atualizador de Tracking Óptico Oficial da NBA (v3 - via curl HTTP/2)
Puxa POTENTIAL_AST (Assistências Potenciais) e REB_CHANCES (Chances de Rebotes)
jogo a jogo direto do stats.nba.com e salva em tracking.json na mesma pasta.

Uso:
    python atualizar_tracking.py         (atualiza os últimos 35 dias, incremental)
    python atualizar_tracking.py 60      (atualiza os últimos 60 dias)
"""

import datetime
import gzip
import json
import os
import re
import shutil
import subprocess
import sys
import time
import unicodedata
import urllib.parse
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_FILE = os.path.join(BASE_DIR, "tracking.json")
BRT_TZ = datetime.timezone(datetime.timedelta(hours=-3))

NBA_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": "https://www.nba.com/",
    "Origin": "https://www.nba.com",
    "x-nba-stats-origin": "stats",
    "x-nba-stats-token": "true",
}

CURL_BIN = shutil.which("curl.exe") or shutil.which("curl")


def norm_name(name: str) -> str:
    s = unicodedata.normalize("NFD", str(name or ""))
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    s = re.sub(r"\([A-Z]{2,4}\)", "", s, flags=re.IGNORECASE)
    s = re.sub(r"[^a-zA-Z0-9\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip().lower()
    return s


def parse_optional_int(raw):
    """Converte para inteiro apenas quando houver valor real (evita inventar 0 em células vazias)."""
    if raw is None or (isinstance(raw, str) and not raw.strip()):
        return None
    try:
        val = int(round(float(raw)))
        return val if val >= 0 else None
    except (ValueError, TypeError):
        return None


def get_nba_season(dt: datetime.date) -> str:
    if dt.month >= 10:
        return f"{dt.year}-{str(dt.year + 1)[-2:]}"
    return f"{dt.year - 1}-{str(dt.year)[-2:]}"


def http_get_json(url: str, timeout: int = 12):
    # 1) Prefer curl (HTTP/2 + TLS nativo do Windows, muito menos bloqueado pelo stats.nba.com)
    if CURL_BIN:
        cmd = [
            CURL_BIN,
            "-sS",
            "--compressed",
            "--max-time", str(timeout),
            "--connect-timeout", "8",
        ]
        for k, v in NBA_HEADERS.items():
            cmd.extend(["-H", f"{k}: {v}"])
        cmd.append(url)
        res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
        if res.returncode == 0 and res.stdout.strip().startswith("{"):
            return json.loads(res.stdout)
        err_msg = (res.stderr or res.stdout[:120]).strip()
        raise RuntimeError(f"curl({res.returncode}): {err_msg}")

    # 2) Fallback: urllib
    hdrs = dict(NBA_HEADERS)
    hdrs["Accept-Encoding"] = "gzip, deflate"
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
        if resp.headers.get("Content-Encoding", "").lower() == "gzip":
            raw = gzip.decompress(raw)
        return json.loads(raw.decode("utf-8"))


def fetch_pt_stats(season: str, date_mmddyyyy: str, measure_type: str, retries: int = 2):
    params = {
        "College": "",
        "Conference": "",
        "Country": "",
        "DateFrom": date_mmddyyyy,
        "DateTo": date_mmddyyyy,
        "Division": "",
        "DraftPick": "",
        "DraftYear": "",
        "GameScope": "",
        "Height": "",
        "ISTRound": "",
        "LastNGames": "0",
        "LeagueID": "00",
        "Location": "",
        "Month": "0",
        "OpponentTeamID": "0",
        "Outcome": "",
        "PORound": "0",
        "PerMode": "Totals",
        "PlayerExperience": "",
        "PlayerOrTeam": "Player",
        "PlayerPosition": "",
        "PtMeasureType": measure_type,
        "Season": season,
        "SeasonSegment": "",
        "SeasonType": "Regular Season",
        "StarterBench": "",
        "TeamID": "0",
        "VsConference": "",
        "VsDivision": "",
        "Weight": "",
    }
    url = "https://stats.nba.com/stats/leaguedashptstats?" + urllib.parse.urlencode(params)

    for attempt in range(1, retries + 1):
        try:
            data = http_get_json(url, timeout=12)
            rs = data["resultSets"][0]
            return rs["headers"], rs["rowSet"]
        except Exception as exc:
            if attempt < retries:
                time.sleep(1.5 * attempt)
            else:
                print(f"   [aviso] Falha em {measure_type} ({date_mmddyyyy}): {exc}", flush=True)
                return [], []


def load_existing():
    if os.path.exists(OUT_FILE):
        try:
            with open(OUT_FILE, "r", encoding="utf-8") as f:
                obj = json.load(f)
                if isinstance(obj, dict) and isinstance(obj.get("players"), dict):
                    return obj
        except Exception:
            pass
    return {"updated_at": None, "season": None, "fetched_dates": [], "players": {}}


def main():
    days_back = 35
    if len(sys.argv) > 1:
        try:
            days_back = max(1, min(180, int(sys.argv[1])))
        except ValueError:
            pass

    today = datetime.datetime.now(BRT_TZ).date()
    season = get_nba_season(today)
    db = load_existing()
    fetched_set = set(db.get("fetched_dates", []))
    players = db.get("players", {})

    recent_refresh = {
        (today - datetime.timedelta(days=0)).isoformat(),
        (today - datetime.timedelta(days=1)).isoformat(),
        (today - datetime.timedelta(days=2)).isoformat(),
    }

    target_dates = [today - datetime.timedelta(days=i) for i in range(days_back, -1, -1)]
    to_fetch = [d for d in target_dates if (d.isoformat() not in fetched_set) or (d.isoformat() in recent_refresh)]

    print(f"=== SafeStats Tracking Oficial NBA ({season}) ===", flush=True)
    print(f"Motor HTTP: {'curl (HTTP/2)' if CURL_BIN else 'urllib'}", flush=True)
    print(f"Janela: últimos {days_back} dias | Datas a consultar agora: {len(to_fetch)}", flush=True)
    if not to_fetch:
        print("Tudo já está atualizado em tracking.json!", flush=True)
        return

    for idx, d in enumerate(to_fetch, 1):
        iso = d.isoformat()
        mmddyyyy = d.strftime("%m/%d/%Y")
        print(f"[{idx}/{len(to_fetch)}] Consultando {iso}...", end=" ", flush=True)
        day_count = 0

        h_pass, rows_pass = fetch_pt_stats(season, mmddyyyy, "Passing")
        if h_pass and rows_pass:
            i_name = h_pass.index("PLAYER_NAME")
            i_pa = h_pass.index("POTENTIAL_AST")
            for row in rows_pass:
                pkey = norm_name(row[i_name])
                val_pa = parse_optional_int(row[i_pa])
                if not pkey or val_pa is None:
                    continue
                players.setdefault(pkey, {}).setdefault(iso, {})["pa"] = val_pa
                day_count += 1
        time.sleep(0.4)

        h_reb, rows_reb = fetch_pt_stats(season, mmddyyyy, "Rebounding")
        if h_reb and rows_reb:
            i_name = h_reb.index("PLAYER_NAME")
            i_rc = h_reb.index("REB_CHANCES")
            for row in rows_reb:
                pkey = norm_name(row[i_name])
                val_rc = parse_optional_int(row[i_rc])
                if not pkey or val_rc is None:
                    continue
                players.setdefault(pkey, {}).setdefault(iso, {})["rc"] = val_rc
        time.sleep(0.4)

        if d < today and (rows_pass or rows_reb):
            fetched_set.add(iso)

        print(f"{day_count} jogadores OK", flush=True)

        if idx % 3 == 0 or idx == len(to_fetch):
            db["updated_at"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
            db["season"] = season
            db["fetched_dates"] = sorted(fetched_set)
            db["players"] = players
            with open(OUT_FILE, "w", encoding="utf-8") as f:
                json.dump(db, f, ensure_ascii=False, separators=(",", ":"))

    print(f"\nConcluído! Arquivo salvo em: {OUT_FILE}", flush=True)
    print(f"Total de jogadores no tracking.json: {len(players)}", flush=True)


if __name__ == "__main__":
    main()
