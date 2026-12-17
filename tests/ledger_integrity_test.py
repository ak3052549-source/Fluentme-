#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The ledger has to mean what it says, and cover every report on disk.

Three faults this test exists for, each one found by counting the file by hand:

  * a verified row with no commit. Verified means a commit wrote the
    replacement; an empty commit column is a claim wearing a status.
  * a report on disk that the ledger never parsed. The sixth Arabic read sat
    unworked because no row existed to work, and the build could not have
    noticed: it only ever read its own list.
  * a clean verdict counted as an open defect. A box two readers cleared then
    looked like a box with a fault, and the open count was inflated by rows
    that report nothing.
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))

import findings_ledger as L  # noqa: E402

LEDGER = os.path.join(ROOT, 'docs', 'b2', 'findings.tsv')
problems = []


def main():
    miss = L.missing_reports()
    for path in miss:
        problems.append('report on disk not in the ledger: %s' % path)

    rows = [l.rstrip('\n').split('\t') for l in open(LEDGER, encoding='utf-8')
            if l.strip() and not l.startswith('#')]
    rows = [r + [''] * (7 - len(r)) for r in rows]
    verified = 0
    for r in rows:
        report, loc, finding, status, commit = r[0], r[1], r[2], r[3], r[4]
        if status == 'verified':
            verified += 1
            if not commit:
                problems.append('verified row with no commit: %s %s' % (report, loc))
            elif subprocess.run(['git', 'cat-file', '-e', commit + '^{commit}'],
                                cwd=ROOT, capture_output=True).returncode != 0:
                problems.append('verified row names a commit that is not in the log: %s %s %s'
                                % (report, loc, commit))
        if status == 'verified-read' and not r[6].startswith('read: '):
            problems.append('verified-read row with no quoted text: %s %s' % (report, loc))
        if status == 'class':
            cnt = r[7] if len(r) > 7 else ''
            chk = r[8] if len(r) > 8 else ''
            if not cnt.isdigit():
                problems.append('class row with no count: %s %s' % (report, loc))
            if not chk:
                problems.append('class row naming no check: %s %s' % (report, loc))
        if status == 'open' and L.clean_verdict(finding):
            problems.append('clean verdict carried as an open defect: %s %s' % (report, loc))

    if problems:
        for p in problems[:20]:
            print('ledger_integrity: %s' % p)
        print('ledger_integrity: %d problems over %d rows' % (len(problems), len(rows)))
        return 1
    print('ledger_integrity: %d rows, %d verified with a commit, every report on disk '
          'in the ledger, no clean verdict counted open.' % (len(rows), verified))
    return 0


if __name__ == '__main__':
    sys.exit(main())
