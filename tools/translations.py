#!/usr/bin/env python3
"""Переводы резолюций (lang/<код>.js).

  python3 tools/translations.py stats              — сколько переведено на каждый язык
  python3 tools/translations.py todo ru [категория] — что ещё не переведено: строки "id|текст" и "id.i|инфослайд"
  python3 tools/translations.py apply ru файл.txt  — влить переводы из файла в таком же формате ("id|перевод")

apply переписывает lang/<код>.js целиком в едином виде: m — тексты, i — инфослайды, по порядку id.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from add_motions import ROOT, load  # noqa: E402

LANGS = ["ru", "de", "es", "pt", "fr", "hi", "ar", "id"]
NAMES = {"ru": "Русский", "de": "Deutsch", "es": "Español", "pt": "Português", "fr": "Français",
         "hi": "हिन्दी", "ar": "العربية", "id": "Bahasa Indonesia"}


def motions_with_info():
    src = (ROOT / "motions.js").read_text(encoding="utf-8")
    info = {}
    for m in re.finditer(r'\{ id: (\d+),.*?, info: ("(?:[^"\\]|\\.)*") \}', src):
        info[int(m[1])] = json.loads(m[2])
    _, keys, motions = load()
    for m in motions:
        m["info"] = info.get(m["id"], "")
    return keys, motions


def read_lang(code):
    path = ROOT / "lang" / f"{code}.js"
    m, i, mode = {}, {}, None
    if not path.exists():
        return m, i
    for line in path.read_text(encoding="utf-8").splitlines():
        if re.search(r'(\bm: \{|\.m, \{)', line):
            mode = m
        elif re.search(r'(\bi: \{|\.i, \{)', line):
            mode = i
        hit = re.match(r'\s*(\d+): ("(?:[^"\\]|\\.)*"),?\s*$', line)
        if hit and mode is not None:
            mode[int(hit[1])] = json.loads(hit[2])
    return m, i


def write_lang(code, m, i):
    def block(d):
        return "{\n" + ",\n".join(f"    {k}: {json.dumps(d[k], ensure_ascii=False)}" for k in sorted(d)) + "\n  }"
    text = (f"// {NAMES[code]}: переводы резолюций. Ключ — id из motions.js.\n"
            "// m — текст резолюции, i — инфослайд. Если перевода нет, показывается английский текст.\n"
            "// Дополнять удобнее скриптом: python3 tools/translations.py todo / apply\n"
            "window.TRANSLATIONS = window.TRANSLATIONS || {};\n"
            f'window.TRANSLATIONS["{code}"] = {{\n  m: {block(m)},\n  i: {block(i)}\n}};\n')
    (ROOT / "lang" / f"{code}.js").write_text(text, encoding="utf-8")


def cmd_stats():
    _, motions = motions_with_info()
    with_info = [x for x in motions if x["info"]]
    print(f"Резолюций: {len(motions)}, с инфослайдом: {len(with_info)}")
    for code in LANGS:
        m, i = read_lang(code)
        done = sum(1 for x in motions if x["id"] in m)
        idone = sum(1 for x in with_info if x["id"] in i)
        print(f"{code}: тексты {done}/{len(motions)}, инфослайды {idone}/{len(with_info)}")


def cmd_todo(code, cat=None):
    keys, motions = motions_with_info()
    m, i = read_lang(code)
    for x in motions:
        if cat and x["cat"] != cat:
            continue
        if x["id"] not in m:
            print(f'{x["id"]}|{x["en"]}')
        if x["info"] and x["id"] not in i:
            print(f'{x["id"]}.i|{x["info"]}')


def cmd_apply(code, path):
    _, motions = motions_with_info()
    ids = {x["id"] for x in motions}
    m, i = read_lang(code)
    added = 0
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        hit = re.match(r"\s*(\d+)(\.i)?\s*\|\s*(.+?)\s*$", line)
        if not hit:
            continue
        mid = int(hit[1])
        if mid not in ids:
            print(f"  ! нет резолюции с id {mid}")
            continue
        (i if hit[2] else m)[mid] = hit[3]
        added += 1
    write_lang(code, m, i)
    print(f"{code}: влито {added} строк, всего текстов {len(m)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["stats"]:
        cmd_stats()
    elif a[:1] == ["todo"] and len(a) >= 2:
        cmd_todo(a[1], a[2] if len(a) > 2 else None)
    elif a[:1] == ["apply"] and len(a) == 3:
        cmd_apply(a[1], a[2])
    else:
        print(__doc__)
