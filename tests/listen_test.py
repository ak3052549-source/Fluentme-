"""Structural check of the listening wiring, not the content.

A listening step with no questions, or with no sound behind it, is a unit that
cannot be finished, and the screen looks identical to a working one until a
learner opens it. This walks every dialogue and every unit and fails on the
faults that produce that.

Run: python3 tests/listen_test.py
"""
import os
import json, re, sys

def core():
    s = open('src/data/core.ts').read()
    i = s.index('export const CORE'); i = s.index('{', i)
    d = 0
    for j in range(i, len(s)):
        if s[j] == '{': d += 1
        elif s[j] == '}':
            d -= 1
            if d == 0: break
    return json.loads(s[i:j+1])

C = core()
LS = open('src/listening.ts').read()
q = LS.index('export const LISTEN_QUESTIONS')
r = LS.index('export const LISTEN_ROLES')
qb, rb = LS[q:r], LS[r:]

# A question set opens with "    D<n>: [" and a role line is "    D<n>: { a:".
# A set written into the roles map shows up as the first pattern inside rb, and
# that is the fault this catches.
parts = re.split(r'^    (D\d+): \[\n', qb, flags=re.M)
sets = {}
for i in range(1, len(parts), 2):
    sets[parts[i]] = len(re.findall(r'\bq: "', parts[i + 1]))
roles = re.findall(r'^    (D\d+): \{ a:', rb, re.M)
stray_sets = re.findall(r'^    (D\d+): \[\n', rb, flags=re.M)
stray_roles = re.findall(r'^    (D\d+): \{ a:', qb, flags=re.M)

audio = set(re.findall(r'^    (D\d+): D\d+Src,', open('src/listenAudio.ts').read(), re.M))

fails = []
if stray_sets:
    fails.append('questions sitting in the roles map: ' + ', '.join(stray_sets))
if stray_roles:
    fails.append('role lines sitting in the questions map: ' + ', '.join(stray_roles))
for did, n in sets.items():
    if n == 0:
        fails.append(f'{did}: question set is empty')

# A1's dialogues live in core.ts; A2's live in their own unit files, so the walk
# has to read both or it would pass a level it never looked at.
dialogues = [x['id'] for x in C['dialogues']]
for f in ('src/data/a2u1grammar.ts', 'src/data/a2u2grammar.ts', 'src/data/a2u3grammar.ts', 'src/data/a2u4grammar.ts', 'src/data/a2u5grammar.ts', 'src/data/a2u6grammar.ts', 'src/data/a2u7grammar.ts', 'src/data/a2u8dialogues.ts'):
    try:
        dialogues += re.findall(r'"id": "(D\d+)"', open(f).read())
    except FileNotFoundError:
        pass
dialogues = sorted(set(dialogues))
for did in dialogues:
    if did not in sets:
        fails.append(f'{did}: dialogue with no questions')
    if did not in roles:
        fails.append(f'{did}: dialogue with no role line')
    if did not in audio:
        fails.append(f'{did}: dialogue with no recording')

# A recording is only right for the text it was made from: if a line is added,
# cut or reworded, the old clips no longer match what the learner reads. The
# timing file carries one entry per spoken line, so the count is the cheap check.
import json as _json
timing = set(re.findall(r'^    (D\d+): D\d+Timing,', open('src/listenAudio.ts').read(), re.M))
line_counts = {}
for m in re.finditer(r'"id": "(D\d+)"', open('src/data/a2u1grammar.ts').read()):
    did = m.group(1)
    j = open('src/data/a2u1grammar.ts').read().find('"lines": [', m.start())
    block = open('src/data/a2u1grammar.ts').read()
    k = block.find(']', j)
    line_counts[did] = block[j:k].count('"who"')
for f in ('src/data/a2u2grammar.ts', 'src/data/a2u3grammar.ts', 'src/data/a2u4grammar.ts', 'src/data/a2u5grammar.ts', 'src/data/a2u6grammar.ts', 'src/data/a2u7grammar.ts', 'src/data/a2u8dialogues.ts'):
    block = open(f).read()
    for m in re.finditer(r'"id": "(D\d+)"', block):
        did = m.group(1)
        j = block.find('"lines": [', m.start())
        k = block.find(']', j)
        line_counts[did] = block[j:k].count('"who"')
for did in sorted(timing):
    path = 'src/assets/listen/%s.json' % did
    if not os.path.exists(path):
        fails.append(f'{did}: timing file is missing')
        continue
    n = len(_json.load(open(path)).get('lines', []))
    want = line_counts.get(did)
    if want is not None and n != want:
        fails.append(f'{did}: the recording has {n} lines, the text has {want}')

pm = open('src/pathmap.ts').read()
multi = {}
for m in re.finditer(r"(\w+): \[([^\]]*)\]", pm):
    ids = re.findall(r"'(D\d+)'", m.group(2))
    if ids:
        multi[m.group(1)] = ids
single = dict(re.findall(r"(\w+): '(D\d+)'", pm))
units = [u['id'] for u in C['units']] + [u for u in multi if u not in [x['id'] for x in C['units']]]
for u in units:
    ids = multi.get(u) or ([single[u]] if u in single else [])
    if not ids:
        fails.append(f'{u}: no listening text')
    for did in ids:
        if did not in dialogues:
            fails.append(f'{u}: text {did} is not a dialogue')
        if did not in sets:
            fails.append(f'{u}: text {did} has no questions')
        if did not in audio:
            fails.append(f'{u}: text {did} has no recording')

print(f'dialogues {len(dialogues)}, question sets {len(sets)}, role lines {len(roles)}, recordings {len(audio)}, units {len(units)}')
print(f'checked {len(dialogues)} dialogues for questions, role line and recording; {len(units)} units for text, questions and recording')
if fails:
    print(f'FAIL {len(fails)}')
    for f in fails:
        print('  ', f)
    sys.exit(1)
print('failures: 0')
