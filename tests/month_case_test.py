#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A month is written with a capital in the C1 units.

The English reader found in march and in june in grammar options, where the rest of the
sentence is lower case by the level's convention for grammar options. The convention is
about the first word, not about months: a month is a proper noun and keeps its capital
wherever it sits.

    python3 tests/month_case_test.py
"""
import glob, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
MONTHS = ('january', 'february', 'march', 'april', 'may', 'june', 'july',
          'august', 'september', 'october', 'november', 'december')


DATE_BEFORE = re.compile(r'(?:\b(?:in|on|by|since|until|from|of|early|late|mid|end|start|during)\s+)$', re.I)
DATE_AFTER = re.compile(r'^\s*\d')


def is_month(text, m, hit):
    """Whether this "may" is the month.

    "may" is the one month that is also a modal, and the modal is far more common
    in these units: "plan for something that may happen" is not a date. The month
    shows up in a date position - after in/on/by, before a number - so that is what
    is checked, and a bare lower-case "may" anywhere else is read as the modal.
    """
    if m != 'may':
        return True
    before = text[max(0, hit.start() - 12):hit.start()]
    after = text[hit.end():hit.end() + 8]
    return bool(DATE_BEFORE.search(before) or DATE_AFTER.search(after))


def main():
    bad = []
    for path in sorted(glob.glob(os.path.join(DATA, 'c1u*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for m in MONTHS:
            for hit in re.finditer(r'(?<![A-Za-z])%s(?![A-Za-z])' % m, text):
                if not is_month(text, m, hit):
                    continue
                line = text.count('\n', 0, hit.start()) + 1
                bad.append('%s:%d %s' % (os.path.basename(path), line, m))
    for b in bad:
        print('FAIL %s' % b)
    if bad:
        print('month_case_test: %d month(s) written without a capital' % len(bad))
        return 1
    print('month_case_test: every month in the C1 units carries its capital')
    return 0


if __name__ == '__main__':
    sys.exit(main())
