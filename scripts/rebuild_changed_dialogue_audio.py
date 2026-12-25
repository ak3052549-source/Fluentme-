#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Re-record the clips whose Arabic changed, then stamp the unit's key.

The debt this pays: every Arabic line fix in this run changed what a voice has to
say, and no clip was rebuilt, so 40 units carried clips that predate their
Arabic. The key now covers the Arabic, so the gate names them; this rebuilds the
changed lines and takes each unit off `docs/b2/stale-audio.tsv` as it is paid.

Run: python3 scripts/rebuild_changed_dialogue_audio.py b2u2 b2u9 ...
"""
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import unit_audio_key as K  # noqa: E402

DATA = os.path.join(ROOT, 'src', 'data')
WORK = '/downloads/b2audio'
PY = '/downloads/tts-venv/bin/python'
BASE = os.path.join(ROOT, 'docs', 'b2', 'stale-audio.tsv')


def baseline():
    out = {}
    for line in io.open(BASE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out[p[0]] = (p[1], p[2])
    return out


def changed_arabic(unit, since):
    diff = subprocess.run(['git', 'diff', '--unified=0', since + '..HEAD', '--',
                           'src/data/%sdialogues.ts' % unit],
                          cwd=ROOT, capture_output=True, text=True).stdout
    out = []
    for line in diff.split('\n'):
        if not line.startswith('+') or line.startswith('+++'):
            continue
        m = re.search(r'"ar":\s*"((?:[^"\\]|\\.)*)"', line)
        if m:
            out.append(m.group(1))
    return out


def locate(unit, texts):
    """Which clips say these Arabic lines now, by dialogue, index and speaker."""
    path = os.path.join(DATA, unit + 'dialogues.ts')
    if not os.path.exists(path):
        return []
    raw = io.open(path, encoding='utf-8').read()
    # Read by declaration, not by the first bracket: in a file declared
    # `export const B1U3_DIALOGUES: any[] = [` the first '[' is the one in `any[]`, so this
    # decoded an empty array and reported "no clip to rebuild" for every unit.
    m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\[', raw)
    data = json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]
    want = set(texts)
    hits = []
    for d in data:
        for i, line in enumerate(d['lines'], 1):
            if (line.get('ar') or '') in want:
                hits.append((d['id'], i, line.get('who') or 'A'))
    return hits


def main():
    units = sys.argv[1:]
    known = baseline()
    total = 0
    for unit in units:
        lines, since = known.get(unit, (None, None))
        if not since:
            print('%s: not in the baseline, skipped' % unit)
            continue
        texts = changed_arabic(unit, since)
        hits = locate(unit, texts)
        if not hits:
            print('%s: no clip to rebuild' % unit)
            continue
        clips = os.path.join(WORK, unit.upper(), 'lines')
        dialogues = set()
        for did, idx, who in hits:
            name = '%s-%02d-%s.mp3' % (did, idx, who)
            p = os.path.join(clips, name)
            if os.path.exists(p):
                os.remove(p)
            dialogues.add(did)
        for did in sorted(dialogues):
            subprocess.run([PY, 'scripts/generate_dialogue_audio.py', did, '--out', clips],
                           cwd=ROOT, capture_output=True)
        subprocess.run(['python3', 'scripts/assemble_dialogue.py', clips] + sorted(dialogues),
                       cwd=ROOT, capture_output=True)
        K.stamp(unit, os.path.join(K.AUDIO, unit))
        total += len(hits)
        print('%s: %d clip(s) re-recorded, %d dialogue(s), key stamped'
              % (unit, len(hits), len(dialogues)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
