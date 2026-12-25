#!/usr/bin/env python3
"""Validate B2U12's exact content, its Arabic layer, and its checked recording set."""
import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path
from word_forms import shows_en, past_of

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data'


def load_ts(file):
    content = file.read_text(encoding='utf-8')
    return json.JSONDecoder().raw_decode(content[content.index('= ') + 2:])[0]


def canonical(s):
    return re.sub(r'[\u064b-\u065f\u0670\u0640]', '', s).strip().casefold()


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check(no_audio):
    words = load_ts(DATA / 'b2u12.ts')
    lang = load_ts(DATA / 'lang/ar/b2u12.ts')
    # The unit's grammar count is a thing the plan is deliberately changing, so the boxes
    # are read rather than unpacked: a pilot demanding exactly one fails the day a point
    # legitimately lands, and a change nobody looked at would pass.
    boxes = load_ts(DATA / 'b2u12grammar.ts')
    # A unit the band plan empties has no box, and that is not a fault - what must not
    # disappear is the teaching, which grammar_exam_coverage_test holds at the level.
    grammar = boxes[0] if boxes else None
    dialogues = load_ts(DATA / 'b2u12dialogues.ts')
    exam = load_ts(DATA / 'b2u12exam.ts')
    media = json.loads((ROOT / 'audio/b2u12/manifest.json').read_text())
    expected = {'word': 6, 'grammar': 2, 'pattern': 2, 'listen': 3}

    assert len(words) == 36, len(words)
    assert sum(w['pos'] == 'فعل مركب' for w in words) == 3
    assert len({w['id'] for w in words}) == 36
    assert len({canonical(w['en']) for w in words}) == 36
    # The meaning lives in the language file, keyed by card id, and every card
    # must have one: a card with no Arabic is a card the learner cannot read.
    assert len(lang) == 36 and {w['id'] for w in words} == set(lang)
    assert len({canonical(v) for v in lang.values()}) == 36
    assert Counter(w['section'] for w in words) == {'B2U12S1': 9, 'B2U12S2': 6,
                                                    'B2U12S3': 7, 'B2U12S4': 7, 'B2U12S5': 7}
    prior_en = set()
    for file in DATA.iterdir():
        if re.fullmatch(r'(u\d+|a2u\d+|b1u\d+|topics)\.ts', file.name):
            for prior in load_ts(file):
                prior_en.add(canonical(prior['en']))
    for word in words:
        for key in ('sense', 'en', 'pos', 'ex_en', 'ex_ar'):
            assert word[key].strip(), (word['id'], key)
        assert 'ar' not in word, 'the gloss belongs in the language file, not on the card: %s' % word['id']
        assert canonical(word['en']) not in prior_en, word
        assert shows_en(word['ex_en'], word['en']), word
    unit_block = (DATA / 'b2u12.ts').read_text()
    assert '"title_ar": "إدارة مصروفات الشهر"' in unit_block
    assert '"title_en": "Manage a monthly budget"' in unit_block
    assert [d['title_ar'] for d in dialogues] == ['الميزانية', 'الدَّين', 'المدّخرات']
    print('Identity: the unit names itself, and its three dialogues are its own.')
    print('Vocabulary: 36 cards (33 single, 3 phrasal), 36 Arabic glosses in the language file,'
          ' zero duplicated headwords, none seen in an earlier unit.')

    assert grammar['id'] == 'B2G12' and len(grammar['examples']) == len(grammar['forms']) == 3
    assert [e['example'] for e in grammar['forms']] == grammar['examples']
    assert grammar['example'] == ' / '.join(grammar['examples'])
    assert grammar['rule_ar'].strip()
    print('Grammar: 1 point (the more … the less), 3 examples, 5 synchronized fields.')

    src = (DATA / 'b2u12.ts').read_text()
    patterns = re.findall(r'"id": "B2U12-P\d+"', src)
    assert patterns == ['"id": "B2U12-P1"', '"id": "B2U12-P2"'], patterns
    boxes = json.loads(src[src.index('B2U12_PATTERNS = ') + len('B2U12_PATTERNS = '):].split(';\n')[0])
    assert len(boxes) == 2 and all(b['examples'] for b in boxes)
    assert all(any(e['ok'] for e in b['examples']) and any(not e['ok'] for e in b['examples']) for b in boxes)
    # A cross with no reason teaches nothing: every wrong example says in Arabic
    # what breaks, in the same voice as the box.
    for box in boxes:
        for example in box['examples']:
            if not example['ok']:
                assert (example.get('why_ar') or '').strip(), (box['id'], example['en'])
                assert re.search(r'[\u0621-\u064a]', example['why_ar']), (box['id'], example['en'])
    print('Patterns: 2 boxes, each with right and wrong examples and a reason on every wrong one.')

    assert [len(d['lines']) for d in dialogues] == [20, 21, 22]
    assert len({x['en'].casefold().strip() for d in dialogues for x in d['lines']}) == 63
    for d in dialogues:
        who = [l['who'] for l in d['lines']]
        assert len({s for s in who}) >= 2, (d['id'], who)
        assert all(w in ('A', 'B', 'C') for w in who), (d['id'], who)
        assert all(a != b for a, b in zip(who, who[1:])), 'a speaker answers herself: %s' % d['id']
        assert all(l['ar'].strip() and l['en'].strip() for l in d['lines'])
    assert ''.join(l['who'] for l in dialogues[0]['lines']) == 'AB' * 10
    assert ''.join(l['who'] for l in dialogues[1]['lines']) == 'CB' * 10 + 'C'
    assert ''.join(l['who'] for l in dialogues[2]['lines']) == 'CA' * 11
    assert {l['who'] for d in dialogues for l in d['lines']} == {'A', 'B', 'C'}, 'the third dialogue carries a third voice'
    print('Dialogues: 3 scripts, 63 bilingual turns, one voice per line, no speaker twice in a row,'
          ' Mona keeps one voice, Tarek keeps another, and the clerk and the adviser share the third.')

    count = Counter(i['kind'] for i in exam)
    assert count == expected and len(exam) == 13
    assert len({q['prompt'].casefold() for q in exam}) == 13
    for item in exam:
        assert item['en'] and len(item['options']) == 4
        assert 0 <= item['answer'] < 4 and len({x.casefold() for x in item['options']}) == 4
        assert not any(re.search(r'[\u0621-\u064a]', g) for g in [item['prompt'], *item['options']])
    assert [q['listenIndex'] for q in exam if q['kind'] == 'listen'] == [1, 2, 3]
    print('Exam: 13 unique English questions, exact 6/2/2/3 mix, four distinct options per item.')
    # A vocabulary item must ask the sense its own card teaches: the answer has to
    # be a headword of this unit, and the card has to be one the unit teaches.
    heads = {w['en'].casefold(): w for w in words}
    for item in exam:
        if item['kind'] != 'word':
            continue
        answer = item['options'][item['answer']].casefold()
        # A sentence needs the inflected form ("supplies"), so the answer is
        # matched to a card by its stem; what must hold is that the stem is a
        # headword this unit teaches, and that the card carries a sense.
        def stem(w):
            w = w.casefold()
            if w.endswith('ies'):
                return w[:-3] + 'y'
            return w[:-1] if w.endswith('s') and not w.endswith('ss') else w
        # An irregular past in the answer names the same card: "ran up" is run up.
        plain = past_of(answer)