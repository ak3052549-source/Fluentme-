"""The level exam's paper, built the way the app builds it.

Ahmed's numbers: 40 items, 15 words, 10 grammar, 5 patterns, 10 listening, 32 to
pass. The build is done by buildLevelItems() in src/LevelExam.tsx, so this check
runs that function rather than reading the exam files: a paper the app cannot
assemble is the fault this is here for, the same class as C1 and C2 being
written and never imported.
"""
import json
import math
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.levelprobe')
QUOTA = {'word': 15, 'grammar': 10, 'pattern': 5, 'listen': 10}
TOTAL = 40
PASS = 32
# The grammar section is not a fixed ten any more: it carries every point no unit exam in the level
# asks about, so a level with a gap builds a longer paper. The gap is measured by
# tests/grammar_exam_coverage_test.py and kept in its baseline, so the two checks agree.
# The gap per level: points its unit exams never reach, which is what the paper has to carry. These
# numbers are the coverage check's own output (tests/grammar_exam_coverage_test.py prints them, and
# asserts them against this table), recorded here because the paper's shape has to be predictable
# without building the paper first.
GAP = {'A1': 10, 'A2': 19, 'B1': 10, 'B2': 1, 'C1': 0, 'C2': 0}


def run():
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/levelprobe.ts', '--outDir', '.levelprobe',
                        '--logLevel', 'error'], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not build\n' + (r.stdout + r.stderr)[-1500:])
        return 1
    r = subprocess.run(['node', os.path.join(PROBE, 'levelprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run\n' + r.stderr[-1500:])
        return 1
    return json.loads(r.stdout.strip().split('\n')[-1])


def main():
    shape = run()
    if isinstance(shape, int):
        return shape
    bad = []
    authored = []
    gap = GAP
    for lv, row in shape.items():
        if row['total'] == 0:
            continue          # a level with no exam data: A1, A2, B1 today
        authored.append(lv)
        need_grammar = max(QUOTA['grammar'], gap.get(lv, 0))
        want_total = TOTAL - QUOTA['grammar'] + need_grammar
        if row['total'] != want_total:
            bad.append('%s builds %d items, not %d' % (lv, row['total'], want_total))
        for k, want in dict(QUOTA, grammar=need_grammar).items():
            got = row['by'].get(k, 0)
            if got < want:
                bad.append('%s has %d %s item(s), needs %d' % (lv, got, k, want))
        # Every unit of the level must be examined. A paper that only asks about
        # the first fifteen units of a forty-unit level does not measure it.
        if row['missing']:
            bad.append('%s never asks about %d of its %d units: %s'
                       % (lv, len(row['missing']), row['units'], ', '.join(row['missing'][:8])))
        if row['withAudio'] < QUOTA['listen']:
            bad.append('%s has %d listening item(s) with a clip, needs %d'
                       % (lv, row['withAudio'], QUOTA['listen']))
    # A listening item with no clip yet is a known pending step, not a pass: the
    # count is printed and the level is not offered until the clips exist.
    pending = {}
    for lv, row in shape.items():
        if row['total'] and row.get('withoutClip'):
            pending[lv] = row['withoutClip']
    for lv, n in sorted(pending.items()):
        print('  %s: %d listening item(s) whose clip is not generated yet' % (lv, n))
    for line in bad[:20]:
        print('  ' + line)
    # A red that cannot name what it saw is worse than no check: this one once
    # reported "1 problem(s)" with no problem text at all, so the only thing left
    # to do was re-run it and hope. The shape of every level is printed on a red,
    # so the next one says which level, which count and which quota disagreed.
    if bad:
        print('  shape: ' + json.dumps({lv: {k: v for k, v in row.items() if k != 'missing'} for lv, row in shape.items()}, ensure_ascii=False))
        print('  missing units: ' + json.dumps({lv: row.get('missing', []) for lv, row in shape.items()}, ensure_ascii=False))
    for lv in authored:
        row = shape[lv]
        print('  %s: %d items over %d units, %d unit(s) not asked about'
              % (lv, row['total'], row['units'], len(row['missing'])))
    # The pass mark is 80% of each level's own paper, rounded up: 35 of 43 at A1 (81.4%), 32 of 40
    # at the rest. Printed rather than assumed, because the papers are no longer all the same size.
    for lv in authored:
        tot = shape[lv]['total']
        print('   %s: %d of %d to pass (%.1f%%)' % (lv, math.ceil(tot * PASS / TOTAL), tot,
                                                    100.0 * math.ceil(tot * PASS / TOTAL) / tot))
    # A level whose units leave points unexamined sits a longer paper, so the count is per level.
    print('level_exam_test: %d level(s) with a paper, items %s, %d to pass, %d problem(s)'
          % (len(authored), ', '.join('%s %d' % (lv, shape[lv]['total']) for lv in authored),
             PASS, len(bad)))
    if not authored:
        print('FAIL: no level builds a paper at all')
        return 1
    if bad:
        print('FAIL: a level exam does not build to the approved shape')
        return 1
    print('PASS: every level with exam data builds the approved paper')
    return 0


if __name__ == '__main__':
    sys.exit(main())
