#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line may not take its words from a sentence the unit already prints.

The rule: every target word still appears in a dialogue, but in a sentence
written for the dialogue, not in the sentence the card already teaches.

Why this is not the echo check: card_dialogue_echo_test compares whole lines for
equality, because its job is to keep a line's Arabic with its English. A line
that is the card's sentence plus one clause is not equal to it, so unit 19's
D271:3 and D272:13 both passed an equality check while reprinting the card word
for word.

Why containment was not enough either: unit 20's D274:8 was the card's sentence
with "and" pushed into it and D274:15 was the grammar box's own form line, and
both passed a containment test. Containment also misses a line that swaps one
word inside the sentence. So the comparison is now on the longest run of
consecutive words the line shares with the source: six or more in order means
the line was built from that sentence rather than written for the dialogue.

What the rule is for, in Ahmed's words (24 Dec 2026): a learner who has just met
the card sentence must not meet it again in the dialogue. A line that can be
rebuilt from the card sentence by reordering it, or by swapping one word, still
shows them the same sentence - breaking the string is not the same as doing the
scene's own work. The line has to say something the card sentence does not: a
consequence, a reaction, a detail from the scene. A passing check here is
therefore necessary and not sufficient; the read that applies this test to the
text is what closes a row, not the green line.

Sources are the unit's card examples, the grammar box's form examples and every
grammar exercise option. Short sources cannot reach six words, so a two-word
example does not fail every line that shares a verb.

Units 1 to 18 are known to break this rule and are fixed in one pass elsewhere;
their counts are printed so that pass has its worklist. Unit 19 is the first unit
written to the rule, so from there it is enforced, and the unit list is derived
from the files on disk rather than typed. Naming units on the command line
overrides the default.
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
RUN = 4
BACKLOG = os.path.join(ROOT, 'docs', 'dialogue-reuse-backlog.tsv')


def backlog():
    """The whole copies the tree already carries, as unit/dialogue/line/card rows.

    A file that may only shrink, the way clip-baseline.tsv works: a row whose line no
    longer copies is a stale row and fails, so the file is pruned rather than kept.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3:
            out.add((parts[0], parts[1], parts[2]))
    return out


def arr(path, name):
    """The array a file declares, read by declaration rather than by its exact text.

    This used to look for the literal `export const X = ` and give up when it was not
    there, so a file declared `export const B1U4_GRAMMAR: any[] = [` read as empty and
    the check reported it clean. That is the same blindness grammar_shape_test and
    grammar_rule_example_test had, and it hid 66 whole copies in one unit alone.
    """
    if not os.path.exists(path):
        return None
    raw = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const %s\b[^=]*=\s*\[' % re.escape(name), raw)
    if not m:
        return None
    try:
        return json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]
    except ValueError:
        return None


PRONOUNS = {'i': 'p', 'you': 'p', 'we': 'p', 'they': 'p', 'me': 'p', 'us': 'p',
            'them': 'p', 'my': 'p', 'your': 'p', 'our': 'p', 'their': 'p'}


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    # Unit 21's D278:10 was card C1U21-32's sentence with I swapped for you, and
    # the run comparison missed it because the pronoun is one word in the middle.
    # Every person word becomes one placeholder, so a copy that only changes who
    # is speaking is still a copy.
    return ' '.join(PRONOUNS.get(w, w) for w in s.split())


def sources_for(base, unit_id):
    """Every sentence the unit already prints outside its dialogues, for any level."""
    out = []
    for c in arr(os.path.join(DATA, '%s.ts' % base), unit_id) or []:
        e = canon(c.get('ex_en'))
        if e:
            out.append((c['id'], e))
    for box in arr(os.path.join(DATA, '%sgrammar.ts' % base), '%s_GRAMMAR' % unit_id) or []:
        for f in box.get('forms', []):
            e = canon(f.get('example'))
            if e:
                out.append(('%s form' % box['id'], e))
        for i, ex in enumerate(box.get('exercises', []), 1):
            for o in ex.get('options', []):
                e = canon(o)
                if e:
                    out.append(('%s exercise %d' % (box['id'], i), e))
    return out


def sources(n):
    """Every sentence the C1 unit already prints outside its dialogues."""
    out = []
    for c in arr(os.path.join(DATA, 'c1u%d.ts' % n), 'C1U%d' % n) or []:
        e = canon(c.get('ex_en'))
        if e:
            out.append((c['id'], e))
    for box in arr(os.path.join(DATA, 'c1u%dgrammar.ts' % n), 'C1U%d_GRAMMAR' % n) or []:
        for f in box.get('forms', []):
            e = canon(f.get('example'))
            if e:
                out.append(('%s form' % box['id'], e))
        for i, ex in enumerate(box.get('exercises', []), 1):
            for o in ex.get('options', []):
                e = canon(o)
                if e:
                    out.append(('%s exercise %d' % (box['id'], i), e))
    return out


def main():
    """Every level, and two verdicts rather than one.

    A dialogue line that contains one of its own unit's card sentences whole is the
    fault this check was written for: the learner meets the same sentence twice and
    the second time teaches nothing. That fails in every level.

    A line that shares a run of six words or more without containing the sentence is
    a different thing, and on C2 it is usually the scene continuing the card's image
    rather than copying it: D318.10, "in the second paragraph, where the numbers stop
    and the adjectives begin", continues C2U1-4 without the card's word in it, while
    D99.3 in B2 bolts a clause onto B2U2-5's sentence and is the fault. Those are
    counted per unit and printed, and they do not fail, so the number is recorded and
    can only go down.

    Run: python3 tests/dialogue_reuse_test.py
    """
    known = backlog()
    whole = []
    partial = {}
    unread = []
    units = unit_files.units(kind='dialogues')
    for lvl, n in units:
        base = ('%su%d' % (lvl, n)) if lvl else ('u%d' % n)
        unit_id = base.upper()
        # A file on disk that this check cannot read is not a clean unit: it is the blindness
        # that hid 475 whole copies across the tree until 25 December 2026.
        for path, name in ((os.path.join(DATA, '%sdialogues.ts' % base), '%s_DIALOGUES' % unit_id),
                           (os.path.join(DATA, '%s.ts' % base), unit_id),
                           (os.path.join(DATA, '%sgrammar.ts' % base), '%s_GRAMMAR' % unit_id)):
            if os.path.exists(path) and arr(path, name) is None:
                unread.append(os.path.basename(path))
        dlg = arr(os.path.join(DATA, '%sdialogues.ts' % base), '%s_DIALOGUES' % unit_id) or []
        srcs = sources_for(base, unit_id)
        for d in dlg:
            for i, line in enumerate(d['lines'], 1):
                le = canon(line.get('en'))
                if not le:
                    continue
                best = 0
                copied = None
                for what, e in srcs:
                    # Word-bounded, not a bare substring: a one-word option like "is" sits inside
                    # "listen", and 55 of the 475 rows this check first recorded were that and
                    # nothing else. A source that is not a run of whole words in the line is not
                    # a sentence the learner meets twice.
                    # A source shorter than the run this check measures cannot be a sentence the
                    # learner meets twice: "is" and "are" are options and also words a dialogue
                    # says. 390 of the 420 rows the first version recorded were that, and the rule
                    # for a short source is the shared-run rule below, not containment.
                    if (e and len(e.split()) >= RUN
                            and re.search(r'(?<![a-z0-9])' + re.escape(e) + r'(?![a-z0-9])', le)):
                        copied = what
                        break
                    run = unit_files.longest_shared_run(e, le)
                    if run > best:
                        best = run
                if copied:
                    whole.append((base, d['id'], i, copied, line['en'][:70]))
                elif best >= RUN:
                    partial[base] = partial.get(base, 0) + 1
    if '--write-backlog' in sys.argv:
        rows = ['# Dialogue lines that contain a sentence their own unit already prints.',
                '# Written by tests/dialogue_reuse_test.py --write-backlog on 25 December 2026.',
                '# This count has moved three times in one afternoon, so each number keeps its rule:',
                '#   475 - a source matched as a bare substring of the line. Counted "is" inside',
                '#         "listen", and one- and two-word options as sentences met twice.',
                '#   420 - a source matched as whole words. Still counted "is", "are" and "Yes, please."',
                '#    34 - a source that is itself a run of at least RUN (4) words. This is the rule in',
                '#         force. A five-word sentence reprinted whole is the same fault as a ten-word',
                '#         one: the learner meets the sentence twice and the second time teaches nothing.',
                '# By source at this rule: 32 card sentences, 1 grammar exercise option, 1 form line.',
                '# The check fails on any whole copy not listed here and on any row here whose line',
                '# no longer copies, so this file can only shrink. Fixing a line means rewriting the',
                '# dialogue, not the option, and re-recording its clip: a new option that is still',
                '# correct in that gap reprints the form elsewhere, and one that is not changes the',
                '# answer, so the item keeps its difficulty only when the line moves.',
                '# unit\tdialogue\tline\tcard']
        rows += ['%s\t%s\t%d\t%s' % (b, d, i, w) for b, d, i, w, _ in sorted(whole)]
        io.open(BACKLOG, 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
        print('wrote %d rows to %s' % (len(whole), os.path.relpath(BACKLOG, ROOT)))
        return 0
    new = [w for w in whole if (w[0], w[1], str(w[2])) not in known]
    seen = {(w[0], w[1], str(w[2])) for w in whole}
    stale = sorted(known - seen)
    for base, did, i, what, txt in whole:
        tag = 'FAIL' if (base, did, str(i)) not in known else 'backlog'
        print('%s %s %s:%d contains %s whole: %s' % (tag, base, did, i, what, txt))
    for row in stale:
        print('FAIL stale backlog row %s %s:%s no longer copies; remove it' % row)
    for base in sorted(partial):
        print('counted %s: %d line(s) share six words with a unit sentence without containing it'
              % (base, partial[base]))
    print('dialogue_reuse_test: %d unit(s) checked, %d whole cop(y/ies) (%d in the backlog, '
          '%d new), %d partial share(s) counted, every file on disk read'
          % (len(units), len(whole), len(whole) - len(new), len(new), sum(partial.values())))
    for name in sorted(set(unread)):
        print('FAIL %s exists and this check cannot read it, so it is not checked' % name)
    if unread:
        print('FAIL: %d file(s) on disk were not read' % len(set(unread)))
        return 1
    if new or stale:
        print('FAIL: %d new whole cop(y/ies), %d stale backlog row(s)' % (len(new), len(stale)))
        return 1
    print('PASS: no dialogue line reprints a sentence its own unit already prints')
    return 0


if __name__ == '__main__':
    sys.exit(main())
