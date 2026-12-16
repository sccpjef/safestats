#!/usr/bin/env python3
"""Atualiza a versao do SafeStats em index.html e sw.js.

Uso:
    python tools/bump_version.py        # incrementa +1
    python tools/bump_version.py 120    # define versao especifica

Atualiza:
  - <meta name="safestats-version" content="N"> (index.html)
  - fallback CUR_VER no script de checagem de atualizacao (index.html)
  - ?v=N de styles.min.css e app.min.js (index.html)
  - SW_VERSION e CORE_ASSETS (sw.js)
"""

import os
import re
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(BASE_DIR, "index.html")
SW_PATH = os.path.join(BASE_DIR, "sw.js")


def read_text(path):
    with open(path, "r", encoding="utf-8", newline="") as f:
        return f.read()


def write_text(path, text):
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def sub_required(pattern, repl, text, label):
    new_text, count = re.subn(pattern, repl, text)
    if count == 0:
        raise SystemExit(f"[ERRO] padrao nao encontrado: {label}")
    return new_text


def main():
    index_txt = read_text(INDEX_PATH)
    sw_txt = read_text(SW_PATH)

    m = re.search(r'<meta\s+name="safestats-version"\s+content="(\d+)"', index_txt)
    if not m:
        raise SystemExit("[ERRO] meta safestats-version nao encontrada em index.html")
    current = int(m.group(1))

    if len(sys.argv) > 1:
        try:
            target = int(sys.argv[1])
        except ValueError:
            raise SystemExit("Uso: python tools/bump_version.py [versao_numerica]")
        if target <= 0:
            raise SystemExit("[ERRO] a versao deve ser um inteiro positivo")
    else:
        target = current + 1

    if target == current:
        print(f"Versao ja esta em {target}; nada a fazer.")
        return

    ver = str(target)
    index_txt = sub_required(
        r'(<meta\s+name="safestats-version"\s+content=")\d+(")',
        rf"\g<1>{ver}\g<2>",
        index_txt,
        "meta safestats-version",
    )
    index_txt = sub_required(
        r'(var CUR_VER = \(verMeta && verMeta\.getAttribute\("content"\)\) \|\| ")\d+(")',
        rf"\g<1>{ver}\g<2>",
        index_txt,
        "fallback CUR_VER",
    )
    index_txt = sub_required(
        r"(styles\.min\.css\?v=)\d+",
        rf"\g<1>{ver}",
        index_txt,
        "styles.min.css?v=",
    )
    index_txt = sub_required(
        r"(app\.min\.js\?v=)\d+",
        rf"\g<1>{ver}",
        index_txt,
        "app.min.js?v=",
    )

    sw_txt = sub_required(
        r'(const SW_VERSION = ")\d+(")',
        rf"\g<1>{ver}\g<2>",
        sw_txt,
        "SW_VERSION",
    )
    sw_txt = sub_required(
        r"(styles\.min\.css\?v=)\d+",
        rf"\g<1>{ver}",
        sw_txt,
        "CORE_ASSETS styles.min.css?v=",
    )
    sw_txt = sub_required(
        r"(app\.min\.js\?v=)\d+",
        rf"\g<1>{ver}",
        sw_txt,
        "CORE_ASSETS app.min.js?v=",
    )

    write_text(INDEX_PATH, index_txt)
    write_text(SW_PATH, sw_txt)
    print(f"Versao atualizada: {current} -> {target}")


if __name__ == "__main__":
    main()
