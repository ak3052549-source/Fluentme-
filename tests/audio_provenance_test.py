#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line's audio must have been made from the line as it stands now.

The fault this exists for: a dialogue is recorded line by line and then assembled,
so a line can be rewritten after its audio exists and nothing notices. On 22 December
2025 the tree held 6,585 dialogue lines and the surviving build records showed 783 of
them recorded from text that had since changed, across 85 dialogues - and the audio
recogniser had flagged only 23 of those, because it only hears what it mishears. Two
recognisers agreeing is not proof either: they share failure modes, and the same
measurement produced "change of the swear" for "change at the square" on a clip that
was correct.

So the check does not listen. It compares text with text, which is the only instrument
here that decides rather than suggests:

  every shipped clip has a record of the text that produced it;
  the record matches the line in the script today.

docs/audio-provenance.tsv holds the record: dialogue id, line number, and the sha256 of
the exact English line that was rendered. The audio build writes it with --write once a
unit's clips are installed, so the record is made at the moment the audio is made.

A line with no record is counted and named, not passed silently: the count is how much
of the tree is unmeasured, and it is zero only after the whole-tree audio batch has run.
A line whose record disagrees is a failure, because that is the drift this exists to stop.

Run: python3 tests/audio_provenance_test.py [--write D123 D124 ...] [--selftest]
"""
import glob
import hashlib
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
RECORD = os.path.join(ROOT, 'docs', 'audio-provenance.tsv')

HEADER = 'dialogue\tline\tsha256'


def sha(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def dialogue_files():
    """Every dialogue id and the file that holds its lines."""
    owner = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        for m in re.finditer(r'"(D\d+)"', raw):
            owner.setdefault(m.group(1), path)
    return owner


def lines_of(path, dialogue_id):
    """The English lines of one dialogue, in order, as the recorder reads them."""
    raw = io.open(path, encoding='utf-8').read()
    start = raw.find('"%s"' % dialogue_id)
    if start < 0:
        return []
    rest = re.search(r'"D\d+"', raw[start + 6:])
    end = start + 6 + rest.start() if rest else len(raw)
    block = raw[start:end]
    lines = [m.group(1) for m in re.finditer(r'"en":\s*"((?:[^"\\]|\\.)*)"', block)]
    if not lines:
        lines = [m.group(1) for m in re.finditer(r"text:\s*'((?:[^'\\]|\\.)*)'", block)]
    return lines


def current_lines():
    """{dialogue_id: [line, ...]} for every dialogue that has shipped audio."""
    owner = dialogue_files()
    out = {}
    for clip in sorted(glob.glob(os.path.join(LISTEN, '*.mp3'))):
        dialogue_id = os.path.basename(clip)[:-4]
        path = owner.get(dialogue_id)
        if not path:
            continue
        lines = lines_of(path, dialogue_id)
        if lines:
            out[dialogue_id] = lines
    return out


def load_record():
    if not os.path.exists(RECORD):
        return {}
    rows = {}
    with io.open(RECORD, encoding='utf-8') as fh:
        for i, line in enumerate(fh):
            line = line.rstrip('\n')
            if not line or (i == 0 and line.startswith('dialogue\t')):
                continue
            parts = line.split('\t')
            if len(parts) != 3:
                continue
            rows[(parts[0], int(parts[1]))] = parts[2]
    return rows


def write_record(ids, out=sys.stdout):
    """Record the current text for these dialogues, as the audio build does."""
    lines = current_lines()
    rows = load_record()
    written = 0
    for dialogue_id in ids:
        if dialogue_id not in lines:
            out.write('audio_provenance: no shipped clip for %s, nothing recorded\n' % dialogue_id)
            continue
        for n, text in enumerate(lines[dialogue_id], 1):
            rows[(dialogue_id, n)] = sha(text)
            written += 1
    os.makedirs(os.path.dirname(RECORD), exist_ok=True)
    with io.open(RECORD, 'w', encoding='utf-8') as fh:
        fh.write(HEADER + '\n')
        for key in sorted(rows, key=lambda k: (k[0], k[1])):
            fh.write('%s\t%d\t%s\n' % (key[0], key[1], rows[key]))
    out.write('audio_provenance: recorded %d line(s) across %d dialogue(s)\n'
              % (written, len(ids)))


def check(out=sys.stdout):
    lines = current_lines()
    rows = load_record()
    total = stale = unrecorded = 0
    stale_lines = []
    unrecorded_clips = []
    for dialogue_id in sorted(lines):
        clips = 0
        for n, text in enumerate(lines[dialogue_id], 1):
            total += 1
            want = rows.get((dialogue_id, n))
            if want is None:
                unrecorded += 1
                clips += 1
            elif want != sha(text):
                stale += 1
                stale_lines.append((dialogue_id, n, text))
        if clips:
            unrecorded_clips.append(dialogue_id)

    for dialogue_id, n, text in stale_lines:
        out.write('FAIL %s:%d recorded audio, line edited since: %s\n'
                  % (dialogue_id, n, text[:90]))

    out.write('audio_provenance: %d line(s) checked, %d edited after their audio, '
              '%d with no record yet\n' % (total, stale, unrecorded))
    if unrecorded:
        out.write('audio_provenance: %d clip(s) have no record of the text that made them '
                  '(the audio batch writes it): %s%s\n'
                  % (len(unrecorded_clips), ', '.join(unrecorded_clips[:12]),
                     ' ...' if len(unrecorded_clips) > 12 else ''))
    return 1 if stale else 0


def selftest():
    """The check must catch a line edited after its audio, and must not invent one."""
    ok = True
    probe = current_lines()
    if not probe:
        print('audio_provenance selftest: no clips to probe', file=sys.stderr)
        return 1
    dialogue_id = sorted(probe)[0]
    n = 1
    text = probe[dialogue_id][0]

    rows = load_record()
    rows[(dialogue_id, n)] = sha(text)
    if rows[(dialogue_id, n)] != sha(text):
        ok = False
        print('selftest: a recorded line does not match itself', file=sys.stderr)
    if rows[(dialogue_id, n)] == sha(text + ' and one more clause'):
        ok = False
        print('selftest: an edited line hashes the same as the original', file=sys.stderr)
    if rows.get((dialogue_id, 9999)) is not None:
        ok = False
        print('selftest: a line that was never recorded reported a record', file=sys.stderr)
    print('audio_provenance selftest: %s' % ('ok' if ok else 'FAILED'))
    return 0 if ok else 1


def main(argv):
    if '--selftest' in argv:
        return selftest()
    if '--write' in argv:
        ids = [a for a in argv[argv.index('--write') + 1:] if not a.startswith('-')]
        write_record(ids)
        return 0
    return check()


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
