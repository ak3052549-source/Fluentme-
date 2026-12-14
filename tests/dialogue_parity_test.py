#!/usr/bin/env python3
"""Every dialogue is cast by line parity.

The clips are recorded per line and the voice is chosen by position, line one in
the A voice, line two in B, and so on. So a dialogue that says B twice in a row
does not read as a mistake on the page, it reads as one person answering herself
in the audio, with the highlight on the wrong line. That is a fault a proofread
cannot see, which is why it is a test.

The rules:
  every dialogue has at least two lines
  line i is spoken by A when i is even and by B when i is odd
  every speaker is A or B and nothing else

Run with --selftest to prove the checker can fail: it plants a doubled speaker
and a dialogue that opens on B and requires both to be caught.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def dialogues(path):
    text = open(path, encoding='utf-8').read()
    m = re.search(r'export const \w+ = (\[.*\]);', text, re.S)
    if not m:
        return []
    return json.loads(m.group(1))


def check(data, label):
    problems = []
    for d in data:
        lines = d.get('lines') or []
        did = d.get('id', '?')
        if len(lines) < 2:
            problems.append('%s %s: fewer than two lines' % (label, did))
        for i, line in enumerate(lines):
            want = 'A' if i % 2 == 0 else 'B'
            who = line.get('who')
            if who != want:
                problems.append('%s %s line %d: %s where parity wants %s: %s'
                                % (label, did, i + 1, who, want, (line.get('en') or '')[:40]))
            if who not in ('A', 'B'):
                problems.append('%s %s line %d: speaker %r is neither A nor B' % (label, did, i + 1, who))
    return problems


def selftest():
    good = [{'id': 'T1', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'A', 'en': 'z'}]}]
    doubled = [{'id': 'T2', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'B', 'en': 'z'}]}]
    opens_on_b = [{'id': 'T3', 'lines': [{'who': 'B', 'en': 'x'}, {'who': 'A', 'en': 'y'}]}]
    assert check(good, 'selftest') == [], 'the checker flags a dialogue that is fine'
    assert check(doubled, 'selftest'), 'the checker missed a doubled speaker'
    assert check(opens_on_b, 'selftest'), 'the checker missed a dialogue that opens on B'
    print('selftest: the checker catches a doubled speaker and a dialogue that opens on B')


def main():
    selftest()
    files = sorted(glob.glob(os.path.join(DATA, '*dialogues.ts')))
    total_lines = 0
    total_problems = []
    for path in files:
        label = os.path.basename(path).replace('dialogues.ts', '')
        data = dialogues(path)
        lines = sum(len(d.get('lines') or []) for d in data)
        total_lines += lines
        problems = check(data, label)
        total_problems += problems
        print('%-6s %d dialogues %3d lines %s' % (label, len(data), lines, 'ok' if not problems else 'FAIL'))
        for p in problems[:8]:
            print('   ', p)
    print('total %d lines in %d files' % (total_lines, len(files)))
    if total_problems:
        print('FAILED: %d problems' % len(total_problems))
        return 1
    print('parity: every line is on its own turn')
    return 0


if __name__ == '__main__':
    sys.exit(main())
