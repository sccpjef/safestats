#!/usr/bin/env python3
"""
SafeStats Watchdog (v88) — Validação de integridade e rollback cirúrgico.
Verifica cada arquivo JSON gerado antes do commit no GitHub Actions.
Se algum arquivo vier corrompido, vazio ou com queda brusca suspeita (>75%),
restaura apenas esse arquivo via `git checkout -- <arquivo>` e mantém os demais.
"""

import json
import os
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Regras mínimas por arquivo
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
        # Só faz checkout se o arquivo existir no HEAD
        chk = subprocess.run(
            ["git", "cat-file", "-e", f"HEAD:{filename}"],
            cwd=BASE_DIR,
            capture_output=True,
            timeout=10,
        )
        if chk.returncode == 0:
            subprocess.run(["git", "checkout", "--", filename], cwd=BASE_DIR, check=True, timeout=10)
            print(f"  [WATCHDOG] Rollback cirúrgico aplicado em {filename} (versão anterior preservada).")
        else:
            path = os.path.join(BASE_DIR, filename)
            if os.path.exists(path):
                os.remove(path)
            print(f"  [WATCHDOG] Arquivo novo inválido removido: {filename}.")
    except Exception as ex:
        print(f"  [WATCHDOG] Aviso ao restaurar {filename}: {ex}")


def validate_targets(targets):
    ok_count = 0
    reverted = []
    for fname in targets:
        rule = RULES.get(fname)
        if not rule:
            continue
        fpath = os.path.join(BASE_DIR, fname)
        if not os.path.exists(fpath):
            print(f"  [WATCHDOG] Ignorado (não encontrado): {fname}")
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
            rollback_file(fname, f"JSON inválido ({ex})")
            reverted.append(fname)
            continue

        try:
            valid_struct = bool(rule["validator"](data))
        except Exception as ex:
            valid_struct = False
            rollback_file(fname, f"erro na validação estrutural ({ex})")
            reverted.append(fname)
            continue

        if not valid_struct:
            rollback_file(fname, "estrutura vazia ou abaixo do volume mínimo esperado")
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


if __name__ == "__main__":
    args = sys.argv[1:] or list(RULES.keys())
    validate_targets(args)
