# -*- coding: utf-8 -*-
"""The unit exam shuffles its options, and the key moves with the text.

The fault this exists for: every stored exam keeps its correct answer at index 0,
which is fine only if the learner never sees the stored order. If the exam
rendered the options as stored, every correct answer in every B2 unit would be
the first button and thirteen taps at the top would score full marks.

What it does: compiles the app, builds every unit's exam sixty times, and for
each item requires that the option under the answer index is the option that was
the answer in the data file, that the option set is unchanged, and that the
answer reached all four positions across the draws. Then it prints the rendered
position histogram beside the stored one, so the difference is visible.

Run: python3 tests/exam_shuffle_test.py
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/examshuffle'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    for e in ('mp3', 'png', 'jpg', 'svg', 'css'):
        open('/tmp/stub.' + e, 'w').close()
    subprocess.run(['npx', 'tsc', 'src/UnitExam.tsx', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--jsx', 'react-jsx', '--target', 'es2020',
                    '--esModuleInterop', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    if not os.path.exists(os.path.join(BUILD, 'UnitExam.js')):
        print('FAIL: the app did not compile')
        return 1
    env = dict(os.environ, NODE_PATH=NODE_PATH, EXAMBUILD=BUILD, DRAWS='60')
    r = subprocess.run(['node', os.path.join(ROOT, 'tests/exam_shuffle_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print(r.stderr.strip()[-2000:])
        print('FAIL: an exam renders its options in stored order, or the key stops pointing at the answer')
        return 1
    print('PASS: every unit shuffles its options and keeps the key on the answer.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
