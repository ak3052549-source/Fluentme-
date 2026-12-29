#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does the voice of each A1, A2 and B1 speaker match the gender the text gives them?

B2, C1 and C2 have a written cast (docs/b2/voice-cast.tsv). A1, A2 and B1 have no
cast rows at all, so the cast rebuild could not see them, and they are the levels a
beginner meets first. This measures them the same way scripts/audio_cast_audit.py
measures the others, and takes the expected gender from the text rather than from a
cast file:

  label   the on-screen role label the learner reads, resolved the way
          tests/speaker_gender_test.py resolves it - "المديرة" is a woman whatever
          the recording does, and a label that settles nothing ("أنت", a name
          ending in ا) settles nothing here either.
  self    what the speaker says about themselves ("أنا متعب" / "أنا متعبة"), which
          outranks the label, exactly as the gender check has it.

A speaker whose label settles nothing and who never describes themselves is
UNDETERMINABLE, and is reported as its own count. Treating those as agreeing would
turn a gap into a clean number, which is the fault this file exists to avoid.

Nothing is re-recorded here. A disagreement is a finding: the pitch is measured, the
expected gender is named with its source, and the count is what decides what to do.

Run: python3 scripts/audio_gender_audit.py [--levels A1,A2,B1] [--out FILE]
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))

import speaker_gender_test as G  # noqa: E402
import cast_label_check as CL
import unit_files as U  # noqa: E402

LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
SR = 22050


def pcm(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1',
                        '-ar', str(SR), '-'], capture_output=True)
    if r.returncode != 0:
        return None
    return np.frombuffer(r.stdout, dtype='<i2').astype(np.float32) / 32768.0


def f0(seg):
    win = int(0.04 * SR)
    if len(seg) < win * 2:
        return None
    vals = []
    for start in range(0, len(seg) - win, win):
        x = seg[start:start + win]
        if np.sqrt((x ** 2).mean()) < 0.01:
            continue
        x = x - x.mean()
        ac = np.correlate(x, x, 'full')[win - 1:]
        lo, hi = int(SR / 350), int(SR / 60)
        if hi >= len(ac):
            continue
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] <= 0:
            continue
        f = SR / k
        if 60 <= f <= 350:
            vals.append(f)
    return float(np.median(vals)) if vals else None


def level_of(unit):
    for prefix in ('A2', 'A1', 'B1', 'B2', 'C1', 'C2'):
        if unit.startswith(prefix):
            return prefix
    return unit[:2]


def roles_wide():
    """The role labels, read with every key the map carries.

    speaker_gender_test.roles() matches `D1: { a: '...', b: '...' }` and nothing
    else, so a row written with the extra r/d keys (`D51: { a: ..., b: ..., r: ...,
    d: ... }`) parses as no label at all. Nine A2 speakers came out undeterminable
    for that reason and looked like a voice question. Read here by keys instead.
    """
    path = os.path.join(ROOT, 'src', 'listening.ts')
    if not os.path.exists(path):
        return {}
    s = io.open(path, encoding='utf-8').read()
    out = {}
    for m in re.finditer(r"(D\d+): \{([^}]*)\}", s):
        row = {}
        for k, v in re.findall(r"([a-z]): '([^']*)'", m.group(2)):
            row[k.upper()] = v
        if row:
            out[m.group(1)] = row
    return out


def label_gender(label):
    """A label's gender, or None when the label settles nothing.

    The role map is keyed 'A'/'B' and the dialogue lines say 'a'/'b', so every lookup
    here was a case miss: eight B2 speakers whose dialogues name them (D138 B داليا,
    D201 A داليا, ...) came out with an empty label, `from` reading none, and were
    skipped rather than checked. A name is a label - it is what the learner reads on
    screen - so a name we know the gender of decides the row.

    Returns None rather than 'm' for a label it cannot read: a missing name must not
    pass as a man.
    """
    label = (label or '').strip()
    if not label or label == 'أنت':
        return None
    g = G.label_gender(label)
    if g in ('f', 'm'):
        return g
    head = label.split()[0]
    if label in CL.WOMEN or head in CL.WOMEN or head in CL.FEM_WORDS or head.endswith('ة'):
        return 'f'
    return None


def expected_gender(d, spk, roles):
    """(gender, source) from the text: self-description first, then the label."""
    lines = [l for l in d['lines'] if l.get('who') == spk]
    for l in lines:
        g = G.first_person_gender(l.get('ar', ''))
        if g:
            return g, 'self'
    label = (roles.get(d['id']) or {}).get(spk.upper())
    g = label_gender(label) if label else None
    if g:
        return g, 'label'
    return None, 'none'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--levels', default='A1,A2,B1')
    ap.add_argument('--out', default='docs/audio-gender-audit.tsv')
    a = ap.parse_args()
    want = set(a.levels.split(','))
    roles = roles_wide()
    # A1 keeps its dialogues inside core.ts rather than in a *dialogues.ts file,
    # which is why the first run of this pass measured A1 as zero dialogues.
    sources = list(U.paths('dialogues'))
    core = os.path.join(ROOT, 'src', 'data', 'core.ts')
    if os.path.exists(core):
        sources.append(('A1CORE', core))
    rows = ['level\tdialogue\tspeaker\tlabel\texpected\tfrom\tmeasured_hz\tverdict']
    per = {}
    for key, path in sources:
        unit = key.upper()
        lvl = 'A1' if key == 'A1CORE' else level_of(unit)
        if lvl not in want:
            continue
        if key == 'A1CORE':
            raw = io.open(path, encoding='utf-8').read()
            payload = json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0]['dialogues']
        else:
            payload = G.payload(path)
        for d in payload:
            did = d.get('id')
            mp3 = os.path.join(LISTEN, did + '.mp3')
            js = os.path.join(LISTEN, did + '.json')
            if not (os.path.exists(mp3) and os.path.exists(js)):
                continue
            try:
                timing = json.load(io.open(js, encoding='utf-8'))
            except ValueError:
                continue
            lines = timing.get('lines') or []
            if not lines:
                continue
            audio = pcm(mp3)
            if audio is None:
                continue
            dur = len(audio) / SR
            starts = [float(l.get('start', 0)) for l in lines] + [dur]
            speakers = sorted({l.get('who') for l in lines if l.get('who')})
            for spk in speakers:
                segs = []
                for n, l in enumerate(lines):
                    if l.get('who') != spk:
                        continue
                    s, e = starts[n], starts[n + 1]
                    seg = audio[int(s * SR):int(max(s + 0.1, e - 0.2) * SR)]
                    if len(seg) > 0.15 * SR:
                        segs.append(seg)
                f = f0(np.concatenate(segs)) if segs else None
                exp, src = expected_gender(d, spk, roles)
                label = (roles.get(did) or {}).get(spk.upper(), '')
                if exp is None or f is None:
                    verdict = 'undeterminable' if exp is None else 'unmeasured'
                else:
                    got = 'f' if f >= 155 else 'm'
                    verdict = 'agree' if got == exp else 'disagree'
                rows.append('%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s'
                            % (lvl, did, spk, label, exp or '', src,
                               ('%.0f' % f) if f else '', verdict))
                k = (lvl, verdict)
                per[k] = per.get(k, 0) + 1
                per[(lvl, 'speakers')] = per.get((lvl, 'speakers'), 0) + 1
            per[(lvl, 'dialogues')] = per.get((lvl, 'dialogues'), 0) + 1
    with io.open(os.path.join(ROOT, a.out), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(rows) + '\n')
    print('levels: %s -> %s' % (','.join(sorted(want)), a.out))
    print('level  speakers  dialogues  agree  disagree  undeterminable  unmeasured')
    for lvl in sorted(want):
        print('%-6s %8d %10d %6d %9d %15d %11d'
              % (lvl, per.get((lvl, 'speakers'), 0), per.get((lvl, 'dialogues'), 0),
                 per.get((lvl, 'agree'), 0), per.get((lvl, 'disagree'), 0),
                 per.get((lvl, 'undeterminable'), 0), per.get((lvl, 'unmeasured'), 0)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
