#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every lesson-row option is a button label, not a sentence: capital first letter, no full stop.

The convention, decided 2 January 2027: options are tapped, not read as prose, so they take a capital
first letter and no trailing full stop. Everything else is kept exactly - question marks, ellipses,
quotes, and the wording itself - because the only thing this check may change is the first character
and a trailing period.

Why it is a check and not a one-off sweep: the tree was split 2,151 capitalised against 1,389 lower
case and 2,108 with a full stop against 1,432 without, so without a check the next row written by hand
lands in whichever habit its author had, and the split reopens. It was swept to one convention in the
same commit that added this check.

What it does not read: the exam surface's options, which are a separate sweep and not yet converted,
and any option whose first character is not a letter. Those are counted as unread, not as clean.
"""
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LISTEN = os.path.join(ROOT, 'src', 'listening.ts')
EXPECTED_ROWS = 738


def objects(text):
    out, i, n = [], 0, len(text)
    while i < n:
        if text[i] == '{':
            depth, j, instr = 0, i, False
            while j < n:
                c = text[j]
                if instr:
                    if c == '\\':
                        j += 2
                        continue
                    if c == '"':
                        instr = False
                else:
                    if c == '"':
                        instr = True
                    elif c == '{':
                        depth += 1
                    elif c == '}':
                        depth -= 1
                        if depth == 0:
                            break
                j += 1
            out.append(text[i:j + 1])
            i = j + 1
        else:
            i += 1
    return out


def rows():
    s = io.open(LISTEN, encoding='utf-8').read()
    out = []
    for m in re.finditer(r"(D\d+): \[\n([\s\S]*?)\n    \],", s):
        for o in objects(m.group(2)):
            if not o.strip().startswith('{ q:'):
                continue
            i, j = o.find('options'), o.find('answer')
            if i < 0 or j < 0:
                continue
            out.append((m.group(1), re.findall(r'"((?:[^"\\]|\\.)*)"', o[i:j])))
    return out


def main():
    rs = rows()
    if len(rs) != EXPECTED_ROWS:
        print('listen_option_style_test: read %d row(s), expected %d - the parser or the file moved; '
              'nothing judged' % (len(rs), EXPECTED_ROWS))
        return 1
    checked = 0
    bad = []
    unread = 0
    for did, opts in rs:
        if not opts:
            unread += 1
            continue
        for o in opts:
            if not o or not o[0].isalpha():
                unread += 1
                continue
            checked += 1
            if o[0].islower():
                bad.append((did, o, 'starts lower case'))
            if o.endswith('.'):
                bad.append((did, o, 'ends with a full stop'))
    if checked == 0:
        print('listen_option_style_test: read %d row(s) and checked no option - the rule matched nothing' % len(rs))
        return 1
    print('listen_option_style_test: %d row(s), %d option(s) checked, %d unread (no letter first), %d finding(s)'
          % (len(rs), checked, unread, len(bad)))
    for did, o, why in bad[:20]:
        print('  FAIL %s: %r %s' % (did, o, why))
    if bad:
        return 1
    print('PASS: every lesson-row option is capitalised and carries no trailing full stop')
    return 0


if __name__ == '__main__':
    sys.exit(main())
