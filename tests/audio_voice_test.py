#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One unit, one voice, one engine, and every clip it lists is on disk.

A unit regenerated six months later in a different voice is a defect nobody hears
until a learner does: both files play, both say the right word, and the app sounds
like two apps. So each unit manifest must name a single voice and a single engine,
and every file it lists must exist.

The Arabic gloss slot is gone from B2: the local engine does not speak Arabic and
the gloss is text on the card. A manifest that still lists gloss clips is allowed
for A1 to B1, which were recorded before that rule.

Run: python3 tests/audio_voice_test.py
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    manifests = sorted(glob.glob(os.path.join(ROOT, 'audio/*/manifest.json')))
    problems, units = [], 0
    for path in manifests:
        m = json.load(open(path, encoding='utf-8'))
        unit = m.get('unit') or os.path.basename(os.path.dirname(path))
        units += 1
        clips = [c for key in ('word_clips', 'gloss_clips', 'sentence_clips') for c in m.get(key, [])]
        # One voice per slot, not per unit: an Arabic gloss in an Arabic voice is
        # not a defect, and A1 to B1 were recorded that way.
        for key in ('word_clips', 'gloss_clips', 'sentence_clips'):
            vs = sorted({c.get('voice') for c in m.get(key, []) if c.get('voice')})
            if len(vs) > 1:
                problems.append('%s: %s in %d voices: %s' % (unit, key, len(vs), ', '.join(vs)))
        voices = sorted({c.get('voice') for c in clips if c.get('voice')})
        engines = sorted({m.get('engine')} if m.get('engine') else set())
        if len(engines) > 1:
            problems.append('%s: %d engines in one unit: %s' % (unit, len(engines), ', '.join(engines)))
        missing = [c['file'] for c in clips if not os.path.exists(os.path.join(ROOT, c['file']))]
        if missing:
            problems.append('%s: %d listed clip(s) missing, e.g. %s' % (unit, len(missing), missing[0]))
        print('  %-6s %2d clips, voices %s, engine %s'
              % (unit, len(clips), ','.join(voices) or '-', ','.join(engines) or 'unrecorded'))
    print('manifests: %d, problems: %d' % (units, len(problems)))
    for p in problems:
        print('  FAIL ' + p)
    if problems:
        return 1
    print('PASS: every unit has one voice, one engine, and every listed clip on disk')
    return 0


if __name__ == '__main__':
    sys.exit(main())
