#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The placement bank's key sequence must not be a pattern.

Ahmed found that all twelve blocks of four answers ran A B C D, twelve times over
forty-eight items, while the totals looked balanced at 14/14/13/13. Aggregate
balance says nothing about local pattern: a learner who answers the first item and
notices the answer moves one place to the right scores full marks without reading.

So this asserts on the sequence, not the totals:
  no position repeats more than twice in a row;
  no four consecutive items follow a fixed cycle (a constant step round ABCD).

Run: python3 tests/placement_key_test.py [path-to-bank.md]
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANK = os.path.join(ROOT, 'docs/placement/placement-bank-v1.md')
READING = os.path.join(ROOT, 'src/data/placementReading.ts')


def read_bank(path):
    text = open(path, encoding='utf-8').read()
    lines = text.split('\n')
    keys, options = [], []
    for i, line in enumerate(lines):
        m = re.match(r'^A\. (.+) · B\. (.+) · C\. (.+) · D\. (.+)$', line)
        if m and i + 1 < len(lines) and lines[i + 1].startswith('Key: '):
            options.append([g.strip() for g in m.groups()])
            keys.append(lines[i + 1].split(': ')[1].strip())
    return keys, options


def read_reading_keys(path=READING):
    """Reading items live in the app's own nine passages, not in the bank doc.

    The doc holds vocabulary, grammar and listening; reading is placementReading.ts,
    so the sequence this test asserts on is the bank followed by the app's scored
    reading items. The three reserve passages are not scored and are skipped.
    """
    src = open(path, encoding='utf-8').read()
    RESERVE = {'R3', 'R6', 'R9'}
    keys, options = [], []
    for block in re.split(r'\n    \{\n        id: "', src)[1:]:
        pid = block.split('"')[0]
        if pid in RESERVE:
            continue
        for m in re.finditer(r'options: \[([^\]]+)\],\s*answer: (\d)', block):
            opts = [o.strip().strip('"') for o in re.split(r'",\s*"', m.group(1))]
            options.append(opts)
            keys.append('ABCD'[int(m.group(2))])
    return keys, options


def check_section(name, keys, options):
    """Pattern checks on one section's sequence.

    Sections are checked separately, not end to end: the bank and the reading file
    are different sources, and the seam between them is not a sequence a learner
    ever sees (the run-time shuffle reorders every item anyway).
    """
    bad = []
    bad_runs = [i for i in range(len(keys) - 2) if keys[i] == keys[i + 1] == keys[i + 2]]
    step = {'A': 0, 'B': 1, 'C': 2, 'D': 3}
    bad_cycles = []
    for i in range(len(keys) - 3):
        d = [(step[keys[i + k + 1]] - step[keys[i + k]]) % 4 for k in range(3)]
        if d[0] == d[1] == d[2]:
            bad_cycles.append(i)
    dupes = [i for i, opts in enumerate(options) if len(set(o.lower() for o in opts)) != 4]
    print('%s: %d items, counts %s' % (name, len(keys), {c: keys.count(c) for c in 'ABCD'}))
    print('  sequence: %s' % ''.join(keys))
    for i in bad_runs:
        bad.append('  FAIL %s run of three at item %d: %s' % (name, i + 1, ''.join(keys[i:i + 3])))
    for i in bad_cycles:
        bad.append('  FAIL %s fixed cycle at item %d: %s' % (name, i + 1, ''.join(keys[i:i + 4])))
    for i in dupes:
        bad.append('  FAIL %s repeated option text at item %d: %s' % (name, i + 1, options[i]))
    for line in bad:
        print(line)
    return bad


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else BANK
    keys, options = read_bank(path)
    rkeys, ropts = read_reading_keys()
    print('reading items read from placementReading.ts: %d' % len(rkeys))
    assert len(rkeys) >= 12, 'expected at least 12 reading items in placementReading.ts, found %d' % len(rkeys)
    assert len(keys) + len(rkeys) >= 48, ('expected at least 48 keyed items, found %d'
                                         % (len(keys) + len(rkeys)))
    bad = []
    bad += check_section('bank (vocabulary, grammar, listening)', keys, options)
    bad += check_section('reading', rkeys, ropts)
    if bad:
        print('FAIL: the key sequence or an option set is a pattern')
        return 1
    print('PASS: no position repeats more than twice, no four items follow a fixed cycle, '
          'and every item has four distinct options.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
