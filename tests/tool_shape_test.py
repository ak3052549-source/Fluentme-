#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The clip tools must read the shape the data has now.

Two tools broke silently when the Arabic gloss moved off the card and into a
language file: the manifest builder died on KeyError 'ar', and the installer
wrote a manifest listing 36 gloss clips for a unit that ships none. Neither
failure named the card shape, and both were found by hand.

So the shape is tested here: every unit's cards are read through the same code
the tools use, the gloss is resolved from the card or the language file, and the
manifest a tool would write names only files that exist.
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import make_clip_manifest as M  # noqa: E402

import unit_files  # noqa: E402


def main():
    files = unit_files.paths('card')
    if not files:
        print('FAIL: no card files matched; tool shape checked nothing')
        return 1
    bad = []
    rows = 0
    for key, path in files:
        unit = key.upper()
        cards = M.arr(path)
        try:
            man, _ = M.build_manifest(unit)
        except SystemExit as e:
            bad.append('%s: the manifest builder stopped: %s' % (unit, e))
            continue
        if len(man['word_clips']) != 2 * len(cards) or len(man['sentence_clips']) != len(cards):
            bad.append('%s: %d cards but %d word and %d sentence clips'
                       % (unit, len(cards), len(man['word_clips']), len(man['sentence_clips'])))
        ships_gloss = M.gloss_audio_shipped(unit)
        if ships_gloss and len(man['gloss_clips']) != len(cards):
            bad.append('%s: ships gloss audio but the manifest lists %d gloss clips for %d cards'
                       % (unit, len(man['gloss_clips']), len(cards)))
        if not ships_gloss and man['gloss_clips']:
            bad.append('%s: ships no gloss audio but the manifest invents %d gloss clips'
                       % (unit, len(man['gloss_clips'])))
        for key in ('word_clips', 'gloss_clips', 'sentence_clips'):
            for clip in man[key]:
                if not clip.get('text', '').strip():
                    bad.append('%s: %s has a blank text: %s' % (unit, key, clip['file']))
                if not os.path.exists(os.path.join(ROOT, clip['file'])):
                    bad.append('%s: %s names a file that is not there: %s' % (unit, key, clip['file']))
        rows += len(cards)
    print('tool shape: %d units, %d cards checked for generated word, gloss and sentence clip paths' % (len(files), rows))

    # The fault this test exists for, planted: a card with no gloss anywhere and a
    # unit that ships gloss audio. The builder must stop and name the card.
    try:
        M.resolve_gloss({'id': 'X-1'}, {}, 'B2U2')
        bad.append('a card with no gloss and no language entry did not stop the builder')
    except SystemExit as e:
        if 'X-1' not in str(e):
            bad.append('the builder stopped without naming the card: %s' % e)
        else:
            print('planted: a card with no gloss stops the builder and names it')

    # These two existing Kokoro manifests are regression fixtures for the
    # ownership marker. They do not select which units are checked above.
    for unit in ('B2U1', 'B2U2'):
        man_path = os.path.join(ROOT, 'audio/%s/manifest.json' % unit.lower())
        if not os.path.exists(man_path):
            continue
        import json
        cur = json.load(open(man_path, encoding='utf-8'))
        if cur.get('engine') != 'kokoro':
            bad.append('%s: the manifest lost its engine field, so the guard cannot see it' % unit)
    print('kokoro manifests keep their engine field, which is what the guard reads')

    if bad:
        for b in bad[:20]:
            print('FAIL: ' + b)
        return 1
    print('tool shape: every generated clip entry has text and a real file')
    return 0


if __name__ == '__main__':
    sys.exit(main())
