#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A lesson row that is left half-finished resumes where it stopped.

The row closed to the path with no warning and lost nineteen answered items; reopening it
started at ١ / ٨, item one. The level exam already promises "you can leave at any time and
come back to it", so resume is the promise the app makes, not a new feature.

A resume that kept only the position would print a summary that never happened, so this
check asserts that everything the summary is computed from is stored and restored: the
queue, the position, the missed list, the first-attempt score and which items have been
asked. It reads the source, because the failure it guards is a value silently dropped from
one of those five.
"""
import io
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LESSON = io.open(os.path.join(ROOT, 'src', 'Lesson.tsx'), encoding='utf-8').read()
APP = io.open(os.path.join(ROOT, 'src', 'App.tsx'), encoding='utf-8').read()
PROG = io.open(os.path.join(ROOT, 'src', 'progress.ts'), encoding='utf-8').read()

bad = []

# 1. The store has a place for it, with all five values.
for field in ('order: number[]', 'i: number', 'missed: number[]', 'right: number', 'asked: number[]'):
    if field not in PROG:
        bad.append('progress.ts: lessonsRunning does not store %s' % field)

# 2. Every one of them is restored when the row opens.
for expr, what in (('resume.order.length', 'the queue'),
                   ('resume.missed', 'the missed list'),
                   ('resume.asked', 'the asked set'),
                   ('resume.i', 'the position'),
                   ('resume.right', 'the first-attempt score')):
    if expr not in LESSON:
        bad.append('Lesson.tsx does not restore %s from the saved row' % what)

# 3. And written back whenever any of them changes.
if 'onProgress({ order, i, missed, right, asked:' not in LESSON:
    bad.append('Lesson.tsx never writes the row state back')
if '[order, i, missed, right, asked]' not in LESSON:
    bad.append('Lesson.tsx writes back on a dependency list that misses one of the five values')

# 4. The screen hands the saved row in and takes the updates.
if 'resume={(p.lessonsRunning || {})[lesson.id] || null}' not in APP:
    bad.append('App.tsx does not hand the saved row to the lesson')
if 'onProgress={(state: RunningLesson) =>' not in APP:
    bad.append('App.tsx does not store the updates')
# 1 January 2027: this used to look for `delete running[lesson.id]`, and that was the fault
# wearing a check. Deleting the row does not clear it - lessonsRunning is in the merge's UNIONED
# list, so save() puts it back from the stored copy and a replay of a finished lesson opens on
# its last item with the old score. The row is zeroed now, the way the exam engine clears a
# finished sitting, so the assertion is that the record is emptied rather than removed.
if 'running[lesson.id] = { order: [], i: 0, missed: [], right: 0, asked: [] }' not in APP:
    bad.append('App.tsx does not clear the running row after the lesson is finished - a deleted '
               'row comes back through the union, so it has to be zeroed')

if bad:
    print('lesson_resume_test: %d problem(s)' % len(bad))
    for b in bad:
        print('  ' + b)
    sys.exit(1)
print('lesson_resume_test: a half-finished row keeps all five values and resumes from them')
