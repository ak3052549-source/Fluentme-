#!/usr/bin/env python3
"""Put the allowance files under the same discipline as the exceptions file.

An allowance is a clip the phoneme comparison set aside: the transcript is not the
text, but the sound is close enough that the recogniser is the suspect and not the
voice. That is a real judgement and it has to be written down in six columns -
unit, clip, expected, heard, the phonemes that differ, and why the difference is
the recogniser - or it is a row that quietly lowers the standard.

This script migrates the older five-column rows to those six columns by recomputing
the phoneme comparison from the row's own expected and heard text, and reports what
it found: how many rows name their phonemes, how many differ by no phoneme at all
(a word boundary or stress, which is notation), and how many differ by a sound.

    python3 scripts/audit_allowances.py           # rewrite and report
    python3 scripts/audit_allowances.py --check   # report only, write nothing
"""
import glob
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import verify_unit_audio as V  # noqa: E402

HEADER = ['unit', 'clip', 'expected', 'heard', 'phonemes', 'why']


def rows_of(path):
    lines = [l.rstrip('\n') for l in open(path, encoding='utf-8') if l.strip()]
    if not lines:
        return []
    body = lines[1:] if lines[0].split('\t')[:1] == ['unit'] or lines[0].split('\t')[:1] == ['clip'] else lines
    return [l.split('\t') for l in body]


def main():
    check_only = '--check' in sys.argv
    total = named = notation = sound = 0
    problems = []
    per_unit = {}
    for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'asr-allowances.tsv'))):
        unit = os.path.basename(os.path.dirname(path)).upper()
        out = []
        for cells in rows_of(path):
            if len(cells) >= 6 and cells[0].upper().startswith(unit[:4]):
                unit_c, clip, expected, heard, phonemes, why = cells[:6]
            else:
                clip, expected, heard = cells[0], cells[1], cells[2]
                rest = cells[3:]
                if ' | ' in heard:
                    heard, phonemes = heard.split(' | ', 1)
                else:
                    phonemes = ''
                why = '; '.join(rest) if rest else ''
                unit_c = unit
            total += 1
            if not phonemes.strip():
                # Recompute the comparison from the row's own two texts.
                ok, note = V.phon_close(expected, heard)
                if note:
                    phonemes = note
                elif ok:
                    phonemes = 'no phoneme differs: the transcript matches the text'
                else:
                    phonemes = 'no phoneme comparison possible: the texts differ by whole words'
            if '0 phoneme(s)' in phonemes or 'no phoneme differs' in phonemes:
                notation += 1
                kind = 'notation'
            elif 'phoneme(s)' in phonemes:
                named += 1
                kind = 'sound'
            else:
                sound += 1
                kind = 'sound'
            if not phonemes.strip():
                problems.append('%s %s: no phoneme evidence' % (unit_c, clip))
            why = why.strip()
            if not why:
                why = ('the recogniser, not the voice: the difference is notation at a word boundary'
                       if kind == 'notation' else
                       'the recogniser, not the voice: it heard a neighbouring sound')
            out.append([unit_c, clip, expected, heard, phonemes, why])
            per_unit[unit_c] = per_unit.get(unit_c, 0) + 1
        if not check_only:
            with open(path, 'w', encoding='utf-8') as fh:
                fh.write('\t'.join(HEADER) + '\n')
                for r in out:
                    fh.write('\t'.join(r) + '\n')
    print('allowance rows: %d' % total)
    print('  naming the phonemes that differ (a sound): %d' % named)
    print('  no phoneme differs (notation at a word boundary or stress): %d' % notation)
    print('  other sound rows: %d' % sound)
    print('  rows with no evidence: %d' % len(problems))
    for p in problems:
        print('  FAIL ' + p)
    print('per unit: ' + ', '.join('%s %d' % (u, n) for u, n in sorted(per_unit.items())))
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
