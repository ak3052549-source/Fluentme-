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


def language_glosses(unit):
    """The Arabic meanings for a unit whose cards do not carry them.

    The gloss used to be a field on the card. It is now a language file keyed by
    card id, so a tool that reads only the card finds no gloss and either crashes
    or writes an empty one. Both tools read it from here.
    """
    path = os.path.join(ROOT, 'src/data/lang/ar/%s.ts' % unit.lower())
    if not os.path.exists(path):
        return {}
    s = open(path, encoding='utf-8').read()
    i = s.index('= {') + 2
    return json.loads(s[i:].rstrip().rstrip(';'))


def gloss_audio_shipped(unit):
    """Whether this unit's Arabic gloss was recorded at all.

    B2's gloss is text: the local engine does not speak Arabic, so those units
    ship no gloss clip and a manifest that lists one describes a file nobody can
    produce. Decided by what is on disk, not by the level name.
    """
    return os.path.exists(os.path.join(ROOT, 'public/wordaudio/%sG-1-gloss.mp3' % unit))


def resolve_gloss(card, lang, unit):
    """A card's Arabic, from the card or from the unit's language file.

    Raises rather than writing an empty gloss: a manifest with a blank text is a
    clip nobody can record, and it fails later as a mysterious missing file.
    """
    gloss = (card.get('ar') or lang.get(card['id']) or '').strip()
    if not gloss:
        raise SystemExit('%s (%s): no Arabic gloss on the card or in the language file'
                         % (card['id'], unit))
    return gloss


def build_manifest(unit):
    """The manifest for a unit, without writing it."""
    low = unit.lower()
    words = arr(os.path.join(ROOT, 'src/data/%s.ts' % low))
    lang = language_glosses(unit)
    with_gloss = gloss_audio_shipped(unit)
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
        if with_gloss:
            gloss = resolve_gloss(w, lang, unit)
            man['gloss_clips'].append({'file': 'public/wordaudio/%sG-%s-gloss.mp3' % (unit, n),
                                       'text': gloss, 'voice': 'Orus'})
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
    return man, flagged


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    unit = sys.argv[1]
    low = unit.lower()
    existing = os.path.join(ROOT, 'audio', low, 'manifest.json')
    if os.path.exists(existing):
        try:
            current = json.load(open(existing, encoding='utf-8'))
        except Exception:
            current = {}
        # A Kokoro unit's manifest is written by its generator, with the clip
        # text and the voice that actually recorded it. Rewriting it from this
        # script would replace that with the old engine's names.
        if current.get('engine') == 'kokoro':
            print('%s: audio/%s/manifest.json belongs to the Kokoro generator; left alone'
                  % (unit, low))
            return 0
    man, flagged = build_manifest(unit)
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
