# -*- coding: utf-8 -*-
"""Rules that hold the word bank together.

Run: python3 tests/id_test.py      exit 1 when a rule breaks.

An id is permanent: saved review progress on a learner's device is keyed by it,
and so is every drawing. A headword appears once. A unit's sections cover each
of its words exactly once. Any of these broken silently would show up later as
a lost drawing or a lost review card, so they are checked before every build.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

def load_array(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    j = s.rindex(']')
    return json.loads(s[i:j + 1])

def load_core():
    s = open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])

def load_alias():
    s = open(os.path.join(DATA, 'index.ts'), encoding='utf-8').read()
    i = s.index('ALIAS: Record<string, string> = {') 
    i = s.index('{', i)
    j = s.index('};', i)
    return json.loads(s[i:j + 1])

fails = []

core = load_core()
units = {u['id']: u for u in core['units']}
words = []
for uid in sorted(units):
    for w in load_array(os.path.join(DATA, uid.lower() + '.ts')):
        words.append(w)
        if w.get('unit') != uid:
            fails.append('%s sits in %s but says unit %s' % (w['id'], uid, w.get('unit')))
        if not re.match(r'^U\d+-\d+$', w['id']):
            fails.append('id does not follow U<n>-<k>: %r' % (w['id'],))

# words on the topic shelf carry T<topic>-<k> and name their topic
topics = {t['id']: t for t in core.get('topics', [])}
for w in load_array(os.path.join(DATA, 'topics.ts')):
    words.append(w)
    if w.get('unit') is not None:
        fails.append('%s is on the topic shelf but still names unit %s' % (w['id'], w.get('unit')))
    if not re.match(r'^T\d+-\d+$', w['id']):
        fails.append('topic id does not follow T<n>-<k>: %r' % (w['id'],))
    tid = w.get('topic')
    if tid not in topics:
        fails.append('%s names a topic that does not exist: %s' % (w['id'], tid))
    elif w['id'] not in (topics[tid].get('vocab_ids') or []):
        fails.append('%s is not listed in %s' % (w['id'], tid))

ids = [w['id'] for w in words]
for dup in sorted({i for i in ids if ids.count(i) > 1}):
    fails.append('id used twice: %s' % dup)

heads = {}
for w in words:
    k = w['en'].strip().lower()
    if k in heads:
        fails.append('headword twice: %r (%s and %s)' % (w['en'], heads[k], w['id']))
    heads[k] = w['id']

for u in core['units']:
    covered = []
    for sec in u.get('sections', []):
        if not sec.get('title_ar'):
            fails.append('%s has a section without a name' % sec.get('id'))
        for vid in sec['vocab_ids']:
            if vid not in ids:
                fails.append('%s names a word that is not in the bank: %s' % (sec['id'], vid))
            covered.append(vid)
    mine = [w['id'] for w in words if w.get('unit') == u['id']]
    for vid in mine:
        if vid not in covered:
            fails.append('%s is in %s but in no section' % (vid, u['id']))
    for vid in covered:
        if covered.count(vid) > 1:
            fails.append('%s sits in two sections of %s' % (vid, u['id']))

alias = load_alias()
for old, new in alias.items():
    if new not in ids:
        fails.append('alias %s points at %s, which is not in the bank' % (old, new))
    if old in ids:
        fails.append('alias %s is still a live id, so the alias is dead weight' % old)

# Drawings live in one object literal. An entry pasted after its closing brace
# is a syntax error the app never loads, and the data checks above cannot see
# it, so the shape of the drawing file is checked here too.
art_src = open(os.path.join(ROOT, 'src', 'art.tsx'), encoding='utf-8').read()
art_open = art_src.index('const ART: Record<string, string> = {')
art_close = art_src.index('\n};', art_open)
art_keys = set(re.findall(r"^    '([A-Za-z0-9-]+)':", art_src[art_open:art_close], re.M))
rest = art_src[art_close:art_src.index('export const TEXT_ONLY')]
stray = re.findall(r"^    '([A-Za-z0-9-]+)':", rest, re.M)
if stray:
    fails.append('drawings outside the ART object: %s' % ', '.join(stray))
if not art_keys:
    fails.append('no drawings found inside the ART object')
for k in sorted(art_keys):
    if k not in ids:
        fails.append('drawing %s has no word in the bank' % k)

# Two more identity faults, both of which teach a word twice or leave a lesson
# pointing at nothing:
#   a headword the bank holds twice, so a unit teaches a word the learner has
#   already met and the second copy is invisible in the app (the bank keeps one);
#   a unit that names a word id the bank does not hold, which used to reach the
#   exercise builder as undefined and throw in front of the learner.
ids = {w['id'] for w in words}
by_head = {}
for w in words:
    by_head.setdefault(str(w.get('en') or '').strip().lower(), []).append(w)
twice = {k: v for k, v in by_head.items() if len(v) > 1}
for k, v in sorted(twice.items()):
    fails.append('headword taught twice: %s (%s)' % (k, ', '.join(x['id'] for x in v)))
named = 0
for u in core['units']:
    for wid in (u.get('vocab_ids') or []):
        named += 1
        if wid not in ids and wid not in alias:
            fails.append('%s names %s, which the bank does not hold' % (u['id'], wid))
    for sec in (u.get('sections') or []):
        for wid in (sec.get('vocab_ids') or []):
            if wid not in ids and wid not in alias:
                fails.append('%s names %s, which the bank does not hold' % (sec['id'], wid))
print('unit word ids named: %d, headwords held twice: %d' % (named, len(twice)))

print('drawings: %d' % len(art_keys))

counts = core.get('counts', {})
if counts.get('vocab') != len(words):
    fails.append('counts.vocab says %s, the bank holds %s' % (counts.get('vocab'), len(words)))

print('words: %d   units: %d   sections: %d   topics: %d   aliases: %d'
      % (len(words), len(units), sum(len(u.get('sections', [])) for u in core['units']),
         len(topics), len(alias)))
for f in fails:
    print('FAIL', f)
print('id failures:', len(fails))
sys.exit(1 if fails else 0)
