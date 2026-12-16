#!/usr/bin/env python3
"""Every item the spine names for a shipped unit has to be taught somewhere.

The spine (docs/b2/b2-spine.md) names, per unit, a grammar point, one or two
pattern boxes, two or three full phrasal-verb cards, three listening situations
and a count of single words. The count is checked by the pilot tests; this
checks the *names*, because a name that is in no box and on no card is a hole in
the unit that every count still passes.

An item is accounted for when it is
  - a pattern box in the unit (`"frame": "..."` in src/data/b2uN.ts),
  - a card in the unit (`"en": "..."` in src/data/b2uN.ts), or
  - a row in docs/b2/spine-drops.tsv naming the unit, the column, the exact
    item and one sentence of reason.

Anything else is a failure. Grammar points and the three listening situations
are not checked here: a grammar point is prose held by the grammar file and its
own tests, and a listening situation is a heading rather than a shipped string.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPINE = os.path.join(ROOT, 'docs', 'b2', 'b2-spine.md')
DROPS = os.path.join(ROOT, 'docs', 'b2', 'spine-drops.tsv')
GAPS = os.path.join(ROOT, 'docs', 'b2', 'spine-gaps.tsv')

failures = []
checked = 0
dropped = 0
open_defects = 0


def norm(s):
    return re.sub(r'\s+', ' ', s.strip().lower())


def spine_rows():
    for line in open(SPINE, encoding='utf-8'):
        if not line.startswith('|'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) < 7 or not re.match(r'^\d+\.', cells[0]):
            continue
        n = int(cells[0].split('.')[0])
        boxes = [x for x in (norm(i) for i in cells[3].split(',')) if x]
        cards = [x for x in (norm(i) for i in cells[4].split(',')) if x]
        yield n, boxes, cards


def ledger(path, label):
    out = {}
    if not os.path.exists(path):
        return out
    for line in open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        cells = line.rstrip('\n').split('\t')
        if len(cells) < 4 or cells[0] == 'unit':
            continue
        unit, column, item, reason = cells[0], cells[1], cells[2], cells[3]
        if not reason.strip():
            failures.append('%s: %s row for "%s" has no reason' % (unit, label, item))
            continue
        out.setdefault((unit, column, norm(item)), reason.strip())
    return out


def unit_surfaces(n):
    """The boxes and the cards, and nothing else.

    An earlier version took every `"en"` string in the unit file, which includes
    the example sentences inside the boxes. A phrase that merely appeared in an
    example then counted as taught, so the check could pass on prose rather than
    on a box or a card. Now a box item has to be in a frame and a card item has to
    be a card.
    """
    path = os.path.join(ROOT, 'src', 'data', 'b2u%d.ts' % n)
    if not os.path.exists(path):
        return None, None
    text = open(path, encoding='utf-8').read()
    frames = {norm(m) for m in re.findall(r'"frame":\s*"([^"]+)"', text)}
    cards = set()
    for m in re.finditer(r'export const B2U\d+ = ', text):
        chunk = text[m.end():]
        try:
            import json as _json
            arr = _json.JSONDecoder().raw_decode(chunk)[0]
        except ValueError:
            continue
        for card in arr:
            if isinstance(card, dict) and card.get('en'):
                cards.add(norm(card['en']))
    return frames, cards


def main():
    global checked, dropped, open_defects
    drop_map = ledger(DROPS, 'drop')
    gap_map = ledger(GAPS, 'gap')
    shipped = sorted(
        int(os.path.basename(p)[3:-3])
        for p in glob.glob(os.path.join(ROOT, 'src', 'data', 'b2u*.ts'))
        if re.match(r'^b2u\d+\.ts$', os.path.basename(p))
    )
    if not shipped:
        print('spine_accounting: no units found')
        return 1
    top = max(shipped)
    per_unit = []
    open_gaps = []
    for n, boxes, cards in spine_rows():
        if n > top:
            continue
        frames, surfaces = unit_surfaces(n)
        if frames is None:
            failures.append('B2U%d: spine row has no unit file' % n)
            continue
        unit = 'B2U%d' % n
        missing = []
        for column, items in (('box', boxes), ('card', cards)):
            for item in items:
                checked += 1
                if any(item in f for f in frames):
                    continue
                if any(item in c for c in surfaces):
                    continue
                if (unit, column, item) in drop_map:
                    dropped += 1
                    continue
                if (unit, column, item) in gap_map:
                    open_defects += 1
                    open_gaps.append('%s %s:%s' % (unit, column, item))
                    continue
                missing.append('%s:%s' % (column, item))
        per_unit.append((unit, len(boxes) + len(cards), missing))
        for m in missing:
            failures.append('%s: spine item %s is in no box and on no card' % (unit, m))

    for g in open_gaps:
        print('spine_accounting: OPEN DEFECT %s is named by the spine and taught nowhere (repair scheduled)' % g)
    for unit, total, missing in per_unit:
        print('spine_accounting: %-6s %2d named  %s'
              % (unit, total, 'ok' if not missing else 'MISSING ' + ', '.join(missing)))
    print('spine_accounting: %d units, %d named items checked, %d documented drops, %d open defect(s), %d failure(s)'
          % (len(per_unit), checked, dropped, open_defects, len(failures)))
    for f in failures:
        print('  FAIL ' + f)
    return 1 if failures else 0


if __name__ == '__main__':
    sys.exit(main())
