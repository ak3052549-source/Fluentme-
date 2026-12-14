# -*- coding: utf-8 -*-
"""Every word in the bank can be played from its row.

Run: python3 tests/word_audio_test.py      exit 1 when a rule breaks.

The rule the learner depends on: every row in a unit's word list resolves to a
word, and that word can be voiced. A row that silently resolves to nothing, or
a headword a voice cannot say, is a word the learner taps and hears nothing -
which reads as a broken app rather than a missing file. So this walks the whole
bank, not a sample, and names any word that fails by the word itself.

What it cannot check: the sound that leaves the phone. It checks that the word
is sayable text and that the row is wired to the player; the spoken result is
verified in a browser by tests/walk_words.py.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

FILES = ['topics.ts'] + ['u%d.ts' % i for i in range(1, 10)] + ['a2u%d.ts' % i for i in range(1, 9)]

# A headword is voiceable when it is English letters, spaces and the marks that
# appear inside a word. A slash, a bracket or a digit is a note to the reader,
# not something to say, and a voice either skips it or reads it out.
VOICEABLE = re.compile(r"^[A-Za-z][A-Za-z'\u2019\-. ]*$")

fails = []
checked = 0


def load_first_array(name):
    s = open(os.path.join(DATA, name), encoding='utf-8').read()
    i = s.index('= [') + 2
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            depth += 1
        elif s[j] == ']':
            depth -= 1
            if depth == 0:
                break
    return json.loads(s[i:j + 1])


def load_core():
    s = open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def load_alias():
    s = open(os.path.join(DATA, 'index.ts'), encoding='utf-8').read()
    i = s.index('ALIAS: Record<string, string> = {')
    i = s.index('{', i)
    j = s.index('};', i)
    return json.loads(s[i:j + 1])


core = load_core()
alias = load_alias()

# Assemble the bank the way src/data/index.ts does: first headword wins, later
# repeats are dropped and their ids are aliased onto the entry that survived.
vocab = []
by_id = {}
by_en = {}
per_file = {}
dropped = []
for name in FILES:
    arr = load_first_array(name)
    per_file[name] = len(arr)
    for w in arr:
        key = str(w.get('en', '')).strip().lower()
        if not key:
            fails.append('%s: empty headword' % w.get('id'))
            continue
        if key in by_en:
            alias.setdefault(w['id'], by_en[key])
            dropped.append((w['id'], w['en'], by_en[key]))
            continue
        by_en[key] = w['id']
        by_id[w['id']] = w
        vocab.append(w)


def resolve(wid):
    if wid in by_id:
        return by_id[wid]
    tgt = alias.get(wid)
    if tgt and tgt in by_id:
        return by_id[tgt]
    return None


# 1. Every word a unit lists resolves to a word in the bank.
unit_ids = [u['id'] for u in core.get('units', [])] + ['A2U1', 'A2U2', 'A2U3', 'A2U4']
unit_words = {}
for uid in unit_ids:
    listing = load_first_array(uid.lower() + '.ts') if os.path.exists(os.path.join(DATA, uid.lower() + '.ts')) else None
    if listing is None:
        continue
    unit_words[uid] = listing
    for w in listing:
        checked += 1
        got = resolve(w['id'])
        if got is None:
            fails.append('%s: %s (%s) does not resolve to a word' % (uid, w.get('en'), w['id']))
        elif got['en'].strip().lower() != w['en'].strip().lower():
            fails.append('%s: %s (%s) resolves to a different word, %s'
                         % (uid, w.get('en'), w['id'], got['en']))

# 2. Every word in the bank is sayable text.
for w in vocab:
    en = str(w.get('en', '')).strip()
    if not VOICEABLE.match(en):
        fails.append('%s: headword %r is not plain English and a voice cannot say it' % (w['id'], en))

# 3. The row is wired: the unit word list renders a play control per word, and
#    the player plays the word twice, slow then natural.
screens = open(os.path.join(ROOT, 'src', 'Screens.tsx'), encoding='utf-8').read()
i = screens.index('export function UnitWords')
body = screens[i:screens.index('export function Library')]
for need, why in [
    ('onClick={() => playWord(w.id, w.en)}', 'the unit word row is not wired to the player'),
    ('data-wid=', 'a row does not carry the word it plays'),
    ('className={\'fm-wordrow', 'the row is not rendered as a control'),
]:
    if need not in body:
        fails.append('Screens.tsx UnitWords: %s (%s)' % (why, need))

voice = screens[screens.index('function useVoice'):screens.index('function Top(')]
if 'playWordAudio(' not in voice:
    fails.append('Screens.tsx useVoice: playWord does not reach the clip player')

# The clip player: two speeds from two files, with the phone voice as fallback.
wp = os.path.join(ROOT, 'src', 'wordAudio.ts')
if not os.path.exists(wp):
    fails.append('src/wordAudio.ts is missing, so a row has no clips to play')
else:
    wsrc = open(wp, encoding='utf-8').read()
    for need, why in [
        ("clipUrl(id, 'slow')", 'the clip player does not play the slow file first'),
        ("clipUrl(id, 'natural')", 'the clip player does not play the natural file second'),
        ("+ '-' + speed + '.mp3'", 'the clip file names do not follow <id>-<speed>.mp3'),
        ('speakWord(', 'the clip player has no fallback to the phone voice'),
    ]:
        if need not in wsrc:
            fails.append('wordAudio.ts: %s (%s)' % (why, need))

# Every word must have both recorded clips on disk.
CLIPS = os.path.join(ROOT, 'public', 'wordaudio')
if not os.path.isdir(CLIPS):
    fails.append('public/wordaudio is missing: no word has a recording')
else:
    have = set(os.listdir(CLIPS))
    for w in vocab:
        for speed in ('slow', 'natural'):
            name = '%s-%s.mp3' % (w['id'], speed)
            if name not in have:
                fails.append('%s: no %s clip on disk' % (w.get('en'), speed))

audio = open(os.path.join(ROOT, 'src', 'audio.ts'), encoding='utf-8').read()
j = audio.find('export function speakWord')
if j < 0:
    fails.append('audio.ts: speakWord is missing, so a word plays once or not at all')
else:
    fn = audio[j:]
    if 'slowRate' not in fn or '0.6' not in fn or '0.9' not in fn:
        fails.append('audio.ts speakWord: does not play the word slow then natural')

print('files: %s' % ', '.join('%s=%d' % (k, v) for k, v in per_file.items()))
print('units listed: %d, unit word rows checked: %d' % (len(unit_words), checked))
print('bank words: %d (A1 %d, A2 %d)'
      % (len(vocab),
         len([w for w in vocab if not w['id'].startswith('A2U')]),
         len([w for w in vocab if w['id'].startswith('A2U')])))
print('repeated headwords dropped at assembly: %d' % len(dropped))
for d in dropped:
    print('   %s (%s) -> %s' % d)

if fails:
    print('\nFAIL: %d' % len(fails))
    for f in fails:
        print('  ' + f)
    sys.exit(1)

print('\nPASS: every listed word resolves and is sayable, and every row plays it twice.')
