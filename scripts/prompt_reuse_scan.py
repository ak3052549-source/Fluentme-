#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Exam items that ask the question a lesson row already asks about the same unit.

The fault this exists for: C1 unit 16's exam item 8 has the prompt "In Listening 1, what
does the speaker say the review must mention?", and src/listening.ts carries the same
question, word for word, for the same dialogue (D261). The learner answers it in the
lesson, then answers it again in the exam. The walker found the pair; tests/exam_reuse_test.py
reads zero across every exam, because that check compares an item's stem and options against
the unit's practice SENTENCES - card examples, grammar exercises, dialogue lines - and a
question in LISTEN_QUESTIONS is none of those. The two questions are both prompts, and
nothing compared prompts.

This scan first reported zero as well, and that zero was false. It compared prompts after
folding case, punctuation and spacing only, so two shapes walked past it:

  Prefix-only.  The exam carries the frame "In Listening 1," and the row does not, or the
                other way round. The frame is not part of the question.

  Name-swap.    The exam calls a speaker "the woman" where the row calls her "Salma", or the
                exam calls her "the customer" where the row calls her "the guest". Same
                question, different word for the same person.

Both are normalised away before the comparison: a leading "In Listening N," is stripped from
either side, and every role word and every name in the unit's cast folds to one placeholder.
The two shapes are planted as a self-test (`--self-test`), so a change that stops catching
them fails here instead of in front of a learner.

The floor is 0.75 on difflib's ratio over the normalised strings, not equality. Equality
alone reads a paraphrase as a different question, and a paraphrase is a reuse: C1U32's item
13 was rewritten from "what did the paper finally agree to?" to "what did the paper finally
give her?" - the words changed, the fact did not, and the learner meets the same question
twice. That is the trap the floor exists to catch, and it is the reason a rewrite has to
move to a different FACT, not to different words.

So a row above the floor is a CANDIDATE, not a finding. The scan cannot tell a deliberate
second question from a copied one, and at 0.75 it cannot tell a paraphrase from a neighbour
either: C2U3's item 10, "where does the rationale for the correction belong?", scores 0.78
against the row "where does the correction belong?" and is a different question - one asks
where the reasoning sits, the other where the correction sits, and that difference is the
subject of the passage. It was read and ruled out, which is what the floor expects. Every
candidate has to be read. What the scan owes the reader is the pair, the score, the band and
the interrogative word on each side, so the reading is cheap and the count is never the
scan's to give. A differing interrogative is printed as a hint, not a verdict: B1U1's item 11
("how did the second speaker's test go?") against "What was the second speaker's result?" is
a reuse, and the wh-words differ.

The rule, in the parent's words: an exam listening item whose prompt is the same question as
a row's prompt in the same unit is reuse, whatever the options say and whichever clip plays.
Unit-scoped, so the pair is looked for across every dialogue in the unit, and the same-clip
ones are marked because those are the ones a learner hears twice on the same audio.

The bar a rewritten item has to clear, settled 31 December and not to be re-argued:

  Same clip, different fact. The new question asks about something the clip says that the
  lesson's question does not ask about. If the clip supports only one question worth asking,
  the item is left as it is and the reason is written down - a forced second question is
  worse than a repeated one.

  Not a paraphrase of the lesson's question. "What does the speaker say the review must
  mention?" becoming "What must the review mention, according to the speaker?" is the same
  question in other words.

  And it still passes the key-fact rule: no invented month, number, name, actor, place or
  cause, and exactly one true option.

  And a rewording may change the words but never the unit, the number, the direction, the
  tense or the subject. B2U19's rewrite of item 13 first keyed "Two points, in the same
  direction" against a clip that says "Two per cent".

Two rules for whoever picks the new fact, both learned the hard way on 1 January and both of
which a person working by hand gets wrong every time:

  Read the rows before you read the clip.  A fact the clip supports is not a fact the unit
  leaves free. In batch four, five of six first attempts chose a fact from the clip alone and
  every one of them was a fact a row already asks - one item asked what she switched off where
  the row asks "What did he switch off?", and another reproduced a row's sentence word for
  word. Print every row for the clip first and choose from what the rows leave:

      python3 /tmp/rows.py D61 D63        # every row for those clips, via rows_by_clip()

  The frame has to move with the fact.  A different fact in the same frame still collides:
  "how long is the trip to the centre?" scores 0.853 against the row "how long is the trip to
  the island?". Changing the noun is not enough - the interrogative shape has to change too,
  which is why that item now asks where the bicycle shop is rather than how long the trip
  takes. This is the half the scan can see and a person cannot.

  And a distractor must be false in the clip, not merely less precise than the key.

The second instrument here is independent of the app's own resolution: for each listening
item, does the sentence its own why quotes actually appear in the text of the clip it claims?
That is content evidence rather than index evidence, so it can catch a wrong index, which a
prompt comparison cannot. A quote joined with "..." is split and every fragment has to be
found. A1 items are reported as uncompared, not as passes, because A1 clip text is not in
src/listening.ts.

What this cannot conclude: it reads LISTEN_QUESTIONS in src/listening.ts only. A question
reused from a unit's practice page, from another level, or from a row that was deleted is
invisible here. It says nothing about the options: two items can ask the same question with
different answers and this scan still fires, which is the point of the rule. It cannot tell
which side of a pair was written first, so it does not say which one to change. And its
floor is a reading aid: the count it prints is a count of candidates, and the finding is
whatever survives a reader.

    python3 scripts/prompt_reuse_scan.py
    python3 scripts/prompt_reuse_scan.py --tsv docs/exam-prompt-reuse.tsv
    python3 scripts/prompt_reuse_scan.py --self-test
"""
import collections
import difflib
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
from listen_transcript_check import dialogues_by_unit  # noqa: E402
import unit_files  # noqa: E402

LISTENING = os.path.join(ROOT, 'src', 'listening.ts')
FLOOR = 0.75

ROLES = ('the man', 'the woman', 'the speaker', 'the interviewer', 'the manager', 'the officer',
         'the agent', 'the nurse', 'the editor', 'the inspector', 'the chair', 'the director',
         'the analyst', 'the teacher', 'the driver', 'the waiter', 'the receptionist',
         'the doctor', 'the customer', 'the landlord', 'the guest', 'the passenger',
         'the student', 'the librarian', 'the coach', 'the guide', 'the shopkeeper',
         'the owner', 'the neighbour', 'the assistant', 'the colleague', 'the friend',
         'the father', 'the mother', 'the writer', 'the researcher', 'the reviewer',
         'the caseworker', 'the supervisor', 'the member', 'the instructor', 'the clerk',
         'the adviser', 'the buyer', 'the seller')


def strip_prefix(s):
    """Drop the frame the exam puts in front of a question: "In Listening 2, ..."."""
    return re.sub(r'^\s*in listening\s*\d+\s*[,:]\s*', '', s or '', flags=re.I)


def cast_of(dialogues):
    """Names that appear in the unit's dialogue text. Mid-sentence capitals only, so a
    sentence opening with "The" is not a name."""
    names = set()
    for d in dialogues:
        for line in d.get('lines', []):
            for m in re.finditer(r'(?<!^)(?<![.!?]\s)\b([A-Z][a-z]{2,})\b', line.get('en', '')):
                names.add(m.group(1).lower())
    return names


def canon(s, names=()):
    """The comparison key: frame stripped, role words and cast names folded, the rest folded
    to lower case with punctuation and spacing normalised."""
    s = strip_prefix(s).lower().replace('\u2019', "'")
    for r in sorted(ROLES, key=len, reverse=True):
        s = re.sub(r'\b' + re.escape(r) + r'\b', '\u00a7p', s)
    for n in sorted(names, key=len, reverse=True):
        s = re.sub(r'\b' + re.escape(n) + r'\b', '\u00a7p', s)
    s = re.sub(r'[^a-z0-9\u00a7 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def score(a, b):
    return difflib.SequenceMatcher(None, a, b).ratio()


WH = ('what', 'where', 'when', 'why', 'who', 'whose', 'which', 'how')


def wh_word(s):
    """The interrogative a prompt opens with after the frame is stripped. A reading hint."""
    m = re.match(r'(what|where|when|why|who|whose|which|how)\b', strip_prefix(s or '').strip().lower())
    return m.group(1) if m else '-'


def band(r):
    if r >= 0.999:
        return 'exact'
    return '0.85-1' if r >= 0.85 else '0.75-0.85'


def rows_by_clip():
    text = io.open(LISTENING, encoding='utf-8').read()
    body = text[text.index('LISTEN_QUESTIONS'):text.index('LISTEN_ROLES')]
    out = collections.defaultdict(list)
    current = None
    for line in body.split('\n'):
        m = re.match(r'\s{4}(D\d+):\s*\[', line)
        if m:
            current = m.group(1)
        m2 = re.search(r'\{\s*q:\s*"((?:[^"\\]|\\.)*)"', line)
        if m2 and current:
            out[current].append(m2.group(1))
    return out


def pathmap_ids(unit):
    """A1 units keep their clips in src/pathmap.ts rather than in src/listening.ts."""
    path = os.path.join(ROOT, 'src', 'pathmap.ts')
    if not os.path.exists(path):
        return []
    pm = io.open(path, encoding='utf-8').read()
    m = re.search(r'\n    ' + unit + r":\s*\[([^\]]*)\]", pm)
    if m:
        return [x.strip().strip("'\"") for x in m.group(1).split(',') if x.strip()]
    m = re.search(r'\n    ' + unit + r":\s*'([^']+)'", pm)
    return [m.group(1)] if m else []


def clip_text(did, dialogues):
    for ds in dialogues.values():
        for d in ds:
            if d.get('id') == did:
                return ' '.join(l.get('en', '') for l in d.get('lines', []))
    return None


def why_check(item, did, dialogues, names):
    """Does the sentence the item's why quotes appear in the clip it resolved to?
    Returns one of: no-why, prose-why, clip-text-not-found, quote-in-clip, quote-not-in-clip."""
    why = item.get('why') or ''
    if not why:
        return 'no-why', None
    m = re.search(r'["\u201c](.+?)["\u201d]', why)
    if not m:
        return 'prose-why', None
    text = clip_text(did, dialogues)
    if text is None:
        return 'clip-text-not-found', None
    body = canon(text, names)
    parts = [p.strip() for p in re.split(r'\.\.\.|\u2026', m.group(1)) if p.strip()]
    for part in parts:
        q = canon(part, names)
        if not q or q not in body:
            return 'quote-not-in-clip', m.group(1)
    return 'quote-in-clip', None


def scan():
    rows = rows_by_clip()
    dialogues = dialogues_by_unit()
    candidates = []
    why = collections.Counter()
    why_bad = []
    for key, path in sorted(unit_files.paths('exam')):
        if 'levelexam' in os.path.basename(path):
            continue
        unit = key.upper()
        ds = dialogues.get(unit) or []
        ids = [d.get('id') for d in ds]
        names = cast_of(ds)
        exam = unit_files.load(path) if os.path.exists(path) else []
        for i, e in enumerate(exam, 1):
            if not isinstance(e, dict) or e.get('kind') != 'listen':
                continue
            prompt = e.get('prompt') or e.get('q') or ''
            idx = e.get('listenIndex') or 1
            did = e.get('audioId') or (ids[idx - 1] if len(ids) >= idx else None)
            if not did:
                a = pathmap_ids(key)
                did = a[idx - 1] if len(a) >= idx else None
            p = canon(prompt, names)
            best = None
            for d2 in ids:
                for q in rows.get(d2, []):
                    r = score(p, canon(q, names))
                    if best is None or r > best[0]:
                        best = (r, q, d2)
            if p and best and best[0] >= FLOOR:
                candidates.append({'unit': unit, 'item': i, 'clip': did, 'row_clip': best[2],
                                   'prompt': prompt, 'row': best[1], 'ratio': best[0],
                                   'band': band(best[0]),
                                   'wh': '%s/%s' % (wh_word(prompt), wh_word(best[1])),
                                   'same_clip': did == best[2]})
            verdict, quote = why_check(e, did, dialogues, names)
            why[verdict] += 1
            if quote:
                why_bad.append((unit, i, did, quote))
    return candidates, why, why_bad


def self_test():
    """The two shapes that read as zero. Planted so a change that stops catching them fails
    here rather than in front of a learner."""
    names = {'salma', 'hala'}
    cases = [
        ('prefix only', 'In Listening 1, where is the fitting room?', 'Where is the fitting room?'),
        ('name swap', 'In Listening 1, what does the woman say is the real barrier?',
         'In Listening 1, what does Hala say is the real barrier?'),
        ('prefix and name', 'In Listening 3, why does the woman accept the steel gear?',
         'In Listening 3, why does Dalia accept the steel gear?'),
    ]
    bad = 0
    for label, item, row in cases:
        r = score(canon(item, names), canon(row, names))
        ok = r >= FLOOR
        print('  %-16s %-6s %.3f  %s | %s' % (label, 'CAUGHT' if ok else 'MISSED', r, item, row))
        bad += 0 if ok else 1
    control = ('where is the fitting room?', 'how much is this shirt?')
    r = score(canon(control[0], names), canon(control[1], names))
    ok = r < FLOOR
    print('  %-16s %-6s %.3f  %s | %s' % ('control', 'PASS' if ok else 'FALSE+', r, control[0], control[1]))
    bad += 0 if ok else 1
    print('prompt_reuse_scan --self-test: %s' % ('PASS' if bad == 0 else 'FAIL (%d)' % bad))
    return 1 if bad else 0


def main():
    if '--self-test' in sys.argv:
        return self_test()
    tsv = sys.argv[sys.argv.index('--tsv') + 1] if '--tsv' in sys.argv else None
    candidates, why, why_bad = scan()
    print('prompt_reuse_scan: %d candidate(s) at or above %.2f, unit-scoped, after stripping '
          'the "In Listening N," frame and folding role words and cast names'
          % (len(candidates), FLOOR))
    bands = collections.Counter(c['band'] for c in candidates)
    levels = collections.Counter(c['unit'].split('U')[0] for c in candidates)
    print('  bands: %s' % ', '.join('%s %d' % (b, bands[b]) for b in ('exact', '0.85-1', '0.75-0.85')))
    print('  by level: %s' % ', '.join('%s %d' % (k, levels[k]) for k in sorted(levels)))
    print('  same clip: %d, other clip in the same unit: %d'
          % (sum(1 for c in candidates if c['same_clip']),
             sum(1 for c in candidates if not c['same_clip'])))
    print('  a candidate is not a finding: read the pair before counting it')
    for c in candidates:
        print('  %s item %d  %s/%s  %.3f  %s  wh %s\n      item: %s\n      row : %s'
              % (c['unit'], c['item'], c['clip'], c['row_clip'], c['ratio'], c['band'],
                 c['wh'], c['prompt'], c['row']))
    print('  why-quote: %s' % ', '.join('%s %d' % (k, why[k]) for k in sorted(why)))
    print('  uncompared: %d A1 item(s), whose clip text is not in src/listening.ts'
          % why['clip-text-not-found'])
    for u, i, d, q in why_bad:
        print('  quote NOT in its clip: %s item %d %s | %s' % (u, i, d, q))
    if tsv:
        with io.open(tsv, 'w', encoding='utf-8') as fh:
            fh.write('# Exam listening items whose prompt is the question a lesson row in the same\n'
                     '# unit already asks, at or above %.2f after stripping the "In Listening N,"\n'
                     '# frame and folding role words and cast names. Written by\n'
                     '# scripts/prompt_reuse_scan.py. A candidate is not a finding: read the pair.\n'
                     '# The bar a rewrite must clear is in the script header.\n'
                     '# unit\titem\tclip\trow_clip\tratio\tband\twh\tsame_clip\tprompt\trow\n' % FLOOR)
            for c in candidates:
                fh.write('%s\t%d\t%s\t%s\t%.3f\t%s\t%s\t%s\t%s\t%s\n'
                         % (c['unit'], c['item'], c['clip'], c['row_clip'], c['ratio'],
                            c['band'], c['wh'], 'yes' if c['same_clip'] else 'no',
                            c['prompt'], c['row']))
        print('  written to %s' % tsv)
    return 0


if __name__ == '__main__':
    sys.exit(main())
