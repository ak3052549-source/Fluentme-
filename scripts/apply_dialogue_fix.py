#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Change dialogue lines by field, never by text.

Twice now a whole-file string replace has turned an English line into Arabic
text: once on five lines in unit 6 and once on D247 line 16 in unit 11. Both were
caught by the pairing check, which is a guard of last resort. This is the control
that makes the mistake impossible: it takes a unit, a dialogue id, a line number
and the fields to set, and it never sees the file as text.

Spec shape, one file:
    {"13": {"D252": {"3": {"en": "...", "ar": "..."}}}}

Refused: an unknown unit, dialogue or line; a field other than en or ar; a value
that is empty or identical to the one already there (a no-op is a mistake about
which line you meant). The old value is printed beside the new one, so the run's
log is the record of what changed.

Run: python3 scripts/apply_dialogue_fix.py spec.json
"""
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(unit):
    path = os.path.join(DATA, 'c1u%ddialogues.ts' % unit)
    if not os.path.exists(path):
        raise SystemExit('no dialogue file for unit %d' % unit)
    raw = io.open(path, encoding='utf-8').read()
    name = 'export const C1U%d_DIALOGUES = ' % unit
    head = raw[:raw.index(name) + len(name)]
    body = raw[len(head):]
    arr, end = json.JSONDecoder().raw_decode(body)
    return path, head, arr, body[end:]


def main():
    spec = json.load(io.open(sys.argv[1], encoding='utf-8'))
    for unit_key in sorted(spec, key=int):
        unit = int(unit_key)
        path, head, arr, tail = load(unit)
        by_id = {d['id']: d for d in arr}
        changed = 0
        for did, lines in spec[unit_key].items():
            d = by_id.get(did)
            if d is None:
                raise SystemExit('unit %d has no dialogue %s' % (unit, did))
            for idx, patch in sorted(lines.items(), key=lambda kv: int(kv[0])):
                n = int(idx)
                if not 1 <= n <= len(d['lines']):
                    raise SystemExit('%s has %d lines, not %d' % (did, len(d['lines']), n))
                line = d['lines'][n - 1]
                for field, value in patch.items():
                    if field not in ('en', 'ar'):
                        raise SystemExit('%s:%d field %r is not a dialogue field' % (did, n, field))
                    old = line.get(field)
                    if not value.strip():
                        raise SystemExit('%s:%d %s would be empty' % (did, n, field))
                    if value == old:
                        raise SystemExit('%s:%d %s is unchanged; wrong line?' % (did, n, field))
                    line[field] = value
                    changed += 1
                    print('%s:%d %s\n  was %s\n  now %s' % (did, n, field, old, value))
        io.open(path, 'w', encoding='utf-8').write(
            head + json.dumps(arr, ensure_ascii=False, indent=4) + tail)
        print('c1u%d: %d field(s) changed' % (unit, changed))


if __name__ == '__main__':
    main()
