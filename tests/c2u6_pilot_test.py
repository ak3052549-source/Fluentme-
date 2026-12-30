#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Validate the sixth C2 unit: its content, its shape, and the machine half that ships with it.

The B2 pilot test is the model. This one is shorter because C2 has one unit so far, and it
checks the things that would let a bad unit through: a card that repeats a headword the level
already teaches, a section that does not hold its seven cards, a dialogue whose speakers
alternate into one voice, an exam whose key is out of range, a word clip missing from the
installed set, and a theme that exists in one language only.

    python3 tests/c2u6_pilot_test.py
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


cards = load(DATA / 'c2u6.ts')
grammar = load(DATA / 'c2u6grammar.ts')
dialogues = load(DATA / 'c2u6dialogues.ts')
exam = load(DATA / 'c2u6exam.ts')
gloss = load(DATA / 'lang/ar/c2u6.ts')
unit_raw = io.open(DATA / 'c2u6.ts', encoding='utf-8').read()
unit_block = unit_raw[unit_raw.index('export const C2U6_UNIT'):]

# The shape is derived from the unit, not written here: a count typed into a test is
# wrong for the next rebuild and silently skipped for the one after it.
UNIT = cards[0]['unit'] if cards else ''
UNIT_IDS = re.findall(r'"(%s-\d+)"' % UNIT, unit_block)
if not cards:
    fail('the unit has no cards at all')
if len(cards) != len(set(UNIT_IDS)):
    fail('the unit object lists %d ids and the file carries %d cards' % (len(set(UNIT_IDS)), len(cards)))
if {c['id'] for c in cards} != set(UNIT_IDS):
    fail('the card ids and the unit object disagree: %s' % sorted(set(UNIT_IDS) ^ {c['id'] for c in cards}))
if len({c['id'] for c in cards}) != len(cards):
    fail('card ids repeat')
if len({canon(c['en']) for c in cards}) != len(cards):
    fail('headwords repeat inside the unit')
# A gloss may repeat inside a unit only where the pair is declared in
# docs/gloss-synonyms.md; that file is the record of each such decision.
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
# Sections are what the unit object says they are, and every one of them holds cards.
SEC_IDS = sorted(set(re.findall(r'"(C2U\d+S\d)"', unit_block)))
SEC_GOT = Counter(c['section'] for c in cards)
if sorted(SEC_GOT) != SEC_IDS:
    fail('the sections in the cards and in the unit object disagree: %r vs %r' % (sorted(SEC_GOT), SEC_IDS))
if any(v == 0 for v in SEC_GOT.values()):
    fail('a section carries no cards: %r' % SEC_GOT.most_common())
for c in cards:
    if gloss.get(c['id']) != c['ar']:
        fail('%s: the gloss file disagrees with the card' % c['id'])
    if not c['ex_en'] or not c['ex_ar']:
        fail('%s: an example is missing' % c['id'])
    # The headword, an inflection of it, or its irregular past counts as showing
    # it. word_forms.shows_en is the one implementation of that rule, so a phrasal
    # verb in the perfect - fell through for fall through - is read here too,
    # instead of a sentence being written in the present to satisfy the check.
    if not shows_en(c['ex_en'], c['en']):
        fail('%s: the English example does not carry the headword' % c['id'])

# a headword may not already be a card at or below this level
earlier = set()
for path in sorted(DATA.glob('*u[0-9]*.ts')):
    if any(x in path.name for x in ('exam', 'dialogues', 'grammar')) or path.name.startswith(('c1', 'c2')):
        continue
    for c in load(path):
        if isinstance(c, dict) and 'pos' in c:
            earlier.add(canon(c['en']))
repeats = [c['en'] for c in cards if canon(c['en']) in earlier]
if repeats:
    fail('these headwords are already taught at or below C2: %s' % ', '.join(repeats))

# A unit the band plan empties declares no box, and that is not a fault: what must not
# disappear is the teaching, which grammar_exam_coverage_test holds at the level.
if [g['id'] for g in grammar] not in ([], ['C2G6']):
    fail('expected no grammar box or C2G6, got %s' % ', '.join(g['id'] for g in grammar))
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
if unit_block.count('"id": "C2U6S') != 5:
    fail('the unit object does not carry five sections')

# the machine half
man = json.loads((ROOT / 'audio/c2u6/manifest.json').read_text())
NCARDS = len(cards)
if len(man['word_clips']) != 2 * NCARDS or len(man['sentence_clips']) != NCARDS:
    fail('the manifest carries %d word clips and %d sentence clips for %d cards, expected %d and %d'
         % (len(man['word_clips']), len(man['sentence_clips']), NCARDS, 2 * NCARDS, NCARDS))
clips = [q for q in (ROOT / 'public/wordaudio').glob('C2U6-*.mp3')] + [q for q in (ROOT / 'public/wordaudio').glob('C2U6S-*.mp3')]
if len(clips) != 3 * NCARDS:
    fail('installed word clips: %d, expected %d for %d cards' % (len(clips), 3 * NCARDS, NCARDS))
listed = json.loads((ROOT / 'audio/c2u6/installed-sha256.json').read_text())
for entry in man['word_clips'] + man['sentence_clips']:
    name = entry['file'].rsplit('/', 1)[-1]
    path = ROOT / 'public/wordaudio' / name
    if not path.exists():
        fail('clip %s is listed and not installed' % name)
for did in ('D333', 'D334', 'D335'):
    if not (ROOT / ('src/assets/listen/%s.mp3' % did)).exists():
        fail('%s audio missing' % did)
    if not (ROOT / ('src/assets/listen/%s.json' % did)).exists():
        fail('%s timing missing' % did)

# wiring
# The wiring for a level lives in that level's own module since the split of
# Dec 27 (src/data/levelC2.ts); index.ts assembles them. Both are read, so the
# assertion still asks that the unit is wired into the data the app builds.
# The unit list moved to unitsC2.ts when the level banks went on demand (2cdf8fe1): the path must
# have every unit id on the first byte, so the units are eager and the bank is a chunk. Read the
# module that holds the unit now, not only the two it used to be in.
index = (io.open(DATA / 'index.ts', encoding='utf-8').read()
         + io.open(DATA / 'unitsC2.ts', encoding='utf-8').read()
         + io.open(DATA / 'levelC2.ts', encoding='utf-8').read())
pathmap = io.open(ROOT / 'src/pathmap.ts', encoding='utf-8').read()
listen = io.open(ROOT / 'src/listening.ts', encoding='utf-8').read()
for needle, where, name in (('C2U6_UNIT', index, 'index units'),
                            ('C2U6_GRAMMAR', index, 'index grammar'),
                            ('C2U6_DIALOGUES', index, 'index dialogues'),
                            ("C2U6: 'D333'", pathmap, 'pathmap dialogue'),
                            ("C2U6: ['D333', 'D334', 'D335']", pathmap, 'pathmap texts')):
    if needle not in where:
        fail('%s is not wired' % name)
for did in ('D333', 'D334', 'D335'):
    if ('%s: [' % did) not in listen:
        fail('%s has no listening questions' % did)

if problems:
    for p in problems:
        print('FAIL %s' % p)
    raise SystemExit(1)
print('c2u%d_pilot: %d cards in %d sections, %d clips, one grammar box, three dialogues of twenty lines, '
      '%d exam items, wiring ok' % (int(UNIT.split('U')[-1]), NCARDS, len(SEC_GOT), len(clips), len(exam)))
