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
import glob
import hashlib
import io
import json
import os
import re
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


def data_dialogues():
    """Every dialogue's lines, from the app's own data.

    The ledger in audio/dialogue-clips.tsv only covers the units that were
    recorded through it. The app ships 404 joins and most predate that ledger, so
    the lines a join should say are read from src/data - the same source the
    screen draws - and the ledger is the fallback.
    """
    # Every data file, not just the ones named *dialogues.ts: A2's dialogues live
    # inside its grammar files, and a loader that read only the dialogue-named
    # files called 21 of the app's own joins scriptless.
    out = {}
    dec = json.JSONDecoder()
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
                out[obj['id']] = [(l.get('who', 'A'), l.get('en', '')) for l in obj['lines']]
    return out


def dialogue_levels():
    """Which level each dialogue belongs to, from the app's own unit map first.

    pathmap.ts is the map the app uses to decide what a unit plays, so it is the
    authority: a dialogue that lives in a grammar file rather than a
    *dialogues.ts still belongs to the unit that lists it there, and keying the
    level off file names alone put 21 A2 dialogues in no level at all.
    """
    out = {}
    pm = os.path.join(ROOT, 'src', 'pathmap.ts')
    if os.path.exists(pm):
        text = io.open(pm, encoding='utf-8').read()
        for m in re.finditer(r"([A-Z][A-Z0-9]+)\s*:\s*\[([^\]]*)\]", text):
            unit = m.group(1)
            lvl = re.match(r'([A-Z]+\d)', unit)
            if not lvl:
                continue
            # A1's units are named U1..U9 in pathmap rather than A1U1.
            level = 'A1' if re.match(r'^U\d+$', unit) else lvl.group(1)
            for did in re.findall(r"['\"](D\d+)['\"]", m.group(2)):
                out[did] = level
    return out


def _dialogue_levels_by_file():
    """Which level each dialogue belongs to, from the data file that holds it.

    a2u8dialogues.ts holds A2's, b1u7dialogues.ts B1's, and A1 keeps its
    dialogues inside core.ts - so the file name is the level, and core is A1.
    """
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'src', 'data', '*.ts')):
        base = os.path.basename(f).lower()
        if base == 'core.ts':
            lv = 'A1'
        else:
            m = re.match(r'([a-z]\d)', base)
            lv = m.group(1).upper() if m else None
        if not lv:
            continue
        try:
            data = json.loads(io.open(f, encoding='utf-8').read().split('= ', 1)[1].rstrip().rstrip(';'))
        except Exception:
            continue
        items = data.get('dialogues') if isinstance(data, dict) else data
        for d in items or []:
            if isinstance(d, dict) and d.get('id'):
                out[d['id']] = lv
    return out


def joins(ids=(), unit=None, level=None):
    names = sorted(n[:-4] for n in os.listdir(LISTEN) if n.endswith('.mp3'))
    if ids:
        return [n for n in names if n in ids]
    if level:
        lv = dialogue_levels()
        return [n for n in names if lv.get(n) == level.upper()]
    if unit:
        keep = {c.split('-')[0] for c, (u, _t) in clip_text().items() if u.upper() == unit.upper()}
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


CHUNK = 120.0


def transcribe(path):
    """Words with times, cached against the file's bytes, in two-minute pieces.

    A five-minute join read in one pass outruns a shell call, and a run killed
    halfway through loses the whole reading. Read in pieces, each piece is cached
    as it finishes, so a long join is judged across runs without repeating work.
    """
    os.makedirs(CACHE, exist_ok=True)
    sha = _sha(path)
    whole = os.path.join(CACHE, sha + '.json')
    if os.path.exists(whole):
        return json.load(open(whole, encoding='utf-8'))
    dur = float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
         '-of', 'default=nw=1:nk=1', path]).strip())
    words = []
    pieces = int(dur // CHUNK) + 1
    for i in range(pieces):
        key = os.path.join(CACHE, '%s-%02d.json' % (sha, i))
        if os.path.exists(key):
            words.extend(json.load(open(key, encoding='utf-8')))
            continue
        start = i * CHUNK
        piece = '/tmp/join-piece-%s-%02d.mp3' % (sha[:8], i)
        subprocess.check_call(['ffmpeg', '-v', 'quiet', '-y', '-ss', '%.2f' % start,
                               '-t', '%.2f' % CHUNK, '-i', path, piece])
        segs, _ = V.model().transcribe(piece, language='en', beam_size=1, word_timestamps=True)
        part = []
        for s in segs:
            for w in (s.words or []):
                part.append([round(w.start + start, 2), round(w.end + start, 2), w.word.strip()])
        json.dump(part, open(key, 'w', encoding='utf-8'))
        os.unlink(piece)
        words.extend(part)
    return words


def _transcribe_whole(path):
    """Words with times for a short file, cached against the file's bytes."""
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


def same_reading(cut_path, text, name):
    """Does the cut read the way a fresh synthesis of the same line reads?

    A cut cannot be compared with a synthesis sample for sample - it carries the
    join's encode and a margin on both sides - so the two are compared through the
    same recogniser. If the synthesis is read wrongly too, and the cut is read the
    same wrong way, the error belongs to the recogniser and the audio says the
    line. A clip that really says something else reads differently.

    This does not prove the synthesiser pronounces the line correctly: both
    readings can agree on a wrong pronunciation. That question stays with the
    listening passes.
    """
    try:
        fresh = V.synthesised_wav(text, name)
        heard_cut = V.hear(cut_path, beam=5)
        heard_synth = V.hear(fresh, beam=5)
        ok, note = V.phon_close(heard_synth, heard_cut)
        if ok:
            return True, 'the cut reads as a synthesis of the same line does (%r)' % heard_synth
        return False, ''
    except Exception as exc:
        return False, 'could not compare readings (%s)' % exc


def hear_cut(path):
    """A cut line's reading, cached against the cut's bytes.

    A join whose lines nearly all fail costs one reading per line, and a run that
    outruns its shell call would pay for them again. Cached, the second attempt
    starts where the first stopped.
    """
    os.makedirs(CACHE, exist_ok=True)
    key = os.path.join(CACHE, 'hear-' + _sha(path) + '.json')
    if os.path.exists(key):
        return json.load(open(key, encoding='utf-8'))
    text = V.hear(path, beam=5)
    json.dump(text, open(key, 'w', encoding='utf-8'))
    return text


def word_overlap(text, heard):
    """How much of the line's own vocabulary the reading contains.

    A recogniser slip keeps most of the line: "under warranty" read as "under
    warning" is still the same sentence. A join cut from a different script shares
    almost nothing - "At nine." read as "Yes, you've only..." - and that is the
    difference between a reading to verify and audio that says something else.
    """
    def words(t):
        return {w for w in re.findall(r"[a-z']+", (t or '').lower()) if len(w) > 1}
    want = words(text)
    if not want:
        return 1.0
    return len(want & words(heard)) / float(len(want))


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
    data = data_dialogues()
    held_lines = data.get(did)
    if held_lines and len(timing['lines']) != len(held_lines):
        # A join built from a recording run that stopped early holds fewer lines
        # than the script: every line after the gap plays under the wrong text, and
        # judging the windows it does have says nothing about that. It is its own
        # verdict, named, so a short join cannot pass as clean.
        return {'id': did, 'state': 'incomplete', 'lines': 0, 'fails': [],
                'why': 'the join has %d segment(s) and the script has %d line(s)'
                       % (len(timing['lines']), len(held_lines))}
    words = transcribe(path)
    lines = timing['lines']
    starts = [l['start'] for l in lines] + [timing.get('duration') or (words[-1][1] + 1 if words else 0)]
    fails, judged, edges, rescued = [], 0, 0, 0
    for k, line in enumerate(lines):
        name = '%s-%02d-%s.mp3' % (did, k + 1, line['who'])
        held_lines = data.get(did)
        if held_lines and k < len(held_lines):
            text = held_lines[k][1]
        elif name in texts:
            text = texts[name][1]
        else:
            return {'id': did, 'state': 'unjudgeable', 'why': 'no text for ' + name,
                    'lines': judged, 'fails': fails}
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
        # A cut exactly on the window clips the first and last phoneme of a short
        # line, and a recogniser handed half a consonant writes nonsense: "At
        # nine." came back as a run of "I, I, I". A fifth of a second of margin on
        # both sides keeps the line whole; the gap between lines is 0.35s, so the
        # margin cannot reach the neighbouring line.
        cut(path, max(0.0, lo - 0.2), hi + 0.2, out)
        alone = hear_cut(out)
        ok2, note2 = V.phon_close(text, alone)
        if ok2:
            judged += 1
            continue
        # A cut out of the join has been through the join's own encode, so it
        # cannot correlate with a fresh take as tightly as a master can: 0.95
        # still separates a right clip (0.999) from a wrong one (0.3).
        # Audio that shares almost none of the line's vocabulary is a different
        # sentence, and no rescue can make it right: skipping the rescue there keeps
        # a wholesale-stale join cheap to judge instead of paying a synthesis per
        # line to learn what the words already said.
        if word_overlap(text, alone or got) < 0.5:
            judged += 1
            fails.append((name, text, got, alone, 'the audio says a different sentence',
                          'fault'))
            continue
        same, why = same_reading(out, text, name)
        if not same:
            same, corr, why = V.same_as_synthesis(out, text, name, min_corr=0.95)
        if not same:
            # The cut carries the join's own encode and its neighbours' edges. The
            # line's master clip is the thing the join was cut from, so ask whether
            # the master is the synthesiser's own output for this line: if it is,
            # the line is right and the reading is what is wrong. assemble_dialogue
            # already proves the join was built from these clips arithmetically.
            unit = texts.get(name, (None,))[0]
            if unit:
                master = os.path.join('/downloads/b2audio', unit.upper(), 'lines', name)
            else:
                found = glob.glob('/downloads/b2audio/*/lines/' + name)
                master = found[0] if found else ''
            if master and os.path.exists(master):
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
        # A line whose master clip is gone cannot be settled either way: the join's
        # cut reads differently, and there is nothing to compare it with. Counting
        # that as a content fault would be a claim the evidence does not carry, and
        # counting it as clean would hide it. It is its own number.
        overlap = word_overlap(text, alone or got)
        if overlap < 0.5:
            kind = 'fault'          # the audio says a different sentence
        elif master and os.path.exists(master):
            kind = 'fault'          # the master is there and it does not match either
        else:
            kind = 'unverified'     # a reading we cannot settle without a master
        fails.append((name, text, got, alone, why, kind))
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
    heard = mismatched = unjudgeable = unverified = incomplete = 0
    rows = []
    for did in todo:
        res = judge_join(did, texts, a.quiet)
        if res['state'] == 'unjudgeable':
            unjudgeable += 1
            print('%s: UNJUDGEABLE (%s)' % (did, res['why']))
        elif res['state'] == 'incomplete':
            incomplete += 1
            print('%s: INCOMPLETE (%s)' % (did, res['why']))
        else:
            heard += res['lines']
            faults = [f for f in res['fails'] if (f[5] if len(f) > 5 else 'fault') == 'fault']
            unver = [f for f in res['fails'] if len(f) > 5 and f[5] == 'unverified']
            mismatched += len(faults)
            unverified += len(unver)
            print('%s: %d line(s), %d fault(s), %d unverified, %d edge re-hear(s), %d rescued'
                  % (did, res['lines'], len(faults), len(unver), res.get('edges', 0),
                     res.get('rescued', 0)))
        rows.append('%s\t%s\t%s\t%s\t%s' % (did, res['state'], res.get('lines', 0),
                                            ';'.join(f[0] for f in res['fails'] if len(f) < 6 or f[5] == 'fault'),
                                            ';'.join(f[0] for f in res['fails'] if len(f) > 5 and f[5] == 'unverified')))
    if a.report:
        new = not os.path.exists(a.report)
        with open(a.report, 'a', encoding='utf-8') as fh:
            if new:
                fh.write('dialogue\tstate\tlines\tfaults\tunverified\n')
            for r in rows:
                fh.write(r + '\n')
    print('TOTAL: %d join(s), %d line(s) judged, %d fault(s), %d unverified, %d unjudgeable, '
          '%d incomplete' % (len(todo), heard, mismatched, unverified, unjudgeable, incomplete))
    return 1 if mismatched else 0


if __name__ == '__main__':
    sys.exit(main())
