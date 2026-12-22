#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Three data faults no language check can see.

The fifth read found all three, in different units, and each is a shape rather than a
sentence:

  a sense line must not contain its own example. A definition that quotes the sentence
  it defines gives a learner nothing to produce the word from.
  a part of speech must come from the level's own label set, so a card cannot carry a
  label nothing else uses or none at all.
  an exam item's options must be distinct and its key must be one of them, so a key
  cannot point at an option that is not there.

    python3 tests/schema_shape_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
# The item type a card carries. It was written as a part-of-speech set from B2's own
# six labels, and B2 was the only level the check read, so the set and the tree agreed
# by construction while A1, A2, B1, C1 and C2 used fourteen labels it had never seen.
# The set is now the tree's, term by term, and the field is named for what it is: an
# item type. تعبير, عبارة, تحية and تعبير كمي are categories rather than parts of speech,
# and they are kept deliberately - تعبير on "face the music" tells a learner something
# true, and all 101 rows carrying it are multiword.
POS = {
    # parts of speech
    'اسم', 'فعل', 'صفة', 'ظرف', 'فعل مركب',
    'ضمير', 'حرف جر', 'حرف ربط', 'أداة سؤال', 'حال', 'فعل مساعد', 'حرف',
    'ظرف زمان', 'ظرف مكان', 'ظرف اتجاه',
    # categories an item can belong to
    'تعبير', 'عبارة', 'تحية', 'تعبير كمي',
}


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


BACKLOG = os.path.join(ROOT, 'docs', 'schema-shape-backlog.tsv')


def backlog():
    """The shape faults the tree already carries, as unit/id rows.

    A file that may only shrink: a row whose fault is gone is a stale row and fails,
    so the file is pruned rather than kept.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out.add((parts[0], parts[1]))
    return out


def norm(x):
    return re.sub(r'[^a-z ]', ' ', (x or '').lower()).strip()


def main():
    bad = []
    exams = dict(U.paths('exam'))
    for unit_key, cards_path in U.paths('card'):
        unit = unit_key.upper()
        for c in U.load(cards_path):
            sense, ex = norm(c.get('sense')), norm(c.get('ex_en'))
            if sense and ex and (sense == ex or (len(sense) > 20 and sense in ex)):
                bad.append((unit, c['id'], 'sense line contains its example'))
            if c.get('pos') not in POS:
                bad.append((unit, c['id'], 'item type %r is not in the label set' % c.get('pos')))
        if unit_key not in exams:
            continue
        for i, it in enumerate(U.load(exams[unit_key]), 1):
            opts = it.get('options') or []
            if len(set(opts)) != len(opts):
                bad.append((unit, 'item %d' % i, 'two options are the same'))
            if not (0 <= it.get('answer', -1) < len(opts)) or not opts[it['answer']].strip():
                bad.append((unit, 'item %d' % i, 'the key does not point at an option'))
    known = backlog()
    new = [b for b in bad if (b[0], b[1]) not in known]
    stale = [k for k in known if k not in {(b[0], b[1]) for b in bad}]
    for unit, ident, why in new[:40]:
        print('FAIL %s %s: %s' % (unit, ident, why))
    for unit, ident in stale[:20]:
        print('FAIL stale backlog row %s %s no longer faults; remove it' % (unit, ident))
    print('schema_shape_test: %d card file(s) and %d exam file(s) read, %d fault(s) '
          '(%d new, %d in the backlog), %d stale row(s)'
          % (len(U.paths('card')), len(exams), len(bad), len(new), len(bad) - len(new), len(stale)))
    if new or stale:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
