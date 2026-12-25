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
import re
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
BASELINE = os.path.join(ROOT, 'docs', 'b2', 'grammar-form-shared.tsv')


def payload(path):
    """The grammar array in a file, read by its declaration rather than by the first bracket.

    This used to decode from the first '[' in the file, which in a file declared
    `export const A2U1_GRAMMAR: any[] = [` is the '[' of `any[]`: 16 of the 115 grammar files
    read as zero boxes, every A2 file among them, and the check reported 98 boxes over a tree
    that holds more. A check that cannot read a level's file reports it clean.
    """
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\[', s)
    if not m:
        return []
    return json.JSONDecoder().raw_decode(s[m.end() - 1:])[0]


def boxes():
    """Every grammar box in the tree, from every level.

    This walked range(1, 41) over b2u%dgrammar.ts until 20 December 2026, so it never
    opened a C1 or a C2 box, and 33 of the 72 C2 grammar items had a key that was their
    own box's example while this check read as green.
    """
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        for g in payload(path):
            yield g


def box_homes():
    """A box's unit must be the unit whose file it lives in, and a choice drill must ask something.

    Both faults shipped on 25 December 2026 and neither check existed. A box moved into
    another unit's file kept a lower-case unit, so the level paper's unit list never
    matched it and the point read as examined nowhere; and three boxes were written with
    exercises carrying no q and no why, so the drill showed a blank question and no
    explanation. Every check in the gate was green through all of it, because none of
    them looks at a box's unit field or at an exercise's question.

    Only choice and answer drills are held to q and why: fix, order and say exercises
    carry accept or prompt_ar instead, and all 145 of them in the tree are that shape.
    """
    wrong_unit, no_question = [], []
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        stem = os.path.basename(path)[:-3].replace('grammar', '').upper()
        for g in payload(path):
            if (g.get('unit') or '') != stem:
                wrong_unit.append((g.get('id'), g.get('unit'), stem))
            if (g.get('level') or '') != stem[:2]:
                wrong_unit.append((g.get('id'), g.get('level'), stem[:2]))
            for i, ex in enumerate(g.get('exercises') or [], 1):
                if ex.get('kind') not in ('choice', 'answer'):
                    continue
                if not (ex.get('q') or '').strip() or not (ex.get('why') or '').strip():
                    no_question.append((g.get('id'), i))
    return wrong_unit, no_question


KEY_BACKLOG = os.path.join(ROOT, 'docs', 'grammar-key-backlog.tsv')
# The boxes that have no pattern line. This check could not read an A2 file until 25 December
# 2026 (it decoded from the first bracket, which is the one in `any[]`), so 50 boxes across A2,
# B1 and C2 have never been asked for one. The list may only shrink: a box here that gains a
# pattern fails as stale, and a new box without one fails on the day it lands.
PATTERN_BACKLOG = os.path.join(ROOT, 'docs', 'grammar-pattern-backlog.tsv')


def pattern_backlog():
    if not os.path.exists(PATTERN_BACKLOG):
        return set()
    out = set()
    for line in io.open(PATTERN_BACKLOG, encoding='utf-8'):
        if line.strip() and not line.startswith('#'):
            cell = line.split('\t')[0].strip()
            if cell and cell != 'box':
                out.add(cell)
    return out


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


def order_solvable(ex):
    """Whether an order exercise can be answered at all: its tokens, in some order, must be
    exactly the words of its answer. A2G12 shipped lunch/call/me/before for "Call me before
    lunch" and B1G6 remember/to/the/door/lock for "Remember to lock the door" - a learner
    dragging those tokens could never reach the answer, and nothing said so until this check
    could read the files they sit in."""
    toks = [t for t in (ex.get('tokens') or []) if t not in '.?!,']
    words = [re.sub(r'[.?!,]+$', '', w) for w in
             re.split(r'\s+', (ex.get('answer') or '').strip()) if w]
    words = [w for w in words if w and w not in '.?!,']
    return sorted(t.lower() for t in toks) == sorted(w.lower() for w in words)


def control():
    """The two shapes that shipped, run through the same rule. A pass cannot come from a rule
    that sees nothing."""
    bad = [
        # A word the answer needs and the tokens do not have.
        {'kind': 'order', 'tokens': ['lunch', 'call', 'before'],
         'answer': 'Call me before lunch.'},
        # A token that is in no answer.
        {'kind': 'order', 'tokens': ['remember', 'to', 'the', 'door', 'lock', 'now'],
         'answer': 'Remember to lock the door.'},
    ]
    good = {'kind': 'order', 'tokens': ['me', 'before', 'lunch', 'call'],
            'answer': 'Call me before lunch.'}
    problems = []
    for ex in bad:
        if order_solvable(ex):
            problems.append('an unsolvable token list passed: %r' % (ex['tokens'],))
    if not order_solvable(good):
        problems.append('a solvable token list failed')
    return problems


def main():
    listing = '--list' in sys.argv
    base = baseline()
    bad_key, repeated, worse, bare = [], [], [], []
    bad_order, bad_accept = [], []
    shared_total = 0
    box_count = 0
    for g in boxes():
        box_count += 1
        if not (g.get('pattern') or '').strip():
            bare.append(g['id'])
        examples = [e.strip().lower() for e in (g.get('examples') or [])]
        for i, ex in enumerate(g.get('exercises') or [], 1):
            kind = ex.get('kind')
            opts = ex.get('options') or []
            ans = ex.get('answer')
            if opts:
                # A choice exercise's key is a position in its options, and it must not be the
                # box's own example read back.
                if not isinstance(ans, int) or not 0 <= ans < len(opts):
                    bad_key.append((g['id'], i))
                    continue
                if opts[ans].strip().lower() in examples:
                    repeated.append((g['id'], i, opts[ans]))
            elif kind == 'order':
                if not order_solvable(ex):
                    bad_order.append((g['id'], i))
            elif kind in ('fix', 'say'):
                if not (ex.get('accept') or []):
                    bad_accept.append((g['id'], i))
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
    control_problems = control()
    for msg in control_problems:
        print('FAIL control: %s' % msg)
    if control_problems:
        print('grammar_shape_test: the order rule cannot see the shape it exists for')
        return 1
    if bad_key:
        print('grammar_shape_test: %d exercise key(s) are not one of their options: %s'
              % (len(bad_key), bad_key[:6]))
        return 1
    if bad_order:
        print('grammar_shape_test: %d order exercise(s) whose answer is not its own tokens: %s'
              % (len(bad_order), bad_order[:6]))
        return 1
    if bad_accept:
        print('grammar_shape_test: %d fix/say exercise(s) with nothing accepted: %s'
              % (len(bad_accept), bad_accept[:6]))
        return 1
    wrong_unit, no_question = box_homes()
    for bid, got, want in wrong_unit:
        print('FAIL %s sits in %s but declares %s' % (bid, want, got))
    for bid, i in no_question:
        print('FAIL %s exercise %d has no question or no reason' % (bid, i))
    if wrong_unit or no_question:
        print('grammar_shape_test: %d box(es) in the wrong unit, %d drill(s) with no '
              'question or reason' % (len(wrong_unit), len(no_question)))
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
    if '--write-pattern-backlog' in sys.argv:
        rows = ['# Grammar boxes with no pattern line. Written by tests/grammar_shape_test.py.',
                '# The list may only shrink: a box here that gains a pattern fails as stale.',
                '# These are the boxes the check could not read before 25 December 2026.',
                'box']
        io.open(PATTERN_BACKLOG, 'w', encoding='utf-8').write(
            '\n'.join(rows + sorted(bare)) + '\n')
        print('grammar_shape_test: wrote %s with %d box(es)'
              % (os.path.relpath(PATTERN_BACKLOG, ROOT), len(bare)))
        return 0
    known_pattern = pattern_backlog()
    fresh = [b for b in bare if b not in known_pattern]
    stale = sorted(known_pattern - set(bare))
    for b in fresh:
        print('FAIL no pattern line %s' % b)
    for b in stale:
        print('FAIL stale pattern-backlog row %s now has a pattern' % b)
    if fresh or stale:
        print('grammar_shape_test: %d new box(es) without a pattern line, %d stale row(s), '
              '%d in the backlog' % (len(fresh), len(stale), len(bare) - len(fresh)))
        return 1
    if bare:
        print('grammar_shape_test: %d box(es) have no pattern line, all of them in '
              'docs/grammar-pattern-backlog.tsv' % len(bare))
    if worse:
        print('grammar_shape_test: %d box(es) repeat more form lines than their baseline: %s'
              % (len(worse), ', '.join('%s %d>%d' % w for w in worse)))
        return 1
    print('grammar_shape_test: %d boxes over every level, every choice key is an option, no key '
          'repeats an example outside docs/grammar-key-backlog.tsv, every order answer is its own '
          'tokens, and %d form lines still double an example (the recorded baseline)'
          % (box_count, shared_total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
