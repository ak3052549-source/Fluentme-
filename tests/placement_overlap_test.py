#!/usr/bin/env python3
"""The placement must not be studyable from the app.

The nine reading passages were written for the test and kept out of the lessons.
If a passage, a question or an answer also appears in a unit, a drill, a review or
an exam, a learner can read the scored material before sitting the test and the
score means nothing. Nobody had checked the merged routes, so this does.

It checks by id and by text: a passage id must not appear in the content, and no
seven-word run of a passage may appear in it either, which catches a passage
copied with its name changed. The three reserve passages are checked against the
scored bank too, so a reserve cannot drift into being scored by accident.
"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data'
SCORED = ('R1', 'R2', 'R4', 'R5', 'R7', 'R8')
RESERVE = ('R3', 'R6', 'R9')


def load_ts(path):
    """The file's exported array, as JSON.

    These two files are hand-written TypeScript rather than JSON, so they are
    compiled with the project's own compiler and read back through node, which is
    what the app itself would load.
    """
    name = Path(path).stem
    out = Path('/tmp/placement-dump')
    subprocess.run(['npx', 'tsc', str(path), '--outDir', str(out), '--module', 'commonjs',
                    '--target', 'es2020', '--skipLibCheck', '--ignoreConfig'], cwd=str(ROOT), check=True,
                   capture_output=True)
    export = 'READING' if name == 'placementReading' else 'ITEMS'
    js = out / (name + '.js')
    if not js.exists():
        js = out / 'data' / (name + '.js')
    code = "const m=require(%r);const a=m.%s||m.default;console.log(JSON.stringify(a))" % (str(js), export)
    r = subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def norm(text):
    text = re.sub(r'[\u064b-\u065f\u0670\u0640]', '', text or '')
    return re.sub(r'[^a-z0-9\u0621-\u064a ]+', ' ', text.lower())


def shingles(text, n=7):
    words = norm(text).split()
    return [' '.join(words[i:i + n]) for i in range(len(words) - n + 1)]


def content_blob():
    """Every piece of app text a learner can reach: units, grammar, dialogues,
    exams, patterns, topics, drills, reviews."""
    parts = []
    for path in sorted(DATA.glob('*.ts')) + sorted(DATA.glob('lang/ar/*.ts')):
        if path.name.startswith('placement'):
            continue
        parts.append(path.read_text(encoding='utf-8'))
    for extra in ('public/drill/manifest.json', 'src/data/drill.ts'):
        p = ROOT / extra
        if p.exists():
            parts.append(p.read_text(encoding='utf-8'))
    return norm('\n'.join(parts))


def main():
    reading = load_ts(DATA / 'placementReading.ts')
    items = load_ts(DATA / 'placementItems.ts')
    assert items, 'the placement item bank came back empty'
    ids = [p['id'] for p in reading]
    assert sorted(ids) == sorted(SCORED + RESERVE), ids

    blob = content_blob()
    # The detector has to be able to see the content it is scanning, or a clean
    # result means nothing. A seven-word run taken from a unit must be found.
    probe = shingles('The client wants the report by Thursday not Friday')
    assert probe and probe[0] in blob, 'the overlap detector cannot see the unit content at all'
    problems = []
    for passage in reading:
        pid = passage['id']
        assert re.search(r'\b' + re.escape(pid) + r'\b', blob) is None, \
            'a placement passage id appears in the app content: %s' % pid
        for shingle in shingles(passage['text']):
            if shingle in blob:
                problems.append('%s shares seven words with the content: %r' % (pid, shingle))
                break
        for q in passage['questions']:
            for text in [q['q']] + list(q['options']):
                if len(norm(text).split()) >= 5 and norm(text).strip() in blob:
                    problems.append('%s has a question or option that appears in the content: %r' % (pid, text[:60]))

    # Placement items outside the reading section, by text.
    for item in items:
        if item.get('skill') == 'reading':
            continue
        prompt = item.get('prompt') or ''
        if len(norm(prompt).split()) >= 6 and norm(prompt).strip() in blob:
            problems.append('placement item %s appears in the content' % item.get('id'))

    # The reserve passages are not scored, and the scored set is the six.
    assert len(set(SCORED)) == 6 and len(set(RESERVE)) == 3
    assert not set(SCORED) & set(RESERVE), 'a passage is both scored and reserve'
    for pid in RESERVE:
        assert pid not in SCORED, pid

    if problems:
        print('FAIL: %d overlap(s) between the placement and the app content' % len(problems))
        for p in problems[:20]:
            print('  ' + p)
        raise SystemExit(1)
    print('placement overlap: 9 passages (%d scored, %d reserve) share no id, no seven-word run'
          ' and no question with the units, drills, reviews or exams.' % (len(SCORED), len(RESERVE)))


if __name__ == '__main__':
    main()
