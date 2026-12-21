#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rotate exam keys in place, keeping every file's own formatting.

The first version of this script re-serialised the array it was given, which works for the exam
files and destroys the hand-formatted grammar files, whose exercises are nested inside grammar
objects. This one edits the text: it finds each "options": [ ... ] block, splits it into its
element strings at top-level commas, moves the correct element to a spread of positions and
rewrites the block with the same separators and the same indentation, then rewrites that item's
"answer" to the new position.

Verification, item by item, as main set out: the set of option strings is identical before and
after, and the string the key pointed at is still the key.

Run: python3 scripts/spread_exam_keys_text.py [--apply] FILE...
"""
import argparse
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from safe_write import write_checked  # noqa: E402

PATTERN = [0, 2, 1, 3, 2, 0, 3, 1]


def split_elements(raw):
    """Split a JSON array body into element texts at top-level commas."""
    out, cur, depth, in_str, esc = [], '', 0, False, False
    for ch in raw:
        if in_str:
            cur += ch
            if esc:
                esc = False
            elif ch == '\\':
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
            cur += ch
        elif ch in '[{':
            depth += 1
            cur += ch
        elif ch in ']}':
            depth -= 1
            cur += ch
        elif ch == ',' and depth == 0:
            out.append(cur)
            cur = ''
        else:
            cur += ch
    if cur.strip():
        out.append(cur)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('--apply', action='store_true')
    a = ap.parse_args()
    total = 0
    for path in a.files:
        s = io.open(path, encoding='utf-8').read()
        out = []
        pos = 0
        changed = 0
        for m in re.finditer(r'"options":\s*\[', s):
            if m.start() < pos:
                continue
            start = m.end() - 1
            depth, end = 0, None
            in_str, esc = False, False
            for k in range(start, len(s)):
                ch = s[k]
                if in_str:
                    if esc:
                        esc = False
                    elif ch == '\\':
                        esc = True
                    elif ch == '"':
                        in_str = False
                    continue
                if ch == '"':
                    in_str = True
                elif ch == '[':
                    depth += 1
                elif ch == ']':
                    depth -= 1
                    if depth == 0:
                        end = k
                        break
            if end is None:
                continue
            body = s[start + 1:end]
            elems = split_elements(body)
            if len(elems) < 2:
                continue
            am = re.compile(r'"answer":\s*(\d+)').search(s, end)
            if not am:
                continue
            cur = int(am.group(1))
            if not (0 <= cur < len(elems)):
                raise SystemExit('%s: answer is not a position' % path)
            correct = elems[cur]
            rest = elems[:cur] + elems[cur + 1:]
            target = PATTERN[changed % len(PATTERN)] % len(elems)
            new = rest[:target] + [correct] + rest[target:]
            # verification: same set of strings, and the key still points at the same string
            assert sorted(x.strip() for x in new) == sorted(x.strip() for x in elems), path
            assert new[target].strip() == correct.strip(), path
            out.append(s[pos:start + 1])
            out.append(','.join(new))
            out.append(s[end:am.start()])
            out.append('"answer": %d' % target)
            pos = am.end()
            changed += 1
        out.append(s[pos:])
        if changed:
            total += changed
            if a.apply:
                write_checked(path, ''.join(out), markers=('"options"',))
            print('%s: %d item(s) spread' % (os.path.basename(path), changed))
    print('total %d item(s)%s' % (total, '' if a.apply else ' (dry run)'))


if __name__ == '__main__':
    main()
