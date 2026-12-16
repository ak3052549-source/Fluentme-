#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does a reader's finding still describe the data? Sweep the report and see.

A reader reports against a packet, and by the time the report lands the data may be
several commits newer. Two failure modes follow, and both happened in the fourth
pass: a finding whose fault was already fixed elsewhere (u7 item 4, u37 item 1), and
a finding nobody applied at all (six in u23, found by this sweep and by nothing
else).

So for every Suggest line in a report, take the quoted text and ask whether it still
exists in the B2 data. If it does, either the finding is unapplied or the quote is
the new text the report is proposing, and a person reads it and says which. The
noise is high and the sweep is crude; that is the point, it costs a second and it
catches what reading walks past.

    python3 scripts/sweep_report.py /downloads/b2-v4-english-read-4-bad80bc2.md
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def main():
    if len(sys.argv) < 2:
        print('usage: sweep_report.py <report.md>')
        return 2
    report = io.open(sys.argv[1], encoding='utf-8').read().splitlines()
    data = ''
    for path in sorted(glob.glob(os.path.join(DATA, 'b2u*.ts'))) + \
            sorted(glob.glob(os.path.join(DATA, 'lang', 'ar', 'b2u*.ts'))):
        data += io.open(path, encoding='utf-8').read()
    hits = []
    for number, line in enumerate(report, 1):
        if 'Suggest' not in line:
            continue
        m = re.search(r'"([^"]{25,})"', line)
        if not m:
            continue
        old = m.group(1)
        if old in data:
            hits.append((number, old))
    print('sweep_report: %d suggestion(s) whose quoted text is still in the data'
          % len(hits))
    for number, old in hits:
        print('  line %d: %s' % (number, old[:90]))
    print('Each of those is either a finding nobody applied, or the new text the '
          'report proposes, or a distractor created on purpose. Read them.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
