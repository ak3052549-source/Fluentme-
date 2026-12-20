#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Three shapes in a grammar box that no language check can see.

The seventh pass read the grammar guide for the first time - forty boxes, no reader
had ever opened one - and named three mechanical faults:

  an exercise's key is not one of its options;
  an exercise's key repeats one of the box's own examples word for word, so the
      exercise tests remembering the example rather than the structure;
  a form line is the same sentence as an example line, which means the learner never
      sees the pattern written as a pattern, only three labelled examples.

The third is real in all forty boxes and it is a content decision, not a slip: it is
recorded in docs/b2/grammar-form-shared.tsv as a baseline that may only shrink, so a
box that gets worse fails here and a box that gets fixed lowers the number.

    python3 tests/grammar_shape_test.py [--list]
"""
import glob
import io
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
BASELINE = os.path.join(ROOT, 'docs', 'b2', 'grammar-form-shared.tsv')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def boxes():
    """Every grammar box in the tree, from every level.

    This walked range(1, 41) over b2u%dgrammar.ts until 20 December 2026, so it never
    opened a C1 or a C2 box, and 33 of the 72 C2 grammar items had a key that was their
    own box's example while this check read as green.
    """
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        for g in payload(path):
            yield g


KEY_BACKLOG = os.path.join(ROOT, 'docs', 'grammar-key-backlog.tsv')


def key_backlog():
    """Repeated keys the tree already carries: box, exercise number. May only shrink."""
    out = set()
    if not os.path.exists(KEY_BACKLOG):
        return out
    for line in io.open(KEY_BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2:
            out.add((parts[0], parts[1]))
    return out


def baseline():
    out = {}
    if not os.path.exists(BASELINE):
        return out
    for line in io.open(BASELINE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 2 and p[0] != 'box':
            out[p[0]] = int(p[1])
    return out


def main():
    listing = '--list' in sys.argv
    base = baseline()
    bad_key, repeated, worse, bare = [], [], [], []
    shared_total = 0
    box_count = 0
    for g in boxes():
        box_count += 1
        if not (g.get('pattern') or '').strip():
            bare.append(g['id'])
        examples = [e.strip().lower() for e in (g.get('examples') or [])]
        for i, ex in enumerate(g.get('exercises') or [], 1):
            opts = ex.get('options') or []
            ans = ex.get('answer')
            if not isinstance(ans, int) or not 0 <= ans < len(opts):
                bad_key.append((g['id'], i))
                continue
            if opts[ans].strip().lower() in examples:
                repeated.append((g['id'], i, opts[ans]))
        forms = [(f.get('example') or '').strip().lower() for f in (g.get('forms') or [])]
        shared = len([f for f in forms if f and f in examples])
        shared_total += shared
        allowed = base.get(g['id'], 0)
        if shared > allowed:
            worse.append((g['id'], shared, allowed))
    if listing:
        for gid, i, key in repeated:
            print('repeated key %s exercise %d: %s' % (gid, i, key))
        for gid, shared, allowed in worse:
            print('worse %s: %d form lines repeat an example, baseline %d'
                  % (gid, shared, allowed))
    if bad_key:
        print('grammar_shape_test: %d exercise key(s) are not one of their options: %s'
              % (len(bad_key), bad_key[:6]))
        return 1
    known = key_backlog()
    fresh = [r for r in repeated if (r[0], str(r[1])) not in known]
    seen = {(r[0], str(r[1])) for r in repeated}
    stale = sorted(known - seen)
    for gid, i in [(r[0], r[1]) for r in fresh]:
        print('FAIL repeated key %s exercise %d' % (gid, i))
    for gid, i in stale:
        print('FAIL stale key-backlog row %s exercise %s no longer repeats' % (gid, i))
    if fresh or stale:
        print('grammar_shape_test: %d new repeated key(s), %d stale backlog row(s), '
              '%d in the backlog' % (len(fresh), len(stale), len(repeated) - len(fresh)))
        return 1
    if repeated:
        print('grammar_shape_test: %d exercise key(s) repeat the box\'s own example, '
              'all of them in docs/grammar-key-backlog.tsv: %s'
              % (len(repeated), ', '.join('%s ex%d' % (r[0], r[1]) for r in repeated[:12])))
    if bare:
        print('grammar_shape_test: %d box(es) have no pattern line: %s'
              % (len(bare), ', '.join(bare[:8])))
        return 1
    if worse:
        print('grammar_shape_test: %d box(es) repeat more form lines than their baseline: %s'
              % (len(worse), ', '.join('%s %d>%d' % w for w in worse)))
        return 1
    print('grammar_shape_test: %d boxes over every level, every key is an option, no key '
          'repeats an example outside docs/grammar-key-backlog.tsv, and %d form lines still '
          'double an example (the recorded baseline)'
          % (box_count, shared_total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
