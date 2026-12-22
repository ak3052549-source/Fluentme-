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


BACKLOG = os.path.join(ROOT, 'docs', 'month-case-backlog.tsv')


def backlog():
    """Months written without a capital, found when this check was widened to every data
    file on 22 December 2026. A file that may only shrink: a row whose month is fixed
    fails the check, so the row is removed rather than left behind.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'file':
            out.add((parts[0], parts[1]))
    return out


def main():
    bad = []
    paths = sorted(glob.glob(os.path.join(DATA, '*.ts')))
    if not paths:
        print('month_case_test: no data file matched, so this check has not run')
        return 1
    for path in paths:
        text = io.open(path, encoding='utf-8').read()
        for m in MONTHS:
            for hit in re.finditer(r'(?<![A-Za-z])%s(?![A-Za-z])' % m, text):
                if not is_month(text, m, hit):
                    continue
                line = text.count('\n', 0, hit.start()) + 1
                bad.append('%s:%d %s' % (os.path.basename(path), line, m))
    known = backlog()
    rows = [(b.split(':')[0], b.split(':')[1].split(' ')[0]) for b in bad]
    new = [b for b, r in zip(bad, rows) if r not in known]
    stale = [k for k in known if k not in set(rows)]
    for b in new:
        print('FAIL %s' % b)
    for f, line in stale[:20]:
        print('FAIL stale backlog row %s:%s no longer a lower-case month; remove it' % (f, line))
    print('month_case_test: %d data file(s) read, %d month(s) without a capital '
          '(%d new, %d in the backlog), %d stale row(s)'
          % (len(paths), len(bad), len(new), len(bad) - len(new), len(stale)))
    if new or stale:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
