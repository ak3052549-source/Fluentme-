#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does every installed clip still say what its line says now?

Each unit's install records, per clip, the text it was generated from (installed-sha256.json: the
`text` field beside the hash). The tree has changed under those clips all day - sentences rewritten,
accepted orders added, a whole numbering scheme replaced - and nothing re-read the clips against the
text as it stands.

This does that comparison as text against text: it rebuilds each unit's manifest from the tree as it is
now (scripts/make_clip_manifest.py's own builder, so there is no second copy of the rule) and compares
every recorded text with the text that clip would be generated from today. A clip whose recorded text
no longer matches is stale: it says yesterday's sentence.

It cannot tell you the audio is right - it compares text to text, and trusts the install's hash to mean
the clip matches the text recorded beside it. A clip recorded from a wrong script and never changed
reads as agreeing here; only an ear or a recogniser finds that.

Run: python3 scripts/clip_text_probe.py
     python3 scripts/clip_text_probe.py --plant      (corrupts one recorded text, to prove it fails)
Writes docs/clip-text-mismatches.tsv, one row per stale clip.
"""
import argparse
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import make_clip_manifest as M  # noqa: E402

AUDIO = '/downloads/b2audio'
OUT = os.path.join(ROOT, 'docs', 'clip-text-mismatches.tsv')


def norm(s):
    # The recorder writes a sentence without its final full stop and the tree keeps it, so the stop is
    # not a difference. Case is not one either: a clip says the same words in any case.
    t = ' '.join(str(s or '').split()).strip().rstrip('.!?').lower()
    return t


def units():
    out = []
    for name in sorted(os.listdir(AUDIO)):
        d = os.path.join(AUDIO, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'installed-sha256.json')):
            out.append(name)
    return out


def current_text(unit):
    """Every clip this unit would generate today, keyed by the name it is installed under.

    The names are the installer's own: `<word id>-slow.mp3` and `-natural.mp3` say the word,
    `<word id>.carrier.wav` says "the word is X" (the carrier phrase the recogniser reads a bare word
    through), `<unit>S-<n>-sentence.mp3` says the example, `<unit>G-<n>-gloss.mp3` the gloss, and
    `lines/<dialogue id>-<n>-<who>.mp3` one line of a dialogue.
    """
    low = unit.lower()
    words = M.arr(os.path.join(ROOT, 'src/data/%s.ts' % low)) if os.path.exists(
        os.path.join(ROOT, 'src/data/%s.ts' % low)) else []
    out = {}
    lang = M.language_glosses(unit) if words else {}
    for w in words:
        n = w['id'].split('-')[1]
        for speed in ('slow', 'natural'):
            out['%s-%s.mp3' % (w['id'], speed)] = w['en']
        out['%s.carrier.wav' % w['id']] = 'the word is ' + str(w['en'])
        out['%sS-%s-sentence.mp3' % (unit, n)] = w.get('ex_en') or ''
        if w.get('ar'):
            try:
                out['%sG-%s-gloss.mp3' % (unit, n)] = M.resolve_gloss(w, lang, unit)
            except Exception:
                pass
    dlgpath = os.path.join(ROOT, 'src/data/%sdialogues.ts' % low)
    for d in (M.arr(dlgpath) if os.path.exists(dlgpath) else []):
        for i, line in enumerate(d.get('lines') or [], 1):
            for who in ('A', 'B'):
                if line.get('who') == who:
                    out['lines/%s-%02d-%s.mp3' % (d['id'], i, who)] = line['en']
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--plant', action='store_true', help='corrupt one recorded text, to prove a failure')
    args = ap.parse_args()
    rows = []
    checked = 0
    units_read = 0
    for unit in units():
        path = os.path.join(AUDIO, unit, 'installed-sha256.json')
        try:
            installed = json.load(io.open(path, encoding='utf-8'))
        except Exception as e:
            rows.append((unit, '(file)', 'could not read the install record: %s' % e, ''))
            continue
        want = current_text(unit)
        units_read += 1
        planted = False
        for name, rec in sorted(installed.items()):
            text = (rec or {}).get('text')
            if text is None:
                continue
            checked += 1
            now = want.get(name)
            if now is None:
                rows.append((unit, name, norm(text), '(no clip of this name is generated today)'))
                continue
            if args.plant and not planted and 'sentence' in name:
                text = text + ' and one word that was never there'
                planted = True
            if norm(text) != norm(now):
                rows.append((unit, name, norm(text), norm(now)))
        if args.plant and not planted:
            print('clip_text_probe: could not plant in %s - no sentence clip to corrupt' % unit)
    with io.open(OUT, 'w', encoding='utf-8') as f:
        f.write('# unit\tclip\trecorded text (what the audio says)\tcurrent text (what the line says now)\n')
        for r in rows:
            f.write('%s\t%s\t%s\t%s\n' % r)
    print('clip_text_probe: %d units, %d clips checked, %d disagree with the text as it stands now'
          % (units_read, checked, len(rows)))
    print('written to docs/clip-text-mismatches.tsv')
    return 1 if rows else 0


if __name__ == '__main__':
    sys.exit(main())
