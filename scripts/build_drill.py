#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build one unit's drill track from its clips.

What plays, per entry, in the order docs/drill-audio.md fixes: the word from its
shipped word clip, 0.35 s, the Arabic gloss, 0.35 s, the example sentence, 2 s,
the same sentence again, 2 s. The track ends on the repeated sentence with no
trailing gap.

Each clip is trimmed of leading and trailing silence with a 0.05 s pad kept, then
concatenated with silence at the two gap lengths. The arithmetic is checked: the
computed length must match the encoded file, and a join that drops or repeats a
clip shows up as a mismatch rather than as a track that plays slightly wrong.

Writes public/drill/<UNIT>.mp3 and prints the manifest entry and the DRILL block
for src/data/drill.ts, so the two sources of truth can be updated from one
measurement.

Run: python3 scripts/build_drill.py <UNIT> <clip-dir> <gloss-prefix> <sentence-prefix>
     e.g. python3 scripts/build_drill.py A2U5 /downloads/u5drill U5G U5S
"""
import json
import os
import re
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
GAP_SHORT = 0.35
GAP_LONG = 2.0
PAD = 0.05


def pcm(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le',
                          '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def trim(x):
    frame = int(SR * 0.01)
    n = len(x) // frame
    if n == 0:
        return x
    fr = x[:n * frame].reshape(-1, frame)
    rms = np.sqrt((fr ** 2).mean(axis=1) + 1e-12)
    db = 20 * np.log10(rms + 1e-12)
    loud = np.flatnonzero(db > max(db.max() - 45.0, -60.0))
    if len(loud) == 0:
        return x
    a = max(0, int(loud[0] * frame - PAD * SR))
    b = min(len(x), int((loud[-1] + 1) * frame + PAD * SR))
    return x[a:b]


def words_of(unit):
    """The unit's words, in the order the drill plays them."""
    num = re.sub(r'[^0-9]', '', unit)
    path = os.path.join(ROOT, 'src/data/%s.ts' % unit.lower())
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def clip_paths(unit):
    """The unit's gloss and sentence clips, in word order.

    Two shapes exist: a recording drop with every clip named <prefix>-<nn>.mp3, and
    a unit manifest that lists each clip by its own file name. Reading the manifest
    is the one that survives a re-record, because the names come from the file that
    says what each clip is, not from a convention the drop has to remember.
    """
    man = os.path.join(ROOT, 'audio', unit.lower(), 'manifest.json')
    if not os.path.exists(man):
        return None
    m = json.load(open(man, encoding='utf-8'))

    def ordered(key):
        out = []
        for c in m.get(key) or []:
            n = int(re.search(r'-(\d+)-', c['file']).group(1))
            out.append((n, os.path.join(ROOT, c['file'])))
        return [p for _, p in sorted(out)]

    return ordered('gloss_clips'), ordered('sentence_clips')


def rewrite_drill_ts(path, man):
    """Rebuild the DRILL record's body from the manifest, and nothing else.

    The first two versions of this writer each damaged the file: one appended a
    unit block into the marathon record, and the next one's regex, run again over
    that misplaced block, ate everything to the next matching line. A file that
    holds a record of records is not a place for line matching.

    So the whole body is regenerated from public/drill/manifest.json, which is the
    record of every track that was measured, and the write is refused unless the
    file still has the parts this function does not own.
    """
    ts = open(path, encoding='utf-8').read()
    start = ts.index('export const DRILL:')
    open_at = ts.index('{', start)
    depth, i = 0, open_at
    while True:
        if ts[i] == '{':
            depth += 1
        elif ts[i] == '}':
            depth -= 1
            if depth == 0:
                break
        i += 1
    close_at = i
    if ts[close_at + 1:close_at + 3].strip() != ';':
        raise SystemExit('drill.ts: the DRILL record does not end in }; - not touching it')
    order = [m.group(1) for m in re.finditer(r'^    ([A-Za-z0-9]+): \{$', ts[open_at:close_at], re.M)]
    units = list(man['units'])
    ordered = [u for u in order if u in units] + [u for u in units if u not in order]
    blocks = []
    for unit in ordered:
        entry = man['units'][unit]
        block = ['    %s: {' % unit, '        duration: %s,' % json.dumps(entry['duration']), '        entries: [']
        block += ['            { i: %d, id: "%s", start: %s },' % (e['i'], e['id'], e['start'])
                  for e in entry['entries']]
        block += ['        ],', '    },']
        blocks.append('\n'.join(block))
    body = '\n' + '\n'.join(blocks) + '\n'
    out = ts[:open_at + 1] + body + ts[close_at:]
    for marker in ('export function drillUrl', 'export const MARATHONS:', 'export type Marathon'):
        if marker not in out:
            raise SystemExit('drill.ts: the rewrite would lose %r - not written' % marker)
    if out.count('{') - out.count('}') != ts.count('{') - ts.count('}'):
        raise SystemExit('drill.ts: the rewrite would leave the braces unbalanced - not written')
    # The floor used to be a line count, and a line count is the wrong question: a
    # re-topic that removes twelve cards writes a shorter block and was refused,
    # while a bug that deleted fifty lines would have passed. The question is
    # whether the file still agrees with the units it describes, so the check is
    # structural: the set of unit blocks is unchanged, and the unit this run wrote
    # has exactly one entry per card the unit holds, in card order.
    units_before = re.findall(r'^    ([A-Z0-9]+): \{$', ts, re.M)
    units_after = re.findall(r'^    ([A-Z0-9]+): \{$', out, re.M)
    if units_before != units_after:
        raise SystemExit('drill.ts: the rewrite would change the unit blocks (%d -> %d) - not written'
                         % (len(units_before), len(units_after)))
    block = re.search(r'^    %s: \{\s*duration: [0-9.]+,?\s*entries: \[(.*?)\],\s*\},' % unit, out, re.M | re.S)
    if not block:
        raise SystemExit('drill.ts: the rewrite would leave no block for %s - not written' % unit)
    written = re.findall(r'id: "([A-Z0-9-]+)"', block.group(1))
    expected = [w['id'] for w in words_of(unit)]
    if written != expected:
        raise SystemExit('drill.ts: %s block holds %d entries against %d cards - not written'
                         % (unit, len(written), len(expected)))
    tmp = path + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(out)
    os.replace(tmp, path)


def main():
    if len(sys.argv) < 5 and '--manifest' not in sys.argv:
        print(__doc__)
        return 2
    unit = sys.argv[1]
    from_manifest = clip_paths(unit)
    if '--manifest' in sys.argv or from_manifest:
        if not from_manifest:
            print('no manifest at audio/%s/manifest.json' % unit.lower())
            return 1
        gpaths, spaths = from_manifest
    else:
        clipdir, gpre, spre = sys.argv[2:5]
        gpaths = spaths = None
    words = words_of(unit)
    # A level whose gloss is text has no Arabic clip to play, so the entry is the
    # word and then its sentence twice. Reading a gloss it does not have would put
    # a missing file in the track; playing one it does not ship would be worse.
    no_gloss = gpaths is not None and not gpaths
    if no_gloss:
        print('%s: no gloss clips, the entry is word then sentence twice' % unit)
    parts = []
    starts = []
    t = 0.0
    gaps = lambda sec: np.zeros(int(sec * SR), dtype=np.float32)
    for k, w in enumerate(words, 1):
        wid = w['id']
        wpath = os.path.join(ROOT, 'public/wordaudio/%s-natural.mp3' % wid)
        if no_gloss:
            spath = spaths[k - 1]
            gpath = None
        elif gpaths:
            gpath, spath = gpaths[k - 1], spaths[k - 1]
        else:
            gpath = os.path.join(clipdir, '%s-%02d.mp3' % (gpre, k))
            spath = os.path.join(clipdir, '%s-%02d.mp3' % (spre, k))
        for p in [wpath] + ([gpath] if gpath else []) + [spath]:
            if not os.path.exists(p):
                print('missing clip: %s' % p)
                return 1
        word = trim(pcm(wpath))
        sent = trim(pcm(spath))
        starts.append(round(t, 2))
        if no_gloss:
            parts += [word, gaps(GAP_SHORT), sent, gaps(GAP_LONG), sent, gaps(GAP_LONG)]
            t += (len(word) + 2 * len(sent)) / SR + GAP_SHORT + GAP_LONG * 2
        else:
            gloss = trim(pcm(gpath))
            parts += [word, gaps(GAP_SHORT), gloss, gaps(GAP_SHORT), sent, gaps(GAP_LONG), sent, gaps(GAP_LONG)]
            t += (len(word) + len(gloss) + 2 * len(sent)) / SR + GAP_SHORT * 2 + GAP_LONG * 2
    parts = parts[:-1]  # no gap after the last repeated sentence
    audio = np.concatenate(parts)
    t -= GAP_LONG
    out = os.path.join(ROOT, 'public/drill/%s.mp3' % unit)
    pcm16 = np.clip(audio * 32767.0, -32768, 32767).astype('<i2')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1',
                    '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', out],
                   input=pcm16.tobytes(), check=True)
    measured = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                     '-of', 'default=nw=1:nk=1', out], capture_output=True, text=True).stdout.strip())
    print('%s: %d entries, computed %.2fs, measured %.2fs, difference %.3fs'
          % (unit, len(words), t, measured, abs(measured - t)))
    entries = [{'i': k, 'id': w['id'], 'start': starts[k - 1]} for k, w in enumerate(words, 1)]
    print('\n-- manifest entry --')
    print(json.dumps({'duration': round(measured, 2), 'entries': entries}, ensure_ascii=False))
    print('\n-- src/data/drill.ts block --')
    print('    %s: {' % unit)
    print('        duration: %.2f,' % measured)
    print('        entries: [')
    for e in entries:
        print('            { i: %d, id: "%s", start: %s },' % (e['i'], e['id'], e['start']))
    print('        ],\n    },')
    if abs(measured - t) > 0.1:
        print('\nWARNING: computed and measured do not agree; a clip may be missing or doubled.')
        return 1
    if '--write' in sys.argv:
        # One command per unit, and the two files that describe the track cannot
        # disagree with the mp3 they were measured from.
        man_path = os.path.join(ROOT, 'public/drill/manifest.json')
        man = json.load(open(man_path, encoding='utf-8'))
        man.setdefault('units', {})[unit] = {'duration': round(measured, 2), 'entries': entries}
        with open(man_path, 'w', encoding='utf-8') as fh:
            json.dump(man, fh, ensure_ascii=False, indent=1, sort_keys=True)
        ts_path = os.path.join(ROOT, 'src/data/drill.ts')
        rewrite_drill_ts(ts_path, man)
        print('wrote public/drill/manifest.json and src/data/drill.ts')
    return 0


if __name__ == '__main__':
    sys.exit(main())
