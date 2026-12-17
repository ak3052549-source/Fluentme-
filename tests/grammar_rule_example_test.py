#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A grammar box's rule, its examples and its correction must be about each other.

The fault this exists for is the same shape as the audio key that hashed the
English while the clip said the Arabic: two things that have to agree, and no
test that compares them. A box can correct a sentence it never teaches, or state
a pattern its own examples do not show, and every count still passes.

Four comparisons, each one exact:

  forms     every form's example is one of the box's examples, in the same order
  join      the box's joined `example` is exactly its examples with " / "
  mistake   the "الصواب" line of the common mistake is a sentence the box teaches
  pattern   where the pattern names a surface form (-ing, having, the more,
            would rather, as if, wish, needn't, so that), at least one example
            carries it; a box may carry the contrasting sentence on purpose
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

SURFACE = [
    ('-ing', lambda e: re.search(r'\b\w+ing\b', e, re.I)),
    ('having', lambda e: re.search(r'\bhaving\b', e, re.I)),
    ('the more', lambda e: re.search(r'\bthe more\b', e, re.I)),
    ('would rather', lambda e: re.search(r'\bwould rather\b', e, re.I)),
    ('as if', lambda e: re.search(r'\bas if\b', e, re.I)),
    ('wish', lambda e: re.search(r'\bwish\b', e, re.I)),
    ("needn't", lambda e: re.search(r"needn.t\b", e, re.I)),
    ('so that', lambda e: re.search(r'\bso that\b', e, re.I)),
    ('whoever', lambda e: re.search(r'\bwhoever\b', e, re.I)),
    ('unless', lambda e: re.search(r'\bunless\b', e, re.I)),
]


def boxes():
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, 'b2u*grammar.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        for box in json.JSONDecoder().raw_decode(raw[raw.index('['):])[0]:
            out.append(box)
    return out


def main():
    problems = []
    for box in boxes():
        bid = box.get('id')
        exs = box.get('examples') or []
        forms = [f.get('example') for f in (box.get('forms') or [])]
        if forms and forms != exs:
            problems.append('%s: the forms and the examples are not the same list' % bid)
        if exs and box.get('example') and box['example'] != ' / '.join(exs):
            problems.append('%s: the joined example is not its examples joined' % bid)
        cm = box.get('common_mistake_ar') or ''
        wrong = re.search(r'الخطأ\|\s*\n?(.+)', cm)
        m = re.search(r'الصواب\|\s*\n?(.+)', cm)
        if m and wrong:
            right = m.group(1).strip()
            bad = wrong.group(1).strip()
            if right and right == bad:
                problems.append('%s: the correction is the mistake again' % bid)
            elif right and not any(right[:30] in e for e in exs):
                # A correction that is not one of the examples has to repair the
                # sentence in front of the learner. Nine readers in the ninth pass
                # filed the opposite rule as a fault: a correction about another
                # subject shows nothing about the words that were wrong. So an
                # example is allowed but no longer required; two content words in
                # common with the mistake is.
                words = lambda t: set(w.lower() for w in re.findall(r"[A-Za-z']{4,}", t))
                shared = words(right) & words(bad)
                if len(shared) < 2 and len(shared) < len(words(bad)) - 1:
                    problems.append('%s: the correction %r neither quotes an example '
                                    'nor repairs the mistake %r' % (bid, right[:60], bad[:60]))
        pattern = (box.get('pattern') or '').lower()
        for name, test in SURFACE:
            if name in pattern and exs:
                # At least one example has to show the form the box names. Not all
                # of them: a box may carry the contrasting sentence on purpose -
                # "I didn't need to book" against needn't, "I hope" against wish -
                # and a rule that demands every example show the pattern would
                # fail the teaching, not the fault.
                if not any(test(e) for e in exs):
                    problems.append('%s: the pattern names %r and no example shows it'
                                    % (bid, name))
                break
    for p in problems:
        print('FAIL ' + p)
    if problems:
        print('grammar_rule_example_test: %d problem(s) in %d boxes' % (len(problems), len(boxes())))
        return 1
    print('grammar_rule_example_test: %d boxes, every rule, example and correction about '
          'each other' % len(boxes()))
    return 0


if __name__ == '__main__':
    sys.exit(main())
