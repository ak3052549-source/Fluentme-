#!/usr/bin/env python3
"""Every allowance has to justify itself in six columns, on every gate run.

An allowance is a clip the phoneme comparison set aside. That is a judgement, and
a judgement that is not written down is a quiet lowering of the standard. This
prints the count beside the exception count and fails on any row that cannot name
what differs.
"""
import glob
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import verify_unit_audio as V  # noqa: E402

COLUMNS = ['unit', 'clip', 'expected', 'heard', 'phonemes', 'why']
bad = []
total = 0
per_unit = {}
for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'asr-allowances.tsv'))):
    unit = os.path.basename(os.path.dirname(path)).upper()
    lines = [l.rstrip('\n') for l in open(path, encoding='utf-8') if l.strip()]
    if not lines:
        continue
    if lines[0].split('\t') != COLUMNS:
        bad.append('%s: header is %r, not the six columns' % (unit, lines[0]))
        lines = lines[1:]
    for row in lines[1:]:
        cells = row.split('\t')
        total += 1
        per_unit[unit] = per_unit.get(unit, 0) + 1
        if len(cells) != 6:
            bad.append('%s %s: %d columns, not 6' % (unit, cells[0] if cells else '?', len(cells)))
            continue
        _u, clip, expected, heard, phonemes, why = cells
        if not phonemes.strip():
            bad.append('%s %s: no phoneme evidence' % (unit, clip))
        elif 'phoneme' not in phonemes:
            bad.append('%s %s: phonemes column does not name a phoneme difference' % (unit, clip))
        if not why.strip():
            bad.append('%s %s: no reason' % (unit, clip))
        if not clip.strip() or not expected.strip() or not heard.strip():
            bad.append('%s %s: an empty field' % (unit, clip))

kinds = {}
for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'asr-allowances.tsv'))):
    for row in [l.rstrip('\n') for l in open(path, encoding='utf-8') if l.strip()][1:]:
        cells = row.split('\t')
        if len(cells) == 6:
            parts = [x.strip() for x in cells[5].split(';')]
            kind = parts[1] if len(parts) > 1 else 'unlabelled'
            kinds[kind] = kinds.get(kind, 0) + 1
ledger = os.path.join(ROOT, 'audio', 'allowance-defects.tsv')
open_defects = []
if os.path.exists(ledger):
    for row in [l.rstrip('\n') for l in open(ledger, encoding='utf-8') if l.strip() and not l.startswith('#')][1:]:
        open_defects.append(row.split('\t')[1])

exc = os.path.join(ROOT, 'audio', 'word-asr-exceptions.tsv')
exc_rows = max(0, sum(1 for l in open(exc, encoding='utf-8') if l.strip()) - 1) if os.path.exists(exc) else 0
print('allowances: %d row(s) in %d unit(s), %d exception row(s) in the exceptions file'
      % (total, len(per_unit), exc_rows))
print('  per unit: ' + ', '.join('%s %d' % (u, n) for u, n in sorted(per_unit.items())))
print('  by kind: ' + ', '.join('%s %d' % (k, n) for k, n in sorted(kinds.items())))
print('  open defects (a different word heard): %d, listed in audio/allowance-defects.tsv' % len(open_defects))
# Controls: the classifier this test relies on must still see notation when it is
# there, or a clean count proves nothing.
if V.allowance_reason('Then take five per cent on two pallets.', 'then take 5% on two pallets.') != 'notation':
    bad.append('control: a percent sign was not classified as notation')
if V.phon_words(V._punct('Then take five per cent.')) != V.phon_words(V._punct(V._numbers('then take 5%.'))):
    bad.append('control: the normaliser does not make 5% and five per cent agree')
# A unit with more allowances than this is not the recogniser being unlucky.
CAP = 15


def over_cap(counts, cap=CAP):
    return ['%s: %d allowance rows, over the cap of %d' % (u, n, cap)
            for u, n in sorted(counts.items()) if n > cap]


for problem in over_cap(per_unit):
    bad.append(problem)
# Control: the cap must actually fail something, or a zero here proves nothing.
if not over_cap({'B2U99': CAP + 1}):
    bad.append('control: the per-unit cap did not fail an over-cap unit')
if over_cap({'B2U99': CAP}):
    bad.append('control: the per-unit cap failed a unit at the cap')
# A defect is a different word heard: it may exist only while it is in the ledger.
for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'asr-allowances.tsv'))):
    for row in [l.rstrip('\n') for l in open(path, encoding='utf-8') if l.strip()][1:]:
        cells = row.split('\t')
        if len(cells) == 6 and '; defect;' in cells[5] and cells[1] not in open_defects:
            bad.append('%s: a defect that is not in audio/allowance-defects.tsv' % cells[1])
if bad:
    for b in bad:
        print('  FAIL ' + b)
    print('FAIL: %d allowance row(s) do not justify themselves' % len(bad))
    sys.exit(1)
print('every allowance row names its phonemes and its reason')
