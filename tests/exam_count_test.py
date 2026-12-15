# -*- coding: utf-8 -*-
"""Every unit's exam is thirteen items, on every build, or the build fails.

The fault this exists for: the five word items were taken with a slice and any
word whose three distractors did not survive the repeated-gloss filter was
skipped afterwards, so a thin pool silently produced a four-word, twelve-item
exam on some draws and not others. The count moved with the draw, which no
data-side test could see, and the learner could sit an eleven-item exam.

What it does: compiles the app, then builds every unit's exam two hundred times
and requires thirteen items with the shape five word, three grammar, two
pattern, three audio every time (B2U1: six word, two grammar, two pattern, three audio). Then it hands the word picker a pool of two
words and requires it to throw rather than return a short list, so the failure
mode is proven by a fixture and not only by the absence of a bad draw.

Run: python3 tests/exam_count_test.py
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/exambuild'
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
    env = dict(os.environ, NODE_PATH=NODE_PATH, EXAMBUILD=BUILD)
    r = subprocess.run(['node', os.path.join(ROOT, 'tests/exam_count_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print('FAIL: an exam does not hold thirteen items on every build')
        return 1
    print('PASS: every unit builds thirteen items on every one of two hundred builds, '
          'and a starved pool fails instead of shrinking the exam.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
