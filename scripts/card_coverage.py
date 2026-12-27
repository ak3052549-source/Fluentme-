#!/usr/bin/env python3
"""Where a unit's cards are met again, beyond the card's own example.

A card that appears nowhere in its unit except its own drill line is met once and
never again: no script uses it, no pattern box shows it, no other card's example
carries it. This counts those, per unit and across every shipped unit.

    python3 scripts/card_coverage.py            # every unit, summary + drill-only cards
    python3 scripts/card_coverage.py b2u34      # one unit, with where each card is met
"""
import json
import re
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
sys.path.insert(0, os.path.join(ROOT, 'tests'))

from word_forms import shows_en  # noqa: E402


def load_ts(path):
    text = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]


def maybe(path):
    return load_ts(path) if os.path.exists(path) else None


def exports(path):
    """Every top-level `export const X = <json>` in a data file, by name.

    The value is decoded from where it starts, not from the first `;` after the
    `=`. That was the old rule, and a semicolon inside a string ended the slice
    early: "We did not reverse the decision; we delayed it." truncated the card
    list of the unit it was written in, the decode failed, and every export after
    it was lost with it. A file that failed this way still produced a full set of
    other texts, so the coverage check passed with the pattern boxes unseen - and
    a check that reads nothing and passes is worse than no check at all.

    An export whose value is TypeScript rather than a literal (the unit object
    with its arrow functions) is skipped by the decoder and stepped over to its
    `;`, so the exports after it are still read.
    """
    out = {}
    if not os.path.exists(path):
        return out
    text = open(path, encoding='utf-8').read()
    dec = json.JSONDecoder()
    pos = 0
    while True:
        i = text.find('export const ', pos)
        if i < 0:
            return out
        j = text.find('=', i)
        if j < 0:
            return out
        name = text[i + len('export const '):j].strip()
        start = j + 1
        while start < len(text) and text[start] in ' \t\r\n':
            start += 1
        try:
            value, end = dec.raw_decode(text, start)
            out[name] = value
        except ValueError:
            end = text.find(';', j)
            if end < 0:
                return out
        pos = end + 1


def strings_in(path):
    """Every double-quoted string in a data file, whatever its key.

    The files are TypeScript and not all of them parse as JSON, so the coverage
    question - does this word appear anywhere else in the unit - is answered from
    the literals rather than from a parsed structure. Arabic literals cannot
    match an English headword, so nothing needs filtering by key.
    """
    if not os.path.exists(path):
        return []
    text = open(path, encoding='utf-8').read()
    return re.findall(r'"((?:[^"\\]|\\.)*)"', text)


def other_texts(unit):
    """Everything in the unit that could carry a card, with a label per source."""
    texts = []
    for suffix, label in (('grammar.ts', 'grammar'), ('dialogues.ts', 'script'),
                          ('exam.ts', 'exam')):
        for value in strings_in(os.path.join(DATA, unit + suffix)):
            texts.append((label, value))
    texts.extend(core_texts(unit))
    return texts


def pathmap_texts():
    """UNIT_TEXTS from src/pathmap.ts: which texts each unit carries, in order.

    The file is TypeScript with bare keys and single quotes, so it is read with a
    pattern rather than as JSON. A parse that quietly returned nothing is what let
    the A1 scripts sit unread while their cards were reported unmet.
    """
    path = os.path.join(ROOT, 'src', 'pathmap.ts')
    if not os.path.exists(path):
        return {}
    text = open(path, encoding='utf-8').read()
    i = text.find('export const UNIT_TEXTS')
    if i < 0:
        return {}
    out, depth = {}, 0
    for line in text[i:].splitlines():
        if depth == 0:
            if '{' in line:
                depth = 1
            continue
        m = re.match(r"\s*([A-Z0-9]+)\s*:\s*\[([^\]]*)\]", line)
        if m:
            out[m.group(1)] = re.findall(r"['\"]([A-Z]+\d+)['\"]", m.group(2))
        if '};' in line:
            break
    return out


def core_texts(unit):
    """The A1 units keep their scripts and grammar in one CORE object.

    Their dialogues carry a `unit` field, so only the ones this unit owns count:
    a word met in another unit's script is not met again in this one.
    """
    path = os.path.join(DATA, 'core.ts')
    if not os.path.exists(path) or not re.fullmatch(r'u\d+', unit):
        return []
    core = load_ts(path)
    label = 'U' + unit[1:]
    found = []
    # A1's dialogues carry no `unit` field of their own: which unit carries which
    # text is decided in src/pathmap.ts. Reading only the field credited none of
    # them, so every A1 card looked unmet when its script was sitting in CORE and
    # on the unit's path. The path is the authority for A1, as it is for the app.
    wanted = set(pathmap_texts().get(label, []))

    def walk(node):
        if isinstance(node, dict):
            if node.get('unit') == label or (wanted and node.get('id') in wanted):
                stack = [node]
                while stack:
                    cur = stack.pop()
                    if isinstance(cur, dict):
                        stack.extend(cur.values())
                    elif isinstance(cur, list):
                        stack.extend(cur)
                    elif isinstance(cur, str):
                        found.append(cur)
                return
            for value in node.values():
                walk(value)
        elif isinstance(node, list):
            for value in node:
                walk(value)

    walk(core)
    return [('script', text) for text in found]


def has_script(unit):
    """Does this unit have dialogue scripts at all?

    The rule below asks whether a card is met again outside its own drill, and the
    only homes it accepts are dialogue lines, pattern-box examples and grammar
    examples. A unit built without scripts therefore cannot meet a card anywhere,
    and counting its cards as "unmet" reports a shape, not a defect. A1 is built
    that way: nine units, no dialogues file, and 88 cards that read as unmet under
    a rule they were never built for. Those units are reported apart, by name and
    with their count, so nobody has to rediscover this from the number.
    """
    if os.path.exists(os.path.join(DATA, unit + 'dialogues.ts')):
        return True
    # A1 keeps its scripts in CORE and says which unit carries which in the
    # pathmap. A unit on a path with a text has a script, wherever the file lives.
    label = 'U' + unit[1:] if re.fullmatch(r'u\d+', unit) else unit
    return bool(pathmap_texts().get(label))


def homes(unit):
    """Only the three places a card is met in context, not the drill in disguise.

    The level's rule: a card is met again in the unit's dialogue lines, in its
    pattern-box examples, or in its grammar examples. An exam item and another
    card's example are the drill again in a different shape, so they do not count
    here. This is the one definition; `tests/card_context_test.py` imports it, so
    the worklist and the gate cannot measure different things.
    """
    out = []
    for label, text in other_texts(unit):
        if label.startswith('script') or label == 'grammar' or 'pattern' in label:
            out.append((label, text))
    for name, value in exports(os.path.join(DATA, unit + '.ts')).items():
        if isinstance(value, list) and value and isinstance(value[0], dict) and 'examples' in value[0]:
            for box in value:
                for ex in box.get('examples') or []:
                    out.append(('pattern box', ex.get('en', '')))
    return out


def coverage(unit):
    cards = load_ts(os.path.join(DATA, unit + '.ts'))
    texts = homes(unit)
    rows = []
    for card in cards:
        word = card['en']
        where = []
        for label, text in texts:
            if text and shows_en(text, word):
                where.append(label)
        rows.append({'id': card['id'], 'en': word, 'where': sorted(set(where))})
    return rows


def units():
    out = []
    for name in sorted(os.listdir(DATA)):
        if not name.endswith('.ts'):
            continue
        stem = name[:-3]
        if stem in ('index', 'core', 'topics', 'returning', 'drill', 'placementReading',
                    'placementItems'):
            continue
        # Since the split of 27 Dec a level is three files that are not units: its unit
        # list (unitsA2), its bank (levelA2) and the all-levels assembly a check reads
        # (indexAll). Named one by one, so a new unit file can never be skipped by
        # accident the way a pattern would allow.
        if stem in ('levelA2', 'levelB1', 'levelB2', 'levelC1', 'levelC2',
                    'unitsA2', 'unitsB1', 'unitsB2', 'unitsC1', 'unitsC2', 'indexAll'):
            continue
        # The five level modules (levelA2, levelB1, ...) are import tables, not
        # units: they hold the same lists the one-file index used to hold, and a
        # unit is still one unit's file. Skipped by name, not by pattern, so a
        # new unit file can never be skipped by accident.
        if stem in ('levelA2', 'levelB1', 'levelB2', 'levelC1', 'levelC2'):
            continue
        if stem.endswith('grammar') or stem.endswith('dialogues') or stem.endswith('exam'):
            continue
        out.append(stem)
    return out


def main(argv):
    if argv:
        for unit in argv:
            rows = coverage(unit)
            lonely = [r for r in rows if not r['where']]
            note = '' if has_script(unit) else ' (no dialogue script: counted apart)'
            print('%s: %d cards, %d with no other home%s'
                  % (unit, len(rows), len(lonely), note))
            for r in rows:
                print('  %-14s %-22s %s' % (r['id'], r['en'], ', '.join(r['where']) or 'ONLY ITS OWN DRILL'))
        return 0
    total = lonely_total = 0
    per, scriptless = [], []
    for unit in units():
        rows = coverage(unit)
        lonely = [r for r in rows if not r['where']]
        total += len(rows)
        if has_script(unit):
            lonely_total += len(lonely)
            per.append((unit, len(rows), lonely))
        else:
            scriptless.append((unit, len(rows), lonely))
    for unit, n, lonely in per:
        if lonely:
            print('%-8s %3d cards, %2d with no other home: %s'
                  % (unit, n, len(lonely), ', '.join(r['en'] for r in lonely)))
    print('\n%d units with a dialogue script, %d cards, %d meet the learner only in'
          ' their own drill' % (len(per), total, lonely_total))
    if scriptless:
        print('%d unit(s) have no dialogue script and are counted apart: %s'
              % (len(scriptless),
                 ', '.join('%s %d' % (u, len(l)) for u, n, l in scriptless)))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
