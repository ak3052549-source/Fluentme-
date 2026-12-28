#!/usr/bin/env python3
"""A stem must be able to pick its own key.

Unit 16's exam asked "You slept badly and one thing was in your head all night.
What do you say in the morning?" with four options that differed only by a
noun - storm, bus, umbrella, doorbell - and the stem named none of them. Every
option was true to the stem and grammatical, so the only way to answer was to
know what the unit was about, which the screen never says.

The mechanical part of that, which is what this checks: when every option is
the same sentence with one word swapped, the key's word has to appear in the
stem, or the stem cannot choose between them. It is deliberately narrow - a
paraphrase a person would accept is not something a script can judge - so a
pass here means "no item is unanswerable in this particular way", not "every
stem is good".

Run: python3 tests/item_stem_test.py
"""
import glob
import re
import sys

def words(t):
    return re.findall(r"[a-z']+", t.lower())

items = []
for path in sorted(glob.glob('src/data/*.ts')):
    src = open(path).read()
    for m in re.finditer(r'"prompt":\s*"((?:[^"\\]|\\.)*)"', src):
        tail = src[m.end():m.end() + 900]
        om = re.search(r'"options":\s*\[(.*?)\]', tail, re.S)
        am = re.search(r'"answer":\s*(\d+)', tail)
        if not om or not am:
            continue
        opts = re.findall(r'"((?:[^"\\]|\\.)*)"', om.group(1))
        if len(opts) < 2:
            continue
        items.append((path.split('/')[-1], m.group(1), opts, int(am.group(1))))

flagged = []
vague_hits = []
soft = []
for f, prompt, opts, ans in items:
    if re.match(r'In Listening', prompt.strip()):
        continue                      # the audio supplies it, not the stem
    if '___' in prompt or '____' in prompt:
        continue                      # a cloze: the swapped word is the answer
    tok = [words(o) for o in opts]
    if len({len(t) for t in tok}) != 1:
        continue                      # different lengths: not a one-word swap
    diffs = [i for i in range(len(tok[0])) if len({t[i] for t in tok}) > 1]
    if len(diffs) != 1:
        continue                      # not a single swapped word
    i = diffs[0]
    key_word = tok[ans][i]
    stem = set(words(prompt))
    if key_word in stem:
        continue
    # Two kinds of finding. A stem that says "one thing" or "something" and
    # then offers four nouns has named nothing at all, and no reader can pick
    # between them - that is the fault this check exists for, and it fails the
    # run. The rest are reported for a read: many are fine, because the stem
    # picks the key by meaning ("you do not eat meat" -> a vegetarian dish)
    # rather than by repeating its word, and a script cannot judge that.
    vague = re.search(r'\b(one thing|something|a thing|some things|things)\b', prompt, re.I)
    (vague_hits if vague else soft).append((f, prompt, opts[ans], key_word))

print(f'exam items read: {len(items)}')
print(f'stems that name nothing and offer a noun to choose: {len(vague_hits)}')
for f, prompt, key, w in vague_hits:
    print('  ', f, '|', prompt[:60], '| key word:', w, '| key:', key[:44])
print(f'for a read (the stem may pick the key by meaning): {len(soft)}')
if vague_hits:
    print('FAIL: a stem that says "one thing" cannot pick between four things.')
    sys.exit(1)
print('PASS: no stem offers a choice its own words cannot make.')
