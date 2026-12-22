#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A listening item may only name someone the audio names, and must point at a voice that exists.

The fault this exists for: 60 of B2's 120 listening items referred to a person by
name, and no dialogue in the level ever says a speaker's name. The audio is the
line clips joined together, with no introduction and no title, and the scripts
carry the speaker only as A, B or C. So "why does Youssef say" asked the learner
about a person they had no way to find in what they heard.

Two rules, both from the third read:

  A listening prompt may not contain a personal name at all. An option or a reason
  may name someone only if that name is spoken in the item's own script.

  A speaker reference has to resolve against that script. "The man" needs B to
  have lines; "the woman" needs a woman with lines; "the first woman" and "the
  second woman" need both A and C, because those are the two voices recorded with
  a woman's voice (scripts/generate_dialogue_audio.py: A af_heart, B am_michael,
  C af_bella).

The names live in the list below. A unit that introduces a new character adds the
name here, and then the check applies to it - which is the point: the list is the
level's cast, not an exemption.

    python3 tests/listening_names_test.py
    python3 tests/listening_names_test.py --list
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

NAMES = set('''Adel Amal Amina Bassem Dalia Dina Fady Farida Hala Hana Hany Hassan
Hoda Huda Karim Loubna Magdy Mariam Mona Nabil Nadia Nour Omar Rami Rana Randa
Rania Salma Sameh Sami Samir Sherif Tamer Tarek Yara Yasmine Youssef'''.split())

REF = re.compile(r'\bthe (first |second )?(woman|man)\b', re.I)


def load(path, key):
    s = open(path, encoding='utf-8').read()
    i = s.find(key)
    if i < 0:
        return None
    j = min([x for x in (s.find('[', i), s.find('{', i)) if x >= 0])
    return json.JSONDecoder().raw_decode(s[j:])[0]


def main():
    listing = '--list' in sys.argv
    fails = []
    total = 0
    exams = dict(U.paths('exam'))
    dials = dict(U.paths('dialogues'))
    for unit_key in sorted(exams):
        unit = unit_key.upper()
        if unit_key not in dials:
            fails.append((unit, 'missing data'))
            continue
        exam = U.load(exams[unit_key])
        dlgs = U.load(dials[unit_key])
        for i, it in enumerate(exam, 1):
            if it.get('kind') != 'listen':
                continue
            total += 1
            d = dlgs[(it.get('listenIndex') or 1) - 1]
            said = ' '.join(l['en'] for l in d['lines'])
            who = set(l['who'] for l in d['lines'])
            women = len(who & {'A', 'C'})
            tag = '%s item %d' % (unit, i)

            for w in re.findall(r'\b[A-Z][a-z]{2,}\b', it['prompt']):
                if w in NAMES:
                    fails.append((tag, 'prompt names %s, and the audio names nobody' % w))
            for where in ('options', 'why'):
                text = ' '.join(it[where]) if where == 'options' else (it.get('why') or '')
                for w in re.findall(r'\b[A-Z][a-z]{2,}\b', text):
                    if w in NAMES and not re.search(r'\b%s\b' % w, said):
                        fails.append((tag, '%s names %s, which %s does not say'
                                      % (where, w, d['id'])))
            for m in REF.finditer(it['prompt']):
                order, kind = m.group(1), m.group(2).lower()
                ref = m.group(0)
                if kind == 'man':
                    if 'B' not in who:
                        fails.append((tag, '%r but %s has no man speaking' % (ref, d['id'])))
                elif order:
                    if women < 2:
                        fails.append((tag, '%r but %s has %d woman speaking'
                                      % (ref, d['id'], women)))
                elif women < 1:
                    fails.append((tag, '%r but %s has no woman speaking' % (ref, d['id'])))
            if listing:
                print('%s  %s  %s' % (tag, ''.join(sorted(who)), it['prompt']))
    if fails:
        print('listening_names_test: %d failure(s) over %d items' % (len(fails), total))
        for tag, why in fails[:40]:
            print('  %s: %s' % (tag, why))
        return 1
    print('listening_names_test: %d listening items, every reference resolves and no '
          'prompt names anyone' % total)
    return 0


if __name__ == '__main__':
    sys.exit(main())
