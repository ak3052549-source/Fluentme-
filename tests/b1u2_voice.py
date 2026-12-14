# Three checks on the three texts that no other test can make:
#
#   density    the parent's rule: no more than half the lines of a text carry
#              the present perfect. The tense is the lesson, so the perfect has
#              to be a minority or the learner never hears when not to use it.
#   the crutch "I have been + adjective" is the easy way to seat a feeling, and
#              a unit built on it teaches one frame and calls it vocabulary.
#              The whole unit may carry three.
#   seating    no line seats two of the unit's words joined by "and": that is a
#              list wearing a sentence's clothes, and the learner hears it.
import json, re, sys
ROOT = '/downloads/fluentme-a1'

PART = set("""been seen heard known left told given had made taken won done gone felt
kept met paid said found bought thought written spoken broken forgotten eaten slept
grown shown sent spent built lost read run come become begun brought caught chosen
driven fallen flown held hurt led let meant put ridden risen sold sung sat stood
swum taught thought understood worn""".split())
SKIP = set('just already yet never ever not recently lately only also always'.split())


def arr(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('export const B1U2_DIALOGUES')
    i = s.index('= [', i) + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def words(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def is_pp(tokens, k):
    for t in tokens[k + 1:k + 4]:
        if t in SKIP:
            continue
        return t in PART or t.endswith('ed')
    return False


def used_to(line):
    return re.search(r"\bused to\b|\bdid (not |n't )?use to\b|\bdid you use to\b", line.lower()) is not None


def pp(line):
    toks = re.findall(r"[a-z']+", line.lower())
    return any(t in ('have', 'has', "haven't", "hasn't") and is_pp(toks, i) for i, t in enumerate(toks))


def said_forms(w):
    base = w.lower()
    out = {base, base + 's', base + 'es', base + 'ed', base + 'd', base + 'ing'}
    if base.endswith('y'):
        out |= {base[:-1] + 'ies', base[:-1] + 'ied'}
    if base.endswith('e'):
        out.add(base[:-1] + 'ing')
    return out


VOCAB = [w['en'] for w in words(ROOT + '/src/data/b1u2.ts')]
ADJ = {w['en'] for w in words(ROOT + '/src/data/b1u2.ts') if w['pos'] == 'صفة'}
dlg = arr(ROOT + '/src/data/b1u2dialogues.ts')

bad = 0
fails_u = False
print('%-5s %-6s %-6s %s' % ('text', 'lines', 'perfect', 'share'))
for d in dlg:
    lines = [l['en'] for l in d['lines']]
    n = sum(1 for l in lines if pp(l))
    u = sum(1 for l in lines if used_to(l))
    print('  %s: %d of %d lines carry "used to" (%.0f%%)' % (d['id'], u, len(lines), 100.0 * u / len(lines)))
    if u * 2 > len(lines):
        fails_u = True
    share = n / len(lines)
    flag = '' if share <= 0.5 else '  OVER HALF'
    if share > 0.5:
        bad += 1
    print('%-5s %-6d %-6d %.0f%%%s' % (d['id'], len(lines), n, share * 100, flag))

crutch = []
for d in dlg:
    for l in d['lines']:
        for m in re.finditer(r"\b(have|has|haven't|hasn't)\s+been\s+([a-z]+)", l['en'].lower()):
            if m.group(2) in ADJ:
                crutch.append((d['id'], m.group(2), l['en']))
print('\n"I have been + adjective" in the unit: %d (the rule allows 3)' % len(crutch))
for c in crutch:
    print('  %s %s  %s' % c)
if len(crutch) > 3:
    bad += 1
if fails_u:
    bad += 1
    print('  a text is more than half "used to": the spine has become a monopoly')

print('\nlines seating two unit words with "and":')
seat = 0
for d in dlg:
    for l in d['lines']:
        low = l['en'].lower()
        hits = []
        for w in VOCAB:
            for f in said_forms(w):
                m = re.search(r'\b' + re.escape(f) + r'\b', low)
                if m:
                    hits.append((m.start(), w))
                    break
        hits.sort()
        if len(hits) < 2:
            continue
        for a, b in zip(hits, hits[1:]):
            if re.search(r'\band\b', low[a[0]:b[0]]):
                print('  %s %s  [%s + %s]' % (d['id'], l['en'], a[1], b[1]))
                seat += 1
if seat:
    bad += 1
print('  none' if not seat else '  %d flagged' % seat)

seen = {}
dup = 0
for d in dlg:
    for l in d['lines']:
        key = re.sub(r'[^a-z ]', '', l['en'].lower())
        if key in seen and seen[key] != d['id']:
            print('repeat across texts: %s / %s: %s' % (seen[key], d['id'], l['en']))
            dup += 1
        seen[key] = d['id']
if dup:
    bad += 1
print('\nPASS: density, the crutch and the seating all inside the rules.' if not bad else '\nFAIL: %d rule(s) broken.' % bad)
sys.exit(1 if bad else 0)
