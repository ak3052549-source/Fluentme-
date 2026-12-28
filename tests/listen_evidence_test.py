#!/usr/bin/env python3
"""Every listening item's evidence must be a statement that is in the clip.

A listening item carries a `why`: the line from the recording that settles the
answer. Two things can be wrong with it, and both were seen on 28 December:

  - it is a QUESTION the clip never answers. A2U4's "Where is the guest's
    luggage?" was evidenced by the receptionist asking "is your luggage in the
    car?", which the guest never answers, so a learner who listened carefully
    had nothing to go on.
  - it is not in the clip at all - an invented quote.

So each `why` is checked twice: it must not be a question, and its text must
appear in one of the dialogue's own lines. A quote that passes both is a
statement the learner can actually hear.

Run: python3 tests/listen_evidence_test.py
"""
import glob
import re
import sys

def norm(t: str) -> str:
    t = t.lower()
    t = re.sub(r"[’‘]", "'", t)
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()

# dialogues: id -> the full text of its lines
scripts = {}
# Each dialogue's own lines: the text between its id and the next id in the same
# file. Matching the array's closing bracket was fragile - these files indent it
# differently - and a reader that misses a script blames the content for its own
# blindness. Every `en` value inside a dialogue's span is its script.
for path in glob.glob('src/data/*.ts'):
    src = open(path).read()
    hits = list(re.finditer(r'"id":\s*"(D\d+)"', src))
    for n, m in enumerate(hits):
        did = m.group(1)
        span = src[m.end(): hits[n + 1].start() if n + 1 < len(hits) else len(src)]
        if '"lines"' not in span:
            continue
        lines = re.findall(r'"en":\s*"((?:[^"\\]|\\.)*)"', span)
        if lines:
            text = norm(' '.join(lines))
            scripts[did] = (scripts[did] + ' ' + text).strip() if did in scripts else text

items = []
listening = open('src/listening.ts').read()
current = None
for m in re.finditer(r'''(D\d+):\s*\[|\{\s*q:\s*"((?:[^"\\]|\\.)*)".*?options:\s*\[(.*?)\],\s*answer:\s*\d+,\s*why:\s*(?:"([^"]*)"|'([^']*)')''', listening, re.S):
    if m.group(1):
        current = m.group(1)
    else:
        why = m.group(4) if m.group(4) is not None else m.group(5)
        items.append((current, m.group(2), why))

questions, invented, unknown = [], [], []
for did, q, why in items:
    quote = why.strip()
    text = norm(re.sub(r'^"|"$', '', quote))
    if not text:
        continue
    if quote.rstrip('"').rstrip().endswith('?'):
        questions.append((did, q, quote))
    script = scripts.get(did)
    if script is None:
        unknown.append((did, q, quote))
    elif text not in script:
        invented.append((did, q, quote))

declared = len(re.findall(r'\{\s*q:\s*"', listening))
print(f'listening items read: {len(items)} of {declared} declared in the file')
if len(items) != declared:
    print('FAIL: this check does not read every item, so a pass means nothing')
    sys.exit(2)
print(f'evidence that is a question: {len(questions)}')
for did, q, why in questions[:10]:
    print('  ', did, '|', q[:56], '|', why[:70])
print(f'evidence not found in the clip: {len(invented)}')
for did, q, why in invented[:10]:
    print('  ', did, '|', q[:56], '|', why[:70])
print(f'items whose dialogue has no script here: {len(unknown)}')

# A ratchet, not a pass. The 33 paraphrases below are real findings that need a
# read each; until they are rewritten this check holds the line rather than
# going red and being ignored. The number may only go down: a new item whose
# evidence is not in its clip fails here.
KNOWN_NOT_IN_CLIP = 33
if questions:
    print('FAIL: an item is evidenced by a question the clip leaves open.')
    sys.exit(1)
if len(invented) > KNOWN_NOT_IN_CLIP:
    print(f'FAIL: {len(invented)} items quote text their clip does not contain, '
          f'and the known backlog is {KNOWN_NOT_IN_CLIP}.')
    sys.exit(1)
print(f'PASS: no item is evidenced by a question; {len(invented)} known paraphrase(s) remain '
      f'(backlog {KNOWN_NOT_IN_CLIP}, may only go down).')
