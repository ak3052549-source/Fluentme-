#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The lesson counter cannot print a position past its own total.

The screen showed ٧ / ٦ on a six-item lesson: the position came from the queue the
lesson walks and the total from the lesson's static size, so the moment an item came
back the two numbers described different things. Ahmed's words, 28 December 2026:
"a display measuring one thing while the thing underneath measures another".

Both numbers now come out of src/lessonQueue.ts, and a position outside the queue is a
thrown error. This check compiles that module and proves it both ways - the real pairs
pass, and a position past the end, a zero-length queue and a non-number all throw - and
then reads the screen source to prove it draws from that one value rather than two
expressions that happen to agree today.
"""
import io
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/lesson-counter-build'


def main():
    bad = []
    os.makedirs(BUILD, exist_ok=True)
    r = subprocess.run(['npx', 'tsc', 'src/lessonQueue.ts', '--outDir', BUILD,
                        '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--ignoreConfig'],
                       cwd=ROOT, capture_output=True, text=True)
    js = os.path.join(BUILD, 'lessonQueue.js')
    if not os.path.exists(js):
        print('lesson_counter_test: FAIL - the module did not compile\n' + r.stderr[:400])
        return 1
    probe = r'''
const { lessonCounter, lessonSummary } = require(%s);
const out = [];
function t(label, fn) { try { out.push([label, 'ok', JSON.stringify(fn())]); }
                        catch (e) { out.push([label, 'throw', String(e.message)]); } }
t('1/6', () => lessonCounter(1, 6));
t('6/6', () => lessonCounter(6, 6));
t('7/6', () => lessonCounter(7, 6));
t('0/6', () => lessonCounter(0, 6));
t('1/0', () => lessonCounter(1, 0));
t('nan', () => lessonCounter(NaN, 6));
t('summary 7/8/1', () => lessonSummary(7, 8, 1));
t('summary 8/8/4', () => lessonSummary(8, 8, 4));
t('summary 9/8/0', () => lessonSummary(9, 8, 0));
t('summary 4/8/4', () => lessonSummary(4, 8, 4));
 t('summary 5/8/4', () => lessonSummary(5, 8, 4));
console.log(JSON.stringify(out));
''' % (repr(js))
    p = os.path.join(BUILD, 'probe.cjs')
    io.open(p, 'w', encoding='utf-8').write(probe)
    r = subprocess.run(['node', p], capture_output=True, text=True)
    if r.returncode != 0:
        print('lesson_counter_test: FAIL - the probe did not run\n' + (r.stderr or '')[:400])
        return 1
    import json
    rows = {label: (kind, value) for label, kind, value in json.loads(r.stdout)}
    want = {'1/6': ('ok', '{"pos":1,"len":6,"pct":17}'),
            '6/6': ('ok', '{"pos":6,"len":6,"pct":100}'),
            '7/6': ('throw', None),
            '0/6': ('throw', None),
            '1/0': ('throw', None),
            'nan': ('throw', None),
            'summary 7/8/1': ('ok', '{"correct":7,"total":8,"returned":1}'),
            'summary 8/8/4': ('throw', None),
            'summary 9/8/0': ('throw', None),
            'summary 4/8/4': ('ok', '{"correct":4,"total":8,"returned":4}'),
            'summary 5/8/4': ('throw', None)}
    for label, (kind, value) in want.items():
        got_kind, got_value = rows.get(label, ('missing', ''))
        if got_kind != kind:
            bad.append('%s: expected %s, got %s' % (label, kind, got_kind))
        elif kind == 'ok' and got_value != value:
            bad.append('%s: expected %s, got %s' % (label, value, got_value))

    # The screen must draw both numbers from that one value.
    src = io.open(os.path.join(ROOT, 'src', 'Lesson.tsx'), encoding='utf-8').read()
    if 'lessonCounter(i + 1, steps)' not in src:
        bad.append('Lesson.tsx does not call lessonCounter with the queue position and length')
    if 'fmt(counter.pos)} / {fmt(counter.len)}' not in src:
        bad.append('Lesson.tsx counter does not print counter.pos / counter.len')
    if '<Bar pct={counter.pct} />' not in src:
        bad.append('Lesson.tsx bar does not follow the same counter value')
    gr = io.open(os.path.join(ROOT, 'src', 'GrammarRun.tsx'), encoding='utf-8').read()
    if 'lessonCounter(i + 1, total)' not in gr:
        bad.append('GrammarRun.tsx does not draw its counter from lessonCounter')
    if '{fmt(i + 1)} / {fmt(total)}' in gr:
        bad.append('GrammarRun.tsx still prints its position and total from two expressions')
    if 'const summary = lessonSummary(correct, total, returned.length)' not in io.open(
            os.path.join(ROOT, 'src', 'App.tsx'), encoding='utf-8').read():
        bad.append('App.tsx does not draw the completion numbers from lessonSummary')

    if bad:
        print('lesson_counter_test: %d problem(s)' % len(bad))
        for b in bad:
            print('  ' + b)
        return 1
    print('lesson_counter_test: the counter is one value, and a position past the end throws')
    return 0


if __name__ == '__main__':
    sys.exit(main())
