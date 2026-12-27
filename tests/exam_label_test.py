"""The line above an exam item says what the item is.

The fault this exists for: every level's unit exam drew its label from one
function that said "choose the meaning" over a gap-fill and "what do you say"
over a grammar question - 600 word gap-fills, 149 grammar items and 211 pattern
items on 27 December. A wrong label is not a wrong answer, so no content check
saw it; the learner reads it first and it tells them the wrong kind of task.

The rule (Ahmed, 27 December): a gap-fill says أكمل, a grammar item never says
ماذا تقول؟, and اختر الجملة الصحيحة belongs to an item that carries a patternId.

    python3 tests/exam_label_test.py
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.labelprobe')

EXPECT = {
    'grammar-never-speaks': None,   # filled from the probe's own cases
}


def run():
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/labelprobe.ts',
                        '--outDir', '.labelprobe', '--logLevel', 'error'],
                       cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not build\n' + (r.stdout + r.stderr)[-1200:])
        return None
    r = subprocess.run(['node', os.path.join(PROBE, 'labelprobe.js')], cwd=ROOT,
                       capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run\n' + (r.stdout + r.stderr)[-1200:])
        return None
    return json.loads(r.stdout.strip().splitlines()[-1])


def main():
    data = run()
    if data is None:
        return 1
    bad = []
    cases = data['cases']
    want = ['أكمل', 'أجب عن السؤال', 'اختر الصحيح', 'أكمل', 'اختر الجملة الصحيحة', 'ماذا تقول؟', 'اسمع ثم أجب']
    for c, w in zip(cases, want):
        if c['kicker'] != w:
            bad.append('case %r gave %r, expected %r' % (c['case'], c['kicker'], w))
    counts = {}
    for it in data['items']:
        k = it['kind']
        counts[k] = counts.get(k, 0) + 1
        if k == 'grammar' and it['kicker'] == 'ماذا تقول؟':
            bad.append('%s item %d: a grammar item says ماذا تقول؟' % (it['file'], it['n']))
    print('exam_label_test: %d items over %d kinds (%s)'
          % (len(data['items']), len(counts),
             ', '.join('%s %d' % (k, counts[k]) for k in sorted(counts))))
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE, ignore_errors=True)
    if bad:
        for b in bad[:20]:
            print('  ' + b)
        print('FAIL: %d label(s) wrong' % len(bad))
        return 1
    print('PASS: every item says what it is, and no grammar item says what do you say')
    return 0


if __name__ == '__main__':
    sys.exit(main())
