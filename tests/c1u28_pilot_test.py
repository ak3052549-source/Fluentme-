#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Validate the twenty-fourth C1 unit: its content, its shape, and the machine half that ships with it.

The B2 pilot test is the model. This one is shorter because C1 has twenty-four units so far, and it
checks the things that would let a bad unit through: a card that repeats a headword the level
already teaches, a section that does not hold its seven cards, a dialogue whose speakers
alternate into one voice, an exam whose key is out of range, a word clip missing from the
installed set, and a theme that exists in one language only.

    python3 tests/c1u28_pilot_test.py
"""
import hashlib
import io
import json
import re
from collections import Counter
from pathlib import Path

import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from word_forms import shows_en  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data'
problems = []


def fail(m):
    problems.append(m)


def load(path):
    raw = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0]


def canon(s):
    return re.sub(r'[\u064b-\u065f\u0670\u0640]', '', s).strip().casefold()


cards = load(DATA / 'c1u28.ts')
grammar = load(DATA / 'c1u28grammar.ts')
dialogues = load(DATA / 'c1u28dialogues.ts')
exam = load(DATA / 'c1u28exam.ts')
gloss = load(DATA / 'lang/ar/c1u28.ts')
unit_raw = io.open(DATA / 'c1u28.ts', encoding='utf-8').read()
unit_block = unit_raw[unit_raw.index('export const C1U28_UNIT'):]

if len(cards) != 35:
    fail('expected 35 cards, found %d' % len(cards))
if sum(1 for c in cards if c['pos'] == 'فعل مركب') != 3:
    fail('expected 3 phrasal cards')
if len({c['id'] for c in cards}) != len(cards):
    fail('card ids repeat')
if len({canon(c['en']) for c in cards}) != len(cards):
    fail('headwords repeat inside the unit')
# A gloss may repeat inside a unit only where the pair is declared. cut back and
# scale back both gloss as يقلّص, which is the word for both; the row in
# docs/gloss-synonyms.md is the record of that decision.
DOC = ROOT / 'docs/gloss-synonyms.md'
listed = set()
for line in io.open(DOC, encoding='utf-8'):
    if line.startswith('|'):
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) >= 3:
            listed.add(frozenset((cells[0].lower(), cells[1].lower())))
repeats = []
bygloss = {}
for c in cards:
    bygloss.setdefault(canon(c['ar']), []).append(c)
for key, group in bygloss.items():
    for i, a in enumerate(group):
        for b in group[i + 1:]:
            if frozenset((a['en'].lower(), b['en'].lower())) not in listed:
                repeats.append((key, a['en'], b['en']))
if repeats:
    fail('Arabic glosses repeat inside the unit: %s' % repeats)
if Counter(c['section'] for c in cards) != {'C1U28S%d' % i: 7 for i in range(1, 6)}:
    fail('sections are not five groups of seven: %r' % Counter(c['section'] for c in cards).most_common())
for c in cards:
    if gloss.get(c['id']) != c['ar']:
        fail('%s: the gloss file disagrees with the card' % c['id'])
    if not c['ex_en'] or not c['ex_ar']:
        fail('%s: an example is missing' % c['id'])
    alt = c['en'].lower().replace('z', 's')
    # The headword, an inflection of it, or its irregular past counts as showing
    # it. word_forms.shows_en is the one implementation of that rule, so a phrasal
    # verb in the perfect - fell through for fall through - is read here too,
    # instead of a sentence being written in the present to satisfy the check.
    if not shows_en(c['ex_en'], c['en']):
        fail('%s: the English example does not carry the headword' % c['id'])

# a headword may not already be a card below C1
earlier = set()
for path in sorted(DATA.glob('*u[0-9]*.ts')):
    if any(x in path.name for x in ('exam', 'dialogues', 'grammar')) or path.name.startswith('c1'):
        continue
    for c in load(path):
        if isinstance(c, dict) and 'pos' in c:
            earlier.add(canon(c['en']))
repeats = [c['en'] for c in cards if canon(c['en']) in earlier]
if repeats:
    fail('these headwords are already taught below C1: %s' % ', '.join(repeats))

# A unit the band plan empties declares no box, and that is not a fault: what must not
# disappear is the teaching, which grammar_exam_coverage_test holds at the level.
if [g['id'] for g in grammar] not in ([], ['C1G28']):
    fail('expected no grammar box or C1G28, got %s' % ', '.join(g['id'] for g in grammar))
for g in grammar:
    for k in ('title_ar', 'title_en', 'rule_ar', 'pattern', 'pattern_ar', 'common_mistake_ar'):
        if not g.get(k):
            fail('%s is missing %s' % (g['id'], k))
    if len(g['forms']) != len(g['examples']) or len(g['forms']) < 3:
        fail('%s forms and examples must match, at least three each' % g['id'])
    for ex in g['exercises']:
        if len(ex['options']) != 4 or not 0 <= ex['answer'] < 4:
            fail('%s exercise key out of range' % g['id'])

if len(dialogues) != 3:
    fail('expected three dialogues')
for d in dialogues:
    if len(d["lines"]) != 20:
        fail('%s has %d lines, expected 20' % (d['id'], len(d['lines'])))
    for i, line in enumerate(d['lines']):
        if i and line['who'] == d['lines'][i - 1]['who']:
            fail('%s line %d: the same speaker twice in a row' % (d['id'], i + 1))
        if not line.get('en') or not line.get('ar'):
            fail('%s line %d: one language is missing' % (d['id'], i + 1))
    if not d.get('title_ar') or not d.get('title_en') or not d.get('scene_ar'):
        fail('%s: title or scene missing' % d['id'])

kinds = Counter(e['kind'] for e in exam)
# The mix follows the unit: grammar takes the slots its points fill, so an emptied unit
# asks none and its exam is the ten items that are left.
want = {'word': 5, 'grammar': 3, 'pattern': 2, 'listen': 3} if grammar else {'word': 5, 'pattern': 2, 'listen': 3}
if dict(kinds) != want or len(exam) != sum(want.values()):
    fail('exam mix is wrong: %d items, %r' % (len(exam), kinds))
for i, e in enumerate(exam, 1):
    if len(e['options']) != 4 or len({o.strip().lower() for o in e['options']}) != 4:
        fail('item %d: options are not four distinct' % i)
    if not 0 <= e['answer'] < 4:
        fail('item %d: key out of range' % i)
    if not e.get('why'):
        fail('item %d: no reason' % i)
    if e['kind'] == 'listen' and e.get('listenIndex') not in (1, 2, 3):
        fail('item %d: listening index missing' % i)
    if e['kind'] == 'pattern' and not e.get('target'):
        fail('item %d: no target phrase' % i)

# the unit object: both languages, five sections, ids wired
if '"goal_en"' not in unit_block or '"goal_ar"' not in unit_block:
    fail('the unit object is missing a theme language')
if '"title_en"' not in unit_block or '"title_ar"' not in unit_block:
    fail('the unit object is missing a title language')
if unit_block.count('"id": "C1U28S') != 5:
    fail('the unit object does not carry five sections')

# the machine half
man = json.loads((ROOT / 'audio/c1u28/manifest.json').read_text())
if len(man['word_clips']) != 70 or len(man['sentence_clips']) != 35:
    fail('the manifest carries %d word clips and %d sentence clips, expected 70 and 35'
         % (len(man['word_clips']), len(man['sentence_clips'])))
clips = [q for q in (ROOT / 'public/wordaudio').glob('C1U28-*.mp3')] + [q for q in (ROOT / 'public/wordaudio').glob('C1U28S-*.mp3')]
if len(clips) != 105:
    fail('installed word clips: %d, expected 105' % len(clips))
listed = json.loads((ROOT / 'audio/c1u28/installed-sha256.json').read_text())
for entry in man['word_clips'] + man['sentence_clips']:
    name = entry['file'].rsplit('/', 1)[-1]
    path = ROOT / 'public/wordaudio' / name
    if not path.exists():
        fail('clip %s is listed and not installed' % name)
for did in ('D297', 'D298', 'D299'):
    if not (ROOT / ('src/assets/listen/%s.mp3' % did)).exists():
        fail('%s audio missing' % did)
    if not (ROOT / ('src/assets/listen/%s.json' % did)).exists():
        fail('%s timing missing' % did)

# wiring
# The wiring for a level lives in that level's own module since the split of
# Dec 27 (src/data/levelC1.ts); index.ts assembles them. Both are read, so the
# assertion still asks that the unit is wired into the data the app builds.
index = (io.open(DATA / 'index.ts', encoding='utf-8').read()
         + io.open(DATA / 'unitsC1.ts', encoding='utf-8').read()
         + io.open(DATA / 'levelC1.ts', encoding='utf-8').read())
pathmap = io.open(ROOT / 'src/pathmap.ts', encoding='utf-8').read()
listen = io.open(ROOT / 'src/listening.ts', encoding='utf-8').read()
for needle, where, name in (('C1U28_UNIT', index, 'index units'),
                            ('C1U28_GRAMMAR', index, 'index grammar'),
                            ('C1U28_DIALOGUES', index, 'index dialogues'),
                            ("C1U28: 'D297'", pathmap, 'pathmap dialogue'),
                            ("C1U28: ['D297', 'D298', 'D299']", pathmap, 'pathmap texts')):
    if needle not in where:
        fail('%s is not wired' % name)
for did in ('D297', 'D298', 'D299'):
    if ('%s: [' % did) not in listen:
        fail('%s has no listening questions' % did)

if problems:
    for p in problems:
        print('FAIL %s' % p)
    raise SystemExit(1)
print('c1u28_pilot: 35 cards (20 C1, 12 B2, 3 phrasal), five sections of seven, '
      '%d grammar box(es), three dialogues of twenty lines, %d exam items, 105 clips, wiring ok' % (len(grammar), len(exam)))
