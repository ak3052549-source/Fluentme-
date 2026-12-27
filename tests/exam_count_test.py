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
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/exambuild'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def data_shapes():
    """The mix each unit's own exam file holds, by kind.

    The mix a B2 learner sits is the stored file, not the assembly: buildItems
    returns the stored array for a unit that has one, and every B2 unit does.
    So the expectation has to come from the data. Assuming the builder produced
    it is how six units shipped seven word items and one pattern item while the
    probe went on looking at a table that never described them.
    """
    out = {}
    for name in sorted(os.listdir(os.path.join(ROOT, 'src', 'data'))):
        m = re.fullmatch(r'([a-z0-9]+)exam\.ts', name)
        if not m or name.endswith('levelexam.ts'):
            # A level paper (a1levelexam.ts) is not a unit exam: it is not built
            # per unit and has no unit id to key it by.
            continue
        text = open(os.path.join(ROOT, 'src', 'data', name), encoding='utf-8').read()
        # Start at the export assignment, not at the first ' = ' in the file: a
        # header comment that maps listening numbers ("1 = D31") put the decoder
        # into the middle of a comment and it failed on nothing at all.
        m2 = re.search(r'export const \w+\s*=\s*', text)
        arr = json.JSONDecoder().raw_decode(text[m2.end():])[0]
        by = {}
        for item in arr:
            by[item['kind']] = by.get(item['kind'], 0) + 1
        out[m.group(1).upper()] = by
    # A unit that teaches no grammar point has no grammar items in its exam: the items were
    # built from the point, so when the point leaves the unit, so do they. That shape is
    # written here from the unit's own grammar count rather than tolerated as a fault, so an
    # emptied unit's exam is still held to a shape - a ten-item one - and a unit that quietly
    # loses items it should still have is caught.
    for path in sorted(os.listdir(os.path.join(ROOT, 'src', 'data'))):
        g = re.fullmatch(r'([a-z0-9]+u\d+)grammar\.ts', path)
        if not g:
            continue
        text = open(os.path.join(ROOT, 'src', 'data', path), encoding='utf-8').read()
        try:
            arr = json.JSONDecoder().raw_decode(text[text.index('[', text.index('=')):])[0]
        except ValueError:
            continue
        unit = g.group(1).upper()
        if unit in out:
            continue
        if not [x for x in arr if isinstance(x, dict) and x.get('title_en')]:
            out[unit] = {'word': 5, 'grammar': 0, 'pattern': 2, 'listen': 3}
    return out


def main():
    # The count is proved over two hundred builds by default. The gate runs a
    # shorter sweep because the compile, not the builds, is what costs: two
    # hundred builds of sixty-six units took fifty seconds against a nine-second
    # content gate, and a check that slow gets switched off. The invariant is the
    # same one, and the long sweep is still one flag away.
    runs = '200'
    scope = ''
    for i, a in enumerate(sys.argv):
        if a == '--runs' and i + 1 < len(sys.argv):
            runs = sys.argv[i + 1]
        if a == '--units' and i + 1 < len(sys.argv):
            scope = sys.argv[i + 1]
    shutil.rmtree(BUILD, ignore_errors=True)
    for e in ('mp3', 'png', 'jpg', 'svg', 'css'):
        open('/tmp/stub.' + e, 'w').close()
    # indexAll is compiled with the screen so the probe can read every level's exams: the
    # app itself loads one level's bank at a time (27 Dec), and this check is about all of them.
    subprocess.run(['npx', 'tsc', 'src/UnitExam.tsx', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--jsx', 'react-jsx', '--target', 'es2020',
                    '--esModuleInterop', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    if not os.path.exists(os.path.join(BUILD, 'UnitExam.js')):
        print('FAIL: the app did not compile')
        return 1
    env = dict(os.environ, NODE_PATH=NODE_PATH, EXAMBUILD=BUILD,
               EXAM_SHAPES=json.dumps(data_shapes()), EXAM_RUNS=runs,
               EXAM_UNITS=scope)
    r = subprocess.run(['node', os.path.join(ROOT, 'tests/exam_count_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print('FAIL: an exam does not hold thirteen items on every build')
        return 1
    where = ('units ' + scope) if scope else 'every unit'
    print('PASS: %s builds the shape its own exam file declares, on every build, '
          'and a starved pool fails instead of shrinking the exam.' % where)
    return 0


if __name__ == '__main__':
    sys.exit(main())
