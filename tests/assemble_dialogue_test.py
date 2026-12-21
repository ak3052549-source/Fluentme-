#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The join refuses a dialogue whose clips disagree with its script.

The near miss: a recording run was cut short and D329 was assembled from fifteen
of its twenty lines. The app played a dialogue that stopped early, the timing file
described fifteen lines as if that were the whole of it, and nothing anywhere said
the dialogue was broken. A short join is not a small error; it is a dialogue the
learner hears half of.

So the assembler reads the script for the line count, and refuses to join when a
line has no clip or when a clip has no line. This test proves both refusals, on a
temporary directory, without touching the tree's audio.

Run: python3 tests/assemble_dialogue_test.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DID = 'D329'


def run(clips_dir):
    r = subprocess.run([sys.executable, os.path.join(ROOT, 'scripts', 'assemble_dialogue.py'),
                        clips_dir, DID], capture_output=True, text=True)
    return r.returncode, (r.stdout or '') + (r.stderr or '')


def main():
    tmp = tempfile.mkdtemp(prefix='assemble-test-')
    try:
        # Nineteen of twenty lines: line 7 is missing.
        for i in range(1, 21):
            if i == 7:
                continue
            open(os.path.join(tmp, '%s-%02d-A.mp3' % (DID, i)), 'wb').close()
        code, out = run(tmp)
        if code == 0 or 'line(s) 7' not in out:
            print('FAIL a join missing line 7 was not refused with the line named')
            print(out.strip()[-300:])
            return 1
        # Twenty lines plus one that the script does not have.
        shutil.rmtree(tmp)
        os.makedirs(tmp)
        for i in range(1, 22):
            open(os.path.join(tmp, '%s-%02d-A.mp3' % (DID, i)), 'wb').close()
        code, out = run(tmp)
        if code == 0 or '21' not in out:
            print('FAIL a clip with no line in the script was not refused')
            print(out.strip()[-300:])
            return 1
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print('assemble_dialogue_test: a short join and an extra clip are both refused, by line number')
    return 0


if __name__ == '__main__':
    sys.exit(main())
