#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every section of a C1 unit has one word item in that unit's exam.

Five word items and five sections is not a coincidence: one item per section is
the balance the unit is built for. Unit 13 shipped with its five word items
drawn from sections 3 and 4 and nothing testing sections 1 and 2, and no check
said so, because a check for "no item from section 1" would only have caught that
one shape.

The item is matched to a section by its key word, so an item whose key is not a
card in the unit fails here too: the exam can only test what the unit teaches.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def main():
    bad = []
    units = sorted(int(re.search(r'c1u(\d+)exam', os.path.basename(f)).group(1))
                   for f in glob.glob(os.path.join(DATA, 'c1u*exam.ts')))
    for n in units:
        cards = arr(os.path.join(DATA, 'c1u%d.ts' % n), 'export const C1U%d = ' % n) or []
        exam = arr(os.path.join(DATA, 'c1u%dexam.ts' % n), 'export const C1U%d_EXAM = ' % n) or []
        if not cards or not exam:
            continue
        section = {c['en'].strip().lower(): c.get('section') for c in cards}

        def lookup(key):
            # A key may be an inflected form of its card: bolsters for bolster,
            # phased out for phase out.
            if key in section:
                return section[key]
            for word, sec in section.items():
                if key.startswith(word) or word.startswith(key):
                    return sec
            return None
        word_items = [e for e in exam if e.get('kind') == 'word']
        seen = {}
        for e in word_items:
            key = (e['options'][e['answer']] or '').strip().lower()
            sec = lookup(key)
            if sec is None:
                bad.append(('C1U%d' % n, 'key %r is not a card in the unit' % key))
                continue
            seen.setdefault(sec, []).append(key)
        for sec in sorted({s for s in section.values() if s}):
            if len(seen.get(sec, [])) != 1:
                bad.append(('C1U%d' % n, '%s has %d word item(s): %s'
                            % (sec, len(seen.get(sec, [])), ', '.join(seen.get(sec, [])) or 'none')))
    print('exam_section_test: %d C1 unit(s) checked' % len(units))
    for unit, why in bad:
        print('  %s: %s' % (unit, why))
    if bad:
        print('FAIL: %d section(s) without exactly one word item' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
