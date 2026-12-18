#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line may not contain a card's example sentence.

The rule: every target word still appears in a dialogue, but in a sentence
written for the dialogue, not in the sentence the card already teaches.

Why this is not the echo check: card_dialogue_echo_test compares whole lines for
equality, because its job is to keep a line's Arabic with its English. A line
that is the card's sentence plus one clause is not equal to it, so unit 19's
D271:3 and D272:13 both passed an equality check while reprinting the card word
for word. This check asks the other question: does the card's sentence appear
inside the line, however much is added around it.

A card's sentence counts only if it is long enough to be a sentence rather than a
phrase, so a two-word example cannot fail every line that shares a verb.

Units 1 to 18 are known to break this rule and are fixed in one pass elsewhere;
their counts are printed so that pass has its worklist. Unit 19 is the first unit
written to the rule, so from there it is enforced, and the unit list is derived
from the files on disk rather than typed. Naming units on the command line
overrides the default.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
MIN_WORDS = 4


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def main():
    FIRST_ENFORCED = 19
    named = set(int(a) for a in sys.argv[1:] if a.isdigit())
    strict = named if named else None
    total = 0
    strict_total = 0
    for path in sorted(glob.glob(os.path.join(DATA, 'c1u*dialogues.ts'))):
        m = re.search(r'c1u(\d+)dialogues\.ts$', os.path.basename(path))
        n = int(m.group(1))
        cpath = os.path.join(DATA, 'c1u%d.ts' % n)
        cards = arr(cpath, 'export const C1U%d = ' % n) or []
        dlg = arr(path, 'export const C1U%d_DIALOGUES = ' % n) or []
        srcs = []
        for c in cards:
            e = canon(c.get('ex_en'))
            if e and len(e.split()) >= MIN_WORDS:
                srcs.append((c['id'], e))
        hits = []
        for d in dlg:
            for i, line in enumerate(d['lines'], 1):
                le = canon(line.get('en'))
                for cid, e in srcs:
                    if e in le:
                        hits.append((d['id'], i, cid, line['en'][:70]))
        if hits:
            total += len(hits)
            if (strict is None and n >= FIRST_ENFORCED) or (strict and n in strict):
                strict_total += len(hits)
            enforced = (strict is None and n >= FIRST_ENFORCED) or bool(strict and n in strict)
            mark = 'FAIL' if enforced else 'known'
            print('%s c1u%d: %d line(s) contain a card example' % (mark, n, len(hits)))
            if enforced:
                for did, i, cid, txt in hits:
                    print('  %s:%d contains %s: %s' % (did, i, cid, txt))
    if strict_total:
        print('FAIL: %d line(s) in the units named on the command line reprint a card example' % strict_total)
        return 1
    print('dialogue_reuse_test: checked %d units, %d line(s) contain a card example' % (
        len(glob.glob(os.path.join(DATA, 'c1u*dialogues.ts'))), total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
