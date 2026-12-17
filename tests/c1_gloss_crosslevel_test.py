#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A C1 gloss may not be the gloss of a different headword taught below C1.

The duplicate-gloss check in the gate compares one unit with the level's whole word
list, and a reader cannot do that: it cannot reach every B2 card. This is the rule as
a check rather than a reading pass. Two different English headwords that share one
Arabic word teach the learner that the two words are the same word.

Diacritics are stripped before comparing, because a shadda is not a difference in
meaning. A pair that is genuinely one meaning with two English words is not a C1
decision: it is recorded in docs/gloss-synonyms.md, and that file is the only place
this check will accept a shared gloss.

    python3 tests/c1_gloss_crosslevel_test.py [--list]
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
SYN = os.path.join(ROOT, 'docs', 'gloss-synonyms.md')


def load(path):
    s = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]


def canon(x):
    return re.sub(r'[\u064b-\u065f\u0670\u0640]', '', x or '').strip()


def approved():
    """Pairs the level has decided are one meaning, read from the synonyms file."""
    out = set()
    if not os.path.exists(SYN):
        return out
    for line in open(SYN, encoding='utf-8'):
        words = re.findall(r'[A-Za-z][A-Za-z \'-]{1,30}', line)
        for a in words:
            for b in words:
                if a != b:
                    out.add((a.strip().lower(), b.strip().lower()))
    return out


def main():
    lower, c1 = {}, []
    for name in sorted(os.listdir(DATA)):
        m = re.fullmatch(r'([a-z0-9]+)u\d+\.ts', name)
        if not m:
            continue
        unit = name[:-3]
        for c in load(os.path.join(DATA, name)):
            if not isinstance(c, dict) or 'ar' not in c:
                continue
            if unit.startswith('c1'):
                c1.append((unit, c['en'], canon(c['ar'])))
            else:
                lower.setdefault(canon(c['ar']), []).append((unit, c['en']))
    ok = approved()
    bad = []
    for unit, en, ar in c1:
        for other_unit, other_en in lower.get(ar, []):
            if other_en.lower() == en.lower():
                continue
            if (en.lower(), other_en.lower()) in ok:
                continue
            bad.append('%s %s (%s) shares its gloss %r with %s %s'
                       % (unit, en, ar, ar, other_unit, other_en))
    for b in bad:
        print('FAIL %s' % b)
    if bad:
        print('c1_gloss_crosslevel_test: %d C1 gloss(es) already taught for another word' % len(bad))
        return 1
    print('c1_gloss_crosslevel_test: %d C1 glosses, none already taught for another headword' % len(c1))
    return 0


if __name__ == '__main__':
    sys.exit(main())
