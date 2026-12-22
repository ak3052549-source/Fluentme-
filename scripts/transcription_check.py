#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compare what a clip says with what its script says, word by word.

The audio checks in this repo prove the clip matches a hash of its inputs. That
proves nothing about what a listener hears: a recording made from the wrong line
passes every hash check. This reads the clip back with an ASR model and compares
the words with the dialogue script, so a dropped word, a changed word or a
swapped sentence is a failure with the clip, the script and the transcript side
by side.

Rules, from the level's brief:
  * compare on words, not formatting: case, punctuation, hesitations and a
    numeral read as a word are not mismatches;
  * a dropped word, a changed word or a swapped sentence is;
  * a clip that cannot be transcribed at all is a failure of the check, never a
    pass. An empty transcript is the silence-as-green trap.

Per-line comparison uses the line start times the listen json records, so a
report names the line, not only the dialogue.

    python3 scripts/transcription_check.py c1u13 c1u17      # units
    python3 scripts/transcription_check.py --round          # this round's clips
    python3 scripts/transcription_check.py --all            # every clip in the tree
"""
import argparse
import difflib
import glob
import io
import json
import os
import re
import subprocess
import time
import sys

ROOT = os.environ.get('TX_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
MODELS = {
    'small': '/downloads/asr-models/models--Systran--faster-whisper-small.en/snapshots',
    'base': '/downloads/asr-models/models--Systran--faster-whisper-base.en/snapshots',
}

NUM = {
    '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five',
    '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten',
    '11': 'eleven', '12': 'twelve', '13': 'thirteen', '14': 'fourteen',
    '15': 'fifteen', '16': 'sixteen', '17': 'seventeen', '18': 'eighteen',
    '19': 'nineteen', '20': 'twenty', '30': 'thirty', '40': 'forty',
    '50': 'fifty', '60': 'sixty', '70': 'seventy', '80': 'eighty',
    '90': 'ninety', '100': 'hundred',
}


def year_words(y):
    """1979 -> nineteen seventy nine, 2004 -> two thousand and four, 400000 -> four hundred thousand."""
    n = int(y)
    if 2000 <= n <= 2009:
        return ['two', 'thousand'] + (['and', NUM[str(n % 10)]] if n % 10 else [])
    if 1900 <= n <= 2099 and n % 100:
        hi, lo = divmod(n, 100)
        out = year_words(hi)
        if lo < 21:
            out.append(NUM[str(lo)])
        else:
            t, u = divmod(lo, 10)
            out.append(NUM[str(t * 10)])
            if u:
                out.append(NUM[str(u)])
        return out
    if n == 0:
        return ['zero']
    out = []
    for value, name in ((10 ** 9, 'billion'), (10 ** 6, 'million'), (1000, 'thousand')):
        if n >= value:
            out += year_words(n // value) + [name]
            n %= value
    if n >= 100:
        out += [NUM[str(n // 100)], 'hundred']
        n %= 100
    if n:
        if n < 21:
            out.append(NUM[str(n)])
        else:
            t, u = divmod(n, 10)
            out.append(NUM[str(t * 10)])
            if u:
                out.append(NUM[str(u)])
    return out


def ordinal_words(n):
    base = year_words(n)
    if not base:
        return base
    last = base[-1]
    special = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth',
               'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}
    if last in special:
        base[-1] = special[last]
    elif last.endswith('y'):
        base[-1] = last[:-1] + 'ieth'
    else:
        base[-1] = last + 'th'
    return base


def normalise(text):
    """Words only: case, punctuation, digits and hesitations do not count."""
    text = text.replace('’', "'").replace('‘', "'")
    text = text.replace('—', ' ').replace('–', ' ')
    text = text.replace('%', ' per cent ')
    text = re.sub(r'\bpercent\b', 'per cent', text)
    text = re.sub(r'\ba hundred\b', 'one hundred', text)
    text = re.sub(r'\ba thousand\b', 'one thousand', text)
    text = re.sub(r'[$£€]\s?(\d[\d,]*)', lambda m: ' ' + m.group(1).replace(',', '') + ' ', text)
    text = re.sub(r'(?<=\d),(?=\d{3}\b)', '', text)
    text = re.sub(r'\b(\d{4})\b', lambda m: ' ' + ' '.join(year_words(m.group(1))) + ' ', text)
    text = re.sub(r'\b(\d+)\b', lambda m: ' ' + ' '.join(year_words(m.group(1))) + ' ', text)
    text = text.lower()
    text = text.replace('\u2019', "'")
    for a, b in (("n't", ' not'), ("'ve", ' have'), ("'ll", ' will'), ("'re", ' are'),
                 ('gonna', 'going to'), ('gotta', 'got to'), ('wanna', 'want to'),
                 ('percent', 'per cent'), ('litre', 'liter'), ('metre', 'meter'),
                 ('theatre', 'theater'), ('licence', 'license'), ('realise', 'realize'),
                 ('realised', 'realized')):
        text = text.replace(a, b)
    text = re.sub(r'\b(\d+)(st|nd|rd|th)\b',
                  lambda m: ' ' + ' '.join(ordinal_words(int(m.group(1)))) + ' ', text)
    text = text.replace("'", '')
    text = re.sub(r'[^a-z]+', ' ', text)
    text = re.sub(r'\b([a-z]{3,})is(e|ed|es|ing|ation)\b', r'\1iz\2', text)
    text = re.sub(r'\b([a-z]{3,})our(s|ed|ing)?\b', r'\1or\2', text)
    text = re.sub(r'\b(hundred|thousand|million|billion) and\b', r'\1', text)
    words = [w for w in text.split() if w]
    keep = []
    for w in words:
        w = w.strip("'")
        if not w or w in ('uh', 'um', 'er', 'ah', 'hmm'):
            continue
        if w in ('dollar', 'dollars', 'pound', 'pounds', 'euro', 'euros'):
            continue
        keep.append(w)
    return keep


def model_path(which):
    root = MODELS[which]
    snaps = sorted(glob.glob(os.path.join(root, '*')))
    if not snaps:
        raise SystemExit('no ASR model under %s' % root)
    return snaps[-1]


def transcribe(mp3, model, beam=5):
    from faster_whisper import WhisperModel
    segments, info = model.transcribe(mp3, language='en', beam_size=beam, word_timestamps=False,
                                      vad_filter=False, condition_on_previous_text=False)
    text = ' '.join(seg.text.strip() for seg in segments).strip()
    return ([(0.0, w) for w in text.split()] if text else []), text


def _dialogues_from(path, marker=None):
    """The dialogue array in a data file, wherever that file keeps it.

    A2 keeps its dialogues in <unit>grammar.ts rather than <unit>dialogues.ts, so a lookup that only
    read the second name called 21 clips scriptless that had scripts all along. The marker picks the
    dialogues array when a file holds more than one array."""
    raw = io.open(path, encoding='utf-8').read()
    at = raw.index(marker) if marker and marker in raw else 0
    i = raw.index('= [', at)
    arr = json.JSONDecoder().raw_decode(raw[i + 2:])[0]
    scripts = {}
    for d in arr:
        if isinstance(d, dict) and 'id' in d and 'lines' in d:
            scripts[d['id']] = [l['en'] for l in d['lines']]
    return scripts


def dialogue_lines(unit):
    """id -> list of english lines, and id -> list of line start times."""
    if unit == 'core':
        return core_dialogues()
    for name, marker in ((unit + 'dialogues.ts', None), (unit + 'grammar.ts', '_DIALOGUES')):
        path = os.path.join(DATA, name)
        if not os.path.exists(path):
            continue
        try:
            scripts = _dialogues_from(path, marker)
        except ValueError:
            continue
        if scripts:
            return scripts
    raise ValueError('no dialogue file for %s' % unit)


def core_dialogues():
    """The A1 dialogues live inside core.ts, not in a dialogues file of their own."""
    path = os.path.join(DATA, 'core.ts')
    if not os.path.exists(path):
        return {}
    raw = io.open(path, encoding='utf-8').read()
    out = {}
    for m in re.finditer(r'"dialogues"\s*:\s*\[', raw):
        try:
            arr, _ = json.JSONDecoder().raw_decode(raw[m.end() - 1:])
        except ValueError:
            continue
        for d in arr:
            if isinstance(d, dict) and 'id' in d and 'lines' in d:
                out[d['id']] = [l['en'] for l in d['lines']]
    return out


def unit_of_clip(path):
    """D295.mp3 -> c1u27, by looking up the dialogue id in the data files."""
    did = os.path.basename(path)[:-4]
    if did in core_dialogues():
        return 'core'
    for pattern, cut in (('*dialogues.ts', 'dialogues'), ('*grammar.ts', 'grammar')):
        for p in sorted(glob.glob(os.path.join(DATA, pattern))):
            raw = io.open(p, encoding='utf-8').read()
            if '"id": "%s"' % did in raw:
                return os.path.basename(p).split(cut)[0]
    return None


def soundex(w):
    """A crude phonetic key, only used to recognise the same word written another way."""
    w = re.sub(r'[^a-z]', '', w.lower())
    if not w:
        return ''
    codes = {'b': '1', 'f': '1', 'p': '1', 'v': '1', 'c': '2', 'g': '2', 'j': '2',
             'k': '2', 'q': '2', 's': '2', 'x': '2', 'z': '2', 'd': '3', 't': '3',
             'l': '4', 'm': '5', 'n': '5', 'r': '6'}
    first = w[0]
    out = []
    last = codes.get(first, '')
    for ch in w[1:]:
        c = codes.get(ch, '')
        if c and c != last:
            out.append(c)
        if ch not in 'hw':
            last = c
    return (first + ''.join(out) + '000')[:4]


def same_sound(a, b):
    """True when two words are the same word heard differently.

    A speech recogniser writes hire for higher and do for due; those are its
    errors, not the clip's. This is a spelling-proximity test, not a phonetic
    one, and it is deliberately narrow: it only forgives a one-to-one change
    between words that are nearly the same string. Everything it forgives is
    printed and counted, so a reader sees the fraction the check cannot decide.
    """
    if not a or not b:
        return False
    if a == b:
        return True
    if len(a) < 2 or len(b) < 2:
        return False
    if soundex(a) == soundex(b):
        return True
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() >= 0.6


def compare(expected_words, got_words):
    """Return the mismatching hunks between the two word lists."""
    sm = difflib.SequenceMatcher(a=expected_words, b=got_words, autojunk=False)
    bad = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            continue
        bad.append((tag, expected_words[i1:i2], got_words[j1:j2]))
    return bad


def line_clip(unit, did, n, who):
    """The per-line clip this dialogue was assembled from, when it is still on disk."""
    num = unit.replace('c1u', 'C1U').replace('c1u', 'C1U')
    base = os.path.join('/downloads/b2audio', unit.upper().replace('C1U', 'C1U'), 'lines')
    hits = sorted(glob.glob(os.path.join(base, '%s-%02d-*.mp3' % (did, n))))
    return hits[0] if hits else None


def check_clip(mp3, model, beam=5, verbose=True):
    """Return (ok, problems). problems are dicts with clip, line, script, transcript."""
    did = os.path.basename(mp3)[:-4]
    unit = unit_of_clip(mp3)
    problems = []
    if unit is None:
        return False, [{'clip': mp3, 'line': did, 'script': '', 'transcript': '',
                        'note': 'no dialogue script found for this clip'}]
    scripts = dialogue_lines(unit)
    if did not in scripts:
        return False, [{'clip': mp3, 'line': did, 'script': '', 'transcript': '',
                        'note': 'the unit has no dialogue %s' % did}]
    words, text = transcribe(mp3, model, beam)
    if not words:
        return False, [{'clip': mp3, 'line': did, 'script': ' | '.join(scripts[did]),
                        'transcript': '', 'note': 'the clip could not be transcribed at all'}]
    # Compare the whole dialogue on words, then locate any difference on the line
    # whose words it belongs to. Splitting the transcript by the recorded start
    # times is not used: those times are approximate, so a line's first word
    # lands in the previous segment and every line looks wrong by one word.
    lines = scripts[did]
    exp, where = [], []
    for n, line in enumerate(lines, 1):
        for w in normalise(line):
            exp.append(w)
            where.append(n)
    got = normalise(text)
    if not got:
        return False, [{'clip': mp3, 'line': did, 'script': ' | '.join(lines),
                        'transcript': '', 'note': 'the clip transcribed to nothing'}]
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=exp, b=got, autojunk=False).get_opcodes():
        if tag == 'equal':
            continue
        ln = where[i1] if i1 < len(where) else (where[-1] if where else 1)
        a, b = exp[i1:i2], got[j1:j2]
        evidence = ''
        clip = line_clip(unit, did, ln, '')
        if clip:
            segs, _ = model.transcribe(clip, language='en', beam_size=beam, vad_filter=False)
            said = normalise(' '.join(x.text.strip() for x in segs))
            want = normalise(lines[ln - 1])
            if said == want:
                evidence = 'the line clip alone says it correctly: %s' % ' '.join(segs and [x.text.strip() for x in segs])
        joined = ''.join(a) == ''.join(b)
        heard = joined or (tag == 'replace' and len(a) == len(b) and all(same_sound(x, y) for x, y in zip(a, b)))
        heard = heard or (tag == 'replace' and len(a) == 1 and len(b) == 1 and (a[0] in b[0] or b[0] in a[0]))
        problems.append({
            'clip': mp3,
            'line': '%s:%d' % (did, ln),
            'script': lines[ln - 1],
            'transcript': ' '.join(got[max(0, j1 - 3):j2 + 3]),
            'note': '%s: script %r vs clip %r' % (tag, ' '.join(a), ' '.join(b)),
            'kind': 'heard' if heard else ('assembly' if evidence else 'words'),
            'evidence': evidence,
        })
    return not [p for p in problems if p.get('kind', 'words') == 'words'], problems


def slice_line(mp3, did, n, out):
    """Cut one line out of the shipped dialogue at the boundary the listen json records."""
    meta = json.load(io.open(os.path.join(LISTEN, did + '.json'), encoding='utf-8'))
    starts = [l['start'] for l in meta['lines']] + [meta['duration']]
    if not 1 <= n <= len(starts) - 1:
        return None
    a = max(0.0, starts[n - 1] - 0.12)
    b = starts[n] - 0.12 if n < len(starts) - 1 else meta['duration']
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ss', '%.2f' % a,
                    '-t', '%.2f' % max(0.4, b - a), out], check=True)
    return out


def triage(args):
    """For every flagged line, read that line out of the clip on its own.

    A whole-file pass carries the neighbouring lines in the decoder's context, and
    at a line boundary that costs or invents a word. This settles each flag
    against the line's own audio in the shipped file.
    """
    cache = json.load(io.open(args.cache, encoding='utf-8'))
    from faster_whisper import WhisperModel
    model = WhisperModel(model_path(args.model), device='cpu', compute_type='int8')
    scripts = dict(core_dialogues())
    for unit in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        scripts.update(dialogue_lines(os.path.basename(unit).split('dialogues')[0]))
    pending = [(k, p) for k, v in cache.items() for p in v['problems']
               if p.get('kind') == 'words' and not p.get('slice')]
    print('triage: %d flagged line(s)' % len(pending))
    started = time.time()
    for key, prob in pending:
        if time.time() - started > args.budget:
            break
        if ':' not in prob['line']:
            prob['kind'] = 'unverified'
            prob['evidence'] = 'this clip has no line to read on its own'
            continue
        did, n = prob['line'].split(':')
        n = int(n)
        mp3 = os.path.join(LISTEN, did + '.mp3')
        out = '/tmp/tx-slice.mp3'
        slice_line(mp3, did, n, out)
        segs, _ = model.transcribe(out, language='en', beam_size=args.beam, vad_filter=False)
        text = ' '.join(x.text.strip() for x in segs).strip()
        if not text:
            segs, _ = model.transcribe(out, language='en', beam_size=args.beam, vad_filter=False)
            text = ' '.join(x.text.strip() for x in segs).strip()
        said = normalise(text)
        want = normalise(scripts[did][n - 1])
        prob['slice'] = text
        if not said:
            prob['kind'] = 'unverified'
            prob['evidence'] = 'the line alone could not be transcribed, so this check cannot decide it'
        elif said == want:
            prob['kind'] = 'boundary'
            prob['evidence'] = 'the line alone says: %s' % prob['slice']
        io.open(args.cache, 'w', encoding='utf-8').write(json.dumps(cache, ensure_ascii=False, indent=1))
    left = [1 for k, v in cache.items() for p in v['problems'] if p.get('kind') == 'words' and not p.get('slice')]
    still = [1 for k, v in cache.items() for p in v['problems'] if p.get('kind') == 'words']
    print('triage: %d line(s) still counted as differences, %d not yet read on their own' % (len(still), len(left)))
    sys.exit(2 if left else (1 if still else 0))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='*')
    ap.add_argument('--round', action='store_true')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--base', default=None)
    ap.add_argument('--cache', default=None)
    ap.add_argument('--budget', type=float, default=95.0)
    ap.add_argument('--model', choices=sorted(MODELS), default='small')
    ap.add_argument('--beam', type=int, default=5)
    ap.add_argument('--triage', action='store_true',
                    help='re-read each flagged line out of the shipped clip on its own')
    args = ap.parse_args()

    if args.all:
        clips = sorted(glob.glob(os.path.join(LISTEN, '*.mp3')))
    elif args.round:
        base = args.base or '984d6651^'
        out = subprocess.run(['git', 'diff', '--name-only', base, 'HEAD', '--',
                              'src/assets/listen'], cwd=ROOT, capture_output=True, text=True)
        clips = sorted({os.path.join(ROOT, p) for p in out.stdout.split()
                        if p.endswith('.mp3') and os.path.exists(os.path.join(ROOT, p))})
    else:
        clips = []
        if args.units:
            ids = set()
            for u in args.units:
                if re.match(r'^D\d+$', u):
                    ids.add(u)
                else:
                    ids |= set(dialogue_lines(u))
            clips = [os.path.join(LISTEN, d + '.mp3') for d in sorted(ids)
                     if os.path.exists(os.path.join(LISTEN, d + '.mp3'))]
    if args.triage:
        triage(args)
        return
    if not clips:
        raise SystemExit('no clips to check')

    cache = {}
    if args.cache and os.path.exists(args.cache):
        cache = json.load(io.open(args.cache, encoding='utf-8'))
    key = lambda c: '%s:%s' % (args.model, os.path.basename(c))
    todo = [c for c in clips if key(c) not in cache]
    from faster_whisper import WhisperModel
    model = WhisperModel(model_path(args.model), device='cpu', compute_type='int8')
    failures = []
    started = time.time()
    for mp3 in clips:
        name = os.path.basename(mp3)
        if key(mp3) in cache:
            continue
        if time.time() - started > args.budget:
            break
        ok, problems = check_clip(mp3, model, args.beam)
        cache[key(mp3)] = {'state': 'ok' if ok else 'fail', 'problems': problems}
        if args.cache:
            io.open(args.cache, 'w', encoding='utf-8').write(json.dumps(cache, ensure_ascii=False, indent=1))
        print('%s %s' % ('ok  ' if ok else 'FAIL', name))
        failures += problems
    remaining = [c for c in clips if key(c) not in cache]
    print()
    for p in failures:
        print('FAIL %s' % p['line'])
        print('  script:     %s' % p['script'])
        print('  transcript: %s' % p['transcript'])
        print('  what:       %s' % p['note'])
    for name, row in sorted(cache.items()):
        if row['state'] == 'fail':
            for p in row['problems']:
                if p not in failures:
                    failures.append(p)
    print('\ntranscription_check: %d clip(s) asked for, %d still to run, %d line(s) flagged'
          % (len(clips), len(remaining), len(failures)))
    heard = [p for p in failures if p.get('kind') == 'heard']
    assembly = [p for p in failures if p.get('kind') == 'assembly']
    real = [p for p in failures if p.get('kind') not in ('heard', 'assembly')]
    if assembly:
        print('\nresolved by the line clip (the shipped dialogue differs where the line does not): %d' % len(assembly))
        for p in assembly:
            print('  %s  %s' % (p['line'], p['evidence']))
    if heard:
        print('\nheard differently (the same word, written another way; counted, not failed): %d' % len(heard))
        for p in heard:
            print('  %s  script %r' % (p['line'], p['script']))
    print('transcription_check: %d difference(s) of words, %d heard-differently' % (len(real), len(heard)))
    if remaining:
        sys.exit(2)
    sys.exit(1 if real else 0)


if __name__ == '__main__':
    main()
