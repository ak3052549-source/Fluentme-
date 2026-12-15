#!/usr/bin/env python3
"""Every unit's own name, goal and section titles.

The builder for B2U9, B2U10 and B2U11 was copied from B2U8 without its UNIT
block being rewritten, so three shipped units called themselves "Hosting a live
event" and carried the event sections. The draft is the source: this test reads
the unit name and the five section names out of docs/b2/fluentme-b2uN-draft.md
and holds the data file to them, and it refuses two units sharing a name.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data'
DOCS = ROOT / 'docs/b2'


def unit_block(file, n):
    """The UNIT object, read textually: the early units build it with .map() calls
    rather than as a JSON dump, so both shapes have to parse the same way."""
    text = file.read_text(encoding='utf-8')
    head = 'export const B2U%d_UNIT = {' % n
    i = text.index(head)
    j = text.index('\n};', i)
    return text[i:j]


def fields(block, n):
    ar = re.findall(r'"title_ar": "([^"]*)"', block)
    en = re.findall(r'"title_en": "([^"]*)"', block)
    goal = re.findall(r'"goal_ar": "([^"]*)"', block)
    ids = re.findall(r'"id": "(B2U%dS\d)"' % n, block)
    return ar, en, goal, ids


def arabic(s):
    return bool(re.search(r'[\u0600-\u06ff]', s or ''))


def main():
    units = sorted(int(m.group(1)) for p in DATA.glob('b2u*.ts')
                   for m in [re.fullmatch(r'b2u(\d+)', p.stem)] if m)
    assert units, 'no B2 units found'
    seen_ar, seen_en, problems = {}, {}, []
    for n in units:
        block = unit_block(DATA / ('b2u%d.ts' % n), n)
        if '"id": "B2U%d"' % n not in block:
            problems.append('B2U%d: the unit block does not name itself' % n)
        ars, ens, goals, ids = fields(block, n)
        ar = ars[0] if ars else ''
        en = ens[0] if ens else ''
        goal = goals[0] if goals else ''
        secs = [{'id': i, 'title_ar': t} for i, t in zip(ids, ars[1:])]
        if not arabic(ar):
            problems.append('B2U%d: title_ar is not Arabic (%r)' % (n, ar))
        if not en.strip() or arabic(en):
            problems.append('B2U%d: title_en is not English (%r)' % (n, en))
        if not arabic(goal) or len(goal) < 40:
            problems.append('B2U%d: goal_ar missing or too thin (%r)' % (n, goal))
        for label, value, seen in (('title_ar', ar, seen_ar), ('title_en', en, seen_en)):
            if value in seen:
                problems.append('B2U%d: %s %r is already used by B2U%d' % (n, label, value, seen[value]))
            seen[value] = n
        if len(secs) != 5:
            problems.append('B2U%d: %d sections, expected 5' % (n, len(secs)))
        for i, s in enumerate(secs, 1):
            if s['id'] != 'B2U%dS%d' % (n, i):
                problems.append('B2U%d: section %d has id %r' % (n, i, s['id']))
            if not arabic(s.get('title_ar', '')):
                problems.append('B2U%d: section %d has no Arabic title' % (n, i))
        draft = DOCS / ('fluentme-b2u%d-draft.md' % n)
        if not draft.exists():
            continue
        text = draft.read_text(encoding='utf-8')
        m = re.search(r'^## B2 Unit %d \| (.+)$' % n, text, re.M)
        if not m:
            problems.append('B2U%d: the draft has no unit heading' % n)
        elif m.group(1).strip() != ar:
            problems.append('B2U%d: title_ar %r but the draft says %r' % (n, ar, m.group(1).strip()))
        want = [x.strip() for x in re.findall(r'^### Section \d \| (.+)$', text, re.M)]
        got = [s.get('title_ar', '') for s in secs]
        if want and want != got:
            problems.append('B2U%d: section titles %r but the draft says %r' % (n, got, want))
    if problems:
        for p in problems:
            print(p, file=sys.stderr)
        return 1
    print('unit titles: %d units, each named once, each matching its draft' % len(units))
    return 0


if __name__ == '__main__':
    sys.exit(main())
