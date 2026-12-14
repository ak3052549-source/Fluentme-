#!/usr/bin/env python3
"""How much of unit nine its own three texts actually say.

A word counts when one of the unit's dialogues speaks it at least twice across
the three texts. This measures that rather than asserting it, and prints the
words that fall short so the text can be fixed instead of the list.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(path, name):
    text = open(path, encoding='utf-8').read()
    m = re.search(r'export const %s[^=]*=\s*(\[.*?\]);' % name, text, re.S)
    return json.loads(m.group(1))


def main():
    words = load(os.path.join(DATA, 'b1u9.ts'), 'B1U9')
    dlgs = load(os.path.join(DATA, 'b1u9dialogues.ts'), 'B1U9_DIALOGUES')
    said = {d['id']: ' '.join(l['en'] for l in d['lines']).lower() for d in dlgs}
    short = []
    for w in words:
        form = w['en'].lower()
        hits = [k for k, v in said.items() if re.search(r'\b' + re.escape(form) + r'[a-z]{0,3}\b', v)]
        if len(hits) < 2:
            short.append((w['id'], w['en'], hits))
    print('%d words, %d dialogues, %d lines' % (len(words), len(dlgs), sum(len(d['lines']) for d in dlgs)))
    for s in short:
        print('   short:', s)
    if short:
        print('FAILED: %d words are not said in two texts' % len(short))
        return 1
    print('coverage: every word is said in at least two of the three texts')
    return 0


if __name__ == '__main__':
    sys.exit(main())
