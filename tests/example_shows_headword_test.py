"""Every card's English example must use its own headword.

This is the check a count cannot make. B2U17's card 24 shipped an example that
never said "refugee": the sentence had been carried in from another card, every
count still passed, and only the pilot test caught it. So the rule is asserted
across every installed unit, not remembered per unit, and the control below proves
the rule can fail.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import bank_test as B  # noqa: E402  the one implementation of "the example shows it"

DATA = os.path.join(ROOT, 'src/data')

CONTROL = [
    ('refugee', 'The camp takes water from the same canal, and the canal has not grown', False),
    ('refugee', 'Every refugee draws from the same canal', True),
    ('carry out', 'The council carried out the inspection in three weeks', True),
    ('carry out', 'The council ran the inspection in three weeks', False),
    ('build up', 'The soil builds up moisture again', True),
    ('drought', 'The dry spell lasted two years', False),
    ('drought', 'The drought lasted two years', True),
]


def cards_of(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'=\s*(\[.*?\n\]);', s, re.S)
    return json.loads(m.group(1)) if m else []


def check():
    for word, sentence, expected in CONTROL:
        got = B.shows_en(sentence, word)
        assert got is expected, ('the rule cannot fail, so it proves nothing', word, sentence, got)
    print('Control: 7/7, including the sentence that shipped under the wrong card.')

    bad = []
    total = 0
    units = 0
    for path in sorted(glob.glob(os.path.join(DATA, 'b2u*.ts'))):
        if any(k in path for k in ('grammar', 'dialogues', 'exam')):
            continue
        cards = cards_of(path)
        if not cards:
            continue
        units += 1
        for c in cards:
            if not isinstance(c, dict) or 'en' not in c:
                continue
            total += 1
            if not B.shows_en(c.get('ex_en'), c['en']):
                bad.append((os.path.basename(path), c.get('id'), c['en'], c.get('ex_en')))
    for unit, cid, en, ex in bad:
        print('FAIL %s %s: %r does not show %r' % (unit, cid, ex, en))
    assert not bad, '%d card(s) with an example that never says its own word' % len(bad)
    print('Examples: %d cards across %d units, every example says its own headword or a '
          'documented inflection of it.' % (total, units))


if __name__ == '__main__':
    check()
