#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exam item may not be a card, an exercise or a pattern line in disguise.

The fault this exists to stop: units 1 to 12 were cleaned of exam items that
repeated the unit's own practice, and unit 13 reintroduced them, because the
clean was a pass and not a test. Its items 2 to 4 were card examples with the
headword blanked, 6 to 8 were the grammar exercises with the subjects swapped,
and 10 was a pattern box's good line with its bad line as a distractor.

An exam that reprints the practice tests recall of the practice, not the
language. This test compares every exam item against the sentences the unit
already prints elsewhere: card examples, every grammar exercise option, the
grammar box's form examples, both the good and the bad line of every pattern
box, and the unit's own dialogue lines.

Containment alone missed unit 20's items 1, 2, 3 and 5: each was a card sentence
with one word swapped, so the card's sentence was never literally inside the
stem. The comparison is two questions - is the source sentence inside the item,
or does the item share six or more consecutive words with it - because swapping
one word leaves the rest of the sentence in place.

It walked the C1 units until 22 December 2026, by unit number and with the export
names C1U<n> typed into it, so an exam item that reprinted its unit's practice
had never been looked for in B2, C2 or any other level. It now derives every unit
from the files on disk and reads the export name each file actually uses.
Findings are recorded in docs/exam-reuse-backlog.tsv, which may only shrink.
"""
import io
import re
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BACKLOG = os.path.join(ROOT, 'docs', 'exam-reuse-backlog.tsv')
RUN = 6


def arr(path):
    if not os.path.exists(path):
        return []
    try:
        return unit_files.load(path)
    except (ValueError, IndexError):
        return []


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9\u0600-\u06ff ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def path_for(key, kind):
    suffix = unit_files.KIND_SUFFIX[kind]
    return os.path.join(DATA, '%s%s.ts' % (key, suffix))


def unit_sentences(key):
    out = {}
    for c in arr(path_for(key, 'card')):
        if c.get('ex_en'):
            out.setdefault(canon(c['ex_en']), '%s example' % c.get('id', '?'))
    for box in arr(path_for(key, 'grammar')):
        for f in box.get('forms', []):
            out.setdefault(canon(f.get('example')), '%s form' % box.get('id', '?'))
        for i, ex in enumerate(box.get('exercises', []), 1):
            for o in ex.get('options', []):
                out.setdefault(canon(o), '%s exercise %d' % (box.get('id', '?'), i))
    for d in arr(path_for(key, 'dialogues')):
        for line in d.get('lines', []):
            if line.get('en'):
                out.setdefault(canon(line['en']), '%s dialogue %s' % (d.get('id', '?'), line.get('who', '')))
    card = path_for(key, 'card')
    if os.path.exists(card):
        raw = io.open(card, encoding='utf-8').read()
        m = re.search(r'export const (\w+_PATTERNS)\s*[:=]', raw)
        if m:
            block = raw[raw.index(m.group(0)):]
            for mm in re.finditer(r'(?:^|[{,\s])(?:"en"|en)\s*:\s*["\']((?:[^"\'\\]|\\.)*)["\']', block):
                out.setdefault(canon(mm.group(1)), '%s pattern line' % key.upper())
    return out


def allowance():
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out[parts[0]] = int(parts[1])
    return out


def main():
    files = unit_files.paths('exam')
    if not files:
        print('exam_reuse_test: FAIL -- no exam file matched, so this check asserted nothing')
        return 1
    known = allowance()
    reply_quotes = []
    found = {}
    bad = []
    for key, path in files:
        exam = arr(path)
        if not exam:
            continue
        src = unit_sentences(key)
        if not src:
            continue
        for i, e in enumerate(exam, 1):
            stem = e.get('prompt') or e.get('q') or ''
            candidates = set()
            if '___' in stem:
                for o in e.get('options', []):
                    candidates.add(canon(stem.replace('___', o)))
            for o in e.get('options', []):
                candidates.add(canon(o))
            # A reply item has to quote the phrase it is a reply to - "Nice to meet
            # you." is the stimulus, and the answer necessarily repeats it. That is
            # not the copying fault, which is an item answered by reprinting its own
            # example. Allowed narrowly (Ahmed, 27 December): only a pattern item,
            # only when the prompt quotes the phrase, and only when no option is the
            # quoted phrase itself - the learner must produce the reply, not
            # recognise the quote. Every such item is counted and printed.
            quoted = re.findall(r'"([^"]+)"', stem) if e.get('kind') == 'pattern' else []
            allowed = 0
            for c in candidates:
                if not c:
                    continue
                if quoted and any(canon(q) and (canon(q) in c) and c != canon(q) for q in quoted):
                    allowed += 1
                    reply_quotes.append((key.upper(), i))
                    continue
                if c in src:
                    what = src[c]
                else:
                    what = next((src[s] for s in src if unit_files.longest_shared_run(c, s) >= RUN), None)
                if what:
                    found[key.upper()] = found.get(key.upper(), 0) + 1
                    if found[key.upper()] > known.get(key.upper(), 0):
                        bad.append((key.upper(), i, what, stem[:70]))
                    break
    for k in sorted(known):
        if found.get(k, 0) < known[k]:
            print('FAIL stale row %s: %d finding(s) where the backlog records %d -- remove or lower it'
                  % (k, found.get(k, 0), known[k]))
            bad.append((k, 0, 'stale backlog row', ''))
    for k, i, what, stem in bad:
        if i:
            print('  %s item %d reprints %s: %s' % (k, i, what, stem))
    if reply_quotes:
        print('  %d reply item(s) quote the phrase they answer: %s'
              % (len(reply_quotes), ', '.join('%s item %d' % x for x in reply_quotes)))
    print('exam_reuse_test: %d exam file(s) checked, %d unit(s) with a finding, %d finding(s) (%d in the backlog)'
          % (len(files), len(found), sum(found.values()), sum(min(found.get(k, 0), known.get(k, 0)) for k in known)))
    if bad:
        print('FAIL: %d exam item(s) reprint the unit\'s own practice, or the backlog is stale' % len([b for b in bad if b[1]]))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
