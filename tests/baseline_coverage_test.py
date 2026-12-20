#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A coverage baseline that does not list a unit is a file that says "clean" about it.

Twice in one hour on 20 December 2026 a baseline file turned out to carry one level's
rows: docs/b2/grammar-form-shared.tsv held B2 boxes only, so every C1 and C2 box read
as "4 form lines, baseline 0", and every check built on a c1u glob read as green about
everything else. A baseline is a claim that the tree has been looked at; a baseline
with holes is a claim about the holes it never mentions.

So this compares, for every coverage baseline the tree carries, the keys the tree
implies against the keys the file holds, and fails on any key that exists in the tree
and not in the file, naming the file and the keys.

Two kinds of file are deliberately not coverage baselines, and they are listed here
rather than left out, so the difference is visible:

  a backlog     one row per finding (the 81 dialogue copies, the 55 repeated keys).
                Its full key set is not derivable from the tree, because it is the set
                of things that are wrong, and the check that owns it fails on new ones.
  a term list   one row per term a card teaches (docs/b2/headwords-in-dialogue.tsv).
                Its keys are editorial choices, not a partition of the tree.

    python3 tests/baseline_coverage_test.py
    python3 tests/baseline_coverage_test.py --list
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
DOCS = os.path.join(ROOT, 'docs')


def rows(path):
    """The keys a tab-separated file holds, first column, comments skipped."""
    out = set()
    if not os.path.exists(path):
        return out
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        key = line.split('\t')[0].strip().lower()
        if key and key not in ('unit', 'box', 'id'):
            out.add(key)
    return out


def unit_keys():
    """Every unit the tree carries, as the id the app uses (C2U24, B2U7, U3)."""
    out = set()
    for f in glob.glob(os.path.join(DATA, '*.ts')):
        m = re.match(r'^(a1|a2|b1|b2|c1|c2)?u(\d+)\.ts$', os.path.basename(f))
        if m:
            lvl, n = m.group(1) or '', m.group(2)
            out.add(('%su%s' % (lvl, n)) if lvl else ('u%s' % n))
    return out


def box_keys():
    out = set()
    for f in glob.glob(os.path.join(DATA, '*grammar.ts')):
        s = io.open(f, encoding='utf-8').read()
        try:
            for g in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
                if isinstance(g, dict) and g.get('id'):
                    out.add(g['id'].lower())
        except Exception:
            continue
    return out


def audio_unit_keys():
    out = set()
    for d in glob.glob(os.path.join(ROOT, 'audio', '*')):
        name = os.path.basename(d)
        if re.match(r'^(a1|a2|b1|b2|c1|c2)?u\d+$', name, re.I):
            out.add(name.lower())
    return out


# path, what its keys are, how to derive the full set from the tree
BASELINES = [
    (os.path.join(DOCS, 'b2', 'card-context.tsv'), 'unit', unit_keys),
    (os.path.join(DOCS, 'b2', 'grammar-form-shared.tsv'), 'grammar box', box_keys),
]

NOT_A_BASELINE = [
    ('docs/c2/clip-baseline.tsv', 'backlog', 'one row per unit whose clips are short; owned by unit_clip_count_test'),
    ('docs/b2/stale-audio.tsv', 'backlog', 'one row per unit whose clips predate a line change; owned by audio_inputs_test'),
    ('docs/dialogue-reuse-backlog.tsv', 'backlog', 'one row per whole copy; owned by dialogue_reuse_test'),
    ('docs/grammar-key-backlog.tsv', 'backlog', 'one row per repeated key; owned by grammar_shape_test'),
    ('docs/grammar-rule-backlog.tsv', 'backlog', 'one row per box whose rule, examples and correction disagree; owned by grammar_rule_example_test'),
    ('docs/b2/headwords-in-dialogue.tsv', 'term list', 'editorial terms, not a partition of the tree'),
    ('docs/b2/exam-quote-backlog.tsv', 'backlog', 'one row per unquoted reason'),
]


def main():
    listing = '--list' in sys.argv
    missing_total = 0
    checked = 0
    for path, what, derive in BASELINES:
        if not os.path.exists(path):
            print('  %s: not present, skipped' % os.path.relpath(path, ROOT))
            continue
        checked += 1
        have = rows(path)
        want = derive()
        missing = sorted(want - have)
        extra = sorted(have - want)
        rel = os.path.relpath(path, ROOT)
        if missing:
            missing_total += len(missing)
            print('FAIL %s: %d %s key(s) the tree carries and the file does not: %s'
                  % (rel, len(missing), what, ', '.join(missing[:12])))
        if extra:
            print('  %s: %d key(s) the file carries and the tree does not (a stale row): %s'
                  % (rel, len(extra), ', '.join(extra[:8])))
        if listing and not missing:
            print('  %s: %d %s key(s), all present' % (rel, len(have), what))
    print('baseline_coverage_test: %d coverage baseline(s) compared, %d missing key(s), '
          '%d file(s) listed as not a coverage baseline'
          % (checked, missing_total, len(NOT_A_BASELINE)))
    for rel, kind, why in NOT_A_BASELINE:
        if listing:
            print('  %s: %s, %s' % (rel, kind, why))
    if missing_total:
        print('FAIL: a baseline that does not list a unit reads as clean about it')
        return 1
    print('PASS: every coverage baseline carries a row for every key the tree implies')
    return 0


if __name__ == '__main__':
    sys.exit(main())
