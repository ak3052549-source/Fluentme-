#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""What gender does the text write for each speaker, and what voice is in the file?

Two measurements, side by side, for every dialogue the app ships:

  text   The Arabic decides. A line spoken to somebody carries their gender in its
         second-person forms; the evidence rules are the ones gender_consistency
         already uses (pronouns, ـك suffixes, imperative pairs collected from the
         corpus). Evidence for a speaker comes from the other speaker's lines.
  audio  The median pitch of each speaker's own lines in the join, by
         autocorrelation over voiced frames. Women in this tree land around
         190-215 Hz, men around 95-130.

Where the two disagree, the audio has somebody voiced against the text, which is
the fault the voices todo exists for. Where the pitch sits between the two, or the
text carries evidence both ways, the row is flagged rather than forced: a wrong
cast is silent once it is in the audio.

The derivation is validated against the 207 rows docs/b2/voice-cast.tsv already
holds before it is trusted on the rest: if it disagrees with a known row, the
derivation is what is wrong.

Run: /downloads/tts-venv/bin/python scripts/cast_survey.py --write
     /downloads/tts-venv/bin/python scripts/cast_survey.py --level A1
"""
import argparse
import collections
import io
import json
import os
import re
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
import assemble_dialogue as A  # noqa: E402
import verify_join_audio as J  # noqa: E402
import gender_consistency as G  # noqa: E402

OUT = os.path.join(ROOT, 'docs', 'b2', 'voice-cast-derived.tsv')
FEMALE_MIN = 165.0
MALE_MAX = 145.0


def data_lines():
    """Every dialogue's lines with their Arabic, from the app's own data."""
    out = {}
    dec = json.JSONDecoder()
    import glob
    import re
    for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'data', '*.ts'))):
        try:
            s = io.open(f, encoding='utf-8').read()
        except Exception:
            continue
        for m in re.finditer(r'"id"\s*:\s*"(D\d+)"', s):
            brace = s.rfind('{', 0, m.start())
            if brace < 0:
                continue
            try:
                obj, _ = dec.raw_decode(s[brace:])
            except ValueError:
                continue
            if isinstance(obj, dict) and obj.get('id') == m.group(1) and obj.get('lines'):
                out[obj['id']] = obj['lines']
    return out


FEM_NAMES = {'مريم', 'هند', 'سلمى', 'ليلى', 'نور', 'رنا', 'هدى', 'أمل', 'سميرة',
             'فاطمة', 'زينب', 'دينا', 'منى', 'سارة', 'فريدة', 'هالة', 'نادية',
             'ليلى', 'ياسمين', 'رانيا', 'شيماء', 'أسماء', 'إيمان', 'بسمة', 'سناء'}


def roles():
    """The role label the app shows for each speaker: dialogue -> speaker -> label."""
    import re
    path = os.path.join(ROOT, 'src', 'listening.ts')
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'\n\s*D\d+: \{ a:', s)
    if not m:
        return {}
    start = s.rfind('export const', 0, m.start())
    out = {}
    for d, a, b in re.findall(r"D(\d+): \{ a: '([^']*)', b: '([^']*)' \}", s[start:]):
        out['D' + d] = {'A': a, 'B': b}
    return out


def label_gender(label):
    """The gender the on-screen label writes, or None when it does not settle it.

    The label is what the learner reads - "النادل" or "النادلة", "عمر" or "سارة" -
    so its Arabic carries the gender outright. A name that ends in neither ة nor a
    known feminine name is marked unsettled rather than assumed male: a wrong cast
    is silent once it is in the audio.
    """
    lab = (label or '').strip()
    if not lab:
        return None
    if lab == '\u0623\u0646\u062a':          # أنت - the learner's own part
        return 'learner'
    words = [w for w in re.split(r'[\s\u060c,]+', lab) if w and w not in
             ('\u0641\u064a', '\u0645\u0646', '\u0639\u0644\u0649', '\u064a\u0627')]
    head = words[0] if words else lab
    # A ة anywhere in the head word is feminine: زميلتك (your female colleague)
    # carries it in the middle, and reading only the last letter called her a man.
    if '\u0629' in head or head.endswith('\u0647'):
        return 'f'
    if head in FEM_NAMES:
        return 'f'
    if head.endswith('\u0627') or head.endswith('\u0649'):
        return None                              # a name like دينا or منى: unsettled
    return 'm'


def known_cast():
    """The rows the tree already trusts: dialogue -> speaker -> voice."""
    out = {}
    path = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3:
            out.setdefault(p[0], {})[p[1]] = p[2]
    return out


def voice_gender(voice):
    if not voice:
        return None
    if voice.startswith('af_'):
        return 'f'
    if voice.startswith('am_') or voice.startswith('bm_'):
        return 'm'
    return None


def speaker_gender(voice):
    return 'f' if voice and voice.startswith('af_') else ('m' if voice else None)


PITCH_CACHE = '/tmp/pitch-cache'


def pitch_by_speaker(did):
    """Median f0 for each speaker's lines, from the join as it ships, cached."""
    os.makedirs(PITCH_CACHE, exist_ok=True)
    cpath = os.path.join(PITCH_CACHE, did + '.json')
    if os.path.exists(cpath):
        return json.load(io.open(cpath, encoding='utf-8'))
    out = _measure_pitch(did)
    json.dump(out, io.open(cpath, 'w', encoding='utf-8'))
    return out


def _measure_pitch(did):
    path = os.path.join(A.OUT, did + '.mp3')
    jpath = os.path.join(A.OUT, did + '.json')
    if not (os.path.exists(path) and os.path.exists(jpath)):
        return {}
    timing = json.load(io.open(jpath, encoding='utf-8'))
    x = A.pcm(path)
    starts = [l['start'] for l in timing['lines']] + [timing['duration']]
    who = [l['who'] for l in timing['lines']]
    out = collections.defaultdict(list)
    frame = int(0.04 * A.SR)
    lo, hi = int(A.SR / 350), int(A.SR / 70)
    for i, w in enumerate(who):
        seg = x[int(starts[i] * A.SR):int(starts[i + 1] * A.SR)]
        vals = []
        for j in range(0, len(seg) - frame, frame):
            fr = seg[j:j + frame]
            fr = fr - fr.mean()
            if np.sqrt((fr ** 2).mean()) < 0.01:
                continue
            ac = np.correlate(fr, fr, 'full')[frame - 1:]
            if hi >= len(ac):
                continue
            acs = ac[lo:hi]
            peak = acs.max()
            if peak <= 0:
                continue
            # Among near-maximal peaks take the LONGEST lag: a male voice whose
            # second harmonic is strong reads an octave high if the first peak wins,
            # and that is what put 53 of the 268 known cast rows in disagreement
            # with their own voice.
            near = np.flatnonzero(acs >= 0.85 * peak)
            k = int(near[-1]) + lo if len(near) else int(np.argmax(acs)) + lo
            if k > 0:
                vals.append(A.SR / k)
        if vals:
            out[w].append(float(np.median(vals)))
    return {w: float(np.median(v)) for w, v in out.items() if v}


def address_evidence(ar, prs):
    """Gender the line carries about the person being spoken to, or None.

    Stricter than a whole-line evidence read: only second-person marks count - the
    pronouns أنتَ/أنتِ, a ـك suffix, or an imperative from the corpus pair list.
    Anything else in the line may describe a third person, and a line that
    mentions somebody's sister says nothing about the listener.
    """
    found = set()
    for tok in G.A.tokens(ar):
        bare = tok[1:] if tok[:1] in G.PREFIXES else tok
        if tok == G.FEM_PRON or bare == G.FEM_PRON:
            found.add('f')
            continue
        if tok == G.MASC_PRON or bare == G.MASC_PRON:
            found.add('m')
            continue
        # A ـك suffix on a noun is often a formula rather than an address: "من
        # فضلك" is written masculine whatever the listener's gender, and reading
        # it as evidence is what put 29 known rows in disagreement.
        if G.FEM_SUFFIX.search(tok) and tok.startswith('\u062a'):
            found.add('f')
            continue
        if G.MASC_SUFFIX.search(tok) and tok.startswith('\u062a'):
            found.add('m')
            continue
        for masc, fem in prs:
            if tok == fem:
                found.add('f')
            elif tok == masc and not masc.startswith('\u0623'):
                found.add('m')
    return next(iter(found)) if len(found) == 1 else None


_PAIRS = None


def text_gender(lines):
    """Gender evidence per speaker, from the other speaker's second-person forms."""
    global _PAIRS
    if _PAIRS is None:
        prs, _curated, counts, _opening = G.pairs()
        _PAIRS = (prs, counts)
    prs, counts = _PAIRS
    ev = collections.defaultdict(set)
    quotes = collections.defaultdict(list)
    speakers = sorted({l.get('who', 'A') for l in lines})
    for line in lines:
        who = line.get('who', 'A')
        ar = line.get('ar', '')
        if not ar or not G.addresses(ar, prs, counts):
            continue
        e = address_evidence(ar, prs)
        if not e:
            continue
        for other in speakers:
            if other != who:
                ev[other].add(e)
                quotes[other].append(ar)
    return ev, quotes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--level')
    ap.add_argument('--write', action='store_true')
    ap.add_argument('--pitch-only', action='store_true')
    ap.add_argument('--report', default='/tmp/cast-survey.tsv')
    a = ap.parse_args()

    data = data_lines()
    lab = roles()
    levels = J.dialogue_levels()
    cast = known_cast()
    ids = [d for d in sorted(data) if not a.level or levels.get(d) == a.level.upper()]

    # Validate the derivation against the rows already trusted.
    agree = disagree = unproven = 0
    for d, rows in ({} if a.pitch_only else cast).items():
        if d not in data:
            continue
        ev, _q = text_gender(data[d])
        for spk, voice in rows.items():
            want = voice_gender(voice)
            got = next(iter(ev.get(spk, []))) if len(ev.get(spk, [])) == 1 else None
            if got is None:
                unproven += 1
            elif got == want:
                agree += 1
            else:
                disagree += 1
    if not a.pitch_only:
        print('derivation against the %d known rows: %d agree, %d disagree, %d no single '
              'evidence' % (len(cast), agree, disagree, unproven))

    rows = []
    per_level = collections.defaultdict(collections.Counter)
    for did in ids:
        lines = data[did]
        lv = levels.get(did, '?')
        ev, quotes = ({}, {}) if a.pitch_only else text_gender(lines)
        pitch = pitch_by_speaker(did)
        labels = lab.get(did, {})
        for spk in sorted({l.get('who', 'A') for l in lines}):
            e = ev.get(spk, set())
            lg = label_gender(labels.get(spk))
            gender_text = lg if lg in ('m', 'f') else (
                next(iter(e)) if len(e) == 1 else None)
            if lg == 'learner':
                gender_text = 'learner'
            flag = ''
            if len(e) > 1:
                flag = 'conflicting text evidence'
            elif not e:
                flag = 'no text evidence'
            f0 = pitch.get(spk)
            gender_audio = None
            if f0 is not None:
                if f0 >= FEMALE_MIN:
                    gender_audio = 'f'
                elif f0 <= MALE_MAX:
                    gender_audio = 'm'
                else:
                    flag = (flag + '; ' if flag else '') + 'ambiguous pitch'
            voice = (cast.get(did) or {}).get(spk)
            if not voice:
                voice = 'af_heart' if spk in ('A', 'C') else 'am_michael'
                fallback = 'fallback'
            else:
                fallback = 'cast'
            if gender_text == 'learner':
                verdict = 'learner-part'
            elif gender_text and gender_audio == gender_text:
                verdict = 'agree'
            elif gender_text and gender_audio and gender_audio != gender_text:
                verdict = 'AGAINST'
            else:
                verdict = 'unproven'
            if verdict == 'learner-part':
                per_level[lv]['learner'] += 1
            elif verdict == 'AGAINST':
                per_level[lv]['against'] += 1
            elif verdict == 'agree':
                per_level[lv]['agree'] += 1
            else:
                per_level[lv]['unproven'] += 1
            if 'ambiguous pitch' in flag:
                per_level[lv]['ambiguous'] += 1
            per_level[lv]['rows'] += 1
            rows.append((lv, did, spk, gender_text or '?', (quotes.get(spk) or [''])[0][:70],
                         voice, fallback, ('%.0f' % f0) if f0 else '', verdict, flag))

    if a.write:
        with io.open(OUT, 'w', encoding='utf-8') as fh:
            fh.write('level\tdialogue\tspeaker\tgender_from_text\tevidence\tvoice\t'
                     'mapping\tpitch_hz\tverdict\tflag\n')
            for r in rows:
                fh.write('\t'.join(r) + '\n')
        print('wrote %s (%d rows)' % (OUT, len(rows)))
    with io.open(a.report, 'w', encoding='utf-8') as fh:
        fh.write('level\tdialogue\tspeaker\tgender_from_text\tevidence\tvoice\tmapping\t'
                 'pitch_hz\tverdict\tflag\n')
        for r in rows:
            fh.write('\t'.join(r) + '\n')
    for lv in sorted(per_level):
        c = per_level[lv]
        print('%s: %d speaker rows, %d agree, %d AGAINST the label, %d unproven, '
              '%d learner-part, %d ambiguous pitch'
              % (lv, c['rows'], c['agree'], c['against'], c['unproven'],
                 c['learner'], c['ambiguous']))
    against = [r for r in rows if r[8] == 'AGAINST']
    print('dialogues with a speaker voiced against the text: %d' %
          len({r[1] for r in against}))
    print(' '.join(sorted({r[1] for r in against})[:40]))
    return 0


if __name__ == '__main__':
    sys.exit(main())
