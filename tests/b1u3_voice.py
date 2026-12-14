# Checks on B1 U3's three texts that no other test can make:
#
#   spine      the unit teaches the gerund and the infinitive. Each text must
#              carry both, and neither may take over: a text where more than
#              half the lines wear the same frame teaches one shape and calls it
#              grammar.
#   seating    no line seats two of the unit's words joined by "and": that is a
#              list wearing a sentence's clothes, and the learner hears it.
#   repeats    no sentence appears in two texts.
#   language   the Arabic line is Arabic, the English line is English.
import json, re, sys
ROOT = '/downloads/fluentme-a1'


def arr(path):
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


def named(path, name):
    s = open(path, encoding='utf-8').read()
    i = s.index('export const ' + name)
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


def said_forms(w):
    base = w.lower()
    out = {base, base + 's', base + 'es', base + 'ed', base + 'd', base + 'ing'}
    if base.endswith('y'):
        out |= {base[:-1] + 'ies', base[:-1] + 'ied'}
    if base.endswith('e'):
        out.add(base[:-1] + 'ing')
    return out


VOCAB = [w['en'] for w in arr(ROOT + '/src/data/b1u3.ts')]
DLG = named(ROOT + '/src/data/b1u3dialogues.ts', 'B1U3_DIALOGUES')

# a gerund after a verb or a preposition, or the infinitive with "to"
GERUND = re.compile(r"\b(enjoy|enjoys|mind|minds|suggest|suggests|dislike|dislikes|stop|stops|start|starts|finish|finishes|"
                    r"like|likes|hate|hates|keep|keeps|good at|interested in|about|of|in|for|before|after|without)\s+"
                    r"([a-z]+ing)\b", re.I)
INFIN = re.compile(r"\b(to\s+[a-z]+)\b", re.I)


def two_words_joined(line):
    low = line.lower()
    hits = []
    for w in VOCAB:
        for f in said_forms(w):
            m = re.search(r'\b' + re.escape(f) + r'\b', low)
            if m:
                hits.append((m.start(), w))
                break
    hits.sort()
    out = []
    for a, b in zip(hits, hits[1:]):
        if re.search(r'\band\b', low[a[0]:b[0]]):
            out.append((a[1], b[1]))
    return out


bad = 0
seen = {}
print('%-5s %-6s %-8s %-8s %s' % ('text', 'lines', 'gerund', 'infinitive', 'verdict'))
for d in DLG:
    lines = [l['en'] for l in d['lines']]
    g = sum(1 for l in lines if GERUND.search(l))
    t = sum(1 for l in lines if INFIN.search(l))
    flags = []
    if g == 0:
        flags.append('no gerund')
    if t == 0:
        flags.append('no infinitive')
    if g * 2 > len(lines):
        flags.append('gerund over half')
    if t * 2 > len(lines):
        flags.append('infinitive over half')
    print('%-5s %-6d %-8d %-8d %s' % (d['id'], len(lines), g, t, ', '.join(flags) or 'ok'))
    if flags:
        bad += 1
    for l in d['lines']:
        key = re.sub(r'[^a-z ]', '', l['en'].lower())
        if key in seen and seen[key] != d['id']:
            print('repeat across texts: %s / %s: %s' % (seen[key], d['id'], l['en']))
            bad += 1
        seen[key] = d['id']

print('\nlines seating two unit words with "and":')
seat = 0
for d in DLG:
    for l in d['lines']:
        for a, b in two_words_joined(l['en']):
            print('  %s %s  [%s + %s]' % (d['id'], l['en'], a, b))
            seat += 1
print('  none' if not seat else '  %d flagged' % seat)
if seat:
    bad += 1

print('\nlanguage:')
lang = 0
for d in DLG:
    for l in d['lines']:
        if re.search(r'[A-Za-z]', l['ar']):
            print('  %s Arabic line carries Latin letters: %s' % (d['id'], l['ar']))
            lang += 1
        if not re.search(r'[\u0600-\u06FF]', l['ar']):
            print('  %s Arabic line has no Arabic: %s' % (d['id'], l['ar']))
            lang += 1
        if not re.search(r'[A-Za-z]', l['en']):
            print('  %s English line has no English: %s' % (d['id'], l['en']))
            lang += 1
print('  ok' if not lang else '  %d flagged' % lang)
if lang:
    bad += 1

# prove the seating check can fail: a planted list must be caught
planted = 'They employ an engineer and a designer here.'
caught = bool(two_words_joined(planted))
print('\nplanted list caught: %s' % caught)
if not caught:
    bad += 1

print('\nPASS: spine, seating, repeats and language inside the rules.' if not bad else '\nFAIL: %d problem(s).' % bad)
sys.exit(1 if bad else 0)
