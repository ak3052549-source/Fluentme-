#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Print the sense lines that use a pronoun with no noun in the line to bind it.

Not a gate. Measured across 1393 sense lines: 14 hits, about 8 of them real. The
real ones lean on the card above ("to speak for them", "the state of not having it");
the ordinary ones use a generic it that binds to nothing ("not working as it should").
No rule tried so far separates the two, so this prints the list and a reader decides.

    python3 scripts/sense_pronoun_sweep.py
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

FUNC = set('''a an the to of in on for with at by from when where who which that and or but as if not no very more less
someone something anyone anything everyone everything people person way state fact process condition feeling act thing time place part
quality situation event amount kind sort one ones you your we our they them their it its he she his her him i me my this these those
there here is are was were be been being do does did done have has had can could may might must should would will shall
about into over under between before after during without within across through against than then so such own same other another
'''.split())
PRON = set('it them they him her his hers its their theirs'.split())
VERB = set('''speak come go make take give get put keep hold bring carry say tell see look use need want know think find show leave run
walk sit stand work live play pay buy sell send build break fix cut open close start stop help ask answer allow cause change choose
decide expect follow happen include mean meet move offer plan provide reach receive remember report require return seem serve set
share sound spend stay try turn understand visit wait watch write climb fill protect pull push read hear feel become begin
'''.split())


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def main():
    rows = []
    for n in range(1, 41):
        for card in payload(os.path.join(DATA, 'b2u%d.ts' % n)):
            sense = (card['sense'] or '')
            hw = (card['en'] or '').lower()
            toks = re.findall(r"[a-z']+", sense.lower())
            if not [t for t in toks if t in PRON]:
                continue

            def nounish(t):
                if t in FUNC or t in PRON or t == hw or t in VERB:
                    return False
                return not re.search(r'(ing|ed)$', t)

            if not any(nounish(t) for t in toks):
                rows.append((card['unit'], card['id'], card['en'], sense))
    for unit, cid, en, sense in rows:
        print('%s %s %s: %s' % (unit, cid, en, sense))
    print('sense_pronoun_sweep: %d line(s) to read' % len(rows))
    return 0


if __name__ == '__main__':
    sys.exit(main())
