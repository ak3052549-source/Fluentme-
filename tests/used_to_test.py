#!/usr/bin/env python3
"""After did, does, didn't or doesn't it is "use to", never "used to".

The rule: "Did you use to get up early?" is right, "Did you used to get up
early?" is wrong. A unit that teaches used to writes the question form in its
own items, so a wrong one teaches the mistake the unit corrects.

What this reads is the side of the app that asserts a form is correct - the key
of every option set, dialogue lines, examples, answer and accept lists, the why
lines, and every audio manifest text. It does not read the distractors: a
"Which sentence is correct?" item is supposed to offer the wrong form as one of
its options, and c1u23 does exactly that on purpose.

Fixtures run first, so the matcher is proven in both directions on every run: it
must flag "Did you used to get up early?" and must not flag "Did you use to get
up early?" or a sentence where used to sits in another clause.

Run: python3 tests/used_to_test.py
"""
import glob
import json
import os
import re
import sys

BAD = re.compile(r"\b(did|does|didn't|doesn't|do|don't)\b[^.!?]{0,30}?\bused to\b", re.I)


def main():
    # Both directions, on strings whose answer is not in doubt.
    if not BAD.search('Did you used to get up early?'):
        print('FAIL: the matcher does not flag the error it exists for')
        return 1
    for ok in ('Did you use to get up early?',
               'I used to walk to work, and I did not like the bus.',
               'She used to save money, and so did her brother.'):
        if BAD.search(ok):
            print('FAIL: the matcher flags a correct sentence: %s' % ok)
            return 1

    strings, hits = 0, []
    for path in sorted(glob.glob('src/data/*.ts')):
        src = open(path).read()
        for m in re.finditer(r'"options":\s*\[(.*?)\]', src, re.S):
            opts = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(1))
            a = re.search(r'"answer":\s*(\d+)', src[m.end():m.end() + 300])
            if not a or int(a.group(1)) >= len(opts):
                continue
            key = opts[int(a.group(1))]
            strings += 1
            if BAD.search(key):
                hits.append((path.split('/')[-1], 'key', key))
        for m in re.finditer(r'"(en|example|ex_en|accept|why|q)":\s*"((?:[^"\\]|\\.)*)"', src):
            strings += 1
            if BAD.search(m.group(2)):
                hits.append((path.split('/')[-1], m.group(1), m.group(2)[:80]))

    manifests = 0
    for path in sorted(glob.glob('audio/*/manifest.json')):
        manifests += 1
        data = json.load(open(path))

        def walk(o):
            if isinstance(o, dict):
                for v in o.values():
                    walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
            elif isinstance(o, str):
                if BAD.search(o):
                    hits.append((os.path.dirname(path).split('/')[-1], 'audio', o[:80]))
        walk(data)

    print('correct-side strings read: %d, audio manifests read: %d' % (strings, manifests))
    if strings < 24000 or manifests < 120:
        print('FAIL: read only %d strings and %d manifests - the reader is not seeing the tree'
              % (strings, manifests))
        return 1
    print('"did ... used to" on the correct side: %d' % len(hits))
    for h in hits[:12]:
        print('   ', h[0], h[1], '|', h[2])
    if hits:
        print('FAIL: the app states a form the rule forbids.')
        return 1
    print('PASS: after did/does/didn\'t/doesn\'t it is always "use to" everywhere the app '
          'states a form is correct.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
