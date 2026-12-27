#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does every rebuilt join carry the voice its own cast row names, and does that
row agree with the label the learner reads?

A join can reproduce today's engine perfectly and still be cast wrong: the six
B2 joins at D104, D107, D121, D132, D138 and D140 were built before the cast
change that moved women off the learner's voice, so their audio and their row
disagreed while every other check was green. The probe asked whether the audio
was made by today's engine. This asks whether it was made by the right voice.

Three questions per speaker, each answered from a different source, so no two
of them can agree by sharing an assumption:
  the file  - the voices recorded in the dialogue's own json
  the row   - docs/b2/voice-cast.tsv
  the label - the role label in src/listening.ts, read by cast_survey.label_gender
  the audio - median f0 per speaker, measured on the join as it ships

Only dialogues that were rebuilt (json carries "engine") are judged: a file we
did not generate has no row it promised to keep. A pitch outside its voice's
band is a finding, not a fault - it is named and left for a person.

Run: /downloads/tts-venv/bin/python scripts/cast_agreement.py
     ... --level C1        one level only
     ... --json            machine-readable
"""
import argparse
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import cast_survey as C  # noqa: E402
import verify_join_audio as J  # noqa: E402

LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')

# Measured tonight across the rebuilt tree, then widened by about 10 Hz each way
# so an ordinary line does not trip it. A voice outside its band is named, not fixed.
BAND = {
    'bm_george':  (120, 155),
    'am_michael': (95, 130),
    'am_onyx':    (75, 105),
    'af_bella':   (165, 200),
    'af_heart':   (160, 200),
}


def pitch(did):
    """Median f0 per speaker, recomputed when the join is newer than the cache."""
    cpath = os.path.join(C.PITCH_CACHE, did + '.json')
    mp3 = os.path.join(LISTEN, did + '.mp3')
    if os.path.exists(cpath) and os.path.getmtime(cpath) >= os.path.getmtime(mp3):
        return json.load(io.open(cpath, encoding='utf-8'))
    out = C._measure_pitch(did)
    os.makedirs(C.PITCH_CACHE, exist_ok=True)
    json.dump(out, io.open(cpath, 'w', encoding='utf-8'))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--level')
    ap.add_argument('--json', action='store_true')
    args = ap.parse_args()

    cast = C.known_cast()
    labels = C.roles()
    lv = J.dialogue_levels()
    findings = []
    judged = 0

    for name in sorted(os.listdir(LISTEN)):
        if not name.endswith('.json'):
            continue
        did = name[:-5]
        if not did.startswith('D'):
            continue
        if args.level and lv.get(did) != args.level:
            continue
        t = json.load(io.open(os.path.join(LISTEN, name), encoding='utf-8'))
        if 'engine' not in t:
            continue                      # not rebuilt by this pass: nothing promised
        judged += 1
        voices = t.get('voices') or {}
        rows = cast.get(did, {})
        heard = pitch(did)
        # Two speakers on one voice is a fault of its own: D176 was rebuilt with
        # both parts on af_bella, and every other question passed.
        by_voice = {}
        for spk in sorted(voices):
            by_voice.setdefault(voices[spk], []).append(spk)
        for v, spks in sorted(by_voice.items()):
            if len(spks) > 1:
                findings.append((did, '+'.join(spks), 'two speakers, one voice',
                                 'both on %s' % v))
        for spk in sorted(voices):
            v = voices[spk]
            row = rows.get(spk)
            if row and row != v:
                findings.append((did, spk, 'voice vs row',
                                 'the file says %s, the row says %s' % (v, row)))
            label = labels.get(did, {}).get(spk)
            g = C.label_gender(label) if label else None
            if row and g in ('m', 'f'):
                vg = C.voice_gender(row)
                if vg and vg != g:
                    findings.append((did, spk, 'row vs label',
                                     'the label %r is %s, the row is %s' % (label, g, row)))
            f0 = heard.get(spk)
            band = BAND.get(v)
            if f0 and band and not (band[0] <= f0 <= band[1]):
                findings.append((did, spk, 'pitch vs voice',
                                 '%s measured %s Hz, band %d-%d' % (v, f0, band[0], band[1])))

    if args.json:
        print(json.dumps({'judged': judged, 'findings': findings}, ensure_ascii=False))
    else:
        for did, spk, kind, why in findings:
            print('%s\t%s\t%s\t%s' % (did, spk, kind, why))
        print('%d rebuilt joins judged, %d findings' % (judged, len(findings)))
    return 1 if findings else 0


if __name__ == '__main__':
    sys.exit(main())
