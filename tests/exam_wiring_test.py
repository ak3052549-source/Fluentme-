"""Every authored exam must be reachable from the app.

C1's 34 exam files and C2's 24 were written, checked and committed, and the app
never imported one of them: the exam screen's data lookup named 40 B2 files in a
chain of if-statements, so a C1 or C2 learner sat an exam generated from the
unit's own words and the pass was recorded anyway. No content check could see
it, because every content check read the files directly. This one reads the
wiring instead: the file list, the map in the screen, and the guard on the
button, and it fails when they disagree.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
UNITS = os.path.join(ROOT, 'src', 'examUnits.ts')
SCREEN = os.path.join(ROOT, 'src', 'UnitExam.tsx')
APP = os.path.join(ROOT, 'src', 'App.tsx')


def files_on_disk():
    out = set()
    for path in glob.glob(os.path.join(DATA, '*u*exam.ts')):
        m = re.match(r'([a-z]+\d*)u(\d+)exam\.ts$', os.path.basename(path))
        if m:
            out.add('%sU%s' % (m.group(1).upper(), m.group(2)))
    return out


def main():
    on_disk = files_on_disk()
    units_src = open(UNITS, encoding='utf-8').read()
    listed = set(re.findall(r"'([A-Z][0-9]U[0-9]+)'", units_src))
    screen_src = open(SCREEN, encoding='utf-8').read()
    map_src = screen_src[screen_src.find('STORED_EXAMS'):]
    keyed = set(re.findall(r'^\s{4}([A-Z][0-9]U[0-9]+):', map_src, re.M))
    app_src = open(APP, encoding='utf-8').read()

    bad = []
    for unit in sorted(on_disk - listed):
        bad.append('file exists but EXAM_UNITS does not list it: %s' % unit)
    for unit in sorted(listed - on_disk):
        bad.append('EXAM_UNITS lists %s but no exam file exists' % unit)
    for unit in sorted(listed - keyed):
        bad.append('EXAM_UNITS lists %s but STORED_EXAMS has no entry, so the app '
                   'would generate an exam instead of reading it' % unit)
    for unit in sorted(keyed - listed):
        bad.append('STORED_EXAMS has %s but EXAM_UNITS does not list it' % unit)
    # The screen renders it.prompt, and C1/C2 author grammar and pattern items
    # with "q" (215 of them). resolveStored normalises the two, and that
    # normalisation is what this asserts: an item with neither key renders blank.
    screen_body = screen_src
    if 'prompt: item.prompt || item.q' not in screen_body:
        bad.append('resolveStored no longer normalises a "q" item to prompt')
    if 'hasExam(uId)' not in app_src:
        bad.append('the exam button in App.tsx is not guarded by hasExam(uId)')
    units_src2 = units_src
    if 'PENDING_AUDIO[level]' not in units_src2:
        bad.append('levelHasExam no longer consults PENDING_AUDIO, so a level whose '
                   'listening clips are not generated would be offered')
    if 'levelHasExam(pathLevel)' not in app_src:
        bad.append('the level exam button in App.tsx is not guarded by levelHasExam(pathLevel)')
    if 'examUnit && hasExam(examUnit)' not in app_src:
        bad.append('the exam screen in App.tsx is not guarded by hasExam(examUnit)')

    for line in bad[:20]:
        print('  ' + line)
    print('exam_wiring_test: %d authored exam file(s), %d in EXAM_UNITS, %d in '
          'STORED_EXAMS, %d problem(s)'
          % (len(on_disk), len(listed), len(keyed), len(bad)))
    if bad:
        print('FAIL: an authored exam is not reachable from the app')
        return 1
    print('PASS: every authored exam is listed, mapped and guarded')
    return 0


if __name__ == '__main__':
    sys.exit(main())
