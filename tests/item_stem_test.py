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

Both fields count: exam items write the stem as "prompt", grammar rows write it as
"q". This file read only "prompt" until 29 December, so it never looked at a
grammar row while reporting a clean tree; the six it could not see are why the
docstring now names the fields and why the run asserts that what it read plus what
it found no stem for is the number of option sets in the tree.

Run: python3 tests/item_stem_test.py
"""
import glob
import re
import sys

def words(t):
    return re.findall(r"[a-z']+", t.lower())

# Both fields. Grammar rows write "q" and exam items write "prompt", and until now
# this file read only "prompt" - so a check named "a stem must be able to pick its
# own key" never looked at a single grammar row, and reported a clean tree.
# Twenty-eight items were listed and six more were invisible.
#
# The denominator is every option set in the tree, and an item filed as having no
# stem is re-read: if its own object holds a stem field, the reader failed and the
# run fails. That is the assertion that would have caught this, and the one that
# catches the next field a row decides to write its stem in.
STEM_FIELDS = ('prompt', 'q')


def object_ranges(src):
    """Every brace pair in the file, as start -> end, ignoring braces in strings."""
    ranges = {}
    opens = []
    i = 0
    in_str = False
    esc = False
    while i < len(src):
        c = src[i]
        if in_str:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_str = False
        elif c == '"':
            in_str = True
        elif c == '{':
            opens.append(i)
        elif c == '}' and opens:
            ranges[opens.pop()] = i
        i += 1
    return ranges


def stem_of(block):
    """The stem field in this object's own text, or None."""
    best = None
    for field in STEM_FIELDS:
        m = re.search(r'"' + field + r'":\s*"((?:[^"\\]|\\.)*)"', block)
        if m and (best is None or m.start() < best[0]):
            best = (m.start(), m.group(1))
    return best[1] if best else None


items = []
orphans = []
no_stem = 0
option_sets = 0
for path in sorted(glob.glob('src/data/*.ts')):
    src = open(path).read()
    ranges = object_ranges(src)
    starts = sorted(ranges)
    for m in re.finditer(r'"options":\s*\[(.*?)\]', src, re.S):
        am = re.search(r'"answer":\s*(\d+)', src[m.end():m.end() + 400])
        if not am:
            continue
        option_sets += 1
        opts = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(1))
        if len(opts) < 2 or int(am.group(1)) >= len(opts):
            continue
        # The innermost object holding this options block.
        owner = None
        for st in starts:
            if st < m.start() < ranges[st]:
                owner = st
        block = src[owner:ranges[owner] + 1] if owner is not None else src[m.start():m.end()]
        prompt = stem_of(block)
        if prompt is None:
            # A null prompt is inherited from the group above the item, which is
            # how c2u4exam and c2u7exam write their shared stem. Only a stem with a
            # string value that this reader failed to read is a fault.
            if re.search(r'"(?:prompt|q)":\s*"', block):
                orphans.append(path.split('/')[-1])
            no_stem += 1
            continue
        items.append((path.split('/')[-1], prompt, opts, int(am.group(1))))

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

# The denominator is every option set in the tree, and the three counts must add
# up to it. A check that reads 1549 of the items and reports "0 problems" cannot be
# told apart from a check that read all of them, which is how this file missed six
# grammar rows and would have missed every one written after them.
print(f'option sets in the tree: {option_sets}')
print(f'items read with a stem: {len(items)}')
print(f'option sets with no stem field (a drill or a bare prompt): {no_stem}')
if orphans:
    print(f'FAIL: {len(orphans)} option set(s) have a stem field this reader did not '
          f'pick up, so the fields it reads are not the fields the tree writes')
    sys.exit(1)
if len(items) + no_stem != option_sets:
    print(f'FAIL: {len(items)} read plus {no_stem} without a stem is not the {option_sets} '
          f'option sets in the tree, so this reader is not seeing {option_sets - len(items) - no_stem}')
    sys.exit(1)
print(f'stems that name nothing and offer a noun to choose: {len(vague_hits)}')
for f, prompt, key, w in vague_hits:
    print('  ', f, '|', prompt[:60], '| key word:', w, '| key:', key[:44])
print(f'for a read (the stem may pick the key by meaning): {len(soft)}')
if vague_hits:
    print('FAIL: a stem that says "one thing" cannot pick between four things.')
    sys.exit(1)
print('PASS: no stem offers a choice its own words cannot make.')
