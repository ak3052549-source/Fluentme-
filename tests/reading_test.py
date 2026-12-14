#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The placement reading passages: the rules each level promised, checked.

Every check prints how many rows it read next to its result, because a zero that
cannot say what it looked at is not evidence (docs/known-issues.md).
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src/data/placementReading.ts')

BOUNDS = {'A1': (55, 80), 'A2': (85, 130), 'B1': (100, 140)}
MAX_SENTENCE = {'A1': 16, 'A2': 26, 'B1': 34}


def load():
    s = open(SRC, encoding='utf-8').read()
    body = s.split('export const READING: ReadingPassage[] = [', 1)[1]
    rows = []
    for block in body.split('        id: ')[1:]:
        pid = json.loads(block.split(',', 1)[0])
        level = json.loads(re.search(r"level: (\"[A-Z0-9]+\")", block).group(1))
        words = int(re.search(r'words: (\d+)', block).group(1))
        text = json.loads(re.search(r'text: ("(?:[^"\\]|\\.)*")', block).group(1))
        qs = []
        for qb in block.split('                q: ')[1:]:
            q = json.loads(qb.split(',', 1)[0])
            opts = json.loads(re.search(r'options: (\[[^\]]*\])', qb).group(1))
            ans = int(re.search(r'answer: (\d+)', qb).group(1))
            kind = re.search(r"kind: '([a-z]+)'", qb).group(1)
            qs.append({'q': q, 'options': opts, 'answer': ans, 'kind': kind})
        rows.append({'id': pid, 'level': level, 'words': words, 'text': text, 'questions': qs})
    return rows


def main():
    rows = load()
    fails = []
    per = {}
    for r in rows:
        per.setdefault(r['level'], []).append(r)
        lo, hi = BOUNDS[r['level']]
        counted = len(r['text'].split())
        if counted != r['words']:
            fails.append('%s says %d words and has %d' % (r['id'], r['words'], counted))
        if not (lo <= counted <= hi):
            fails.append('%s is %d words, outside %d to %d for %s' % (r['id'], counted, lo, hi, r['level']))
        longest = max(len(x.split()) for x in r['text'].split('. '))
        if longest > MAX_SENTENCE[r['level']]:
            fails.append('%s has a %d word sentence, over %d for %s' % (r['id'], longest, MAX_SENTENCE[r['level']], r['level']))
        if len(r['questions']) != 2:
            fails.append('%s carries %d questions, not 2' % (r['id'], len(r['questions'])))
        kinds = sorted(q['kind'] for q in r['questions'])
        if kinds != ['inference', 'text']:
            fails.append('%s question kinds are %s, not one of each' % (r['id'], kinds))
        for q in r['questions']:
            if len(q['options']) != 4:
                fails.append('%s option count %d: %s' % (r['id'], len(q['options']), q['q']))
            if not (0 <= q['answer'] < len(q['options'])):
                fails.append('%s answer index out of range: %s' % (r['id'], q['q']))
            if len(set(q['options'])) != len(q['options']):
                fails.append('%s repeats an option: %s' % (r['id'], q['q']))
        for bad in (';', '\u2014'):
            if bad in r['text'] or any(bad in q['q'] for q in r['questions']):
                fails.append('%s carries a %r' % (r['id'], bad))

    for lvl in ('A1', 'A2', 'B1'):
        n = len(per.get(lvl, []))
        print('%s: %d passages, words %s' % (lvl, n, sorted(x['words'] for x in per.get(lvl, []))))
        if n != 3:
            fails.append('%s has %d passages, not 3' % (lvl, n))
    print('passages read: %d, questions read: %d' % (len(rows), sum(len(r['questions']) for r in rows)))
    if fails:
        for f in fails:
            print('FAIL:', f)
        return 1
    print('PASS: %d passages, each with a findable question and an inference question, '
          'inside its level\'s length and sentence bounds.' % len(rows))
    return 0


if __name__ == '__main__':
    sys.exit(main())
