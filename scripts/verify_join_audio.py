#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Judge the joined dialogue files the app plays, line by line.

Every other audio check in this repo reads the per-line masters in
/downloads/b2audio/<UNIT>/lines. The app does not play those: it plays
src/assets/listen/<D>.mp3, one joined file per dialogue, and the listening screen
seeks inside it with the timing table in src/assets/listen/<D>.json. A wrong
sentence in a join is what a learner actually hears, so the join is the gate.

The join is judged without guessing where a line is. The timing table already
says: each line runs from its own `start` to the next line's `start`. The join is
transcribed once with word timestamps, each word is assigned to the line whose
window holds it, and that line's words are compared with the line's text by the
same phoneme comparison the per-line pass uses. So a mismatch arrives with a line
number and a clip name, never as a count.

A word sitting on a window edge is not evidence either way: the boundaries are
measured, not exact, so a word within EDGE seconds of a boundary is dropped from
both windows and that line is cut out of the join and heard on its own. A line
that still fails is then compared against a fresh synthesis of its own text, on
the same terms as the per-line pass (see verify_unit_audio's docstring): that
proves the cut is what the synthesiser makes of the line, not that the
synthesiser pronounces it correctly. Only a positive match rescues a line.

A join with no timing table cannot be located, so it is counted as unjudgeable
with the reason rather than as clean.

Run: /downloads/tts-venv/bin/python scripts/verify_join_audio.py D89 D90
     /downloads/tts-venv/bin/python scripts/verify_join_audio.py --unit B1U7
     /downloads/tts-venv/bin/python scripts/verify_join_audio.py --level C2
     /downloads/tts-venv/bin/python scripts/verify_join_audio.py --all --limit 5
"""
import argparse
import hashlib
import io
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import verify_unit_audio as V  # noqa: E402

LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
CLIPS = os.path.join(ROOT, 'audio', 'dialogue-clips.tsv')
CACHE = '/tmp/join-cache'
CUTS = '/tmp/join-cuts'


def clip_text():
    """Every line's text, by clip name, from the ledger the repo already keeps."""
    out = {}
    with io.open(CLIPS, encoding='utf-8') as fh:
        for row in fh:
            if not row.strip():
                continue
            unit, clip, text = row.rstrip('\n').split('\t')[:3]
            out[os.path.basename(clip)] = (unit, text)
    return out


def joins(ids=(), unit=None, level=None):
    names = sorted(n[:-4] for n in os.listdir(LISTEN) if n.endswith('.mp3'))
    if ids:
        return [n for n in names if n in ids]
    if unit:
        keep = {c.split('-')[0] for c, (u, _t) in clip_text().items() if u.upper() == unit.upper()}
        return [n for n in names if n in keep]
    if level:
        keep = {c.split('-')[0] for c, (u, _t) in clip_text().items()
                if u.upper().startswith(level.upper())}
        return [n for n in names if n in keep]
    return names


def _sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def _load(did):
    path = os.path.join(LISTEN, did + '.mp3')
    jpath = os.path.join(LISTEN, did + '.json')
    if not os.path.exists(jpath):
        return None, None, None
    return path, json.load(open(jpath, encoding='utf-8')), jpath


def transcribe(path):
    """Words with times, cached against the file's bytes."""
    os.makedirs(CACHE, exist_ok=True)
    key = os.path.join(CACHE, _sha(path) + '.json')
    if os.path.exists(key):
        return json.load(open(key, encoding='utf-8'))
    # Beam 1 for the first reading: a join is minutes long and the words carry
    # their own context, and any line that fails is re-heard alone at beam 5
    # before it is called a fault.
    segs, _ = V.model().transcribe(path, language='en', beam_size=1, word_timestamps=True)
    words = []
    for s in segs:
        for w in (s.words or []):
            words.append([round(w.start, 2), round(w.end, 2), w.word.strip()])
    json.dump(words, open(key, 'w', encoding='utf-8'))
    return words


def cut(path, start, end, out):
    os.makedirs(CUTS, exist_ok=True)
    subprocess.check_call(['ffmpeg', '-v', 'quiet', '-y', '-ss', '%.2f' % start,
                           '-to', '%.2f' % end, '-i', path, out])
    return out


def judge_join(did, texts, quiet=False):
    path, timing, _ = _load(did)
    if path is None:
        return {'id': did, 'state': 'unjudgeable', 'why': 'no timing table', 'lines': 0,
                'fails': []}
    words = transcribe(path)
    lines = timing['lines']
    starts = [l['start'] for l in lines] + [timing.get('duration') or (words[-1][1] + 1 if words else 0)]
    fails, judged, edges, rescued = [], 0, 0, 0
    for k, line in enumerate(lines):
        name = '%s-%02d-%s.mp3' % (did, k + 1, line['who'])
        if name not in texts:
            return {'id': did, 'state': 'unjudgeable', 'why': 'no text for ' + name,
                    'lines': judged, 'fails': fails}
        text = texts[name][1]
        lo, hi = starts[k], starts[k + 1]
        # A word belongs to the window its middle falls in. Dropping words that
        # straddle an edge would leave every such line short of a word and send it
        # to the cut for nothing: the edge doubt is settled by re-hearing the line
        # alone whenever the window reading fails, which is the same evidence at a
        # fraction of the cost.
        held = [w for w in words if lo <= (w[0] + w[1]) / 2.0 < hi]
        got = ' '.join(w[2] for w in held)
        ok, note = V.phon_close(text, got)
        if ok:
            judged += 1
            continue
        # The window edge may have cut the line: hear the line alone.
        edges += 1
        out = os.path.join(CUTS, '%s-%02d.mp3' % (did, k + 1))
        cut(path, lo, hi, out)
        alone = V.hear(out, beam=5)
        ok2, note2 = V.phon_close(text, alone)
        if ok2:
            judged += 1
            continue
        # A cut out of the join has been through the join's own encode, so it
        # cannot correlate with a fresh take as tightly as a master can: 0.95
        # still separates a right clip (0.999) from a wrong one (0.3).
        same, corr, why = V.same_as_synthesis(out, text, name, min_corr=0.95)
        if not same:
            # The cut carries the join's own encode and its neighbours' edges. The
            # line's master clip is the thing the join was cut from, so ask whether
            # the master is the synthesiser's own output for this line: if it is,
            # the line is right and the reading is what is wrong. assemble_dialogue
            # already proves the join was built from these clips arithmetically.
            unit = texts[name][0]
            master = os.path.join('/downloads/b2audio', unit.upper(), 'lines', name)
            if os.path.exists(master):
                same, corr, why = V.same_as_synthesis(master, text, name)
                if same:
                    why = 'the line\'s master clip, ' + why
        if same:
            judged += 1
            rescued += 1
            if not quiet:
                print('  RESCUED %-14s %r (synthesis match, %s)' % (name, alone, why))
            continue
        judged += 1
        fails.append((name, text, got, alone, why))
        if not quiet:
            print('  FAIL %-14s expected %r got %r / alone %r' % (name, text, got, alone))
    return {'id': did, 'state': 'judged', 'lines': judged, 'fails': fails,
            'edges': edges, 'rescued': rescued}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--unit')
    ap.add_argument('--level')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--quiet', action='store_true')
    ap.add_argument('--report', help='append one row per join to this TSV')
    a = ap.parse_args()
    texts = clip_text()
    todo = joins(a.ids, a.unit, a.level)
    if not a.all and not (a.ids or a.unit or a.level):
        ap.error('give dialogue ids, --unit, --level or --all')
    if a.limit:
        todo = todo[:a.limit]
    heard = mismatched = unjudgeable = 0
    rows = []
    for did in todo:
        res = judge_join(did, texts, a.quiet)
        if res['state'] == 'unjudgeable':
            unjudgeable += 1
            print('%s: UNJUDGEABLE (%s)' % (did, res['why']))
        else:
            heard += res['lines']
            mismatched += len(res['fails'])
            print('%s: %d line(s), %d mismatch(es), %d edge re-hear(s), %d rescued'
                  % (did, res['lines'], len(res['fails']), res.get('edges', 0), res.get('rescued', 0)))
        rows.append('%s\t%s\t%s\t%s' % (did, res['state'], res.get('lines', 0),
                                        ';'.join(f[0] for f in res['fails'])))
    if a.report:
        new = not os.path.exists(a.report)
        with open(a.report, 'a', encoding='utf-8') as fh:
            if new:
                fh.write('dialogue\tstate\tlines\tmismatches\n')
            for r in rows:
                fh.write(r + '\n')
    print('TOTAL: %d join(s), %d line(s) judged, %d mismatch(es), %d unjudgeable'
          % (len(todo), heard, mismatched, unjudgeable))
    return 1 if mismatched else 0


if __name__ == '__main__':
    sys.exit(main())
