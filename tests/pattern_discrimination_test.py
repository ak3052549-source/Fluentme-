#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A pattern item must discriminate at the phrasal verb, not after it.

The sixth read found u36 item 9 where all four options carry step up and differ only in
the words that follow: "step up and take charge", "step up and count", "step up and
charge", "step up and account". The item passes pattern_target_test because the target
is in every option, and it tests nothing about the phrasal verb.

The rule: in a pattern item, the options must differ inside the target's own neighbourhood,
one word either side of where the target appears. Pronoun-placement items pass, because
"lay them out" and "lay out them" differ there. Items that differ only further away fail.

    python3 tests/pattern_discrimination_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def window(text, target):
    words = re.findall(r"[A-Za-z']+", (text or '').lower())
    t = re.findall(r"[A-Za-z']+", target.lower())
    for i in range(len(words) - len(t) + 1):
        if words[i:i+len(t)] == t:
            lo, hi = max(0, i - 1), min(len(words), i + len(t) + 1)
            return tuple(words[lo:hi])
    return ()


def main():
    bad = []
    # Every level, from the tree: this read b2u*exam.ts until 23 December 2026, so
    # every C1 and C2 pattern item was unasked. The unit list comes from unit_files,
    # which derives it from the file names, so a level added tomorrow is read without
    # this check being edited.
    units = U.paths('exam')
    for key, path in units:
        unit = key.upper()
        for i, it in enumerate(U.load(path), 1):
            if it.get('kind') != 'pattern' or not it.get('target'):
                continue
            wins = {window(o, it['target']) for o in it['options']}
            if any(not w for w in wins):
                continue
            if len(wins) == 1:
                bad.append((unit, i, it['target'], list(wins)[0]))
    if bad:
        print('pattern_discrimination_test: %d item(s) test nothing at their own target, '
              'over %d exam file(s)' % (len(bad), len(units)))
        for unit, i, target, w in bad[:20]:
            print('  %s item %d: every option has %s with the same words around it: %s'
                  % (unit, i, target, ' '.join(w)))
        return 1
    print('pattern_discrimination_test: every pattern item in %d exam file(s) differs at '
          'its own target' % len(units))
    return 0


if __name__ == '__main__':
    sys.exit(main())
