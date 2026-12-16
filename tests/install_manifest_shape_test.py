#!/usr/bin/env python3
"""The installer must not replace a unit's manifest with a thinner one.

install_unit_clips copies the generator's manifest from the clip directory into
the repo. On B2U1 the clip directory held a manifest in the drill schema, with no
clip lists, and it emptied the repo manifest's word_clips, gloss_clips and
sentence_clips; audio_inputs_test then reported 70 drifted clip sets and a
missing 'follow up'. This test runs the installer on B2U1 with a drill-schema
manifest in the clip directory and asserts two things: it refuses, and the repo
manifest is byte-identical afterwards.

Run: python3 tests/install_manifest_shape_test.py
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UNIT = 'B2U1'
MAN = os.path.join(ROOT, 'audio', 'b2u1', 'manifest.json')


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def main():
    before = sha(MAN)
    man = json.load(open(MAN, encoding='utf-8'))
    counts = {k: len(man.get(k) or []) for k in ('word_clips', 'gloss_clips', 'sentence_clips')}
    if not counts['word_clips'] or not counts['sentence_clips']:
        print('FAIL the repo manifest for %s is already thin: %r' % (UNIT, counts))
        return 1
    thin = {'unit': UNIT, 'word_clips': [], 'gloss_clips': [], 'sentence_clips': [],
            'dialogues': man.get('dialogues') or [], 'engine': man.get('engine')}
    d = tempfile.mkdtemp(prefix='install_shape_')
    json.dump(thin, open(os.path.join(d, 'manifest.json'), 'w', encoding='utf-8'))
    r = subprocess.run([sys.executable, 'scripts/install_unit_clips.py', UNIT, d],
                       cwd=ROOT, capture_output=True, text=True)
    bad = []
    if r.returncode == 0:
        bad.append('the installer accepted a thinner manifest (exit 0)')
    if 'refusing' not in (r.stdout + r.stderr):
        bad.append('the installer did not say why it refused: %r' % (r.stdout + r.stderr)[-200:])
    after = sha(MAN)
    if after != before:
        bad.append('the repo manifest changed: %s -> %s' % (before[:12], after[:12]))
    for row in bad:
        print('FAIL ' + row)
    print('install_manifest_shape_test: %s, clip lists %r, %d failure(s)'
          % (UNIT, counts, len(bad)))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
