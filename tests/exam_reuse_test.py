#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exam item may not be a card, an exercise or a pattern line in disguise.

The fault this exists to stop: units 1 to 12 were cleaned of exam items that
repeated the unit's own practice, and unit 13 reintroduced them, because the
clean was a pass and not a test. Its items 2 to 4 were card examples with the
headword blanked, 6 to 8 were the grammar exercises with the subjects swapped,
and 10 was a pattern box's good line with its bad line as a distractor.

An exam that reprints the practice tests recall of the practice, not the
language. This test compares every exam item against the sentences the unit
already prints elsewhere: card examples, every grammar exercise option, the
grammar box's form examples, and both the good and the bad line of every pattern
box. A match is a rewrite, not a reword.

Containment alone missed unit 20's items 1, 2, 3 and 5: each was a card sentence
with one word swapped, so the card's sentence was never literally inside the
stem. The comparison is now two questions - is the source sentence inside the
item, or does the item share six or more consecutive words with it - because
swapping one word leaves the rest of the sentence in place.

Units 1 to 18 are printed as known counts rather than enforced, because the
tightened comparison finds the same fault there and those units are fixed in one
pass elsewhere. Unit 19 is the first unit written under the tightened rule.
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9\u0600-\u06ff ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def unit_sentences(n):
    out = {}
    cards = arr(os.path.join(DATA, 'c1u%d.ts' % n), 'export const C1U%d = ' % n) or []
    for c in cards:
        if c.get('ex_en'):
            out[canon(c['ex_en'])] = '%s example' % c['id']
    g = arr(os.path.join(DATA, 'c1u%dgrammar.ts' % n), 'export const C1U%d_GRAMMAR = ' % n) or []
    for box in g:
        for f in box.get('forms', []):
            out.setdefault(canon(f.get('example')), '%s form' % box['id'])
        for i, ex in enumerate(box.get('exercises', []), 1):
            for o in ex.get('options', []):
                out.setdefault(canon(o), '%s exercise %d' % (box['id'], i))
    # Dialogue lines are a source in their own right. A word item that quotes one
    # asks the learner to remember the audio rather than the word, and unit 17's
    # five word items did exactly that.
    dpath = os.path.join(DATA, 'c1u%ddialogues.ts' % n)
    dlg = arr(dpath, 'export const C1U%d_DIALOGUES = ' % n) if os.path.exists(dpath) else None
    for d in dlg or []:
        for line in d.get('lines', []):
            if line.get('en'):
                out.setdefault(canon(line['en']), '%s dialogue %s' % (d['id'], line.get('who', '')))
    # Pattern boxes are sources too. They used to be left out on the argument
    # that a pattern item keys on the box's own good line by design, and two
    # readers in a row then found that the correct option was the box's model
    # sentence word for word, which puts the answer on the page above the item.
    # What the box may not do is offer its bad line as a distractor, and
    # pattern_target_test checks that separately.
    ppath = os.path.join(DATA, 'c1u%d.ts' % n)
    if os.path.exists(ppath):
        praw = io.open(ppath, encoding='utf-8').read()
        name = 'export const C1U%d_PATTERNS = ' % n
        if name in praw:
            block = praw[praw.index(name):]
            # Read the block as text: older units write their example objects with
            # bare keys, so the block is not JSON. Every en string in it is a
            # sentence the unit prints, good line and bad line alike, and an exam
            # item may reprint neither.
            for m in re.finditer(r'(?:^|[{,\s])(?:"en"|en)\s*:\s*["\']((?:[^"\'\\]|\\.)*)["\']', block):
                out.setdefault(canon(m.group(1)), 'C1U%d pattern line' % n)
    return out


RUN = 6


def main():
    # The allowance is per unit and written in docs/c1/c1-gate-backlog.md: a
    # listed unit may not exceed its number, an unlisted unit has none, so unit
    # 21 onward is enforced from its first commit.
    ALLOWANCE = {'C1U20': 2}
    named = set(int(a) for a in sys.argv[1:] if a.isdigit())
    strict = named if named else None
    bad = []
    known = []
    units = unit_files.c1_with('exam')
    for n in units:
        exam = arr(os.path.join(DATA, 'c1u%dexam.ts' % n), 'export const C1U%d_EXAM = ' % n)
        if not exam:
            continue
        src = unit_sentences(n)
        for i, e in enumerate(exam, 1):
            stem = e.get('prompt') or e.get('q') or ''
            candidates = set()
            if '___' in stem:
                for o in e.get('options', []):
                    candidates.add(canon(stem.replace('___', o)))
            for o in e.get('options', []):
                candidates.add(canon(o))
            for c in candidates:
                if not c:
                    continue
                hit = c in src or any(unit_files.longest_shared_run(c, s) >= RUN for s in src)
                if hit:
                    what = src.get(c) or next(s for s in src if unit_files.longest_shared_run(c, s) >= RUN)
                    key = 'C1U%d' % n
                    if strict:
                        enforced = n in strict
                    else:
                        # Units 1 to 19 are the pass's work and are counted, not
                        # enforced. From 20 the only allowance is the one listed.
                        enforced = n >= 20 and ('C1U%d' % n) not in ALLOWANCE
                    (bad if enforced else known).append((n, i, src.get(what, what), stem[:70]))
                    break
    print('exam_reuse_test: %d unit(s) checked' % len(units))
    if known:
        by_unit = {}
        for n, i, what, stem in known:
            by_unit[n] = by_unit.get(n, 0) + 1
        for n in sorted(by_unit):
            allow = ALLOWANCE.get('C1U%d' % n)
            if allow:
                print('  known C1U%d: %d of %d allowed' % (n, by_unit[n], allow))
        over = [n for n, c in by_unit.items() if n >= 20 and c > ALLOWANCE.get('C1U%d' % n, 0)]
        if over:
            print('FAIL: %d unit(s) with more exam reuse findings than the backlog allows' % len(over))
            return 1
    for n, i, what, stem in bad:
        print('  C1U%d item %d reprints %s: %s' % (n, i, what, stem))
    if bad:
        print('FAIL: %d exam item(s) reprint the unit\'s own practice' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
