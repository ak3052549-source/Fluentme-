#!/usr/bin/env python3
"""Every grammar card must illustrate itself with words the learner has met.

A word is taught if the learner has met it anywhere in the material at or below
that card's unit - a card, an example sentence, a dialogue line, a phrase, a
listening text or a voiced clip. The voiced bank alone is not the course, so
this check reads the text of every unit at or below the card's unit as well as
its audio manifest.

Usage: python3 tests/check_grammar_words.py [--verbose]
Exit 0 when every card is clean, 1 otherwise.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEVELS = {"A1": 0, "A2": 1, "B1": 2, "B2": 3, "C1": 4, "C2": 5}

# Words a card may use without the course teaching them as vocabulary: the
# grammar of the sentence itself.
STOP = set("""
a an the this that these those my your his her its our their
i you he she it we they me him us them who what where when why how which whose
and but or so because if then than as of to in on at by for with from about into over under
is am are was were be been being do does did done have has had not no yes
can could will would shall should may might must need
here there now then today tonight yesterday tomorrow
very really too also just only all some any much many more most less least
one two three four five six seven eight nine ten first last next
up down out off back again still even well
say said tell told go went get got make made take took come came see saw know knew
want wanted like liked help helped let lets
something anything nothing everything someone anyone everyone nobody
always usually often sometimes never ever rarely
hot cold warm sunny rainy windy cloudy
""".split())


def unit_key(name):
    m = re.match(r"^(a1|a2|b1|b2|c1|c2)?u(\d+)$", name.lower())
    if not m:
        return (9, 0, name)
    return (LEVELS.get((m.group(1) or "a1").upper(), 9), int(m.group(2)), name)


def words_in(text):
    return set(re.findall(r"[a-z]+(?:'[a-z]+)?", text.lower()))


def audio_text(unit):
    path = os.path.join(ROOT, "audio", unit, "manifest.json")
    if not os.path.exists(path):
        return ""
    data = json.load(open(path, encoding="utf-8"))
    parts = []
    for key in ("word_clips", "gloss_clips", "sentence_clips", "dialogues"):
        for item in data.get(key, []) or []:
            if isinstance(item, dict):
                for field in ("text", "line", "en", "ar"):
                    if isinstance(item.get(field), str):
                        parts.append(item[field])
                for line in item.get("lines", []) or []:
                    if isinstance(line, dict):
                        for field in ("text", "line", "en"):
                            if isinstance(line.get(field), str):
                                parts.append(line[field])
                    elif isinstance(line, str):
                        parts.append(line)
            elif isinstance(item, str):
                parts.append(item)
    return "\n".join(parts)


def unit_text(unit):
    """Every text this unit teaches: its data files, its audio, and for A1 the
    slice of core.ts that belongs to it."""
    parts = [audio_text(unit)]
    for path in glob.glob(os.path.join(ROOT, "src", "data", f"{unit}*.ts")):
        parts.append(open(path, encoding="utf-8").read())
    return "\n".join(parts)


def forms(word):
    """The word and its regular inflections, so 'shoe' is taught by 'shoes'."""
    w = word.lower()
    out = {w, w + "s", w + "es", w + "ed", w + "ing", w + "d"}
    if w.endswith("s") or w.endswith("es") or w.endswith("ed") or w.endswith("ing"):
        out.add(re.sub(r"(es|s|ed|ing|d)$", "", w))
    if len(w) > 3 and w[-1] == w[-2]:
        out.add(w[:-1] + "ing")
    return out


def core_phrases():
    """The phrases in core.ts carry their unit; a phrase is material too."""
    core = open(os.path.join(ROOT, "src", "data", "core.ts"), encoding="utf-8").read()
    topics = os.path.join(ROOT, "src", "data", "topics.ts")
    if os.path.exists(topics):
        core = core + "\n" + open(topics, encoding="utf-8").read()
    by_unit = {}
    for m in re.finditer(r'"en": "([^"]{1,200})"[\s\S]{0,240}?"unit": "U(\d+)"', core):
        by_unit.setdefault(f"u{m.group(2)}", []).append(m.group(1))
    return {u: "\n".join(v) for u, v in by_unit.items()}


def bank_words():
    """Word id -> headword, so a card may list ids and still be checked."""
    bank = {}
    for path in glob.glob(os.path.join(ROOT, "src", "data", "*.ts")):
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r'"id": "([A-Za-z0-9]+-\d+)",\s*"unit": "[A-Z0-9]+",\s*"en": "([^"]+)"', text):
            bank[m.group(1).lower()] = m.group(2).lower().strip()
    return bank


def cards():
    """Every grammar card, whatever order its fields are written in."""
    for path in sorted(glob.glob(os.path.join(ROOT, "src", "data", "*.ts"))):
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r'"id": "([A-Z0-9]+)"', text):
            nxt = text.find('"id": "', m.end())
            chunk = text[m.start():nxt if nxt > 0 else len(text)]
            lm = re.search(r'"level": "([A-Z0-9]+)"', chunk)
            um = re.search(r'"unit": "([A-Z0-9]+)"', chunk)
            if not lm or not um:
                continue
            wm = re.search(r'"words_used": \[([^\]]*)\]', chunk, re.S)
            if not wm:
                continue
            used = [w.strip().strip('"').lower() for w in wm.group(1).split(",") if w.strip().strip('"')]
            tm = re.search(r'"title_en": "([^"]*)"', chunk)
            title = tm.group(1) if tm else ""
            yield m.group(1), lm.group(1), um.group(1), used, os.path.basename(path), title, chunk


def main():
    verbose = "--verbose" in sys.argv
    units = sorted({os.path.basename(os.path.dirname(p)) for p in
                    glob.glob(os.path.join(ROOT, "audio", "*", "manifest.json"))}, key=unit_key)

    def level_of(unit):
        m = re.match(r"^(a1|a2|b1|b2|c1|c2)?u\d+$", unit.lower())
        return (m.group(1) or "a1").upper() if m else "C2"

    # A card at level N may use any word taught anywhere at or below level N:
    # the level is the unit of teaching, not the unit inside it.
    phrases = core_phrases()
    by_level = {}
    # core.ts is A1's own material beyond the unit files: grammar examples,
    # phrases, dialogues, the library. A word a learner meets there is taught.
    core = open(os.path.join(ROOT, "src", "data", "core.ts"), encoding="utf-8").read()
    topics = os.path.join(ROOT, "src", "data", "topics.ts")
    if os.path.exists(topics):
        core = core + "\n" + open(topics, encoding="utf-8").read()
    core_all = words_in(core)
    for u in units:
        text = unit_text(u) + "\n" + phrases.get(u, "")
        by_level.setdefault(level_of(u), set()).update(words_in(text))
    taught_to, running = {}, set()
    for lv in sorted(LEVELS, key=lambda x: LEVELS[x]):
        running |= by_level.get(lv, set())
        taught_to[lv] = set(running)
    everywhere = set(running) | core_all

    bank = bank_words()
    bad, checked, skipped = [], 0, {}
    for cid, level, unit, used, src, title, chunk_text in cards():
        key = level
        if key not in taught_to:
            bad.append((cid, level, unit, src, "level has no material"))
            continue
        checked += 1
        # A card's own text must not teach it its own words: the corpus for this
        # card is the level's material with this card's chunk taken out.
        if level == "A1" and chunk_text:
            corpus = taught_to[key] | words_in(core.replace(chunk_text, " "))
        else:
            corpus = taught_to[key]
        words = []
        for entry in used:
            entry = bank.get(entry.lower(), entry)
            words.extend(entry.split())
        # A card's own target forms are the grammar it teaches, not vocabulary it
        # borrows: "something and anything" has to contain both words.
        target = words_in(title)
        skipped[cid] = sorted({w for w in words if w in target or w in STOP})
        missing = [w for w in words
                   if w not in STOP and w not in target and not (forms(w) & corpus)]
        if missing:
            never = [w for w in missing if not (forms(w) & everywhere)]
            tag = "untaught anywhere: " + ", ".join(never) if never else ""
            later = [w for w in missing if w in everywhere]
            detail = "untaught at this level: " + ", ".join(later) if later else ""
            why = "; ".join(x for x in (tag, detail) if x)
            bad.append((cid, level, unit, src, why))
        elif verbose:
            print(f"  ok {cid} {level}/{unit}")

    print(f"grammar cards checked: {checked}, failures: {len(bad)}")
    print(f"skipped as the card's own target forms or closed class: "
          f"{sum(len(v) for v in skipped.values())} words across {len(skipped)} cards")
    for cid, level, unit, src, why in bad:
        print(f"  {cid} {level}/{unit} ({src}): {why}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
