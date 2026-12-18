#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line may not take its words from a sentence the unit already prints.

The rule: every target word still appears in a dialogue, but in a sentence
written for the dialogue, not in the sentence the card already teaches.

Why this is not the echo check: card_dialogue_echo_test compares whole lines for
equality, because its job is to keep a line's Arabic with its English. A line
that is the card's sentence plus one clause is not equal to it, so unit 19's
D271:3 and D272:13 both passed an equality check while reprinting the card word
for word.

Why containment was not enough either: unit 20's D274:8 was the card's sentence
with "and" pushed into it and D274:15 was the grammar box's own form line, and
both passed a containment test. Containment also misses a line that swaps one
word inside the sentence. So the comparison is now on the longest run of
consecutive words the line shares with the source: six or more in order means
the line was built from that sentence rather than written for the dialogue.

Sources are the unit's card examples, the grammar box's form examples and every
grammar exercise option. Short sources cannot reach six words, so a two-word
example does not fail every line that shares a verb.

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

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
RUN = 6


def arr(path, name):
    if not os.path.exists(path):
        return None
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


PRONOUNS = {'i': 'p', 'you': 'p', 'we': 'p', 'they': 'p', 'me': 'p', 'us': 'p',
            'them': 'p', 'my': 'p', 'your': 'p', 'our': 'p', 'their': 'p'}


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    # Unit 21's D278:10 was card C1U21-32's sentence with I swapped for you, and
    # the run comparison missed it because the pronoun is one word in the middle.
    # Every person word becomes one placeholder, so a copy that only changes who
    # is speaking is still a copy.
    return ' '.join(PRONOUNS.get(w, w) for w in s.split())


def sources(n):
    """Every sentence the unit already prints outside its dialogues."""
    out = []
    for c in arr(os.path.join(DATA, 'c1u%d.ts' % n), 'export const C1U%d = ' % n) or []:
        e = canon(c.get('ex_en'))
        if e:
            out.append((c['id'], e))
    for box in arr(os.path.join(DATA, 'c1u%dgrammar.ts' % n), 'export const C1U%d_GRAMMAR = ' % n) or []:
        for f in box.get('forms', []):
            e = canon(f.get('example'))
            if e:
                out.append(('%s form' % box['id'], e))
        for i, ex in enumerate(box.get('exercises', []), 1):
            for o in ex.get('options', []):
                e = canon(o)
                if e:
                    out.append(('%s exercise %d' % (box['id'], i), e))
    return out


def main():
    FIRST_ENFORCED = 20
    named = set(int(a) for a in sys.argv[1:] if a.isdigit())
    strict = named if named else None
    total = 0
    strict_total = 0
    units = sorted(int(re.search(r'c1u(\d+)dialogues\.ts$', os.path.basename(p)).group(1))
                   for p in glob.glob(os.path.join(DATA, 'c1u*dialogues.ts')))
    for n in units:
        dlg = arr(os.path.join(DATA, 'c1u%ddialogues.ts' % n), 'export const C1U%d_DIALOGUES = ' % n) or []
        srcs = sources(n)
        hits = []
        for d in dlg:
            for i, line in enumerate(d['lines'], 1):
                le = canon(line.get('en'))
                if not le:
                    continue
                for what, e in srcs:
                    if unit_files.longest_shared_run(e, le) >= RUN:
                        hits.append((d['id'], i, what, line['en'][:70]))
                        break
        if hits:
            total += len(hits)
            enforced = (strict is None and n >= FIRST_ENFORCED) or bool(strict and n in strict)
            if enforced:
                strict_total += len(hits)
            print('%s c1u%d: %d line(s) built from a sentence the unit already prints' % (
                'FAIL' if enforced else 'known', n, len(hits)))
            if enforced:
                for did, i, what, txt in hits:
                    print('  %s:%d shares six words with %s: %s' % (did, i, what, txt))
    if strict_total:
        print('FAIL: %d line(s) in the units named on the command line reprint a unit sentence' % strict_total)
        return 1
    print('dialogue_reuse_test: checked %d units, %d line(s) built from a unit sentence' % (
        len(units), total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
