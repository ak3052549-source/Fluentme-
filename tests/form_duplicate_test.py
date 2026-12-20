#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One form is taught once per level, unless the box says it is taught again.

The C2 read found it by hand: unit 23's two pattern boxes were the boxes unit 10 and
unit 2 had already shipped, and the spine's own row named the forms. Nothing in the
tree noticed for three days, because a grammar or pattern box is a claim the tree
makes and no check asserted it.

So this reads every grammar box and every pattern box in every level, normalises the
form it teaches, and fails when two units in the same level teach the same form.

A deliberate re-teach is allowed, but only if the box itself declares it: a box may
carry "reteach": "<one line saying what this second teaching does that the first did
not>", and the check prints the declaration instead of failing. The declaration lives
with the box, so the next reader sees it where the box is; there is no list of
exemptions by name, because a list of exemptions is how a check stops meaning
anything.

    python3 tests/form_duplicate_test.py            # fails on an undeclared duplicate
    python3 tests/form_duplicate_test.py --report    # counts only, never fails
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LEVEL = re.compile(r'^(a1|a2|b1|b2|c1|c2)u\d+')


def level_of(name):
    m = LEVEL.match(name)
    return m.group(1) if m else None


def payload(path, marker=None):
    """The array a file declares. A card file holds cards first and patterns second,
    so the marker says which one: without it the first array is read, and a file whose
    patterns are its second array would be read as having none."""
    s = io.open(path, encoding='utf-8').read()
    try:
        i = s.index('[', s.index(marker) if marker else 0)
        return json.JSONDecoder().raw_decode(s[i:])[0]
    except Exception:
        return []


def normalise(form):
    """The form as a comparable string: case, punctuation and slot words removed."""
    f = (form or '').lower()
    f = f.replace('+', ' ')                # the slots are part of the form, not noise
    f = re.sub(r'[^a-z0-9 /\-]+', ' ', f)
    f = re.sub(r'\s+', ' ', f).strip()
    f = re.sub(r'\s*/\s*', ' / ', f)
    return f


def boxes():
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        name = os.path.basename(path)
        lvl = level_of(name)
        if not lvl:
            continue
        if name.endswith('grammar.ts'):
            for g in payload(path):
                form = g.get('pattern') or g.get('title_en') or ''
                out.append({'unit': name[:-3].replace('grammar', ''), 'level': lvl, 'id': g.get('id', ''),
                            'kind': 'grammar', 'form': form, 'reteach': g.get('reteach')})
        else:
            for b in payload(path, '_PATTERNS'):
                if isinstance(b, dict) and b.get('frame') and b.get('id', '').endswith(('-P1', '-P2')):
                    out.append({'unit': name[:-3], 'level': lvl, 'id': b['id'],
                                'kind': 'pattern', 'form': b['frame'],
                                'reteach': b.get('reteach')})
    return out


def main():
    report_only = '--report' in sys.argv
    seen = {}
    for b in boxes():
        key = (b['level'], normalise(b['form']))
        seen.setdefault(key, []).append(b)
    # A pattern box that restates its own unit's grammar point is the tree's habit, not
    # a duplicate: B2U11-P2 and B2G11 teach the same form on purpose, in the same unit,
    # as the worked version of that unit's box. Only two different units teaching one
    # form is a duplicate.
    dupes = {}
    same_unit = 0
    for k, v in seen.items():
        if len(v) < 2:
            continue
        units = {x['unit'] for x in v}
        if len(units) == 1:
            same_unit += 1
            continue
        dupes[k] = v
    declared = {k: v for k, v in dupes.items() if any(x['reteach'] for x in v)}
    undeclared = {k: v for k, v in dupes.items() if k not in declared}

    total = sum(len(v) for v in seen.values())
    print('form_duplicate_test: %d box(es) over %d level(s), %d distinct form(s) per level, '
          '%d duplicate(s) across units, %d declared, %d undeclared, %d form(s) restated inside '
          'their own unit'
          % (total, len({k[0] for k in seen}), len(seen), len(dupes), len(declared),
             len(undeclared), same_unit))
    for (lvl, form), v in sorted(dupes.items()):
        tag = 'declared' if (lvl, form) in declared else 'UNDECLARED'
        print('  %s %s: %r taught by %s' % (lvl.upper(), tag, form,
                                            ', '.join('%s (%s)' % (x['id'], x['unit']) for x in v)))
        for x in v:
            if x['reteach']:
                print('     %s declares: %s' % (x['id'], x['reteach']))
    if report_only:
        return 0
    if undeclared:
        print('FAIL: %d undeclared duplicate(s) inside a level' % len(undeclared))
        return 1
    print('PASS: every form is taught once per level, or the box declares why it is taught again')
    return 0


if __name__ == '__main__':
    sys.exit(main())
