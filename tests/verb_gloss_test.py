#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A verb card needs a verb for a gloss.

The C2 read found two units where verb cards were glossed with a masdar and their examples
were then built on the masdar instead of the verb: unit 20 five times, unit 22 five times. A
learner met a verb card, read a noun, and never saw the verb in a sentence. The examples were
rewritten, and the shape is mechanical enough to hold: a card whose part of speech starts with
فعل must have a gloss that is a single word, or a phrase that begins with a verb form or with لا
and a verb. A multi-word gloss that begins with a noun is the fault the read found.

The cards the tree already carries are listed in docs/verb-gloss-backlog.tsv, which may only
shrink: a card not listed fails, and a row that no longer fails fails as stale.

    python3 tests/verb_gloss_test.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
LANG = os.path.join(DATA, 'lang', 'ar')
BACKLOG = os.path.join(ROOT, 'docs', 'verb-gloss-backlog.tsv')
ROW = re.compile(r'"([^"]+)"\s*:\s*"([^"]*)"')
VERB_START = ('ي', 'ت', 'أ', 'ن', 'ا')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def layer(unit):
    path = os.path.join(LANG, unit + '.ts')
    if not os.path.exists(path):
        return {}
    return {cid: g.strip() for cid, g in ROW.findall(io.open(path, encoding='utf-8').read())}


def backlog():
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2:
            out.add((parts[0], parts[1]))
    return out


def offenders():
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, '*u[0-9]*.ts'))):
        name = os.path.basename(path)
        if not re.fullmatch(r'[a-z][a-z0-9]*u\d+\.ts', name):
            continue
        unit = name[:-3]
        lay = layer(unit)
        for card in payload(path):
            if not (card.get('pos') or '').startswith('فعل'):
                continue
            gloss = (lay.get(card.get('id')) or card.get('ar') or '').strip()
            if not gloss:
                continue
            words = gloss.split()
            if len(words) == 1:
                continue          # a single word is a verb or a verb-like gloss either way
            if words[0] == 'لا':
                continue          # a negated verb phrase
            if words[0][0] in VERB_START:
                continue          # a verb phrase
            out.append((unit, card.get('id'), card.get('en'), gloss))
    return out


def main():
    found = offenders()
    known = backlog()
    fresh = [r for r in found if (r[0], r[1]) not in known]
    seen = {(r[0], r[1]) for r in found}
    stale = sorted(known - seen)
    if '--list' in sys.argv:
        for unit, cid, en, gloss in found:
            print('%s\t%s\t%s\t%s' % (unit, cid, en, gloss))
    for unit, cid, en, gloss in fresh:
        print('FAIL %s %s (%s): the gloss is not a verb: %s' % (unit, cid, en, gloss))
    for unit, cid in stale:
        print('FAIL stale verb-gloss row %s %s no longer fails' % (unit, cid))
    if fresh or stale:
        print('verb_gloss_test: %d new verb card(s) without a verb gloss, %d stale row(s), '
              '%d listed' % (len(fresh), len(stale), len(found) - len(fresh)))
        return 1
    print('verb_gloss_test: every verb card in every unit has a verb for a gloss, %d '
          'listed in docs/verb-gloss-backlog.tsv' % len(found))
    return 0


if __name__ == '__main__':
    sys.exit(main())
