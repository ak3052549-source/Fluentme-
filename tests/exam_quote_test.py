#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every exam reason that quotes a sentence must quote its own unit's dialogue.

Every quotation in a reason must be in the dialogue, not merely one of them: a
reason that quotes the line and then adds a paraphrase in quotation marks still
puts words in the audio's mouth.

src/listening.ts has listen_quote_test; the exam files carry their own listening
items with their own reasons, and nothing checked them. 18 of B2's 120 quoting
reasons turned out to quote wording the dialogue does not contain: a paraphrase
in quotation marks, offered to the learner as the evidence for the answer.

The 18 found by the read are in docs/b2/exam-quote-backlog.tsv, one per line as
unit<TAB>prompt. The test fails on any reason that quotes what its unit does not
say and is not on that list, so the class cannot come back with the next unit,
and the list may only shrink: a listed item that is now correct is reported so it
can be removed.

Run: python3 tests/exam_quote_test.py [--list]
"""
import difflib
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs/b2/exam-quote-backlog.tsv')


def norm(x):
    x = x.lower()
    x = re.sub(r'[^a-z0-9 ]+', ' ', x)
    return re.sub(r'\s+', ' ', x).strip()


def said(quote, text):
    if '...' in quote:
        pos = 0
        for part in re.split(r'\.\.\.+', quote):
            frag = norm(part)
            if not frag:
                continue
            k = text.find(frag, pos)
            if k < 0:
                return False
            pos = k + len(frag)
        return True
    return norm(quote) in text


def load(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.find('['):])[0]


def scan():
    bad = []
    checked = 0
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*exam.ts'))):
        unit = os.path.basename(p)[:-len('exam.ts')]
        dp = os.path.join(ROOT, 'src/data/%sdialogues.ts' % unit)
        if not os.path.exists(dp):
            # A unit with no dialogue file has nothing to quote. A unit that asks a
            # listening question and has no dialogue file is a hole this check used
            # to skip in silence, and the green line then covered the quotes it
            # never read.
            if any(isinstance(q, dict) and q.get('kind') == 'listen' for q in load(p)):
                bad.append('%s: listening items but no dialogues file' % unit)
            continue
        texts = [norm(' '.join(l['en'] for l in d['lines'])) for d in load(dp)]
        for q in load(p):
            if not isinstance(q, dict):
                continue
            quotes = re.findall(r'"([^"]+)"', q.get('why') or '')
            if not quotes:
                continue
            checked += 1
            if not all(any(said(x, t) for t in texts) for x in quotes):
                # Name both strings. A quote in a reason is a copy of a line, and
                # when the line is widened the copy lags behind it; saying only
                # that the quote is missing leaves the writer to find which line
                # it used to match. The nearest line is printed with its id.
                miss = next(x for x in quotes if not any(said(x, t) for t in texts))
                best, best_score = None, -1.0
                for d in load(dp):
                    for i, ln in enumerate(d.get('lines', []), 1):
                        score = difflib.SequenceMatcher(None, norm(miss), norm(ln.get('en') or '')).ratio()
                        if score > best_score:
                            best, best_score = '%s:%d %r' % (d.get('id'), i, ln.get('en')), score
                bad.append((unit, q.get('prompt', '')[:70], '%s | nearest line: %s' % (miss[:70], best)))
    return checked, bad


def backlog():
    if not os.path.exists(BACKLOG):
        return set()
    rows = set()
    for line in io.open(BACKLOG, encoding='utf-8'):
        if line.strip() and not line.startswith('#'):
            parts = line.rstrip('\n').split('\t')
            if len(parts) >= 2:
                rows.add((parts[0], parts[1]))
    return rows


def main():
    checked, bad = scan()
    known = backlog()
    new = [b for b in bad if (b[0], b[1]) not in known]
    cleared = [k for k in known if not any(b[0] == k[0] and b[1] == k[1] for b in bad)]
    if '--list' in sys.argv:
        for u, p, w in bad:
            print('%s\t%s\t%s' % (u, p, w))
    for u, p, w in new:
        print('FAIL %s: reason quotes %r, which the unit does not say: %s' % (u, w, p))
    for u, p in cleared:
        print('NOTE %s: %r is on the backlog but now quotes correctly; remove it' % (u, p))
    print('exam_quote_test: %d quoting reason(s) checked, %d not in their dialogue, '
          '%d on the backlog, %d new' % (checked, len(bad), len(bad) - len(new), len(new)))
    return 1 if new else 0


if __name__ == '__main__':
    sys.exit(main())
