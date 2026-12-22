#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A sentence that appears on a card and in a dialogue says one thing in Arabic.

The case that produced this test: b2u39 card 14 read "فيصمت الغرفة" while the same
sentence, word for word, in D210.16 had already been corrected to "فتصمت الغرفة".
The read had fixed the copy in front of it and left the other one live. A learner
meets both.

So: for every card whose English example is also a line in the same unit's
dialogue, the Arabic must match too, compared on the spoken form so punctuation
and case cannot make a false alarm.
"""
import io
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), 'scripts'))

import unit_audio_key as K  # noqa: E402
import unit_files as U  # noqa: E402

DATA = os.path.join(os.path.dirname(HERE), 'src', 'data')


def load(path):
    text = io.open(path, encoding='utf-8').read()
    text = '\n'.join(l for l in text.split('\n') if not l.strip().startswith('//'))
    return json.loads(text[text.index('['):text.index('\n];') + 2])


def main():
    pairs, bad, skipped = 0, [], []
    dials = dict(U.paths('dialogues'))
    for unit, cards_path in U.paths('card'):
        if unit not in dials:
            skipped.append(unit)
            continue
        dial_path = dials[unit]
        lines = {}
        for d in U.load(dial_path):
            for i, line in enumerate(d.get('lines', []), 1):
                lines.setdefault(K.spoken(line.get('en', '')), []).append(
                    ('%s.%d' % (d.get('id'), i), line.get('ar', '')))
        for i, card in enumerate(U.load(cards_path), 1):
            key = K.spoken(card.get('ex_en', ''))
            for loc, ar in lines.get(key, []):
                pairs += 1
                if K.spoken(ar) != K.spoken(card.get('ex_ar', '')):
                    bad.append('%s card %d (%s) and %s say the same English in different Arabic'
                               % (unit, i, card.get('en'), loc))
    for row in bad:
        print('FAIL ' + row)
    if skipped:
        print('card_line_arabic_test: %d unit(s) not read, no cards or no dialogue script: %s'
              % (len(skipped), ', '.join(skipped)))
    print('card_line_arabic_test: %d unit(s) read, %d shared sentence(s), %d disagree'
          % (len(U.paths('card')) - len(skipped), pairs, len(bad)))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
