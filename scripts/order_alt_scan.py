#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every placement of a movable adverb that a word-order item would mark wrong.

A word-order row is built from a word entry: its `ex_en` is the sentence to build, its `ex_en_alt`
lists the other orders the grader accepts, and anything else is «غير صحيح». Five items in this
session rejected a correct order (units 4, 11, 12, 13, 18), and each was fixed one at a time. This
enumerates the class instead: for every entry with a sentence, move ONE movable adverb to every
other position in the sentence and report the placements the accepted set does not contain.

The finding, measured 30 December 2026: of 4612 word entries, TWELVE declare any alternative order
at all (ex_en_alt). For the other 4600 the accepted set is a single authored sentence. So this is not
a run of unlucky items - it is the shape of the data wherever a sentence carries an adverb whose
position is free, and the scan does not find bad items, it finds those places for a person to read.

What it is: a list of candidates a person reads. Moving "only" one slot is usually still English and
sometimes is not - "changes in one place only" and "changes only in one place" are both right, while
"the only chart changes" is a different sentence with a different meaning. Nothing here can tell
those apart, so no line is a defect until it has been read. Of the first 24 read by hand, most were
adverbs that only look movable ("still water" is an adjective, "The almost work was finished"), and
about one in six was the genuine shape.

What it cannot see: a word that is movable and not on the list below (the list is hand-written and
short), two words moved at once, and a wrong accepted form - an entry that accepts a sentence no
English speaker would say passes silently.

Run: python3 scripts/order_alt_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

# The adverbs whose position in the sentence is free. Hand-written: this is the one part of the
# scan that is a judgement, and adding a word to it is a decision, not a measurement.
MOVABLE = {
    'only', 'also', 'even', 'just', 'still', 'already', 'almost', 'nearly', 'probably', 'perhaps',
    'usually', 'sometimes', 'actually', 'simply', 'finally', 'mainly', 'mostly', 'especially',
    # Time adverbs, added 30 December after C1U23 lesson 2 item 7 marked «...is now mainstream in the
    # school» wrong against a key that read «...is mainstream in the school now». Both are correct and
    # the class was never scanned for them. They are the noisiest members of the list: «now» is often
    # a plain time adverb at the end, «then» is often half of «then again», and many of the moves this
    # finds will be nonsense. They are here to be read, not to be accepted.
    'now', 'then', 'today', 'tomorrow', 'yesterday', 'soon', 'later', 'recently',
}
# Left out on purpose, measured on 30 December: too, again, really, quite, often, always, never,
# ever. They look movable and are not - "too loud", "again this winter" - and including them
# multiplied the list by five with candidates no reader would keep.


def norm(s):
    return re.sub(r'[^a-z0-9 ]', '', (s or '').lower()).strip()


def entries():
    """Every word entry in the tree, from the array each data file exports.

    The array is found by bracket matching, not by a pattern. It used to be
    r'\[\s*\{[\s\S]*?\}\s*\]', which stops at the first '}]' it meets - and once an entry carries
    a nested array of its own (ex_en_alt), that is inside the first entry, so the scan silently read
    a fraction of the file and reported a smaller tree as if it were the whole one. Caught on 30
    December by noticing the entry count fall from 4612 to 4319 while the data had gained, not lost,
    entries.
    """
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for m in re.finditer(r'=\s*\[', text):
            start = text.index('[', m.start())
            depth = 0
            j = start
            while j < len(text):
                c = text[j]
                if c == '[':
                    depth += 1
                elif c == ']':
                    depth -= 1
                    if depth == 0:
                        break
                j += 1
            try:
                got = json.loads(text[start:j + 1])
            except ValueError:
                continue
            if not isinstance(got, list):
                continue
            for e in got:
                if isinstance(e, dict) and e.get('ex_en') and e.get('id'):
                    yield os.path.basename(path), e


def main():
    listing = '--list' in sys.argv
    # Two slots either way is the readable list: a placement further off is nearly always a
    # different sentence ("only I want a small snack") rather than another order of this one.
    reach = len(sys.argv) if '--all-slots' in sys.argv else 2
    read = 0
    rows = []
    for where, e in entries():
        read += 1
        sent = e['ex_en']
        toks = sent.split()
        accepted = {norm(sent)}
        for alt in (e.get('ex_en_alt') or []):
            accepted.add(norm(alt))
        for i, w in enumerate(toks):
            if w.lower().strip(',.?!;:') not in MOVABLE:
                continue
            for j in range(len(toks)):
                if j == i or abs(i - j) > reach:
                    continue
                moved = toks[:i] + toks[i + 1:]
                moved = moved[:j] + [toks[i]] + moved[j:]
                cand = ' '.join(moved)
                if norm(cand) in accepted:
                    continue
                rows.append((e.get('unit') or '', e['id'], sent, cand, w))
    if listing:
        for unit, eid, sent, cand, w in sorted(rows):
            print('  %s %s: «%s»  ->  «%s»  (moved %s)' % (unit, eid, sent, cand, w))
    print('order_alt_scan: %d word entries read, %d placement(s) of a movable adverb that the '
          'entry\'s accepted set does not contain. Each is a candidate to read, not a defect: some '
          'placements are different sentences, not other orders of this one.' % (read, len(rows)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
