#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply exam-item rewrites from a JSON spec, preserving the file's own formatting.

Spec shape: {"<unit>": {"<item index 1-based>": {"prompt": str, "options": [...], "why": str}}}

The exam files are strict JSON after the `= `, so the spec is applied to the
parsed array and written back. The rewrite refuses to touch a file whose text
does not round-trip byte for byte through json.dumps with the same indent, so a
spec run can never reformat a file it only meant to edit in two places.
"""
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(n):
    path = os.path.join(DATA, 'c1u%dexam.ts' % n)
    raw = io.open(path, encoding='utf-8').read()
    name = 'export const C1U%d_EXAM = ' % n
    head = raw[:raw.index(name) + len(name)]
    body = raw[len(head):]
    arr, end = json.JSONDecoder().raw_decode(body)
    tail = body[end:]
    return path, head, arr, tail


def dump(head, arr, tail):
    return head + json.dumps(arr, ensure_ascii=False, indent=4) + tail


def main():
    spec = json.load(io.open(sys.argv[1], encoding='utf-8'))
    for u in sorted(spec, key=int):
        n = int(u)
        path, head, arr, tail = load(n)
        if dump(head, arr, tail) != io.open(path, encoding='utf-8').read():
            raise SystemExit('refusing: %s does not round-trip; reformatting would '
                             'rewrite the whole file' % path)
        changed = []
        for idx, patch in sorted(spec[u].items(), key=lambda kv: int(kv[0])):
            item = arr[int(idx) - 1]
            for field in ('prompt', 'options', 'why'):
                if field not in patch:
                    continue
                if field == 'options':
                    if len(patch['options']) != len(item['options']):
                        raise SystemExit('C1U%d item %s: option count changed' % (n, idx))
                    item['options'] = patch['options']
                    continue
                if field == 'prompt' and 'prompt' not in item and 'q' in item:
                    item['q'] = patch[field]
                    continue
                if field not in item:
                    raise SystemExit('C1U%d item %s: no %s field' % (n, idx, field))
                old = item[field]
                item[field] = patch[field]
                # the older units carry the stem twice, as prompt and as q
                if field == 'prompt' and item.get('q') == old:
                    item['q'] = patch[field]
            changed.append(int(idx))
        io.open(path, 'w', encoding='utf-8').write(dump(head, arr, tail))
        print('C1U%d: rewrote item(s) %s' % (n, ', '.join(str(c) for c in changed)))


if __name__ == '__main__':
    main()
