#!/usr/bin/env python3
"""Every review card must know which level it needs loaded before it can be drawn.

The review queue comes from the schedule, and the schedule spans every level the
learner has studied. The content comes from D, which holds the core plus only the
levels whose bank has arrived (src/data/index.ts). On 29 December a real store drew
«قاعدة:» with no title and no button at 2 and 5 of 12: a live card from a level that
was not loaded. The id list said the card was alive, so nothing skipped it, and D
held nothing for it, so the screen had nothing to draw.

src/cardids.ts now carries LEVEL_OF, the level each id belongs to, generated from
the file the id was found in. This reads the data files again and holds the
generated map to them: a missing id, an id with no level, or a level that disagrees
with its own file fails the run. src/Learn.tsx must load that level before drawing
the card, say so while it loads, and say so when the load fails.

Run: python3 tests/review_card_level_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def level_of_file(name):
    m = re.match(r'(a2|b1|b2|c1|c2)', name)
    return m.group(1).upper() if m else 'A1'


def from_content():
    """(word ids, grammar ids, id -> level) read from the data files themselves."""
    words, grammar, level = set(), set(), {}
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        s = open(path, encoding='utf-8').read()
        if 'export const' not in s:
            continue
        try:
            body = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except ValueError:
            continue
        lv = level_of_file(os.path.basename(path))

        def walk(n):
            if isinstance(n, dict):
                i = n.get('id')
                if isinstance(i, str):
                    if re.fullmatch(r'[A-Z0-9]+-\d+', i):
                        words.add(i)
                        level.setdefault(i, lv)
                    elif re.fullmatch(r'[A-Z0-9]*G\d+', i):
                        grammar.add(i)
                        level.setdefault(i, lv)
                for v in n.values():
                    walk(v)
            elif isinstance(n, list):
                for v in n:
                    walk(v)

        walk(body)
    return words, grammar, level


def from_generated():
    s = open(os.path.join(ROOT, 'src', 'cardids.ts'), encoding='utf-8').read()
    words = set(re.search(r'WORD_IDS = new Set\(`(.*?)`', s, re.S).group(1).split())
    grammar = set(re.search(r'GRAMMAR_IDS = new Set\(`(.*?)`', s, re.S).group(1).split())
    m = re.search(r'LEVEL_OF: Record<string, string> = JSON\.parse\(`(.*?)`\)', s, re.S)
    return words, grammar, (json.loads(m.group(1)) if m else {})


def faults(content, generated):
    """Every way the generated map disagrees with the content."""
    cw, cg, cl = content
    gw, gg, gl = generated
    bad = []
    for i in sorted(cw - gw):
        bad.append('word id %s is in the content and not in cardids.ts' % i)
    for i in sorted(cg - gg):
        bad.append('grammar id %s is in the content and not in cardids.ts' % i)
    for i in sorted((cw | cg) - set(gl)):
        bad.append('%s has no level in LEVEL_OF, so its card cannot know what to load' % i)
    for i in sorted(set(gl) & (cw | cg)):
        if gl[i] != cl.get(i):
            bad.append('%s is %s in LEVEL_OF and %s in its own file' % (i, gl[i], cl.get(i)))
    for i in sorted(set(gl) - (cw | cg)):
        bad.append('%s is in LEVEL_OF and not in the content' % i)
    return bad


def main():
    content = from_content()
    generated = from_generated()
    bad = faults(content, generated)
    # Planted: each shape this check names must be caught by the same comparison.
    planted = [
        (content, (generated[0] - {'U1-1'}, generated[1], generated[2])),
        (content, (generated[0], generated[1], {k: v for k, v in generated[2].items() if k != 'G10'})),
        (content, (generated[0], generated[1], dict(generated[2], **{'U1-1': 'C2'}))),
        (content, (generated[0], generated[1], dict(generated[2], **{'NOPE-1': 'A1'}))),
    ]
    for n, (c, g) in enumerate(planted, 1):
        if not faults(c, g):
            bad.append('planted case %d was not caught' % n)
    src = open(os.path.join(ROOT, 'src', 'Learn.tsx'), encoding='utf-8').read()
    if 'levelOfCard(card)' not in src:
        bad.append('Learn.tsx does not ask which level the card needs')
    if 'ensureLevel(needLevel)' not in src:
        bad.append('Learn.tsx never loads the level the card needs')
    if 'جارٍ تحميل البطاقة' not in src:
        bad.append('there is no loading screen: a slow load would look like an empty card')
    # The word layout reads its options off a memo that has to follow the word, not
    # only the card: a card whose level loads first has word null at mount, and a
    # memo keyed on the card alone kept the null and threw reading .list.
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'cardOptions(word, opts)' not in src:
        bad.append('the word layout reads .list off a list that may not exist yet')
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'cardKey]' not in src:
        bad.append('the distractor list is not keyed on the word, so it goes stale when a level loads')
    if 'تعذّر تحميل البطاقة' not in src or 'حاول مرة أخرى' not in src:
        bad.append('a failed load has no message and no retry')
    for b in bad:
        print('FAIL ' + b)
    if bad:
        return 1
    print('ok: %d word ids and %d grammar ids each carry a level, and the screen loads it'
          % (len(generated[0]), len(generated[1])))
    return 0


if __name__ == '__main__':
    sys.exit(main())
