#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A cast row's last note and its voice must agree about the speaker's sex.

The cast file is two records of one fact: the voice column, which is what the audio generator
reads (af_/bf_ is a woman, am_/bm_ a man), and the note column, which is the reasoning a reader
sees. Nothing compared them. On 1 January a reviewer read «recast to the label مديرة الفرع (a man)»
on D234's A row and concluded the clip had been voiced against its own label - a fair reading of
a sentence in isolation, and wrong: the note is an append-only history and its LAST entry for that
row reads «(a woman)», which is what the voice is.

That is why this check reads the last annotation rather than any of them. A history chain that is
read from the front looks like a fault every time it was ever corrected.

What it cannot conclude: it compares two columns in one file. A row whose note is silent about
sex, or whose voice is not one of the known prefixes, is counted as unchecked rather than passed.
And it says nothing about whether the voice suits the scene - only that the file does not
contradict itself.

Run: python3 tests/cast_note_voice_test.py [--list]
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAST = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')
FEMALE = ('af_', 'bf_')
MALE = ('am_', 'bm_')
NOTE = re.compile(r'\((a man|a woman)\)')


def main():
    listing = '--list' in sys.argv
    if not os.path.exists(CAST):
        print('cast_note_voice_test: FAIL -- no cast file, so this check asserted nothing')
        return 1
    rows = checked = silent = 0
    bad = []
    for line in io.open(CAST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) < 3:
            continue
        rows += 1
        voice = p[2].strip()
        note = p[3] if len(p) > 3 else ''
        hits = NOTE.findall(note)
        if not hits:
            silent += 1
            continue
        if not voice.startswith(FEMALE + MALE):
            silent += 1
            continue
        last = hits[-1]
        said = 'f' if last == 'a woman' else 'm'
        is_ = 'f' if voice.startswith(FEMALE) else 'm'
        checked += 1
        if said != is_:
            bad.append('%s %s: the voice is %s (%s) and the last note says (%s)'
                       % (p[0].strip(), p[1].strip(), voice,
                          'a woman' if is_ == 'f' else 'a man', last))
    if listing:
        for b in bad:
            print('  ' + b)
    print('cast_note_voice_test: %d row(s), %d carry a sex note and a known voice, %d have nothing '
          'to compare' % (rows, checked, silent))
    if bad:
        print('FAIL: %d row(s) where the note and the voice disagree about the speaker' % len(bad))
        return 1
    print('ok: every note that names a sex agrees with the voice on the same row')
    return 0


if __name__ == '__main__':
    sys.exit(main())
