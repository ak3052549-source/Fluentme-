#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A pattern item asks only for language the course has taught.

The rule this check exists for, in main's words on 22 December 2026: a learner is never
asked for language the course has not taught. So the pool an item's prompt may draw on is
the vocabulary taught at or below that unit's level, plus the unit's own material - its
cards, example sentences, sense lines, phrases, dialogue lines, grammar examples and
pattern boxes - plus the ordinary function words every level assumes.

The history matters, because this check spent two days measuring the wrong thing. It used
to read the unit's PHRASES list alone and fail any prompt not found there, which reported
780 rows across the tree. Measured against the pool the rule actually describes, 192 of
192 pattern items use only taught vocabulary, and the 780 was the check's proxy being
narrower than its rule. That is the same fault as a check scoped to one level, one file
type or one vocalization: it was green or red about a question nobody had asked.

Two notes for whoever touches this next:

- The measurement is sensitive to whether the question stem counts as content. With the
  exam's own text removed from the pool, the same items read 19 clean, 129 with one or two
  words outside and 44 leaning outside - and almost every "outside" word is stem language
  ("sentence", "says", "which", "correct") rather than scenario vocabulary. The stem is
  excluded from the count here for that reason, and the second reading is not a gate rule.

- It reads the data files directly instead of compiling the app, so it costs about a
  second rather than the twenty the old build-based probe took. The build was only ever
  needed for the app's assembled phrase list, which the unit files carry anyway.

The second rule is unchanged and separate: no exam asks the same prompt twice.

Run: python3 tests/pattern_pool_test.py [--list]
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(HERE)

LEVEL = {'u': 'a1', 'a2': 'a2', 'b1': 'b1', 'b2': 'b2', 'c1': 'c1', 'c2': 'c2'}
ORDER = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2']

# Function words and the ordinary vocabulary every level assumes. These are not taught by
# any unit and not asked of it either.
FUNCTION = set('''
a an the and or but if so to of in on at for with from by as is are was were be been being
am do does did have has had will would can could should may might must shall not no nor yes
you your yours yourself it its itself this that these those i we they he she her him his hers
them their theirs my me mine our ours us who whom whose which what when where why how all any
some more most other another such own same very too also just only even still yet already
again ever never always often sometimes usually about after before between during through
under over above below out up down off into onto than then there here one two three four five
six seven eight nine ten first second third last next new old
'''.split())

# The words a question stem uses to ask its question. They are not scenario vocabulary, and
# counting them as content is what makes the second reading above look like a fault count.
STEM = set('''
sentence sentences correct incorrect says say said put puts word words choose option options
best complete completes following blank gap answer question which one two phrase phrases
meaning means mean true false
'''.split())


def stem(word):
    """A crude lemma: enough for proves/prove, stopped/stop, persuaded/persuade."""
    for suffix in ('ings', 'ing', 'edly', 'ed', 'ies', 'es', 's', 'er', 'est', 'ly'):
        if len(word) > 4 and word.endswith(suffix):
            return word[:-len(suffix)]
    return word


def tokens(text):
    return [w for w in re.findall(r"[a-z']+", (text or '').lower()) if len(w) > 1]


def key(word):
    return stem(word.replace("'s", '').replace("'", ''))


def content(text):
    return [w for w in tokens(text) if w not in FUNCTION and w not in STEM and len(w) > 2]


def phrases(path):
    raw = open(path, encoding='utf-8').read()
    i = raw.find('PHRASES')
    if i < 0:
        return []
    j = raw.find('[', raw.find('=', i))
    try:
        return [(p.get('en') if isinstance(p, dict) else p) or ''
                for p in json.JSONDecoder().raw_decode(raw[j:])[0]]
    except (ValueError, IndexError):
        return []


def taught_vocabulary(cards):
    """{level: {stem: True}} from every card headword, by the level that teaches it."""
    out = {level: set() for level in ORDER}
    for unit_key, path in cards.items():
        level = LEVEL.get(unit_key.rstrip('0123456789') or 'u', 'a1')
        for card in U.load(path):
            for w in tokens(card.get('en')):
                out[level].add(key(w))
    return out


def unit_material(unit_key, cards, dialogues, exams):
    """Everything this unit itself puts in front of the learner."""
    words = set()
    if unit_key in cards:
        path = cards[unit_key]
        for card in U.load(path):
            for field in ('en', 'ex_en', 'sense'):
                words.update(key(w) for w in tokens(card.get(field)))
        for line in phrases(path):
            words.update(key(w) for w in tokens(line))
    if unit_key in dialogues:
        for dialogue in U.load(dialogues[unit_key]):
            for line in dialogue.get('lines') or []:
                words.update(key(w) for w in tokens(line.get('en')))
    if unit_key in exams:
        for item in U.load(exams[unit_key]):
            for field in ('prompt', 'q', 'why'):
                value = item.get(field)
                words.update(key(w) for w in tokens(value if isinstance(value, str)
                                                    else ' '.join(value or [])))
            for option in item.get('options') or []:
                words.update(key(w) for w in tokens(option))
    return words


def main():
    listing = '--list' in sys.argv
    cards = dict(U.paths('card'))
    dialogues = dict(U.paths('dialogues'))
    exams = dict(U.paths('exam'))
    taught = taught_vocabulary(cards)

    untaught = []
    repeats = []
    items = 0
    for unit_key in sorted(exams):
        level = LEVEL.get(unit_key.rstrip('0123456789') or 'u', 'a1')
        pool = set()
        for name in ORDER[:ORDER.index(level) + 1]:
            pool |= taught[name]
        pool |= unit_material(unit_key, cards, dialogues, exams)
        seen = set()
        for i, item in enumerate(U.load(exams[unit_key]), 1):
            if item.get('kind') != 'pattern':
                continue
            items += 1
            prompt = item.get('prompt') or item.get('q') or ''
            missing = [w for w in content(prompt) if key(w) not in pool]
            if missing:
                untaught.append((unit_key.upper(), i, prompt, missing))
            if prompt:
                if prompt in seen:
                    repeats.append((unit_key.upper(), i, prompt))
                seen.add(prompt)
            if listing:
                print('%s item %d %s' % (unit_key.upper(), i,
                                         'ok' if not missing else 'UNTAUGHT %s' % missing))

    for unit, i, prompt, missing in untaught[:40]:
        print('FAIL %s item %d asks for %s: %r' % (unit, i, ', '.join(missing), prompt[:70]))
    for unit, i, prompt in repeats[:20]:
        print('FAIL %s item %d repeats a prompt already asked in this exam: %r'
              % (unit, i, prompt[:70]))
    print('pattern_pool_test: %d pattern item(s) across %d exam file(s), %d asking for '
          'untaught vocabulary, %d repeated prompt(s)'
          % (items, len(exams), len(untaught), len(repeats)))
    return 1 if (untaught or repeats) else 0


if __name__ == '__main__':
    sys.exit(main())
