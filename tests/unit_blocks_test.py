#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every C1 unit file carries its unit object and its pattern block.

A rebuild script that rewrites a unit file from its cards silently drops any
block appended earlier, and the module still compiles: index.ts imports the unit
object by name, so the failure appears as a missing export only when something
tries to use it, which for the pattern block is never. Unit 31 lost both that
way, and the audio bank was the thing that noticed.

This check names the file and the missing block, and it runs over every unit.
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

bad = []
files = sorted(glob.glob(os.path.join(DATA, 'c1u*.ts')))
for path in files:
    name = os.path.basename(path)
    m = re.match(r'c1u(\d+)\.ts$', name)
    if not m:
        continue
    n = m.group(1)
    raw = io.open(path, encoding='utf-8').read()
    for block in ('C1U%s_UNIT' % n, 'C1U%s_PATTERNS' % n):
        if 'export const %s' % block not in raw:
            bad.append((name, block))

print('unit_blocks_test: %d unit file(s) checked for the unit object and the pattern block' % len(files))
for name, block in bad:
    print('  %s: missing export const %s' % (name, block))
if bad:
    print('FAIL: %d missing block(s); a rebuild dropped them' % len(bad))
    sys.exit(1)
