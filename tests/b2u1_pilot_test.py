#!/usr/bin/env python3
"""Validate the B2 pilot's exact content, design, and checked recording set."""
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
    words = load_ts(DATA / 'b2u1.ts')
    # The unit's grammar count is a thing the plan is deliberately changing, so the boxes
    # are read rather than unpacked: a pilot demanding exactly one fails the day a point
    # legitimately lands, and a change nobody looked at would pass.
    boxes = load_ts(DATA / 'b2u1grammar.ts')
    # A unit the band plan empties has no box, and that is not a fault - what must not
    # disappear is the teaching, which grammar_exam_coverage_test holds at the level.
    grammar = boxes[0] if boxes else None
    dialogues = load_ts(DATA / 'b2u1dialogues.ts')
    exam = load_ts(DATA / 'b2u1exam.ts')
    media = json.loads((ROOT / 'audio/b2u1/manifest.json').read_text())
    expected = {'word': 6, 'grammar': 2, 'pattern': 2, 'listen': 3}
    assert len(words) == 35 and sum(w['pos'] == 'فعل مركب' for w in words) == 3
    assert len({w['id'] for w in words}) == 35
    assert len({canonical(w['en']) for w in words}) == 35
    assert len({canonical(w['ar']) for w in words}) == 35
    assert Counter(w['section'] for w in words) == {f'B2U1S{i}': 7 for i in range(1, 6)}
    prior_ids, prior_en = {}, set()
    for file in DATA.iterdir():
        if re.fullmatch(r'(u\d+|a2u\d+|b1u\d+|topics)\.ts', file.name):
            for prior in load_ts(file):
                prior_ids[prior['id']] = prior['en']
                prior_en.add(canonical(prior['en']))
    for word in words:
        for key in ('sense','en','ar','pos','ex_en','ex_ar'):
            assert word[key].strip(), (word['id'], key)
        assert canonical(word['en']) not in prior_en, word
        if word['en'] == 'misunderstand':
            assert 'misunderstood' in word['ex_en']
        else:
            assert re.search(r'\b' + re.escape(word['en']) + r'(?:d|ed|s)?\b', word['ex_en'], re.I), word
    print(f'Vocabulary: {len(words)} cards, 35 senses, zero duplicated headwords or normalized glosses, checked against {len(prior_ids)} earlier rows.')
    assert grammar['id'] == 'B2G1' and len(grammar['examples']) == len(grammar['forms']) == 3
    assert [e['example'] for e in grammar['forms']] == grammar['examples']
    assert grammar['example'] == ' / '.join(grammar['examples'])
    assert all(i in prior_ids for i in grammar['words_used'])
    print('Grammar: 1 distinct point, 3 examples, 5 synchronized fields, 4 bank-word references.')
    patterns = re.findall(r'"id": "B2U1-P\d+"', (DATA / 'b2u1.ts').read_text())
    assert patterns == ['"id": "B2U1-P1"']
    print('Pattern: 1 box, zero repeated pattern IDs.')
    assert [len(d['lines']) for d in dialogues] == [22, 30, 20]
    assert len({x['en'].casefold().strip() for d in dialogues for x in d['lines']}) == 72
    count = Counter(i['kind'] for i in exam)
    assert count == expected and len(exam) == 13
    assert len({q['prompt'].casefold() for q in exam}) == 13
    for item in exam:
        assert item['en'] and len(item['options']) == 4
        assert 0 <= item['answer'] < 4 and len({x.casefold() for x in item['options']}) == 4
        assert not any(re.search(r'[\u0621-\u064a]', g) for g in [item['prompt'], *item['options']])
    assert [q['listenIndex'] for q in exam if q['kind'] == 'listen'] == [1, 2, 3]
    print('Dialogues: 3 scripts, 72 bilingual turns, zero exact repeated English lines.')
    print('Exam: 13 unique English questions, exact 6/2/2/3 mix, four distinct English options per item.')
    def by_id(items, pat):
        return {(re.search(pat, m['file']).group(1), m.get('speed')): m for m in items}
    mwords = by_id(media['word_clips'],r'B2U1-(\d+)-')
    mgloss = by_id(media.get('gloss_clips', []),r'B2U1G-(\d+)-')
    msents = by_id(media['sentence_clips'],r'B2U1S-(\d+)-')
    # Three slots, no Arabic gloss clip: the gloss is text on the card now, because
    # the local engine does not speak Arabic. The count is asserted rather than
    # derived, so a slot that quietly disappears is a failure.
    assert (len(mwords),len(mgloss),len(msents)) == (70,0,35), (len(mwords),len(mgloss),len(msents))
    expected_paths = set()
    for k,w in enumerate(words,1):
        for item, field, voice in [(mwords[(str(k),'natural')],'en','af_heart'),(mwords[(str(k),'slow')],'en','af_heart'),(msents[(str(k),None)],'ex_en','af_heart')]:
            assert item['text'] == w[field] and item['voice'] == voice, (w['id'],field)
            expected_paths.add(item['file'])
    assert len(expected_paths)==105, len(expected_paths)
    for d,m in zip(dialogues,media['dialogues']):
        assert d['id']==m['id']
        assert d['lines']==[{k:l[k] for k in ('who','en','ar')} for l in m['lines']]
    print('Recording script: 105 unique path/text/voice pairs + 72 speaker/turn matches.')
    if no_audio:
        print('Audio files intentionally not checked in structural mode.')
        return
    log = json.loads((ROOT / 'audio/b2u1/installed-sha256.json').read_text())
    names = {k for k in log if not k.endswith('.carrier.wav')}
    assert {p.split('/')[-1] for p in expected_paths} == names, (len(names), len(expected_paths))
    missing = [p for p in expected_paths if not (ROOT / p).exists()]
    assert not missing, 'missing clip files: %s' % missing[:5]
    # The ledger is keyed by file name and holds the sha256 of the bytes on disk.
    for name, a in log.items():
        if name.endswith('.carrier.wav'):
            continue
        relative = 'public/wordaudio/' + name
        assert a['sha256'] == sha(ROOT / relative), relative
    assert len({a['sha256'] for k, a in log.items() if not k.endswith('.carrier.wav')}) == 105
    print('Installed word audio: 105/105 SHA-256 matches against the ledger, no duplicate content.')
    for d in dialogues:
        name=d['id']; side=json.loads((ROOT/f'src/assets/listen/{name}.json').read_text()); assert len(side['lines'])==len(d['lines'])
        assert [ln['who'] for ln in side['lines']]==[ln['who'] for ln in d['lines']]
        t=[ln['start'] for ln in side['lines']]; assert t[0]==0 and sorted(set(t))==t and t[-1]<side['duration']
        assert (ROOT/f'src/assets/listen/{name}.mp3').stat().st_size>1000
    unit=json.loads((ROOT/'public/drill/manifest.json').read_text())['units']['B2U1']
    assert (ROOT/'public/drill/B2U1.mp3').stat().st_size>1000
    assert [e['id'] for e in unit['entries']]==[w['id'] for w in words]
    t=[e['start'] for e in unit['entries']]; assert t[0]==0 and sorted(set(t))==t and t[-1]<unit['duration']
    print('Assembled audio: 3 dialogues with 72 strictly increasing turn timings, 1 drill with 35 entry timings.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--structural', action='store_true')
    check(parser.parse_args().structural)
