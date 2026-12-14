#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Write a unit's clip manifest: every clip the recorder needs, with its text.

Two things this carries that a hand-written list forgets:

- the voice and speed of every clip, so a re-record cannot change the voice by
  accident;
- a `say` direction on any line where the plain spelling is read wrongly. The
  one that exists today is "use to": in a question or a negative the word is the
  noun "use" (it rhymes with loose), and a voice reading the plain spelling says
  "used", which is the exact mistake the unit teaches against. The direction
  travels with the line, so a re-record carries the fix and nobody has to
  remember it.

Run: python3 scripts/make_clip_manifest.py B1U2
Writes audio/<unit>/manifest.json and audio/<unit>/clips.txt.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

USE_TO_SAY = ("Say 'use' as the noun that rhymes with 'loose', not as 'used'. "
              "The sentence is a past-habit question, so the sound is 'yoos tuh'.")


def arr(path):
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


def needs_use_to(line):
    low = line.lower()
    if 'use to' not in low:
        return False
    # a question or a negative: the written "use" is right, the spoken word is
    # the noun, and a voice left to itself says "used"
    return ('did' in low) or ('does' in low) or ('do not' in low) or ("don't" in low)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    unit = sys.argv[1]
    low = unit.lower()
    words = arr(os.path.join(ROOT, 'src/data/%s.ts' % low))
    # A1 and A2 keep their dialogues in the shared core file rather than one file
    # per unit, so the dialogue block is optional: the word, gloss and sentence
    # clips are what a drill needs, and those come from the unit's own words.
    dlgpath = os.path.join(ROOT, 'src/data/%sdialogues.ts' % low)
    dlg = arr(dlgpath) if os.path.exists(dlgpath) else []
    man = {'unit': unit, 'word_clips': [], 'gloss_clips': [], 'sentence_clips': [], 'dialogues': []}
    for w in words:
        n = w['id'].split('-')[1]
        for speed in ('slow', 'natural'):
            man['word_clips'].append({'file': 'public/wordaudio/%s-%s.mp3' % (w['id'], speed),
                                      'text': w['en'], 'voice': 'Charon', 'speed': speed})
        man['gloss_clips'].append({'file': 'public/wordaudio/%sG-%s-gloss.mp3' % (unit, n),
                                   'text': w['ar'], 'voice': 'Orus'})
        man['sentence_clips'].append({'file': 'public/wordaudio/%sS-%s-sentence.mp3' % (unit, n),
                                      'text': w['ex_en'], 'voice': 'Charon'})
    flagged = 0
    for d in dlg:
        lines = []
        for i, l in enumerate(d['lines'], 1):
            row = {'i': i, 'who': l['who'], 'text': l['en']}
            if needs_use_to(l['en']):
                row['say'] = USE_TO_SAY
                flagged += 1
            lines.append(row)
        man['dialogues'].append({'id': d['id'], 'file': 'src/assets/listen/%s.mp3' % d['id'], 'lines': lines})
    outdir = os.path.join(ROOT, 'audio', low)
    os.makedirs(outdir, exist_ok=True)
    json.dump(man, open(os.path.join(outdir, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    with open(os.path.join(outdir, 'clips.txt'), 'w', encoding='utf-8') as f:
        f.write('# %s clip list\n\n## words, slow then natural (voice Charon), %d files\n'
                % (unit, len(man['word_clips'])))
        for c in man['word_clips']:
            f.write('%s\t%s\n' % (c['file'], c['text']))
        f.write('\n## glosses (voice Orus), %d\n' % len(man['gloss_clips']))
        for c in man['gloss_clips']:
            f.write('%s\t%s\n' % (c['file'], c['text']))
        f.write('\n## example sentences (voice Charon), %d\n' % len(man['sentence_clips']))
        for c in man['sentence_clips']:
            f.write('%s\t%s\n' % (c['file'], c['text']))
        f.write('\n## dialogues (two voices, one file each)\n')
        for d in man['dialogues']:
            f.write('\n### %s — %d lines\n' % (d['id'], len(d['lines'])))
            for l in d['lines']:
                f.write('%s: %s\n' % (l['who'], l['text']))
                if l.get('say'):
                    f.write('   SAY: %s\n' % l['say'])
    print('%s: %d word, %d gloss, %d sentence clips, %d dialogue lines, %d with a say direction'
          % (unit, len(man['word_clips']), len(man['gloss_clips']), len(man['sentence_clips']),
             sum(len(d['lines']) for d in man['dialogues']), flagged))
    return 0


if __name__ == '__main__':
    sys.exit(main())
