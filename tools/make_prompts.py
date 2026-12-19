#!/usr/bin/env python3
"""Готовые промпты для ChatGPT: по файлу на категорию в tools/chatgpt/.
Запуск: python3 tools/make_prompts.py  (перезапускай после добавления резолюций — списки и числа обновятся)"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).parent))
from add_motions import load  # noqa: E402

TARGET = 140  # сколько резолюций хотим в каждой категории
CHATGPT_CATS = {
    "business": "business, work, labour, companies, corporate behaviour, jobs, wages, unions, start-ups",
    "religion": "religion, religious institutions, faith, secularism, clergy, religious freedom",
    "health": "health, medicine, drugs and addiction, public health, healthcare systems, medical ethics",
    "media": "media, journalism, social media, art, film, music, literature, celebrities, entertainment, video games",
    "sport": "sport, athletes, sporting events, esports, doping, sports governance, fans",
    "gender": "gender, feminism, women's rights, masculinity, gender roles",
    "lgbtq": "LGBTQ+ rights, queer communities and culture, gender identity",
    "family": "family, parenting, children, romantic relationships, marriage, friendship, ageing",
    "society": "society, minorities, race, class, immigration and integration, social norms and movements, housing, cities",
}

PROMPT = """You are helping build a database of debate motions for an international debating app.

Find {count} REAL debate motions for the category "{cat}" ({desc}).
Use real motions from debating tournaments and motion archives (WUDC, EUDC, WSDC, Australs, regional and
school tournaments, Karl Popper leagues, NSDA Public Forum / Lincoln-Douglas topics, motion databases).
Search the web for them. Prefer real ones; if you must write some yourself, make them indistinguishable
in style from real tournament motions.

Format mix:
- about 65% "parl" — British Parliamentary style ("This House would / believes that / regrets / supports / opposes / prefers ...")
- about 15% World Schools style, suitable for high-school debaters (also "This House ...") — mark these "f": ["wsdc", "parl"]
- about 10% "kp" — Karl Popper style: a short plain statement, e.g. "Freedom is more important than security."
- about 5% "pf" — Public Forum style, starting with "Resolved: "
- about 5% "ld" — Lincoln-Douglas value resolutions, starting with "Resolved: " (usually with "ought to")

Rules:
- English only, one motion per item, no numbering, no tournament names or years.
- No duplicates or near-duplicates of each other or of the existing motions listed below.
- Spread topics widely inside the category; avoid many variations of the same idea.
- Add an infoslide ("info", 1–3 sentences) only when the motion cannot be understood without one, otherwise "".

Output ONLY a JSON array, no commentary, at most 60 items per answer. When I write "continue", give the next
batch (again only a JSON array) until you reach {count}. Format:
[
  {{"cat": "{cat}", "f": ["parl"], "en": "This House would ...", "info": ""}},
  {{"cat": "{cat}", "f": ["wsdc", "parl"], "en": "This House believes that ...", "info": ""}},
  {{"cat": "{cat}", "f": ["kp"], "en": "Statement ...", "info": ""}}
]

Existing motions in this category (do not repeat them):
{existing}
"""


def main():
    _, _, motions = load()
    out = Path(__file__).parent / "chatgpt"
    out.mkdir(exist_ok=True)
    for cat, desc in CHATGPT_CATS.items():
        have = [m["en"] for m in motions if m["cat"] == cat]
        count = TARGET - len(have)
        path = out / f"{cat}.txt"
        if count <= 0:
            path.write_text(f"Категория {cat} уже заполнена ({len(have)} резолюций).\n", encoding="utf-8")
        else:
            path.write_text(PROMPT.format(count=count, cat=cat, desc=desc,
                                          existing="\n".join("- " + e for e in have)), encoding="utf-8")
        print(f"{cat:10} есть {len(have):3}, нужно ещё {max(count, 0):3} -> {path.relative_to(out.parent.parent)}")


if __name__ == "__main__":
    main()
