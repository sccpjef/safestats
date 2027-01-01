#!/usr/bin/env python3
"""
SafeStats Watchdog (v96) - Validacao de integridade, schema e atualidade dos dados.
Verifica cada arquivo JSON gerado antes do commit no GitHub Actions.
Se algum arquivo vier corrompido, vazio, fora do schema, desatualizado ou com
queda brusca suspeita, restaura apenas esse arquivo via `git checkout -- <arquivo>`
e mantem os demais.

Uso:
    python3 validar_dados.py [arquivo ...]
"""

import datetime
import json
import os
import re
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

# Idade maxima aceita para os dados (horas). A janela e folgada o bastante para
# tolerar feriados/rodadas sem jogos e falhas temporarias de upstream.
MAX_AGE_HOURS = {
    "tracking.json": 48,
    "schedule.json": 48,
    "trends.json": 48,
    "news.json": 24,
}

# Limite de erros detalhados por arquivo no log do watchdog.
MAX_REPORTED_ERRORS = 6


def _is_num(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def _is_nonneg_num(value):
    return _is_num(value) and value >= 0


def _is_nonempty_str(value):
    return isinstance(value, str) and bool(value.strip())


def parse_iso_datetime(value):
    """Converte updated_at (ISO 8601, com ou sem timezone) para UTC."""
    if not isinstance(value, str) or not value.strip():
        return None
    raw = value.strip()
    if raw.endswith("Z"):
        raw = raw[:-1] + "+00:00"
    try:
        dt = datetime.datetime.fromisoformat(raw)
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=datetime.timezone.utc)
    return dt.astimezone(datetime.timezone.utc)


def _limit_errors(errors):
    if len(errors) <= MAX_REPORTED_ERRORS:
        return errors
    rest = len(errors) - MAX_REPORTED_ERRORS
    return errors[:MAX_REPORTED_ERRORS] + [f"... e mais {rest} erro(s)"]


def _validate_updated_at(fname, data, now=None):
    errors = []
    if not isinstance(data, dict):
        return ["payload raiz nao e um objeto JSON"]
    dt = parse_iso_datetime(data.get("updated_at"))
    if dt is None:
        errors.append("updated_at ausente ou invalido")
    elif now is not None:
        max_age = MAX_AGE_HOURS.get(fname, 48)
        age_hours = (now - dt).total_seconds() / 3600.0
        if age_hours > max_age:
            errors.append(f"dados desatualizados ({age_hours:.1f}h > {max_age}h)")
    return errors


def _validate_tracking(data):
    errors = []
    players = data.get("players")
    if not isinstance(players, dict) or len(players) < 10:
        return ["players ausente ou com menos de 10 jogadores"]
    if not isinstance(data.get("fetched_dates", []), list):
        errors.append("fetched_dates deve ser lista")
    for pkey, games in players.items():
        if not _is_nonempty_str(pkey):
            errors.append("chave de jogador invalida")
            continue
        if not isinstance(games, dict) or not games:
            errors.append(f"jogador {pkey!r} sem historico de jogos")
            continue
        for day, stats in games.items():
            if not DATE_RE.match(str(day)):
                errors.append(f"jogador {pkey!r}: data invalida {day!r}")
                break
            if not isinstance(stats, dict):
                errors.append(f"jogador {pkey!r}: estatisticas invalidas em {day}")
                break
            non_num = [k for k, v in stats.items() if not _is_num(v)]
            if non_num:
                shown = ", ".join(map(str, non_num[:3]))
                errors.append(f"jogador {pkey!r}: valores nao numericos em {day}: {shown}")
                break
            neg = [k for k, v in stats.items() if v < 0]
            if neg:
                shown = ", ".join(map(str, neg[:3]))
                errors.append(f"jogador {pkey!r}: valores negativos em {day}: {shown}")
                break
    return errors


def _validate_schedule(data):
    errors = []
    games = data.get("games")
    if not isinstance(games, list) or not games:
        return ["games ausente ou vazio"]
    if "count" in data and data["count"] != len(games):
        errors.append(f"count ({data['count']}) difere de len(games) ({len(games)})")
    seen_ids = set()
    for idx, gm in enumerate(games):
        if not isinstance(gm, dict):
            errors.append(f"games[{idx}] nao e objeto")
            continue
        missing = [f for f in ("id", "away", "home", "awayAbbr", "homeAbbr") if not _is_nonempty_str(gm.get(f))]
        if missing:
            errors.append(f"games[{idx}] sem campo obrigatorio: {', '.join(missing)}")
            continue
        gid = gm.get("eventId") or gm.get("id")
        if gid in seen_ids:
            errors.append(f"games[{idx}] id duplicado: {gid!r}")
            continue
        seen_ids.add(gid)
        for num_field in ("spreadNum", "ouNum", "openSpreadNum", "openOuNum"):
            val = gm.get(num_field)
            if val is not None and not _is_nonneg_num(val):
                errors.append(f"games[{idx}] {num_field} invalido: {val!r}")
        day_iso = gm.get("brtDayIso")
        if _is_nonempty_str(day_iso):
            if not DATE_RE.match(day_iso):
                errors.append(f"games[{idx}] brtDayIso invalido: {day_iso!r}")
        elif not _is_nonempty_str(gm.get("dateBucket")):
            errors.append(f"games[{idx}] sem data (brtDayIso/dateBucket)")
    return errors


def _validate_trends(data):
    errors = []
    players = data.get("players")
    if not isinstance(players, list) or len(players) < 3:
        return ["players ausente ou com menos de 3 jogadores"]
    if "count" in data and data["count"] != len(players):
        errors.append(f"count ({data['count']}) difere de len(players) ({len(players)})")
    if not isinstance(data.get("slate_teams", []), list):
        errors.append("slate_teams deve ser lista")
    if not isinstance(data.get("team_outs", {}), dict):
        errors.append("team_outs deve ser objeto")
    for idx, pl in enumerate(players):
        if not isinstance(pl, dict):
            errors.append(f"players[{idx}] nao e objeto")
            continue
        if not _is_nonempty_str(pl.get("name")):
            errors.append(f"players[{idx}] sem name")
            continue
        games = pl.get("games")
        if not isinstance(games, list):
            errors.append(f"players[{idx}] ({pl.get('name')}) sem lista games")
            continue
        seen_ev = set()
        for gidx, gm in enumerate(games):
            if not isinstance(gm, dict) or not all(_is_nonneg_num(gm.get(k)) for k in ("pts", "reb", "ast", "min")):
                errors.append(f"players[{idx}] ({pl.get('name')}) jogo {gidx} com estatisticas invalidas")
                break
            if gm.get("min", 0) <= 0:
                errors.append(f"players[{idx}] ({pl.get('name')}) jogo {gidx} com min <= 0 (DNP)")
                break
            ev_id = gm.get("eventId")
            if _is_nonempty_str(ev_id):
                if ev_id in seen_ev:
                    errors.append(f"players[{idx}] ({pl.get('name')}) eventId duplicado: {ev_id!r}")
                    break
                seen_ev.add(ev_id)
    return errors


def _validate_news(data):
    errors = []
    articles = data.get("articles", [])
    injuries = data.get("injuries", [])
    underdog = data.get("underdog", [])
    for name, val in (("articles", articles), ("injuries", injuries), ("underdog", underdog)):
        if not isinstance(val, list):
            errors.append(f"{name} deve ser lista")
            return errors
    if len(articles) + len(injuries) + len(underdog) < 1:
        return ["sem artigos, lesoes ou posts"]
    for idx, art in enumerate(articles):
        if not isinstance(art, dict) or not _is_nonempty_str(art.get("headline")):
            errors.append(f"articles[{idx}] sem headline")
        elif not _is_nonempty_str(art.get("id")):
            errors.append(f"articles[{idx}] sem id")
    for idx, inj in enumerate(injuries):
        if not isinstance(inj, dict) or not _is_nonempty_str(inj.get("name")):
            errors.append(f"injuries[{idx}] sem name")
        elif inj.get("sev") not in ("out", "q", "dd"):
            errors.append(f"injuries[{idx}] sev invalido: {inj.get('sev')!r}")
    for idx, post in enumerate(underdog):
        if not isinstance(post, dict) or not _is_nonempty_str(post.get("headline")):
            errors.append(f"underdog[{idx}] sem headline")
    return errors


SCHEMAS = {
    "tracking.json": _validate_tracking,
    "schedule.json": _validate_schedule,
    "trends.json": _validate_trends,
    "news.json": _validate_news,
}

# Regras minimas por arquivo
RULES = {
    "tracking.json": {
        "min_bytes": 1000,
        "max_drop_ratio": 0.70,
        "validator": lambda d: isinstance(d, dict) and (len(d.get("players", d)) >= 10),
    },
    "schedule.json": {
        "min_bytes": 200,
        "max_drop_ratio": 0.85,
        "validator": lambda d: isinstance(d, (dict, list)) and len(d) >= 1,
    },
    "trends.json": {
        "min_bytes": 500,
        "max_drop_ratio": 0.80,
        "validator": lambda d: isinstance(d, dict) and len(d.get("players", d.get("trends", d))) >= 3,
    },
    "news.json": {
        "min_bytes": 200,
        "max_drop_ratio": 0.90,
        "validator": lambda d: isinstance(d, dict) and (
            len(d.get("articles", [])) + len(d.get("injuries", [])) >= 1
        ),
    },
}


def validate_payload(fname, data, now=None):
    """Valida estrutura, schema por registro e (se `now` informado) atualidade.

    Retorna uma lista de mensagens de erro; lista vazia significa payload valido.
    """
    rule = RULES.get(fname)
    if not rule:
        return ["arquivo sem regra de validacao"]
    try:
        valid_struct = bool(rule["validator"](data))
    except Exception as ex:
        return [f"erro na validacao estrutural ({ex})"]
    if not valid_struct:
        return ["estrutura vazia ou abaixo do volume minimo esperado"]
    errors = _validate_updated_at(fname, data, now)
    schema_fn = SCHEMAS.get(fname)
    if schema_fn:
        try:
            errors.extend(schema_fn(data))
        except Exception as ex:
            errors.append(f"erro na validacao de schema ({ex})")
    return _limit_errors(errors)


def get_head_size(filename: str) -> int:
    try:
        res = subprocess.run(
            ["git", "cat-file", "-s", f"HEAD:{filename}"],
            cwd=BASE_DIR,
            capture_output=True,
            text=True,
            timeout=10,
        )
        if res.returncode == 0:
            return int(res.stdout.strip())
    except Exception:
        pass
    return 0


def rollback_file(filename: str, reason: str):
    print(f"  [WATCHDOG] REPROVADO {filename}: {reason}")
    try:
        # So faz checkout se o arquivo existir no HEAD
        chk = subprocess.run(
            ["git", "cat-file", "-e", f"HEAD:{filename}"],
            cwd=BASE_DIR,
            capture_output=True,
            timeout=10,
        )
        if chk.returncode == 0:
            subprocess.run(["git", "checkout", "--", filename], cwd=BASE_DIR, check=True, timeout=10)
            print(f"  [WATCHDOG] Rollback cirurgico aplicado em {filename} (versao anterior preservada).")
        else:
            path = os.path.join(BASE_DIR, filename)
            if os.path.exists(path):
                os.remove(path)
            print(f"  [WATCHDOG] Arquivo novo invalido removido: {filename}.")
    except Exception as ex:
        print(f"  [WATCHDOG] Aviso ao restaurar {filename}: {ex}")


def validate_targets(targets, now=None):
    if now is None:
        now = datetime.datetime.now(datetime.timezone.utc)
    ok_count = 0
    reverted = []
    for fname in targets:
        rule = RULES.get(fname)
        if not rule:
            continue
        fpath = os.path.join(BASE_DIR, fname)
        if not os.path.exists(fpath):
            print(f"  [WATCHDOG] Ignorado (nao encontrado): {fname}")
            continue

        cur_size = os.path.getsize(fpath)
        if cur_size < rule["min_bytes"]:
            rollback_file(fname, f"tamanho muito baixo ({cur_size} bytes < {rule['min_bytes']})")
            reverted.append(fname)
            continue

        try:
            with open(fpath, "r", encoding="utf-8") as f:
                data = json.load(f)
        except Exception as ex:
            rollback_file(fname, f"JSON invalido ({ex})")
            reverted.append(fname)
            continue

        errors = validate_payload(fname, data, now=now)
        if errors:
            rollback_file(fname, "; ".join(errors))
            reverted.append(fname)
            continue

        prev_size = get_head_size(fname)
        if prev_size > 2000:
            drop_ratio = 1.0 - (cur_size / prev_size)
            if drop_ratio > rule["max_drop_ratio"]:
                rollback_file(
                    fname,
                    f"queda brusca de tamanho ({cur_size} vs {prev_size} bytes, -{drop_ratio*100:.1f}%)",
                )
                reverted.append(fname)
                continue

        print(f"  [WATCHDOG] OK {fname} ({cur_size:,} bytes)")
        ok_count += 1

    print(f"[WATCHDOG] Resumo: {ok_count} aprovado(s), {len(reverted)} revertido(s).")
    return ok_count, reverted


if __name__ == "__main__":
    args = sys.argv[1:] or list(RULES.keys())
    validate_targets(args)
