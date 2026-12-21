#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One spelling convention: British -ise, everywhere in English running text.

A reader found unit 3 splitting organised against prioritize inside one unit. B2 settles it
by usage rather than by preference: organise, recognise and realise are what the level below
writes, and no -ize form appears in it. So C1 follows, and the convention is a check so a unit
cannot split again.

The headword itself is the exception: a card is spelled the way the word pool lists it, and
`prioritize` is the pool's spelling. The check skips a hit that is exactly a card's headword,
and everything else, in a dialogue, an example, a grammar box, a pattern box or an exam item,
has to be -ise.

    python3 tests/spelling_ise_test.py [--list]
"""
import glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
HIT = re.compile(r'\b[A-Za-z]+iz(?:e|es|ed|ing|ation|ations)\b')

# size is not an -ise verb: British English writes size, sized and sizing too, and the
# suffix pattern cannot tell it from organise. Unit 16's phrasal card size up put
# four of these in front of the check, and the answer is the word, not the card.
NOT_AN_ISE_VERB = {'size', 'sizes', 'sized', 'sizing', 'seize', 'seized', 'seizes', 'seizing',
                   'prize', 'prizes', 'prized', 'prizing'}

# Headwords are checked too, from 21 December 2026. The exception that used to stand here - a
# card is spelled the way the word pool lists it - had a blind spot exactly where the spelling is
# most visible to a learner: a card called "mobilize" sat in a level that writes -ise until the
# -ise fix in the unit's prose made the headword unreachable. The seven cards that were still
# American when the check was widened are listed in HEADWORD_BACKLOG and the list may only
# shrink: a row that is no longer American fails as stale, so the list cannot hide a new one.
HEADWORD_BACKLOG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                                'docs', 'c2', 'headword-ise-backlog.tsv')




def is_card_file(name):
    """True for the 114 unit card files, decided by the name and not by a failure.

    A skip decided by an exception is a lie about coverage: the check cannot tell a
    grammar file from a card file that is broken, so it skipped both, and the green
    line then covered words it never read. Unit card files are named a1u1.ts,
    b1u3.ts, c2u14.ts and the legacy u1.ts; every other file is not a card file, and
    a card file that will not parse stops the check.
    """
    return bool(re.match(r'^(?:[abc][0-9]+u[0-9]+|u[0-9]+)\.ts$', name))

def headwords():
    out = set()
    for path in glob.glob(os.path.join(DATA, '*.ts')):
        try:
            s = io.open(path, encoding='utf-8').read()
            arr = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except Exception as e:
            if not is_card_file(os.path.basename(path)):
                continue
            raise SystemExit('spelling_ise_test: %s will not parse: %s' % (os.path.basename(path), e))
        if not isinstance(arr, list):
            continue
        for c in arr:
            if isinstance(c, dict) and isinstance(c.get('en'), str):
                out.add(c['en'].strip().lower())
    return out


def backlog():
    out = set()
    if os.path.exists(HEADWORD_BACKLOG):
        for line in io.open(HEADWORD_BACKLOG, encoding='utf-8'):
            if not line.strip() or line.startswith('#'):
                continue
            parts = line.rstrip('\n').split('\t')
            if len(parts) >= 2:
                out.add((parts[0], parts[1]))
    return out


def headword_hits():
    """Every card whose headword is written the American way, with its file and id."""
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        name = os.path.basename(path)
        if not is_card_file(name):
            continue
        s = io.open(path, encoding='utf-8').read()
        try:
            arr = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except Exception as exc:
            raise SystemExit('spelling_ise_test: %s will not parse: %s' % (name, exc))
        if not isinstance(arr, list):
            continue
        for c in arr:
            if not isinstance(c, dict):
                continue
            en = c.get('en')
            if not isinstance(en, str):
                continue
            m = HIT.search(en)
            if m and not ({w.lower() for w in en.split()} & NOT_AN_ISE_VERB):
                out.append((name, c.get('id', ''), en))
    return out


def main():
    words = headwords()
    bad = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for m in HIT.finditer(text):
            w = m.group(0)
            if w.lower() in words or w.lower() in NOT_AN_ISE_VERB:
                continue
            line = text.count('\n', 0, m.start()) + 1
            bad.append((os.path.basename(path), line, w))
    for name, line, w in bad:
        print('FAIL %s:%d %s' % (name, line, w))
    known = backlog()
    hits = headword_hits()
    new = [h for h in hits if (h[0], h[2]) not in known]
    seen = {(h[0], h[2]) for h in hits}
    stale = sorted(known - seen)
    for name, cid, en in hits:
        tag = 'FAIL' if (name, en) not in known else 'backlog'
        print('%s %s %s headword is written the American way: %s' % (tag, name, cid, en))
    for row in stale:
        print('FAIL stale backlog row %s %s is no longer American; remove it' % row)
    if bad or new or stale:
        print('spelling_ise_test: %d -ize form(s) in running text, %d new American headword(s), '
              '%d stale backlog row(s)' % (len(bad), len(new), len(stale)))
        return 1
    print('spelling_ise_test: no -ize form in running text, and every American headword is on the backlog')
    return 0


if __name__ == '__main__':
    sys.exit(main())
