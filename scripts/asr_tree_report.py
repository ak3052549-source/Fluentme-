#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The ASR pass over every unit, resumable, with one row per unit.

verify_unit_audio.py checks one unit and keeps its transcripts in a cache; this
runs it unit by unit over the whole tree and records what each unit came back
with, so the pass can be stopped and picked up instead of needing one long run.

  /downloads/tts-venv/bin/python scripts/asr_tree_report.py --minutes 2
  /downloads/tts-venv/bin/python scripts/asr_tree_report.py --unit b2u39

Writes docs/asr-tree-report.tsv: unit, clips checked, mismatches, allowance,
number comparisons, and the words that came back wrong. A unit already in the
file with the same inputs key is not transcribed again.
"""
import argparse
import io
import json
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = '/downloads/b2audio'
REPORT = os.path.join(ROOT, 'docs', 'asr-tree-report.tsv')
VERIFY = os.path.join(ROOT, 'scripts', 'verify_unit_audio.py')


def units():
    out = []
    for name in sorted(os.listdir(AUDIO)):
        d = os.path.join(AUDIO, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'installed-sha256.json')):
            out.append(name)
    return out


def done():
    if not os.path.exists(REPORT):
        return {}
    rows = {}
    for line in io.open(REPORT, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        c = line.split('\t')
        rows[c[0]] = c
    return rows


def total_clips(d):
    p = os.path.join(d, 'installed-sha256.json')
    if not os.path.exists(p):
        return 0
    try:
        return len(json.load(io.open(p, encoding='utf-8')))
    except ValueError:
        return 0


def key(unit):
    p = os.path.join(ROOT, 'audio', unit.lower(), 'inputs.sha256')
    return io.open(p, encoding='utf-8').read().strip()[:12] if os.path.exists(p) else ''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--minutes', type=float, default=2.0)
    ap.add_argument('--unit')
    ap.add_argument('--batch', type=int, default=20, help='clips to transcribe in this pass')
    a = ap.parse_args()
    deadline = time.time() + a.minutes * 60
    have = done()
    todo = [a.unit] if a.unit else [u for u in units() if u not in have or have[u][1] != key(u)]
    if not os.path.exists(REPORT):
        io.open(REPORT, 'w', encoding='utf-8').write(
            '# unit\tclips\tmismatches\tallowance\tnumbers\tinput key\tthe words that came back wrong\n')
    ran = 0
    for unit in todo:
        if time.time() > deadline:
            break
        d = os.path.join(AUDIO, unit)
        cache = os.path.join(d, 'asr-transcripts.json')
        # Transcribe a batch first, then judge everything the cache holds. A unit is hundreds of
        # clips and one pass cannot finish inside a shell call, so the batch is what makes this
        # resumable; the cache is what makes the next pass continue instead of starting again.
        subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d, '--quiet',
                        '--batch', str(a.batch), '--cache', cache],
                       capture_output=True, text=True)
        r = subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d, '--quiet',
                            '--cache-only', '--cache', cache],
                           capture_output=True, text=True)
        out = r.stdout
        clips = mism = allow = nums = 0
        wrong = []
        for line in out.splitlines():
            s = line.strip()
            if 'checked ' in s and 'clips,' in s:
                try:
                    parts = s.split('checked ')[1].split(',')
                    clips = int(parts[0].split()[0])
                    mism = int(s.split('mismatches ')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('allowance used on '):
                try:
                    allow = int(s.split('on ')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('number comparison normalised on '):
                try:
                    nums = int(s.split('on ')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('FAIL ') and 'expected' in s:
                wrong.append(s[5:].strip())
        total = total_clips(d)
        partial = 'PARTIAL ' if total and clips < total else ''
        row = '%s\t%d\t%d\t%d\t%d\t%s\t%s%s\n' % (
            unit, clips, mism, allow, nums, key(unit), partial, ' ; '.join(wrong[:12]))
        # One row per unit, replaced rather than appended: an earlier run of this script appended a
        # row per attempt, so a unit that was still transcribing left duplicates that read as passes.
        lines = []
        if os.path.exists(REPORT):
            lines = [l for l in io.open(REPORT, encoding='utf-8').read().splitlines()
                     if l.startswith('#') or (l.split('\t')[0] != unit)]
        with io.open(REPORT, 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(lines) + '\n' + row)
        ran += 1
        print('%s: %d of %s clips judged, %d mismatches, %d allowed, %d number(s)%s'
              % (unit, clips, total or '?', mism, allow, nums, ' PARTIAL' if partial else ''))
    print('units left: %d' % max(0, len(todo) - ran))


if __name__ == '__main__':
    sys.exit(main())
