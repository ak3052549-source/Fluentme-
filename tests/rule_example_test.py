#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A box's rule must agree with the lines printed under it.

The reader found three faults of one shape on units 5 and 6: a rule, or the note
under a bad line, that does not survive being read against the box's own examples.
C1G5 printed the conditional-inversion formula with the participle before the
subject, over an example that has the subject first; C1U5-P1 said cut back on takes
no passive while the box was about to teach the passive; C1U6-P1 limited the
subject to the plan or the budget while its own third example is an imperative.

What a machine can hold here is the narrow part: every English sentence a rule
prints is a sentence the box prints, and no rule prints a line the box marks wrong.
The wider question - does the Arabic claim match what the examples do - is the
reader's, and this test does not pretend to answer it.

A rule may quote the opening of a longer example (C1G1 quotes "Not only did she
dispute the figure." where the example runs on to ", but she also produced the
invoice"), and a template with placeholders (B2G30's "One side wants X, whereas
the other wants Y.") is not a sentence at all.

grammar_rule_example_test.py already holds four comparisons inside a grammar box -
forms, the joined example, the correction, and the surface form the pattern names.
This test is the one that reaches both box kinds and asks a different question: is
each sentence the rule prints a sentence the box prints.

Run: python3 tests/rule_example_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SENT = re.compile(r"[A-Z][A-Za-z0-9'’, \-]{10,}\.")
PLACEHOLDER = re.compile(r'(?<![A-Za-z])[XYN](?![A-Za-z])')


def norm(s):
    return re.sub(r'[^a-z0-9 ]', '', re.sub(r'\s+', ' ', s.strip().lower())).strip()


def boxes():
    for path in sorted(glob.glob(os.path.join(ROOT, 'src/data/*u*.ts'))):
        text = open(path, encoding='utf-8').read()
        for m in re.finditer(r'export const ([A-Z0-9_]+) = ', text):
            name = m.group(1)
            if not (name.endswith('_PATTERNS') or name.endswith('_GRAMMAR')):
                continue
            try:
                arr, _ = json.JSONDecoder().raw_decode(text[m.end():])
            except ValueError:
                continue
            if isinstance(arr, dict):
                arr = [arr]
            for box in arr:
                if isinstance(box, dict) and ('examples' in box or 'forms' in box):
                    yield os.path.basename(path), box


def examples(box):
    ok, bad = [], []
    for e in box.get('examples') or []:
        if isinstance(e, str):
            ok.append(e)
        elif isinstance(e, dict):
            (ok if e.get('ok') else bad).append(e.get('en', ''))
    for f in box.get('forms') or []:
        if isinstance(f, dict) and f.get('example'):
            ok.append(f['example'])
    if isinstance(box.get('example'), str):
        ok.append(box['example'])
    return [e for e in ok if e], [e for e in bad if e]


NEGATED = re.compile(r'(ولا|لا|وليس|ليس)\s*(نقول|يقال|تستعمل|نستعمل|تُستعمل)[^.]{0,12}$')


def quoted_in_rule(box):
    """The sentences a rule prints, minus templates and the wrong forms it shows."""
    out = []
    for key in ('rule_ar', 'when_ar'):
        text = str(box.get(key, ''))
        for m in SENT.finditer(text):
            s = m.group(0)
            if PLACEHOLDER.search(s):
                continue
            if NEGATED.search(text[max(0, m.start() - 24):m.start()]):
                continue  # a wrong form the rule shows on purpose, not an example
            out.append(s)
    return out


def main():
    misses, quotes_bad = [], []
    count = 0
    for path, box in boxes():
        count += 1
        ok, bad = examples(box)
        okn = [norm(e) for e in ok]
        for s in quoted_in_rule(box):
            n = norm(s)
            if not n:
                continue
            if not any(o == n or o.startswith(n) for o in okn):
                misses.append((path, box.get('id'), s))
        rulen = norm(' '.join(str(box.get(k, '')) for k in ('rule_ar', 'when_ar')))
        for b in bad:
            nb = norm(b)
            if len(nb.split()) >= 6 and nb in rulen:
                quotes_bad.append((path, box.get('id'), b))
    print('rule-example pass: %d boxes, %d sentence(s) the box does not print, '
          '%d rule(s) printing a line the box marks wrong' % (count, len(misses), len(quotes_bad)))
    for path, bid, s in misses:
        print('  %s %s: the rule prints a sentence the box does not: %s' % (path, bid, s))
    for path, bid, s in quotes_bad:
        print('  %s %s: the rule prints a line the box marks wrong: %s' % (path, bid, s))
    if misses or quotes_bad:
        print('FAIL: %d fault(s)' % (len(misses) + len(quotes_bad)))
        return 1
    print('PASS: every sentence a rule prints is one the box prints, and no rule prints a wrong line')
    return 0


if __name__ == '__main__':
    sys.exit(main())
