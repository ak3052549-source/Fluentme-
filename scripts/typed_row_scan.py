#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Three faults in the typed rows, counted.

B1 unit 9's closing typed item of two adjacent grammar rows is wrong the same way. The Arabic prompt
speaks to the learner - «قل إن المدير قال إنه سيتصل بك غدًا», «قل إنها سألتك إن كنت تستطيع المجيء» -
and the accepted answer speaks as the learner - "he would call me tomorrow", "She asked me if I could
come". A learner who follows the Arabic writes "you" and is marked wrong, and the feedback names an
error his sentence does not contain. Two rows in one unit is a habit, not a slip.

Three counts, all string-checkable:
  1 the prompt's side against the answer's side - a second-person object in the Arabic against a
    first-person object in every accepted answer
  2 accepted alternatives that are not distinct - the same sentence three times, differing only in
    punctuation or in a "that" the grader already allows
  3 feedback that is a fixed line - the same `why` text used for more than one item, which cannot be
    reading what the learner wrote

What it cannot conclude: a side mismatch it reports may be correct if the row is deliberately asking
the learner to report someone else's words from a third party's viewpoint. It prints a reading list.
It also cannot see a wrong answer whose feedback is merely unhelpful; only repetition, which is what
a fixed line is, is visible.

Run: python3 scripts/typed_row_scan.py [--limit 20]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
# A second-person object in the Arabic prompt: the learner is being told to speak to someone.
AR_YOU = ('بك', 'لك', 'سألتك', 'أخبرتك', 'معك', 'إليك', 'عليك', 'عنك', 'منك', 'لديك')
# A first-person object in the English answer: the answer speaks as the learner.
EN_ME = re.compile(r'\b(me|my|mine|myself)\b', re.I)


def load_array(path):
    text = io.open(path, encoding='utf-8').read()
    m = re.search(r'=\s*\[', text)
    if not m:
        return []
    i = m.end() - 1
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
        return json.loads(re.sub(r',\s*([\]}])', r'\1', text[i:j + 1]))
    except ValueError as e:
        sys.stderr.write('%s: cannot read the array - %s\n' % (path, e))
        raise SystemExit(2)


def norm(s):
    t = str(s or '').lower()
    t = re.sub(r'\bthat\b', ' ', t)
    return ' '.join(re.sub(r'[^a-z0-9 ]', ' ', t).split())


def main():
    limit = 20
    if '--limit' in sys.argv:
        limit = int(sys.argv[sys.argv.index('--limit') + 1])
    rows = []
    whys = {}
    typed = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        unit = re.sub(r'grammar\.ts$', '', os.path.basename(path)).upper()
        level = unit[:2] if unit[:2] in LEVELS else 'A1'
        for g in load_array(path):
            if not isinstance(g, dict):
                continue
            for ex in g.get('exercises') or []:
                if not isinstance(ex, dict) or ex.get('kind') != 'say':
                    continue
                typed += 1
                ar = str(ex.get('prompt_ar') or '')
                accept = [str(a) for a in (ex.get('accept') or []) if str(a).strip()]
                why = str(ex.get('why') or '')
                rows.append({
                    'level': level, 'unit': unit, 'point': g.get('id'), 'ar': ar,
                    'accept': accept, 'why': why,
                })
                if why:
                    whys.setdefault(why.strip(), []).append((unit, g.get('id')))

    side, dupes, fixed = [], [], []
    for r in rows:
        # Word by word, not substring: «لكن» (but) contains «لك» and flagged a prompt whose only
        # second-person word was "him". Arabic joins its clitics, so the check is on whole tokens.
        toks = re.findall(r'[\u0621-\u064A]+', r['ar'])
        ar_you = [w for w in AR_YOU if w in toks]
        if ar_you and r['accept'] and all(EN_ME.search(a) for a in r['accept']):
            side.append(r)
        seen = {}
        for a in r['accept']:
            k = norm(a)
            if k in seen:
                dupes.append(r)
                break
            seen[k] = 1
        if r['why'] and len(whys.get(r['why'].strip(), [])) > 1:
            fixed.append(r)

    def tally(name, hits):
        print()
        print('%s: %d of %d typed row(s)' % (name, len(hits), typed))
        per = {}
        for r in hits:
            per[r['level']] = per.get(r['level'], 0) + 1
        if per:
            print('  by level: %s' % ', '.join('%s %d' % (lv, per[lv]) for lv in LEVELS if lv in per))
        for r in hits[:limit]:
            print('  %s %s (%s): %s' % (r['unit'], r['point'], r['level'], r['ar'][:90]))
            print('      accepted: %s' % ' | '.join(a[:70] for a in r['accept'][:3]))
        if len(hits) > limit:
            print('  ... %d more' % (len(hits) - limit))

    print('typed_row_scan: %d typed row(s) across the tree' % typed)
    tally('1. the prompt speaks to the learner, the answer speaks as the learner', side)
    tally('2. accepted alternatives that are not distinct', dupes)
    tally('3. feedback that is a fixed line, used for more than one item', fixed)
    print()
    print('a reading list, not findings: a side mismatch can be deliberate, and this scan cannot see an '
          'unhelpful-but-varied feedback line')


if __name__ == '__main__':
    main()
