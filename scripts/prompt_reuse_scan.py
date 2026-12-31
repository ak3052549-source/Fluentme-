#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Exam items that ask the question the lesson already asked about the same clip.

The fault this exists for: C1 unit 16's exam item 8 has the prompt "In Listening 1, what
does the speaker say the review must mention?", and src/listening.ts carries the same
question, word for word, for the same dialogue (D261). The learner answers it in the
lesson, then answers it again in the exam, with the options lightly reworded. The walker
found the pair; tests/exam_reuse_test.py reads zero across every exam, because that check
compares an item's stem and options against the unit's practice SENTENCES - card examples,
grammar exercises, dialogue lines - and a question in LISTEN_QUESTIONS is none of those.
The two questions are both prompts, and nothing compared prompts.

The rule, in the parent's words: an exam listening item whose prompt is the same question
as a row's prompt in the same unit is reuse, whatever the options say and whichever clip
plays. "The same question" is compared canonically - case, punctuation and spacing folded
- because a question is either the same question or it is not.

Two tiers are printed and only the first is the rule:

  exact  the prompts are the same after canon(). These are the findings.

  near   six or more consecutive words shared with a row's prompt. This tier is NOISY by
         construction: every listening prompt in the tree opens with the same frame,
         "In Listening 1, what does the ...", so the frame alone clears six words and most
         of this tier is the frame, not the question. It is printed so a reworded copy can
         be seen, not to be counted as reuse.

The bar a rewritten item has to clear, settled 31 December and not to be re-argued:

  Same clip, different fact. The new question asks about something the clip says that the
  lesson's question does not ask about. If the clip supports only one question worth asking,
  the item is left as it is and the reason is written down - a forced second question is
  worse than a repeated one.

  Not a paraphrase of the lesson's question. "What does the speaker say the review must
  mention?" becoming "What must the review mention, according to the speaker?" is the same
  question in other words; this scan would pass it and the learner would meet the same item
  twice.

  And it still passes the key-fact rule: no invented month, number, name, actor, place or
  cause, and exactly one true option.

  And a rewording may change the words but never the unit, the number, the direction, the
  tense or the subject. B2U19's rewrite of item 13 first keyed "Two points, in the same
  direction" against a clip that says "Two per cent" - a point and a per cent diverge as soon
  as the figure is a percentage of something, and a poll figure is exactly where the two are
  told apart. The way out of a key that reprints the dialogue is a rewording that keeps the
  fact, not one that changes it: "By two per cent, and moving the same way."

  And a distractor must be false in the clip, not merely less precise than the key. B2U1's
  first rewrite of item 11 offered "To the lift" against "It points to the stairs behind me.
  The lift is there too." - the lift is in the clip, tied to the same place, so a listener
  who picked it described something the audio supports and was marked wrong for it. This
  recurs every time a distractor is drawn from the key's own sentence: take a place the clip
  never ties to the answer, or a direction it contradicts.

What this cannot conclude: it reads LISTEN_QUESTIONS in src/listening.ts only. A question
reused from a unit's practice page, from another level, or from a row that was deleted is
invisible here. It also cannot tell a deliberate second question about the same clip from
a copied one - a teacher may want the same fact tested twice, and this check will call that
reuse. And it says nothing about the options: two items can ask the same question with
different answers and this check still fires, which is the point of the rule.

    python3 scripts/prompt_reuse_scan.py
    python3 scripts/prompt_reuse_scan.py --tsv docs/exam-prompt-reuse.tsv
"""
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
RUN = 6


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9\u0600-\u06ff ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def rows_by_unit():
    text = io.open(LISTENING, encoding='utf-8').read()
    body = text[text.index('LISTEN_QUESTIONS'):text.index('LISTEN_ROLES')]
    unit_of = {}
    for unit, ds in dialogues_by_unit().items():
        for d in ds:
            unit_of[d.get('id')] = unit
    out = {}
    current = None
    for line in body.split('\n'):
        m = re.match(r'\s{4}(D\d+):\s*\[', line)
        if m:
            current = m.group(1)
        m2 = re.search(r'\{\s*q:\s*"((?:[^"\\]|\\.)*)"', line)
        if m2 and current:
            unit = unit_of.get(current)
            if unit:
                out.setdefault(unit, []).append((m2.group(1), current))
    return out


def main():
    tsv = None
    if '--tsv' in sys.argv:
        tsv = sys.argv[sys.argv.index('--tsv') + 1]
    pool = rows_by_unit()
    exact, near = [], []
    for key, path in unit_files.paths('exam'):
        if 'levelexam' in os.path.basename(path):
            continue
        exam = unit_files.load(path) if os.path.exists(path) else []
        rows = pool.get(key.upper()) or []
        if not rows:
            continue
        for i, e in enumerate(exam, 1):
            if not isinstance(e, dict):
                continue
            p = canon(e.get('prompt') or e.get('q') or '')
            if not p:
                continue
            for q, did in rows:
                cq = canon(q)
                if p == cq:
                    exact.append((key.upper(), i, did, e.get('prompt')))
                    break
                if unit_files.longest_shared_run(p, cq) >= RUN:
                    near.append((key.upper(), i, did, e.get('prompt')))
                    break
    print('prompt_reuse_scan: %d item(s) ask the lesson\'s own question about the same clip'
          % len(exact))
    by_level = {}
    for unit, i, did, _ in exact:
        by_level[unit[:2]] = by_level.get(unit[:2], 0) + 1
    print('  by level: %s' % ', '.join('%s %d' % (k, by_level[k]) for k in sorted(by_level)))
    for unit, i, did, prompt in exact:
        print('  %s item %d  %s  %s' % (unit, i, did, prompt))
    print('  near tier (shared frame, not counted): %d' % len(near))
    if tsv:
        with io.open(tsv, 'w', encoding='utf-8') as fh:
            fh.write('# Exam items whose prompt is the question src/listening.ts already asks about\n'
                     '# the same dialogue. Written by scripts/prompt_reuse_scan.py. The rule is the\n'
                     '# parent\'s: the same question in the same unit is reuse, whatever the options say.\n'
                     '# unit\titem\tdialogue\tprompt\n')
            for unit, i, did, prompt in exact:
                fh.write('%s\t%d\t%s\t%s\n' % (unit, i, did, prompt))
        print('  written to %s' % tsv)
    return 0


if __name__ == '__main__':
    sys.exit(main())
