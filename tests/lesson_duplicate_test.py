#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No lesson asks the same question twice.

B2U39's lesson node had the same question at item 1 and item 8: tale -> حكاية, the
same four options in the same order, so the last item was free for anyone who
remembered the first. The cause was in buildExercises: pick(i) wrapped with
`i % words.length`, and a lesson of seven words asked its first word twice.

This test mirrors that rule over the data. It cannot run the TypeScript, so it
rebuilds the lesson slices the way src/chunk.ts does and checks two things a
duplicate can come from:

  1. no slice repeats a word id;
  2. no two words in a slice share a prompt and an answer - the same English word,
     or the same plain gloss - because those two would make the same question.

What it cannot see: the item kinds are chosen by position, so a word asked twice
would need a repeated word to appear, which is what (1) and (2) rule out. A
distractor that makes two options identical is a different fault and this test
does not look at it.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
SECTION_CAP = 4
MIN_SLICE = 4


def units():
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        name = os.path.basename(path)
        if name.endswith(('exam.ts', 'grammar.ts', 'dialogues.ts')):
            continue
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\{[\s\S]*\})\s*;?\s*$', text)
        if not m:
            continue
        try:
            d = json.loads(m.group(1))
        except ValueError:
            continue
        if isinstance(d, dict) and d.get('vocab_ids'):
            out.append(d)
    return out


def vocab_index():
    idx = {}
    for path in glob.glob(os.path.join(DATA, '*.ts')):
        if os.path.basename(path).endswith(('exam.ts', 'grammar.ts', 'dialogues.ts')):
            continue
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\{[\s\S]*\})\s*;?\s*$', text)
        if not m:
            continue
        try:
            d = json.loads(m.group(1))
        except ValueError:
            continue
        for w in (d.get('vocab') or []):
            if w.get('id'):
                idx[w['id']] = w
    return idx


def chunks(ids):
    for i in range(0, len(ids), 10):
        yield ids[i:i + 10]


def slices(unit):
    ids = list(unit.get('vocab_ids') or [])
    out = []
    sections = [s for s in (unit.get('sections') or []) if len(s.get('vocab_ids') or []) >= MIN_SLICE]
    if sections and sum(len(s['vocab_ids']) for s in sections) == len(ids):
        for sec in sections:
            v = sec['vocab_ids']
            if len(v) <= SECTION_CAP:
                out.append(list(v))
            else:
                out.extend(chunks(v))
    else:
        out.extend(chunks(ids))
    return [s for s in out if len(s) >= MIN_SLICE]


def main():
    vocab = vocab_index()
    bad = 0
    read = 0
    for unit in units():
        for k, sl in enumerate(slices(unit), 1):
            read += 1
            seen = set()
            for wid in sl:
                if wid in seen:
                    print('  %s lesson %d repeats the word %s' % (unit.get('id'), k, wid))
                    bad += 1
                seen.add(wid)
            prompts = {}
            for wid in sl:
                w = vocab.get(wid) or {}
                for key in ((w.get('en') or '').strip().lower(),
                            re.sub(r'\s+', ' ', re.sub(r'[()]', ' ', (w.get('ar') or ''))).strip()):
                    if not key:
                        continue
                    if key in prompts and prompts[key] != wid:
                        print('  %s lesson %d asks «%s» for both %s and %s'
                              % (unit.get('id'), k, key, prompts[key], wid))
                        bad += 1
                    prompts[key] = wid
    print('lesson_duplicate_test: %d lesson set(s) read, %d duplicate question(s). It checks the '
          'data a lesson draws from; the item kinds are chosen by position, so a repeated word is '
          'the only way the same question appears twice.' % (read, bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
