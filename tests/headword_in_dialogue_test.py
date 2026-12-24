#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A term the card teaches has to be spoken in the unit's own dialogue.

The third read found 22 of these: the card taught معاش and the dialogue said
والمبلغ الشهري الذي أدفعه لأمي, the card taught جوقة and the line said الكورال. The
learner met the word on the card and never met it in the story, which is the one
place it was meant to be met in use. This is not the same fault as
term_consistency_test, which catches two words for one term: here there is only one
word and it is absent.

The list is docs/b2/headwords-in-dialogue.tsv, one row per term, and a unit that
teaches a term adds its row. The check reads the word from the row and looks for it
in the Arabic of that unit's dialogues, diacritics stripped, so inflection and the
article do not matter.

A note on what this does not claim: 645 of the level's 1,393 cards have a gloss that
does not appear verbatim in their unit's dialogue, and most of those are legitimate
paraphrase, because a translation cannot always reuse the gloss's own form. The list
is the terms, not every card.

    python3 tests/headword_in_dialogue_test.py
    python3 tests/headword_in_dialogue_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
TSV = os.path.join(ROOT, 'docs', 'b2', 'headwords-in-dialogue.tsv')
DIAC = re.compile('[\u064B-\u0652\u0670]')


def norm(x):
    return DIAC.sub('', x)


def rows():
    out = []
    for line in io.open(TSV, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3 and parts[0] != 'unit':
            out.append(parts[:3])
    return out


PREFIX = ('وال', 'بال', 'فال', 'كال', 'ال', 'و', 'ف', 'ب', 'ل', 'ك')


def bare(tok):
    for pre in PREFIX:
        if tok.startswith(pre) and len(tok) > len(pre) + 1:
            return tok[len(pre):]
    return tok


def dialogue_path(unit):
    """The unit's dialogue file, whatever its level. This used to be written for B2 alone,
    so a term from any other level had nowhere to be looked for and the list could only ever
    describe B2."""
    m = re.match(r'^([A-C][12])U(\d+)$', unit.upper())
    if not m:
        return None
    return os.path.join(DATA, '%su%sdialogues.ts' % (m.group(1).lower(), m.group(2)))


def dialogues_in(path, name=None):
    """The dialogue arrays a file holds: the first array export, or every *_DIALOGUES export."""
    if not os.path.exists(path):
        return []
    s = io.open(path, encoding='utf-8').read()
    out = []
    for m in re.finditer(r'export const ([A-Za-z0-9_]+)[^=]*=\s*\[', s):
        if name and m.group(1) != name:
            continue
        try:
            arr = json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]
        except ValueError:
            continue
        if any(isinstance(d, dict) and d.get('lines') for d in arr):
            out.extend(arr)
    return out


def core_dialogues():
    """A1's dialogues are one list in core.ts, mapped to units by pathmap's UNIT_TEXTS, so a
    unit has no dialogue file of its own to find."""
    core = os.path.join(DATA, 'core.ts')
    if not os.path.exists(core):
        return {}
    s = io.open(core, encoding='utf-8').read()
    m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\{', s)
    if not m:
        return {}
    try:
        obj = json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]
    except ValueError:
        return {}
    return {d['id']: d for d in obj.get('dialogues') or [] if d.get('lines')}


def unit_texts():
    """pathmap's UNIT_TEXTS: the dialogue ids each unit carries, whatever the level."""
    path = os.path.join(ROOT, 'src', 'pathmap.ts')
    s = io.open(path, encoding='utf-8').read()
    i = s.find('UNIT_TEXTS')
    if i < 0:
        return {}
    out = {}
    for m in re.finditer(r"(\w+):\s*\[([^\]]*)\]", s[i:]):
        out[m.group(1)] = re.findall(r"'(D\d+)'", m.group(2))
    return out


def words_of(dialogues):
    words = set()
    for d in dialogues:
        for l in d.get('lines') or []:
            for t in re.findall('[\u0621-\u064A]+', norm(l.get('ar') or '')):
                words.add(t)
                words.add(bare(t))
    return words


def dialogue_text(unit):
    path = dialogue_path(unit)
    found = []
    if path:
        found.extend(dialogues_in(path))
        # A2 and B1 keep their dialogues in the unit's own files rather than a dialogues file.
        stem = os.path.splitext(path)[0].replace('dialogues', '')
        found.extend(dialogues_in(stem + '.ts'))
        found.extend(dialogues_in(stem + 'grammar.ts'))
    if not found:
        # A1 has no per-unit dialogue files at all: its dialogues are one list in core.ts,
        # and pathmap's UNIT_TEXTS says which of them each unit carries.
        core = core_dialogues()
        ids = unit_texts().get(unit[2:], [])   # A1U8 -> U8
        found = [core[i] for i in ids if i in core]
    if not found:
        return None
    return words_of(found)


def glosses(level, n):
    """The Arabic meanings for a unit, keyed by card id. Most cards carry their English in the
    unit file and their meaning in src/data/lang/ar, so a scan that read only the card would see
    a gloss for B2U1 and nothing for the other 39 units."""
    path = os.path.join(DATA, 'lang', 'ar', '%su%d.ts' % (level.lower(), n))
    if not os.path.exists(path):
        return {}
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\{', s)
    if not m:
        return {}
    try:
        return json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]
    except ValueError:
        return {}


def cards_of(level):
    """Every card of the level, from the files the app builds it from. A1 keeps its words in
    u1.ts to u9.ts and its unit objects in core.ts."""
    out = []
    if level == 'A1':
        for n in range(1, 10):
            path = os.path.join(DATA, 'u%d.ts' % n)
            if not os.path.exists(path):
                continue
            s = io.open(path, encoding='utf-8').read()
            m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\[', s)
            gl = glosses('A1', n)
            for c in json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]:
                c.setdefault('ar', gl.get(c.get('id')))
                out.append(('A1U%d' % n, c))
        return out
    for n in range(1, 41):
        path = os.path.join(DATA, '%su%d.ts' % (level.lower(), n))
        if not os.path.exists(path):
            continue
        s = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\[', s)
        gl = glosses(level, n)
        for c in json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]:
            if not c.get('ar'):
                c['ar'] = gl.get(c.get('id'))
            out.append(('%sU%d' % (level, n), c))
    return out


def scan(level):
    """Every card of a level whose gloss is not spoken in its unit's dialogue.

    This is not a fault list: a translation cannot always reuse the gloss's own form, and 645
    of B2's 1,393 cards are absent this way while only 20 are terms the unit was meant to
    speak. The scan is how the term list for a level gets built - by reading the candidates
    and keeping the ones that are terms rather than paraphrase."""
    units = sorted({u for u, _ in cards_of(level)})
    have = [u for u in units if dialogue_text(u) is not None]
    if not have:
        print('scan %s: none of its %d units has dialogues this check can find (a '
              '%su<N>dialogues.ts, a *_DIALOGUES export in the unit or grammar file, or, for A1, '
              'the core.ts list that pathmap maps to the unit), so a card-by-card scan would '
              'report every card as missing and mean nothing.'
              % (level, len(units), level.lower()))
        return 0
    cache = {}
    missing = []
    total = 0
    for unit, card in cards_of(level):
        ar = str(card.get('ar') or '')
        if not ar.strip():
            continue
        total += 1
        if unit not in cache:
            cache[unit] = dialogue_text(unit)
        words = cache[unit]
        if words is None:
            missing.append((unit, card.get('id'), ar, 'no dialogue file'))
            continue
        ok = all(any(w.startswith(bare(t)) for w in words) for t in norm(ar).split())
        if not ok:
            missing.append((unit, card.get('id'), ar, ''))
    nodlg = [x for x in missing if x[3]]
    real = [x for x in missing if not x[3]]
    print('scan %s: %d cards, %d whose gloss is not spoken in their unit\'s dialogue, and %d in '
          'the %d unit(s) with no dialogue file to look in'
          % (level, total, len(real), len(nodlg), len(units) - len(have)))
    for unit, cid, ar, why in missing[:40]:
        print('  %s %s %s %s' % (unit, cid, ar, why))
    if len(missing) > 40:
        print('  ... and %d more' % (len(missing) - 40))
    return 0


def main():
    listing = '--list' in sys.argv
    if '--scan' in sys.argv:
        return scan(sys.argv[sys.argv.index('--scan') + 1])
    cache = {}
    fails = []
    for unit, card, word in rows():
        if unit not in cache:
            cache[unit] = dialogue_text(unit)
        if cache[unit] is None:
            fails.append((unit, card, word + ' (the unit has no dialogue file to look in)'))
            continue
        ok = all(any(w.startswith(bare(t)) for w in cache[unit])
                 for t in norm(word).split())
        if listing:
            print('%s %s %s %s' % ('ok ' if ok else 'FAIL', unit, card, word))
        if not ok:
            fails.append((unit, card, word))
    if fails:
        print('headword_in_dialogue_test: %d term(s) never spoken in their unit'
              % len(fails))
        for unit, card, word in fails:
            print('  %s %s: %s is not in the unit\'s dialogue' % (unit, card, word))
        return 1
    print('headword_in_dialogue_test: %d listed term(s), every one spoken in its unit'
          % len(rows()))
    return 0


if __name__ == '__main__':
    sys.exit(main())
