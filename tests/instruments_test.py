#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every instrument runs in the gate, and says what it cannot see.

The gate's other tests each check one thing. This one runs scripts/instruments.py, which
runs all of them and prints a table with each instrument's own blind spot beside its
result. It fails only when an instrument reports a fault; an instrument that found rows
for a human to read says so without stopping a commit, because a candidate is not a
defect and a gate that treats them the same gets ignored.

The blind-spot text lives in scripts/instruments.py, copied from each instrument's header.
It has to be kept true when an instrument changes: a stale blind spot claims the check has
been thought about when it has not.
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    p = subprocess.run([sys.executable, 'scripts/instruments.py', '--strict'],
                       cwd=ROOT, capture_output=True, text=True)
    for line in (p.stdout or '').strip().splitlines():
        print(line)
    if p.returncode != 0:
        print('FAIL: an instrument reported a fault')
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
