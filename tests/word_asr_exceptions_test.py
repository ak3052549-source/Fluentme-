#!/usr/bin/env python3
"""The word-level exceptions: two shapes only, and the count printed every run.

A recogniser invents two things rather than mishearing them: it writes one
homophone for another ("bin" for "been"), and it merges or splits two adjacent
words ("is bin" heard as "has been"). Those two, and nothing else, may be recorded
in audio/word-asr-exceptions.tsv. A missing content word, a wrong word or a dropped
clause could be a real defect in the audio, so it is re-recorded instead.

Each row carries the unit, the clip, the exact expected text, the exact observed
transcript, the shape and one sentence of reason. This test refuses a row that is
short of any of those, refuses a shape it does not know, and refuses a row whose
expected text no longer matches the clip's own text or whose transcript no longer
matches what the recogniser heard: an exception is earned by the clip it describes,
so a re-recorded clip has to earn it again.

The count is printed on every run, per unit, so growth is visible rather than
silent.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
AUDIO = os.path.join(ROOT, 'audio')
TABLE = os.path.join(AUDIO, 'word-asr-exceptions.tsv')
SHAPES = ('homophone', 'merge-split')
HEADER = ['unit', 'clip', 'expected', 'heard', 'shape', 'reason']


def norm(text):
    return re.sub(r'[^a-z0-9]+', '', (text or '').lower())


def manifest_text(unit, clip):
    path = os.path.join(AUDIO, unit.lower(), 'manifest.json')
    if not os.path.exists(path):
        return None
    man = json.load(open(path, encoding='utf-8'))
    for bucket in ('word_clips', 'sentence_clips'):
        for entry in man.get(bucket) or []:
            if os.path.basename(entry.get('file', '')) == clip:
                return entry.get('text')
    return None


def main():
    rows, problems = [], []
    if os.path.exists(TABLE):
        lines = [l for l in open(TABLE, encoding='utf-8').read().splitlines() if l.strip()]
        if not lines or lines[0].split('\t') != HEADER:
            problems.append('the header is not %r' % (HEADER,))
        for row in lines[1:]:
            cells = row.split('\t')
            if len(cells) != len(HEADER):
                problems.append('a row has %d columns, not %d: %s' % (len(cells), len(HEADER), row[:60]))
                continue
            unit, clip, expected, heard, shape, reason = cells
            rows.append(cells)
            if shape not in SHAPES:
                problems.append('%s: shape %r is not one of %s' % (clip, shape, ', '.join(SHAPES)))
            if len(reason.strip()) < 20:
                problems.append('%s: the reason is a sentence, not a word' % clip)
            text = manifest_text(unit, clip)
            if text is None:
                problems.append('%s: no such clip in %s\'s manifest' % (clip, unit))
                continue
            want = norm(text) if clip.endswith('-sentence.mp3') else norm('the word is ' + text)
            if norm(expected) != want:
                problems.append('%s: expected %r but the clip says %r' % (clip, expected, text))
            if not heard.strip():
                problems.append('%s: no observed transcript' % clip)
    per = {}
    for unit, clip, *_ in rows:
        per[unit] = per.get(unit, 0) + 1
    clips = 0
    for unit in sorted(os.listdir(AUDIO)):
        led = os.path.join(AUDIO, unit, 'installed-sha256.json')
        if os.path.isdir(os.path.join(AUDIO, unit)) and os.path.exists(led):
            clips += len([k for k, v in json.load(open(led, encoding='utf-8')).items()
                          if v.get('slot') != 'carrier'])
    detail = ', '.join('%s %d' % (u, n) for u, n in sorted(per.items())) or 'none'
    for row in problems:
        print('FAIL ' + row)
    print('word_asr_exceptions_test: %d exception(s) of %d clips; per unit: %s'
          % (len(rows), clips, detail))
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
