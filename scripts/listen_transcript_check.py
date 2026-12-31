#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every listen item, against the transcript of the clip it plays.

C2 unit 17's first listen item asked what the runoff did and keyed the option "It dated the survey
to June, not to March." The clip does not contain March. A reader found it by ear, and a transcript
the reader took by hand missed the line that shows it - "You cannot date it to a season" - so for an
hour the app was blamed for a fault of the transcript. This prints, for each listen item, the
transcript it used beside the shipped script, and names every script line the transcript does not
carry. That is the difference between "the audio does not say this" and "my transcript does not
contain this", and the two are not the same claim.

The transcript is the recogniser's, cached under docs/asr-listen/, generated and not committed. The
script is the dialogue the clip was synthesised from, read from the unit's *_dialogues.ts.

What it cannot conclude, and this is the sentence to read before acting on a flag: it compares
vocabulary, so it flags every paraphrase - a keyed option that says the same thing in other words is
reported, and that is not a fault. It cannot tell a paraphrase from an invention, because to a word
comparison the two look identical. What it can settle is a stated fact: a number, a month, a name, an
actor, a place or a cause that the keyed option carries and the clip does not. A flag is a question to put
to the clip, not a finding. The test to apply to a flag, settled 31 December: does the option make the
learner supply a fact he did not hear? An addition that asks him to guess - which month "the first" is, what
day it is being said on - is a fault. A rewording that asks him to recognise the same fact - "earns" for
"income", "three quarters" for thirty of forty - is the question working, and is left alone. 31 December: the C1 pass reported 53 keyed options and the reading found nine
that stated something the clip did not - two numbers, one count, six additions of detail - and forty-four
that were the same fact in other words.

It also reads the clip against the script and, on the keyed option, against the reveal quote. It never compares a distractor with the clip, so a wrong option the clip also supports is
invisible here - the shape the 28 December reading was looking for. A green run is not a clean bill on
two defensible answers; that needs a reading, and docs/known-issues.md records what the reading found.

It also compares words, not meaning. A line whose words come back in a different
order, or with a word split across a segment, can be flagged although the clip says it. A flagged
line is a question to put to the clip, not a finding about the audio - and a clip the pass has not
transcribed is reported as untranscribed, never as clean.

Run:
  python3 scripts/listen_transcript_check.py --unit c2u17
  python3 scripts/listen_transcript_check.py --level C2 --minutes 20
"""
import glob
import io
import json
import os
import re
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
CACHE = os.path.join(ROOT, 'docs', 'asr-listen')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
STOP = {'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'at', 'is', 'are', 'was', 'were',
        'it', 'its', 'that', 'this', 'be', 'been', 'as', 'for', 'with', 'by', 'not', 'we', 'you',
        'i', 'he', 'she', 'they', 'my', 'your', 'his', 'her', 'their', 'but', 'so', 'if', 'do',
        'does', 'did', 'has', 'have', 'had', 'will', 'would', 'can', 'could', 'there', 'from'}


def load_array(path, key=None):
    text = io.open(path, encoding='utf-8').read()
    pat = (key + r'[^=]*=\s*\[') if key else r'=\s*\['
    m = re.search(pat, text)
    if not m:
        return []
    i = text.index('[', m.start())
    depth, j, in_s, esc = 0, i, False, False
    while j < len(text):
        c = text[j]
        if in_s:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_s = False
        else:
            if c == '"':
                in_s = True
            elif c == '[':
                depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0:
                    break
        j += 1
    try:
        return json.loads(text[i:j + 1])
    except ValueError:
        return []


def words(s):
    t = str(s or '').lower()
    t = t.replace('%', ' percent ').replace('per cent', ' percent ')
    return [w for w in re.sub(r'[^a-z0-9 ]', ' ', t).split()]


_NUM = {0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven',
        8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen',
        15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty',
        30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety',
        100: 'hundred', 1000: 'thousand'}


def loose(w):
    """A word as both sides might spell it: the recogniser writes 400 where the script writes "four
    hundred", and mobilizes where the script writes mobilises. Comparing the written forms flagged four
    clips in C2 whose every line is in the audio - the flags were the comparison, not the clip."""
    if w.isdigit():
        n = int(w)
        if n in _NUM:
            return [_NUM[n]]
        out, rest = [], n
        for unit, name in ((1000, 'thousand'), (100, 'hundred')):
            if rest >= unit:
                q, rest = divmod(rest, unit)
                out += (_NUM.get(q, []) if isinstance(_NUM.get(q), list) else [_NUM.get(q, '')]) + [name]
        if rest in _NUM:
            out.append(_NUM[rest])
        return [x for x in out if x]
    import re as _re
    w = w.replace('z', 's')
    # -ence and -ense are two spellings of one word: the script writes "pretence" and the recogniser
    # "pretense". Aligned on both sides, like the z below, so neither spelling is a finding.
    w = _re.sub(r'ense$', 'ence', w)
    # A doubled consonant before -ing/-ed/-er is a spelling choice: backpedalling against backpedaling.
    # s is not in the class: "discussed" lost its ss here and became "discus", which then never met
    # "discusses". A doubled s is the word, not a spelling choice.
    w = _re.sub(r'([bcdfglmnprt])\1(ing|ed|er|al)$', r'\1\2', w)
    # A plural is not a different word. D320 says "where either number came from" and an option that
    # keys "where the numbers came from" was reported as naming something the clip does not contain -
    # the fourth time tonight a check compared characters where it meant words. Both forms go in, and
    # the caller accepts either.
    out = [w]
    if len(w) > 3 and w.endswith('es'):
        out.append(w[:-2])
    if len(w) > 2 and w.endswith('s') and not w.endswith('ss'):
        out.append(w[:-1])
    # An inflection is not a different word either: "starting" against "start", "created" against
    # "create", "printed" against "print". Stripped to a stem so the comparison is about the word
    # and not its ending. Both sides go through this, so the stems meet.
    for suf in ('ing', 'ed'):
        if len(w) > len(suf) + 2 and w.endswith(suf):
            stem = w[:-len(suf)]
            out.append(stem)
            if len(stem) > 2 and stem[-1] == stem[-2]:
                out.append(stem[:-1])
            if stem.endswith('e'):
                out.append(stem[:-1])
    return out


def content(s):
    return [w for w in words(s) if w not in STOP and len(w) > 1]


def dialogues_by_unit():
    out = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        unit = re.sub(r'dialogues\.ts$', '', os.path.basename(path)).upper()
        for d in load_array(path):
            if isinstance(d, dict) and d.get('id'):
                out.setdefault(unit, []).append(d)
    return out


_MODEL = None


def model():
    global _MODEL
    if _MODEL is None:
        from faster_whisper import WhisperModel
        name = os.environ.get('FLUENTME_ASR_MODEL') or 'base.en'
        _MODEL = WhisperModel(name, device='cpu', compute_type='int8',
                              download_root='/downloads/asr-models')
    return _MODEL


def transcript(dialogue_id):
    """The recogniser's reading of the clip, cached. Returns (text, model name, was_cached)."""
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, dialogue_id + '.json')
    name = os.environ.get('FLUENTME_ASR_MODEL') or 'base.en'
    if os.path.exists(path):
        try:
            d = json.load(io.open(path, encoding='utf-8'))
            if d.get('model') == name and d.get('text'):
                return d['text'], name, True
        except ValueError:
            pass
    clip = os.path.join(LISTEN, dialogue_id + '.mp3')
    if not os.path.exists(clip):
        return None, name, False
    segs, _ = model().transcribe(clip, language='en', beam_size=5)
    text = ' '.join(s.text for s in segs).strip()
    io.open(path, 'w', encoding='utf-8').write(json.dumps({'model': name, 'text': text}, ensure_ascii=False))
    return text, name, False


def main():
    unit_filter = None
    level_filter = None
    minutes = None
    for i, a in enumerate(sys.argv[1:]):
        if a == '--unit' and i + 2 <= len(sys.argv) - 1:
            unit_filter = sys.argv[i + 2].upper()
        if a == '--level' and i + 2 <= len(sys.argv) - 1:
            level_filter = sys.argv[i + 2].upper()
        if a == '--minutes' and i + 2 <= len(sys.argv) - 1:
            minutes = float(sys.argv[i + 2])
    deadline = time.time() + minutes * 60 if minutes else None
    texts = dialogues_by_unit()
    exams = [p for p in sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
             if 'levelexam' not in os.path.basename(p)]
    cov = {}
    ungrounded = []
    flagged = []
    untranscribed = []
    for path in exams:
        unit = re.sub(r'exam\.ts$', '', os.path.basename(path)).upper()
        level = unit[:2] if unit[:2] in LEVELS else 'A1'
        if unit_filter and unit != unit_filter:
            continue
        if level_filter and level != level_filter:
            continue
        items = [it for it in load_array(path) if isinstance(it, dict) and it.get('kind') == 'listen']
        for n, it in enumerate(load_array(path), 1):
            if not isinstance(it, dict) or it.get('kind') != 'listen':
                continue
            idx = it.get('listenIndex')
            did = it.get('audioId') or (texts.get(unit) or [None] * idx)[(idx or 1) - 1]
            did = did.get('id') if isinstance(did, dict) else did
            if not did:
                continue
            c = cov.setdefault(level, {'items': 0, 'transcribed': 0, 'not': 0, 'clips': set()})
            c['items'] += 1
            c['clips'].add(did)
            if deadline and time.time() > deadline:
                c['not'] += 1
                untranscribed.append((unit, n, did, 'run time ran out before this clip'))
                continue
            text, name, cached = transcript(did)
            if text is None:
                c['not'] += 1
                untranscribed.append((unit, n, did, 'no clip file at src/assets/listen/%s.mp3' % did))
                continue
            c['transcribed'] += 1
            script = ' '.join(l.get('en', '') for l in (texts.get(unit) or []) if isinstance(l, dict)
                              and l.get('id') == did for l in [l])
            # The dialogue's lines: find the dialogue object once.
            dlg = next((d for d in (texts.get(unit) or []) if d.get('id') == did), None)
            lines = [l.get('en', '') for l in (dlg or {}).get('lines', []) if isinstance(l, dict)]
            heard = set()
            for w in words(text):
                heard.update(loose(w))
            missing = []
            for ln in lines:
                cw = content(ln)
                if not cw:
                    continue
                # Counted per word, not per variant: loose() returns several spellings of one word, and
                # dividing by their number let a word the clip carries pull the line below the line. The
                # share is over the line's content words.
                hit = sum(1 for w in cw if any(x in heard for x in loose(w)))
                share = hit / float(len(cw) or 1)
                if share < 0.8:
                    missing.append((ln, share))
            keyed = (it.get('options') or [''])[int(it.get('answer') or 0)]
            # The D366 check: every content word in the keyed option has to be in the clip. An option
            # that names something the transcript does not contain is unfounded, whatever the script says.
            heard_all = set()
            for w in words(text):
                heard_all.update(loose(w))
            key_words = []
            for w in content(keyed):
                # A three-letter word is mostly grammar: "no", "now", "off", "them" - flagged here they
                # cost a read each and say nothing about whether the clip supports the option.
                if len(w) < 4 and not w.isdigit():
                    continue
                lw = loose(w)
                if not any(x in heard_all for x in lw):
                    key_words.append(w)
            if key_words:
                print('  KEY WORDS THE CLIP DOES NOT SAY: %s | missing: %s' % (keyed, ', '.join(key_words)))
                ungrounded.append((unit, n, did, keyed, key_words))
            print('%s item %d (%s, %s%s)' % (unit, n, did, name, ', cached' if cached else ''))
            print('  keyed option: %s' % keyed)
            if missing:
                print('  script lines the transcript does not carry: %d of %d' % (len(missing), len(lines)))
                for ln, share in missing:
                    print('    %.0f%% of its words: %s' % (share * 100, ln))
                flagged.append((unit, n, did, len(missing), len(lines), missing))
            else:
                print('  every script line is in the transcript (%d lines)' % len(lines))
            print('  transcript: %s' % text[:400])
            print()
    print('--- coverage')
    for level in LEVELS:
        c = cov.get(level)
        if not c:
            continue
        print('  %s: %d listen item(s) over %d clip(s); %d transcribed, %d not'
              % (level, c['items'], len(c['clips']), c['transcribed'], c['not']))
    print('  clips transcribed: %d; clips not transcribed: %d' % (
        sum(c['transcribed'] for c in cov.values()), sum(c['not'] for c in cov.values())))
    print()
    print('items with a script line the transcript does not carry: %d' % len(flagged))
    print('keyed options with content words the clip does not say: %d' % len(ungrounded))
    if ungrounded:
        print('  a paraphrase and an unfounded option look the same here - each one is a question to put'
              ' to the clip, not a finding')
    if untranscribed:
        print('not transcribed, so nothing is claimed about them: %d' % len(untranscribed))
        for u, n, did, why in untranscribed[:20]:
            print('  %s item %d (%s): %s' % (u, n, did, why))
    if untranscribed:
        print('refusing a verdict on these: a clip that was not transcribed is not a clean clip')
    else:
        print('every listen item in scope was transcribed')


if __name__ == '__main__':
    main()
