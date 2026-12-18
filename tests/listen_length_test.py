#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A key that is visibly the longest option can be picked without the work.

The fault this exists for: 84 of B2's 120 exam listening items had the key as the
longest option, 67 of them by five characters or more, so a learner who always
picks the longest option scores about seventy per cent on the listening section
without hearing a word. No single item was wrong; the section stopped testing
listening.

The same trick works on the other two sections, and the third read found it there:
27 of the 80 grammar items had the key clearly longest, one by 28 characters,
because a paraphrase of a sentence is naturally longer than the wrong readings
written against it. So the rule covers grammar and pattern items too, and every
distractor has to be a substantial wrong reading rather than a short one.

The rule is about shape, not padding. A distractor should be as substantial as
the key and still wrong, which usually means it is a real claim about the audio
that the audio does not make. Lengthening a distractor with filler satisfies this
test and teaches nothing, so this count is the floor, not the goal.

A key shorter than MIN_KEY is exempt: "A nurse." cannot be padded into a fair
comparison, and a five character gap between two short options is noise.

Run: python3 tests/listen_length_test.py [--list]
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
MARGIN = 5
MIN_KEY = 20


def exam_items():
    out = []
    for name in sorted(os.listdir(DATA)):
        m = re.fullmatch(r'([a-z0-9]+)exam\.ts', name)
        if not m:
            continue
        text = open(os.path.join(DATA, name), encoding='utf-8').read()
        arr = json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]
        for i, item in enumerate(arr, 1):
            if item.get('kind') in ('listen', 'grammar', 'pattern'):
                out.append((m.group(1), i, item))
    return out


def main():
    listed = '--list' in sys.argv
    flagged, total = [], 0
    for unit, n, item in exam_items():
        opts = item.get('options') or []
        key = item.get('answer')
        if not isinstance(key, int) or key >= len(opts):
            continue
        total += 1
        key_len = len(opts[key])
        longest_other = max(len(o) for i, o in enumerate(opts) if i != key)
        if key_len >= MIN_KEY and key_len - longest_other >= MARGIN:
            flagged.append((key_len - longest_other, unit, n, item.get('prompt') or item.get('q'), opts[key],
                            [o for i, o in enumerate(opts) if i != key]))
    flagged.sort(reverse=True)
    for gap, unit, n, prompt, key_text, others in flagged:
        if listed:
            print('FAIL %s item %d: key is %d characters longer: %r | %r'
                  % (unit, n, gap, key_text, others))
        else:
            print('FAIL %s item %d: key longer than every distractor by %d characters (%r)'
                  % (unit, n, gap, prompt))
    if flagged:
        print('listen_length_test: %d of %d exam items have the key as the '
              'clear longest option' % (len(flagged), total))
        return 1
    print('listen_length_test: %d exam items (listening, grammar, pattern), no key is '
          'the clear longest option' % total)
    return 0


if __name__ == '__main__':
    sys.exit(main())
