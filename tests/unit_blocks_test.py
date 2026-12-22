#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every unit file carries its unit object and its pattern block.

A rebuild script that rewrites a unit file from its cards silently drops any
block appended earlier, and the module still compiles: index.ts imports the unit
object by name, so the failure appears as a missing export only when something
tries to use it, which for the pattern block is never. Unit 31 lost both that
way, and the audio bank was the thing that noticed.

This check names the file and the missing block, and it runs over every unit.

It globbed c1u*.ts until 22 December 2026, so a rebuild that dropped a block in
B2 or C2 would have been invisible. It now reads every card file the tree has.

The tree holds two kinds of unit file. The full units - 115 of them, every level
that has a grammar file - carry both blocks. A1's nine are vocabulary lists with
no grammar, no dialogues and no exam, and they carry neither block, which is what
those files are rather than something a rebuild dropped: they are counted and
printed, and the check does not pretend to assert anything about them. A unit
file that has a grammar file beside it and no blocks fails.
"""
import io
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

bad = []
full = 0
vocab_only = []
files = unit_files.paths('card')
if not files:
    print('unit_blocks_test: FAIL -- no card file matched, so this check asserted nothing')
    sys.exit(1)
for key, path in files:
    K = key.upper()
    raw = io.open(path, encoding='utf-8').read()
    has_grammar = os.path.exists(os.path.join(DATA, '%sgrammar.ts' % key))
    present = ('export const %s_UNIT' % K in raw, 'export const %s_PATTERNS' % K in raw)
    if not has_grammar and not any(present):
        vocab_only.append(os.path.basename(path))
        continue
    full += 1
    for block, ok in (('%s_UNIT' % K, present[0]), ('%s_PATTERNS' % K, present[1])):
        if not ok:
            bad.append((os.path.basename(path), block))

print('unit_blocks_test: %d card file(s); %d full unit(s) checked for the unit object and the pattern block; '
      '%d vocabulary-only file(s) carry neither by design'
      % (len(files), full, len(vocab_only)))
if vocab_only:
    print('  vocabulary-only: %s' % ', '.join(vocab_only))
for name, block in bad:
    print('  %s: missing export const %s' % (name, block))
if bad:
    print('FAIL: %d missing block(s); a rebuild dropped them' % len(bad))
    sys.exit(1)
