"""What a unit's audio was made from, as one hash, so a changed word cannot pass.

The failure this exists to stop: a unit's clips were rebuilt after the cards were
edited, a slice of them was kept as "already made" against a stale ledger, and the
verifier then compared sixty-seven clips against the wrong word and passed. The
check measured the wrong thing. A key over the inputs means the unit's audio and
the cards it claims to speak cannot drift apart quietly: change a headword, an
example or a script line, and `audio_inputs_test` fails by unit name until the
clips are rebuilt and the key stamped again.

The key covers the cards (id, headword, example) in bank order and the script
lines of every dialogue in the unit. It is stored beside the manifest as
`inputs.sha256`, written by `generate_unit_audio.py` when a full run finishes, and
by `stamp_all()` for units that predate the file.
"""
import hashlib
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
AUDIO = os.path.join(ROOT, 'audio')


def load_ts(path):
    text = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]


def cards_of(unit):
    return load_ts(os.path.join(DATA, unit + '.ts'))


def dialogues_of(unit):
    path = os.path.join(DATA, unit + 'dialogues.ts')
    if not os.path.exists(path):
        return []
    return load_ts(path)


def spoken(text):
    """The form of a text that a voice can hear: no punctuation, no case.

    A full stop changes nothing a recording says, so it must not change the key
    either. Before this, adding a full stop to an example invalidated every clip
    in the unit and demanded a re-record of a sentence that already sounded
    right. What the key has to catch is a word that changed, and words survive
    this function while punctuation does not. Apostrophes stay, because they
    decide how a word is said ("don't", "Ahmed's").
    """
    t = (text or '').casefold()
    t = re.sub(r"[^0-9a-z'\u0600-\u06FF]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def inputs_of(unit):
    """The inputs the audio must match, in bank order, in their spoken form."""
    return {
        # The sentence clip speaks the Arabic example, so the Arabic is in the
        # key. Hashing the English example instead was the same fault as the
        # dialogue key: a card whose Arabic changed kept a clip that said the old
        # sentence and no check saw it.
        'cards': [[c['id'], spoken(c['en']), spoken(c.get('ex_en', '')),
                   spoken(c.get('ex_ar', ''))]
                  for c in cards_of(unit)],
        # The Arabic is what the voice actually says, so it is what the key has
        # to cover. Until this line, only the English was hashed, and a slice of
        # fifteen Arabic line fixes passed the gate with their clips stale: a
        # learner heard the old sentence over the new text and no check noticed.
        'scripts': [[[spoken(l.get('en', '')), spoken(l.get('ar', ''))]
                     for l in d.get('lines', [])]
                    for d in dialogues_of(unit)],
    }


def key_for(unit):
    blob = json.dumps(inputs_of(unit), ensure_ascii=False, sort_keys=True)
    return hashlib.sha256(blob.encode('utf-8')).hexdigest()[:32]


def key_path(dest):
    return os.path.join(dest, 'inputs.sha256')


def stamp(unit, dest):
    key = key_for(unit)
    with open(key_path(dest), 'w', encoding='utf-8') as fh:
        fh.write(key + '\n')
    return key


def stored(dest):
    path = key_path(dest)
    if not os.path.exists(path):
        return None
    return open(path, encoding='utf-8').read().strip()


def _flat(text):
    return re.sub(r'[.?!\s]+$', '', (text or '')).strip().casefold()


def manifest_drift(unit, dest):
    """Where the manifest's texts disagree with the cards the unit teaches.

    The key catches a card edited after the audio was made. This catches the
    other half: a manifest that never described these cards at all, which is what
    a misaligned rebuild leaves behind. Both are failures by name.
    """
    path = os.path.join(dest, 'manifest.json')
    if not os.path.exists(path):
        return ['%s: no manifest.json' % unit]
    man = json.load(open(path, encoding='utf-8'))
    words = {_flat(c['text']) for c in man.get('word_clips') or []}
    sentences = {_flat(c['text']) for c in man.get('sentence_clips') or []}
    problems = []
    for c in cards_of(unit):
        if _flat(c['en']) not in words:
            problems.append('%s: no word clip says %r' % (unit, c['en']))
        if c.get('ex_en') and _flat(c['ex_en']) not in sentences:
            problems.append('%s: no sentence clip says %r' % (unit, c['ex_en']))
    return problems


def units_with_audio():
    out = []
    if not os.path.isdir(AUDIO):
        return out
    for name in sorted(os.listdir(AUDIO)):
        d = os.path.join(AUDIO, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'manifest.json')):
            out.append(name)
    return out


def stamp_all():
    for unit in units_with_audio():
        stamp(unit, os.path.join(AUDIO, unit))
    return len(units_with_audio())


if __name__ == '__main__':
    print(stamp_all())
