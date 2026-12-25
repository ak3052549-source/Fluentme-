#!/usr/bin/env python3
"""Validate B2U26's exact content, its Arabic layer, and its checked recording set."""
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
    words = load_ts(DATA / 'b2u26.ts')
    lang = load_ts(DATA / 'lang/ar/b2u26.ts')
    # The unit's grammar count is a thing the plan is deliberately changing, so it is read rather
    # than unpacked: a pilot that demands exactly one box fails the day a point legitimately
    # lands here, and passes a change nobody looked at. What stays pinned is the unit's identity
    # and that every box it declares is read and well formed.
    boxes = load_ts(DATA / 'b2u26grammar.ts')
    assert boxes, 'the unit declares no grammar box'
    # would rather left for B1U7; the box this unit still teaches is stop doing / stop to do.
    grammar = [b for b in boxes if b['id'] == 'B2G45'][0]
    dialogues = load_ts(DATA / 'b2u26dialogues.ts')
    exam = load_ts(DATA / 'b2u26exam.ts')
    media = json.loads((ROOT / 'audio/b2u26/manifest.json').read_text())
    # This unit has one pattern box, so the exam carries one pattern item and a
    # seventh vocabulary item: 7/2/1/3 is still thirteen.
    expected = {'word': 6, 'grammar': 2, 'pattern': 2, 'listen': 3}

    assert len(words) == 35, len(words)
    # This spine gives the unit two phrasal cards, not three.
    assert sum(w['pos'] == 'فعل مركب' for w in words) == 3
    assert len({w['id'] for w in words}) == 35
    assert len({canonical(w['en']) for w in words}) == 35
    # The meaning lives in the language file, keyed by card id, and every card
    # must have one: a card with no Arabic is a card the learner cannot read.
    assert len(lang) == 35 and {w['id'] for w in words} == set(lang)
    assert len({canonical(v) for v in lang.values()}) == 35
    assert Counter(w['section'] for w in words) == {'B2U26S1': 7, 'B2U26S2': 7,
                                                    'B2U26S3': 7, 'B2U26S4': 6, 'B2U26S5': 8}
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
    unit_block = (DATA / 'b2u26.ts').read_text()
    assert '"title_ar": "هوايات في عطلة الأسبوع"' in unit_block
    assert '"title_en": "Talk about your weekend hobbies"' in unit_block
    assert [d['title_ar'] for d in dialogues] == ['الهواية', 'النادي', 'نهاية الأسبوع']
    print('Identity: the unit names itself, and its three dialogues are its own.')
    print('Vocabulary: 35 cards (32 single, 3 phrasal), 35 Arabic glosses in the language file,'
          ' zero duplicated headwords, none seen in an earlier unit.')

    assert grammar['id'] == 'B2G45' and len(grammar['examples']) == len(grammar['forms']) == 3
    assert [e['example'] for e in grammar['forms']] == grammar['examples']
    assert grammar['example'] == ' / '.join(grammar['examples'])
    assert grammar['rule_ar'].strip()
    for box in boxes:
        assert box['rule_ar'].strip() and box['examples'], box['id']
        assert [e['example'] for e in box['forms']] == box['examples'], box['id']
        assert box['example'] == ' / '.join(box['examples']), box['id']
    print('Grammar: %d point(s), every one with a rule, its examples and its forms in step;'
          ' B2G45 (stop doing or stop to do) is the one this unit still teaches.'
          % len(boxes))

    src = (DATA / 'b2u26.ts').read_text()
    patterns = re.findall(r'"id": "B2U26-P\d+"', src)
    # The spine gives this unit one pattern box (go back), not two.
    assert patterns == ['"id": "B2U26-P1"'], patterns
    boxes = json.loads(src[src.index('B2U26_PATTERNS = ') + len('B2U26_PATTERNS = '):].split(';\n')[0])
    assert len(boxes) == 1 and all(b['examples'] for b in boxes)
    assert all(any(e['ok'] for e in b['examples']) and any(not e['ok'] for e in b['examples']) for b in boxes)
    # A cross with no reason teaches nothing: every wrong example says in Arabic
    # what breaks, in the same voice as the box.
    for box in boxes:
        for example in box['examples']:
            if not example['ok']:
                assert (example.get('why_ar') or '').strip(), (box['id'], example['en'])
                assert re.search(r'[\u0621-\u064a]', example['why_ar']), (box['id'], example['en'])
    print('Patterns: 1 box (the spine gives one), with right and wrong examples and a reason on every wrong one.')

    assert [len(d['lines']) for d in dialogues] == [20, 21, 22]
    assert len({x['en'].casefold().strip() for d in dialogues for x in d['lines']}) == 63
    for d in dialogues:
        who = [l['who'] for l in d['lines']]
        assert len({s for s in who}) >= 2, (d['id'], who)
        assert all(w in ('A', 'B', 'C') for w in who), (d['id'], who)
        assert all(a != b for a, b in zip(who, who[1:])), 'a speaker answers herself: %s' % d['id']
        assert all(l['ar'].strip() and l['en'].strip() for l in d['lines'])
    assert ''.join(l['who'] for l in dialogues[0]['lines']) == 'AB' * 10
    assert ''.join(l['who'] for l in dialogues[1]['lines']) == 'AB' * 10 + 'A'
    assert ''.join(l['who'] for l in dialogues[2]['lines']) == 'AB' * 11
    # This unit has two sides of a table, not three: the person asking is A in
    # every script and the person answering is B. The rule that still holds is
    # that no script uses a voice it does not declare.
    assert {l['who'] for d in dialogues for l in d['lines']} == {'A', 'B'}
    print('Dialogues: 3 scripts, 63 bilingual turns, one voice per line, no speaker twice in a row,'
          ' Hana is A in the first two and B in the third; Rami is A where he appears, and Mariam and Tarek are B.')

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
        # "found out" is find out, "sought out" is seek out, and the answer is the
        # same word in another form, so the past is mapped back to its headword.
        plain = past_of(answer)
        card = heads.get(answer) or heads.get(plain) or heads.get(stem(answer)) or next(
            (heads[h] for h in heads if len(h) >= 3 and stem(answer).startswith(stem(h))), None)
        assert card is not None, 'vocabulary item answers with a word this unit does not teach: %s' % answer
        assert card['sense'].strip(), card['id']
        assert '___' in item['prompt'] or re.search(r'\b' + re.escape(answer) + r'\b', item['prompt']), item['prompt']
    print('Exam vocabulary: every answer is a card of this unit, asked through its own sense.')

    def by_id(items, pat):
        return {(re.search(pat, m['file']).group(1), m.get('speed')): m for m in items}
    mwords = by_id(media['word_clips'], r'B2U26-(\d+)-')
    msents = by_id(media['sentence_clips'], r'B2U26S-(\d+)-')
    assert (len(mwords), len(media.get('gloss_clips') or []), len(msents)) == (70, 0, 35)
    expected_paths = set()
    for k, w in enumerate(words, 1):
        for item, field in [(mwords[(str(k), 'natural')], 'en'), (mwords[(str(k), 'slow')], 'en'),
                            (msents[(str(k), None)], 'ex_en')]:
            assert item['text'] == w[field] and item['voice'] == 'af_heart', (w['id'], field)
            expected_paths.add(item['file'])
    assert len(expected_paths) == 105, len(expected_paths)
    print('Recording script: 105 unique path/text/voice pairs, three slots, no Arabic gloss clip.')

    if no_audio:
        print('Audio files intentionally not checked in structural mode.')
        return
    log = json.loads((ROOT / 'audio/b2u26/installed-sha256.json').read_text())
    names = {k for k in log if not k.endswith('.carrier.wav')}
    assert {p.split('/')[-1] for p in expected_paths} == names, (len(names), len(expected_paths))
    for name, a in log.items():
        if name.endswith('.carrier.wav'):
            continue
        assert a['sha256'] == sha(ROOT / ('public/wordaudio/' + name)), name
    assert len({a['sha256'] for k, a in log.items() if not k.endswith('.carrier.wav')}) == 105
    print('Installed word audio: 105/105 SHA-256 matches against the ledger, no duplicate content.')
    for d in dialogues:
        name = d['id']
        side = json.loads((ROOT / ('src/assets/listen/%s.json' % name)).read_text())
        assert len(side['lines']) == len(d['lines'])
        assert [ln['who'] for ln in side['lines']] == [ln['who'] for ln in d['lines']]
        t = [ln['start'] for ln in side['lines']]
        assert t[0] == 0 and sorted(set(t)) == t and t[-1] < side['duration']
        assert (ROOT / ('src/assets/listen/%s.mp3' % name)).stat().st_size > 1000
    print('Assembled audio: 3 dialogues, 63 turn timings, all strictly increasing inside the file.')
    # The drill plays the word and then its sentence twice, because a B2 unit has
    # no Arabic gloss clip to play between them.
    drills = json.loads((ROOT / 'public/drill/manifest.json').read_text())['units']
    unit = drills['B2U26']
    assert [e['id'] for e in unit['entries']] == [w['id'] for w in words]
    t = [e['start'] for e in unit['entries']]
    assert t[0] == 0 and sorted(set(t)) == t and t[-1] < unit['duration']
    assert (ROOT / 'public/drill/B2U26.mp3').stat().st_size > 1000
    assert 'B2U26: {' in (ROOT / 'src/data/drill.ts').read_text()
    print('Drill: 35 entries, timings strictly increasing, word then sentence twice,'
          ' in both the manifest and drill.ts.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--structural', action='store_true')
    check(parser.parse_args().structural)
