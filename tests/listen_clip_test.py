#!/usr/bin/env python3
"""Every listening item in every exam points at a clip that exists.

The fault this exists for: an item whose clip was never rendered still counts as
a listening item, still sits in the paper, and cannot be answered by ear. The
learner either guesses or is stopped, and nothing in the tree said so - the
count of listening items was right and the item was unanswerable.

An item names its recording one of two ways, and this follows the same two the
screen does (src/UnitExam.tsx, resolveStored): an `audioId`, or a `listenIndex`
into the unit's own list in src/pathmap.ts. A clip exists when that id is a key
in DLG_AUDIO in src/listenAudio.ts, which is generated from the files on disk.

The denominator is printed: items read, per level, and how many name a clip. A
count of zero problems means nothing without it.

Run: python3 tests/listen_clip_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def unit_texts():
    text = open(os.path.join(ROOT, 'src', 'pathmap.ts'), encoding='utf-8').read()
    block = text[text.index('UNIT_TEXTS'):]
    block = block[block.index('{'):block.index('};')]
    out = {}
    for m in re.finditer(r"([A-Z0-9]+):\s*\[([^\]]*)\]", block):
        out[m.group(1)] = re.findall(r"'([A-Z0-9]+)'", m.group(2))
    return out


def clips():
    text = open(os.path.join(ROOT, 'src', 'listenAudio.ts'), encoding='utf-8').read()
    block = text[text.index('DLG_AUDIO'):]
    block = block[block.index('{'):block.index('};')]
    return set(re.findall(r'^\s*([A-Z0-9]+):', block, re.M))


def exams():
    for path in sorted(glob.glob(os.path.join(ROOT, 'src', 'data', '*exam.ts'))):
        name = os.path.basename(path)
        m = re.fullmatch(r'([a-z0-9]+)exam\.ts', name)
        if not m or name.endswith('levelexam.ts'):
            continue
        text = open(path, encoding='utf-8').read()
        start = re.search(r'export const \w+\s*=\s*', text)
        arr = json.JSONDecoder().raw_decode(text[start.end():])[0]
        yield m.group(1).upper(), arr


def main():
    texts = unit_texts()
    have = clips()
    if len(have) < 100:
        print('FAIL: read only %d clips from listenAudio.ts - the reader is not seeing the file'
              % len(have))
        return 1
    read = 0
    named = 0
    bad = []
    per_level = {}
    for unit, items in exams():
        # A1's units are U1..U9 with no level prefix, so they need their own rule
        # or they report as "U", "U1", "U2" - which is what the first version did.
        level = 'A1' if re.fullmatch(r'U\d+', unit) else re.match(r'^([A-Z][12])', unit).group(1)
        for item in items:
            if item.get('kind') != 'listen':
                continue
            read += 1
            per_level[level] = per_level.get(level, 0) + 1
            audio = item.get('audioId')
            if not audio and item.get('listenIndex'):
                own = texts.get(unit, [])
                i = item['listenIndex'] - 1
                audio = own[i] if 0 <= i < len(own) else None
            if not audio:
                bad.append((unit, item.get('prompt', '')[:60], 'no audioId and no listenIndex'))
                continue
            named += 1
            if audio not in have:
                bad.append((unit, item.get('prompt', '')[:60], audio + ' has no clip'))
    print('clips known: %d' % len(have))
    print('listening items read: %d' % read)
    print('  by level: ' + ', '.join('%s %d' % (k, per_level[k]) for k in sorted(per_level)))
    print('items naming a clip: %d' % named)
    for unit, prompt, why in bad[:20]:
        print('   %s | %s | %s' % (unit, prompt, why))
    if bad:
        print('FAIL: %d listening item(s) cannot be heard' % len(bad))
        return 1
    print('PASS: every listening item names a clip that exists, and %d were read.' % read)
    return 0


if __name__ == '__main__':
    sys.exit(main())
