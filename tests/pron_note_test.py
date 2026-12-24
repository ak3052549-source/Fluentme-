#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The letter notes: one list, and every note obeys Ahmed's rule.

Ahmed's rule, decided 21 Dec 2026: no English pronunciation written in Arabic
letters anywhere. Pronunciation is the recorded audio plus a note that names a
letter and says what it does, and only where the spelling misleads.

This check holds the two halves together:
  * src/data/pron.ts and docs/a1-letter-notes.tsv are the same list, word for
    word and note for note, so a note cannot be edited in one place only;
  * every word in it is a card in the bank;
  * no note contains an Arabic letter;
  * no note sends the learner to a word they have not met ("as in foot"): the
    parent ruled those out because no model word sits inside A1;
  * where a note names letters - "the gh in night" - those letters are in the
    word it is talking about.

Run: python3 tests/pron_note_test.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRON = os.path.join(ROOT, 'src', 'pron.ts')
TSV_GLOB = os.path.join(ROOT, 'docs', '*-letter-notes.tsv')
ARABIC = re.compile(r'[\u0600-\u06ff]')
CITED = re.compile(r'the ([a-z]{1,6}(?: [a-z]{1,6})?) in ([a-z][a-z\'\- ]*)')


def pron_map():
    s = io.open(PRON, encoding='utf-8').read()
    body = s[s.index('{') + 1:s.rindex('}')]
    out = {}
    for m in re.finditer(r'("(?:[^"\\]|\\.)*")\s*:\s*("(?:[^"\\]|\\.)*")', body):
        out[json.loads(m.group(1))] = json.loads(m.group(2))
    return out


def tsv_rows():
    rows = []
    for path in sorted(glob.glob(TSV_GLOB)):
        for line in io.open(path, encoding='utf-8').read().splitlines():
            if not line.strip() or line.startswith('#'):
                continue
            cells = line.split('\t')
            if len(cells) >= 3:
                rows.append((cells[0], cells[1], cells[2]))
    return rows


def bank():
    """Every card in the app's word bank, by its English headword."""
    words = {}
    pattern = re.compile(r'^(u\d+|a2u\d+|b1u\d+|b2u\d+|c1u\d+|c2u\d+)\.ts$')
    data = os.path.join(ROOT, 'src', 'data')
    for name in sorted(os.listdir(data)):
        if not pattern.match(name):
            continue
        s = io.open(os.path.join(data, name), encoding='utf-8').read()
        m = re.search(r'export const [A-Z0-9_]+(?:\s*:\s*[^=]+)? = (\[[\s\S]*?\n\];)', s)
        if not m:
            continue
        try:
            arr = json.JSONDecoder().raw_decode(m.group(1)[:-1])[0]
        except Exception:
            continue
        for c in arr:
            if isinstance(c, dict) and c.get('en'):
                words[c['en']] = c.get('id', '')
    return words


def order():
    """Every card in the order the learner meets it: A1 first, then A2."""
    seq = []
    for level, count in (('', 9), ('a2', 8)):
        for i in range(1, count + 1):
            name = ('u%d.ts' % i) if not level else ('a2u%d.ts' % i)
            path = os.path.join(ROOT, 'src', 'data', name)
            if not os.path.exists(path):
                continue
            s = io.open(path, encoding='utf-8').read()
            m = re.search(r'export const [A-Z0-9_]+(?:\s*:\s*[^=]+)? = (\[[\s\S]*?\n\];)', s)
            if not m:
                continue
            arr = json.JSONDecoder().raw_decode(m.group(1)[:-1])[0]
            seq.extend(c['en'] for c in arr if isinstance(c, dict) and c.get('en'))
    return seq


def main():
    bad = []
    order_ = order()
    pron = pron_map()
    rows = tsv_rows()
    cards = bank()
    if not pron or not rows:
        print('FAIL: the list is empty in %s or %s' % (PRON, TSV_GLOB))
        return 1
    if len(pron) != len(rows):
        bad.append('pron.ts has %d note(s), the tsv files have %d' % (len(pron), len(rows)))
    tsv_map = {w: n for _, w, n in rows}
    for w, n in pron.items():
        if w not in tsv_map:
            bad.append('%s: in pron.ts but not in the tsv' % w)
        elif tsv_map[w] != n:
            bad.append('%s: the note differs between pron.ts and the tsv' % w)
    for w in tsv_map:
        if w not in pron:
            bad.append('%s: in the tsv but not in pron.ts' % w)
    for w, n in pron.items():
        if w not in cards:
            bad.append('%s: not a card in the bank' % w)
        if ARABIC.search(n):
            bad.append('%s: the note contains Arabic letters' % w)
        for m in re.finditer(r' as in ([a-z][a-z\'\- ]*?)(?=[,.:;]|$)', n):
            model = m.group(1).strip()
            if model not in order_:
                bad.append('%s: the note compares to "%s", which is not a card' % (w, model))
            elif model in order_ and w in order_ and order_.index(model) >= order_.index(w):
                bad.append('%s: the note compares to "%s", which the learner has not met yet' % (w, model))
        for m in CITED.finditer(n):
            letters, word = m.group(1).replace(' ', ''), m.group(2).strip()
            if word in pron or word in cards:
                if letters not in word:
                    bad.append('%s: the note cites "%s" in "%s", which does not have it' % (w, letters, word))
    for b in bad:
        print('FAIL ' + b)
    print('pron_note_test: %d note(s) over %d card(s), %d problem(s)' % (len(pron), len(cards), len(bad)))
    if bad:
        return 1
    print('PASS: the notes are one list, they name letters that are there, and none is in Arabic')
    return 0


if __name__ == '__main__':
    sys.exit(main())
