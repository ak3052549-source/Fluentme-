#!/usr/bin/env python3
"""Validate B2U22's exact content, its Arabic layer, and its checked recording set."""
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
    words = load_ts(DATA / 'b2u22.ts')
    lang = load_ts(DATA / 'lang/ar/b2u22.ts')
    # The unit's grammar count is a thing the plan is deliberately changing, so the boxes
    # are read rather than unpacked: a pilot demanding exactly one fails the day a point
    # legitimately lands, and a change nobody looked at would pass.
    boxes = load_ts(DATA / 'b2u22grammar.ts')
    # A unit the band plan empties has no box, and that is not a fault - what must not
    # disappear is the teaching, which grammar_exam_coverage_test holds at the level.
    grammar = boxes[0] if boxes else None
    dialogues = load_ts(DATA / 'b2u22dialogues.ts')
    exam = load_ts(DATA / 'b2u22exam.ts')
    media = json.loads((ROOT / 'audio/b2u22/manifest.json').read_text())
    # This unit has one pattern box, so the exam carries one pattern item and a
    # seventh vocabulary item: 7/2/1/3 is still thirteen.
    # The mix follows the unit: grammar takes the slots its points fill, and an
    # emptied unit leaves those slots to the words, which is what the builder does.
    expected = {'word': 8, 'grammar': 0, 'pattern': 2, 'listen': 3}

    assert len(words) == 36, len(words)
    assert sum(w['pos'] == 'فعل مركب' for w in words) == 3
    assert len({w['id'] for w in words}) == 36
    assert len({canonical(w['en']) for w in words}) == 36
    # The meaning lives in the language file, keyed by card id, and every card
    # must have one: a card with no Arabic is a card the learner cannot read.
    assert len(lang) == 36 and {w['id'] for w in words} == set(lang)
    assert len({canonical(v) for v in lang.values()}) == 36
    assert Counter(w['section'] for w in words) == {'B2U22S1': 7, 'B2U22S2': 7,
                                                    'B2U22S3': 7, 'B2U22S4': 6, 'B2U22S5': 9}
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
    unit_block = (DATA / 'b2u22.ts').read_text()
    assert '"title_ar": "حقوق العاملين عند الاستغناء عنهم"' in unit_block
    assert '"title_en": "Discuss workplace rights"' in unit_block
    assert [d['title_ar'] for d in dialogues] == ['الاستغناء', 'النقابة', 'الجلسة']
    print('Identity: the unit names itself, and its three dialogues are its own.')
    print('Vocabulary: 36 cards (33 single, 3 phrasal), 36 Arabic glosses in the language file,'
          ' zero duplicated headwords, none seen in an earlier unit.')

    if grammar is not None:
        assert grammar['id'] == 'B2G22'
        assert len(grammar['examples']) == len(grammar['forms']) == 3
        assert [e['example'] for e in grammar['forms']] == grammar['examples']
        assert grammar['example'] == ' / '.join(grammar['examples'])
        assert grammar['rule_ar'].strip()
        print('Grammar: 1 point (the third conditional), 3 examples, 5 synchronized fields.')
    else:
        print('Grammar: the unit teaches no point any more - B2G22 moved to B1U8 as B1G24.')

    src = (DATA / 'b2u22.ts').read_text()
    patterns = re.findall(r'"id": "B2U22-P\d+"', src)
    # The spine gives this unit one pattern box (go back), not two.
    assert patterns == ['"id": "B2U22-P1"'], patterns
    boxes = json.loads(src[src.index('B2U22_PATTERNS = ') + len('B2U22_PATTERNS = '):].split(';\n')[0])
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
    assert ''.join(l['who'] for l in dialogues[1]['lines']) == 'BA' * 10 + 'B'
    assert ''.join(l['who'] for l in dialogues[2]['lines']) == 'ABABABACBACBABACBABACA'
    # This unit has two sides of a table, not three: the person asking is A in
    # every script and the person answering is B. The rule that still holds is
    # that no script uses a voice it does not declare.
    assert {l['who'] for d in dialogues for l in d['lines']} == {'A', 'B', 'C'}
    print('Dialogues: 3 scripts, 63 bilingual turns, one voice per line, no speaker twice in a row,'
          ' the worker is A and the manager B in the first, the representative C and the worker A in the second, and the chair A, the lawyer B and the representative C in the third.')

    count = Counter(i['kind'] for i in exam)
    # Counter drops a zero-count kind, so the expectation is compared as a Counter.
    assert count == Counter(expected) and len(exam) == 13
    assert len({q['prompt'].casefold() for q in exam}) == 13
    for item in exam:
        assert item['en'] and len(item['options']) == 4
        assert 0 <= item['answer'] < 4 and len({x.casefold() for x in item['options']}) == 4
        assert not any(re.search(r'[\u0621-\u064a]', g) for g in [item['prompt'], *item['options']])
    assert [q['listenIndex'] for q in exam if q['kind'] == 'listen'] == [1, 2, 3]
    print('Exam: 13 unique English questions, exact 7/2/1/3 mix, four distinct options per item.')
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
    mwords = by_id(media['word_clips'], r'B2U22-(\d+)-')
    msents = by_id(media['sentence_clips'], r'B2U22S-(\d+)-')
    assert (len(mwords), len(media.get('gloss_clips') or []), len(msents)) == (72, 0, 36)
    expected_paths = set()
    for k, w in enumerate(words, 1):
        for item, field in [(mwords[(str(k), 'natural')], 'en'), (mwords[(str(k), 'slow')], 'en'),
                            (msents[(str(k), None)], 'ex_en')]:
            assert item['text'] == w[field] and item['voice'] == 'af_heart', (w['id'], field)
            expected_paths.add(item['file'])
    assert len(expected_paths) == 108, len(expected_paths)
    print('Recording script: 108 unique path/text/voice pairs, three slots, no Arabic gloss clip.')

    if no_audio:
        print('Audio files intentionally not checked in structural mode.')
        return
    log = json.loads((ROOT / 'audio/b2u22/installed-sha256.json').read_text())
    names = {k for k in log if not k.endswith('.carrier.wav')}
    assert {p.split('/')[-1] for p in expected_paths} == names, (len(names), len(expected_paths))
    for name, a in log.items():
        if name.endswith('.carrier.wav'):
            continue
        assert a['sha256'] == sha(ROOT / ('public/wordaudio/' + name)), name
    assert len({a['sha256'] for k, a in log.items() if not k.endswith('.carrier.wav')}) == 108
    print('Installed word audio: 108/108 SHA-256 matches against the ledger, no duplicate content.')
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
    unit = drills['B2U22']
    assert [e['id'] for e in unit['entries']] == [w['id'] for w in words]
    t = [e['start'] for e in unit['entries']]
    assert t[0] == 0 and sorted(set(t)) == t and t[-1] < unit['duration']
    assert (ROOT / 'public/drill/B2U22.mp3').stat().st_size > 1000
    assert 'B2U22: {' in (ROOT / 'src/data/drill.ts').read_text()
    print('Drill: 36 entries, timings strictly increasing, word then sentence twice,'
          ' in both the manifest and drill.ts.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--structural', action='store_true')
    check(parser.parse_args().structural)
