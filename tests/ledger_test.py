#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The clip ledger and the clips on disk must describe the same set.

The generator used to write its ledger once, at the end of a run. A run that was
interrupted, or split in halves, left clips on disk with no row, and the only way
back was to rebuild the ledger by hand. The ledger is now written as each clip is
produced, which makes a short ledger true, and this test holds the other end: a
row without a file is a lie in the record, and a file without a row is a clip
nobody verified.
"""
import hashlib
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def check_unit(unit, man, ledger, clips_dir):
    """Returns the problems for one unit. Clips are read from clips_dir."""
    problems = []
    rows = {n for n in ledger if not n.endswith('.carrier.wav')}
    for name in sorted(rows):
        path = os.path.join(clips_dir, name)
        if not os.path.exists(path):
            problems.append('%s: row without a file: %s' % (unit, name))
            continue
        if ledger[name].get('sha256') != sha(path):
            problems.append('%s: sha256 does not match the file: %s' % (unit, name))
    listed = {c['file'].split('/')[-1]
              for key in ('word_clips', 'gloss_clips', 'sentence_clips')
              for c in (man.get(key) or [])}
    for name in sorted(listed - rows):
        problems.append('%s: clip with no ledger row: %s' % (unit, name))
    return problems


def selftest():
    import tempfile
    d = tempfile.mkdtemp()
    open(os.path.join(d, 'a.mp3'), 'wb').write(b'x')
    man = {'word_clips': [{'file': 'public/wordaudio/a.mp3'}], 'sentence_clips': []}
    good = {'a.mp3': {'sha256': sha(os.path.join(d, 'a.mp3'))}}
    orphan = dict(good, **{'ghost.mp3': {'sha256': 'x'}})
    norow = {}
    assert check_unit('T', man, good, d) == []
    assert check_unit('T', man, orphan, d), 'the checker missed a row without a file'
    assert check_unit('T', man, norow, d), 'the checker missed a clip with no row'
    print('selftest: a good pair passes; a row without a file and a file without a row are both caught')


def main():
    selftest()
    units, problems, rows = 0, [], 0
    for name in sorted(os.listdir(os.path.join(ROOT, 'audio'))):
        base = os.path.join(ROOT, 'audio', name)
        man_path = os.path.join(base, 'manifest.json')
        led_path = os.path.join(base, 'installed-sha256.json')
        if not (os.path.exists(man_path) and os.path.exists(led_path)):
            continue
        man = json.load(open(man_path, encoding='utf-8'))
        if man.get('engine') != 'kokoro':
            continue  # the older units keep their own record
        ledger = json.load(open(led_path, encoding='utf-8'))
        got = check_unit(man.get('unit', name), man, ledger, os.path.join(ROOT, 'public/wordaudio'))
        units += 1
        rows += len([n for n in ledger if not n.endswith('.carrier.wav')])
        problems += got
    print('checked %d kokoro units, %d ledger rows against the installed clips' % (units, rows))
    if problems:
        for p in problems[:20]:
            print('FAIL: ' + p)
        return 1
    print('ledger: every row has its clip, every clip has its row, every hash matches')
    return 0


if __name__ == '__main__':
    sys.exit(main())
