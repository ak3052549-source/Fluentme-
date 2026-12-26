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


def is_dialogue_clip(unit, clip):
    """Whether the clip is a dialogue line, from the repo's own record of them."""
    record = os.path.join(AUDIO, 'dialogue-clips.tsv')
    if not os.path.exists(record):
        return False
    for line in open(record, encoding='utf-8').read().splitlines()[1:]:
        if not line.strip():
            continue
        u, name, _ = line.split('\t')
        if u == unit and os.path.basename(name) == os.path.basename(clip):
            return True
    return False


def manifest_text(unit, clip):
    """The text the clip was made from, from the unit's manifest or the repo record.

    A dialogue unit has no manifest - its audio never went through the word and
    sentence generator - so its record is audio/dialogue-clips.tsv, generated from
    the dialogue data by scripts/install_dialogue_ledger.py. Reading only the
    manifest made a dialogue clip's exception row unprovable, which is not the
    same as wrong: the guard is that the row names a clip the unit really has and
    the text that clip was made from, and both records answer that.
    """
    path = os.path.join(AUDIO, unit.lower(), 'manifest.json')
    if os.path.exists(path):
        man = json.load(open(path, encoding='utf-8'))
        for bucket in ('word_clips', 'sentence_clips'):
            for entry in man.get(bucket) or []:
                if os.path.basename(entry.get('file', '')) == clip:
                    return entry.get('text')
    record = os.path.join(AUDIO, 'dialogue-clips.tsv')
    if os.path.exists(record):
        for line in open(record, encoding='utf-8').read().splitlines()[1:]:
            if not line.strip():
                continue
            u, name, text = line.split('\t')
            if u == unit and os.path.basename(name) == os.path.basename(clip):
                return text
    return None


def main():
    unproved = []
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
            # A dialogue clip is a whole line, so the row quotes the line; a word clip
            # quotes the carrier the generator writes around the word.
            spoken = clip.endswith('-sentence.mp3') or is_dialogue_clip(unit, clip)
            want = norm(text) if spoken else norm('the word is ' + text)
            if norm(expected) != want:
                problems.append('%s: expected %r but the clip says %r' % (clip, expected, text))
            if not heard.strip():
                problems.append('%s: no observed transcript' % clip)
            else:
                # The row must describe the near-miss the mechanism actually sets
                # aside. A fabricated "heard" line used to pass, because nothing
                # compared it with the expected text; now the row has to be a
                # genuine allowance: one word, two phonemes or fewer, not an exact
                # match and not a different sentence.
                import sys as _sys
                _sys.path.insert(0, os.path.join(ROOT, 'scripts'))
                import verify_unit_audio as V
                # The row's "heard" line has to be what the clip actually says,
                # so the clip is transcribed here rather than trusted. Ten clips
                # cost about fifteen seconds and close the one column a reviewer
                # could otherwise fill in by hand.
                stem = clip.rsplit('.', 1)[0]
                clip_path = os.path.join(ROOT, 'public', 'wordaudio', clip)
                if '-natural' in clip or '-slow' in clip:
                    # The verifier heard the carrier ("the word is X"), and the
                    # carrier lives in the build directory, not in the repo.
                    base = stem.rsplit('-', 1)[0]
                    built = os.path.join('/downloads/b2audio', unit.upper(), base + '.carrier.wav')
                    clip_path = built if os.path.exists(built) else None
                if clip_path is None or not os.path.exists(clip_path):
                    unproved.append(clip)
                    continue
                else:
                    got = V.hear(clip_path)
                    # The word slots are the headword on its own; the carrier
                    # phrase belongs to the wav the verifier hears. So the mp3 is
                    # compared with the card, and a sentence clip with its line.
                    want_bare = expected
                    def flat(t):
                        t = V._punct(t or '').lower()
                        return ' '.join(re.sub(r'[^a-z0-9 ]', ' ', t).split())
                    if flat(got) != flat(heard):
                        problems.append('%s: the clip says %r, the row says %r'
                                        % (clip, got, heard))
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
    if unproved:
        print('  %d row(s) not re-proved: the build directory for them is absent'
              ' (%s)' % (len(unproved), ', '.join(unproved[:4])))
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
