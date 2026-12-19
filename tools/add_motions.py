#!/usr/bin/env python3
"""Добавление резолюций в motions.js.

  python3 tools/add_motions.py stats              — сколько резолюций в каждой категории и формате
  python3 tools/add_motions.py list sport         — все резолюции категории (чтобы показать ChatGPT, что уже есть)
  python3 tools/add_motions.py add                — добавить всё из папки tools/incoming (файлы потом уйдут в done/)
  python3 tools/add_motions.py add batch.json     — проверить файл и дописать новые резолюции
  python3 tools/add_motions.py add batch.json --dry   — только проверить, ничего не записывать

Файл для add — JSON-массив (можно прямо с ```json ... ``` из ответа ChatGPT) или по объекту на строку:
  {"cat": "sport", "f": ["parl"], "en": "This House would ...", "info": "необязательный инфослайд"}
Повторы (точные и почти точные) пропускаются, id назначаются сами.
"""
import difflib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MOTIONS = ROOT / "motions.js"
FORMATS = {"parl", "wsdc", "kp", "pf", "ld"}
SIMILAR = 0.9  # насколько похожая формулировка считается повтором


def load():
    src = MOTIONS.read_text(encoding="utf-8")
    keys = re.findall(r'"([a-z]+)"', src.split("const CATEGORY_KEYS = [", 1)[1].split("];", 1)[0])
    motions = []
    for line in src.splitlines():
        m = re.match(r'\s*\{ id: (\d+), cat: "([a-z]+)"(?:, f: (\[[^\]]*\]))?, en: ("(?:[^"\\]|\\.)*")', line)
        if m:
            motions.append({"id": int(m[1]), "cat": m[2], "f": json.loads(m[3]) if m[3] else ["parl"],
                            "en": json.loads(m[4])})
    return src, keys, motions


def norm(text):
    text = text.lower()
    text = re.sub(r"^(resolved:|this house|th)\s*", "", text)
    text = re.sub(r"[^\w\s]", " ", text)
    return " ".join(text.split())


ALIASES = {"lgbt": "lgbtq", "lgbtq+": "lgbtq", "international": "ir", "morality": "philosophy"}


def parse_batch(path, keys):
    # Берём каждый объект {...} из файла — неважно, сколько там ответов ChatGPT подряд, с ```json или без.
    # Если файл назван по категории (sport.txt), категория берётся из имени — так чинятся ошибки ChatGPT
    # вроде {"cat":"kp"],"en":...}, где он потерял категорию и начало списка форматов.
    stem = Path(path).stem.lower()
    file_cat = ALIASES.get(stem, stem) if ALIASES.get(stem, stem) in keys else None
    items = []
    for chunk in re.findall(r"\{[^{}]*\}", raw := Path(path).read_text(encoding="utf-8")):
        fixed = re.sub(r'"cat"\s*:\s*"(\w+)"\s*\]', r'"cat": "?", "f": ["\1"]', chunk)
        try:
            item = json.loads(fixed)
        except json.JSONDecodeError:
            print(f"  ! не разобрал кусок в {Path(path).name}: {chunk[:70]}")
            continue
        if item.get("cat") in FORMATS:  # ChatGPT записал формат вместо категории
            item.setdefault("f", [item["cat"]])
        if file_cat:
            item["cat"] = file_cat
        if item.get("f") == ["wsdc"]:
            item["f"] = ["wsdc", "parl"]
        items.append(item)
    return items


def cmd_stats():
    _, keys, motions = load()
    print(f"Всего: {len(motions)}\n")
    for k in keys:
        items = [m for m in motions if m["cat"] == k]
        fm = {}
        for m in items:
            for f in m["f"]:
                fm[f] = fm.get(f, 0) + 1
        print(f"{k:13} {len(items):4}   " + "  ".join(f"{f}:{n}" for f, n in sorted(fm.items())))


def cmd_list(cat):
    _, keys, motions = load()
    if cat not in keys:
        sys.exit(f"Нет категории {cat}. Есть: {', '.join(keys)}")
    for m in motions:
        if m["cat"] == cat:
            print(m["en"])


INCOMING = ROOT / "tools" / "incoming"


def cmd_add(path, dry):
    path = Path(path)
    files = sorted(p for p in path.iterdir() if p.suffix in (".json", ".txt")) if path.is_dir() else [path]
    if not files:
        sys.exit(f"В {path} нет файлов .json или .txt")
    src, keys, motions = load()
    seen = [norm(m["en"]) for m in motions]
    next_id = max(m["id"] for m in motions) + 1
    added, skipped, similar = [], [], []
    batch = [item for f in files for item in parse_batch(f, keys)]
    print(f"Файлов: {len(files)}, резолюций в них: {len(batch)}")
    for item in batch:
        en = " ".join(str(item.get("en", "")).split())
        cat = item.get("cat")
        f = item.get("f") or ["parl"]
        if isinstance(f, str):
            f = [f]
        info = " ".join(str(item.get("info", "") or "").split())
        problem = None
        if not en:
            problem = "нет текста"
        elif cat not in keys:
            problem = f"неизвестная категория {cat!r}"
        elif not set(f) <= FORMATS:
            problem = f"неизвестный формат {f}"
        else:
            n = norm(en)
            for c in difflib.get_close_matches(n, seen, n=3, cutoff=SIMILAR):
                if len(set(n.split()) ^ set(c.split())) <= 1:  # отличается максимум одним словом — повтор
                    problem = "повтор: " + c[:70]
                    break
                similar.append((en[:80], c[:70]))
        if problem:
            skipped.append((en[:80], problem))
            continue
        seen.append(norm(en))
        parts = [f"id: {next_id}", f'cat: "{cat}"']
        if f != ["parl"]:
            parts.append("f: " + json.dumps(f))
        parts.append("en: " + json.dumps(en, ensure_ascii=False))
        if info:
            parts.append("info: " + json.dumps(info, ensure_ascii=False))
        added.append("  { " + ", ".join(parts) + " }")
        next_id += 1

    print(f"Новых: {len(added)}, пропущено: {len(skipped)}")
    for en, why in skipped:
        print(f"  − {en}  [{why}]")
    if similar:
        print("Похожие (добавлены, но стоит глянуть):")
        for en, c in similar:
            print(f"  ? {en}  ~  {c}")
    if added and not dry:
        head, tail = src.rsplit("\n];", 1)
        MOTIONS.write_text(head + ",\n" + ",\n".join(added) + "\n];" + tail, encoding="utf-8")
        print("Записано в motions.js")
        if path.is_dir():  # разобранные файлы убираем в done/, чтобы не добавить их второй раз
            done = path / "done"
            done.mkdir(exist_ok=True)
            for f in files:
                f.rename(done / f.name)
            print(f"Файлы перенесены в {done.relative_to(ROOT)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["stats"]:
        cmd_stats()
    elif a[:1] == ["list"] and len(a) == 2:
        cmd_list(a[1])
    elif a[:1] == ["add"]:
        rest = [x for x in a[1:] if x != "--dry"]
        cmd_add(rest[0] if rest else INCOMING, "--dry" in a)
    else:
        print(__doc__)
