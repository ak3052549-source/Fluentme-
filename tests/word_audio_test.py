# -*- coding: utf-8 -*-
"""Every word in the bank can be played from its row.

Run: python3 tests/word_audio_test.py      exit 1 when a rule breaks.

The rule the learner depends on: every row in a unit's word list resolves to a
word, and that word can be voiced. A row that silently resolves to nothing, or
a headword a voice cannot say, is a word the learner taps and hears nothing -
which reads as a broken app rather than a missing file. So this walks the whole
bank, not a sample, and names any word that fails by the word itself.

This checks voiceable text, clip paths, and the wiring to the player. The
browser harness in tests/walk_words.py separately checks which clip and voice
requests a learner's tap makes; neither check measures sound from a speaker.
"""
import os, re, sys

import word_bank

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# A headword is voiceable when it is English letters, spaces and the marks that
# appear inside a word. A slash, a bracket or a digit is a note to the reader,
# not something to say, and a voice either skips it or reads it out.
VOICEABLE = re.compile(r"^[A-Za-z][A-Za-z'\u2019\-. ]*$")

fails = []
checked = 0


bank = word_bank.snapshot()
vocab = bank['vocab']
units = bank['units']
alias = bank['aliases']
by_id = {w['id']: w for w in vocab}


def resolve(wid):
    return by_id.get(wid) or by_id.get(alias.get(wid))


# 1. Read the actual unit lists, including A1's aliases to other entries.
for unit in units:
    if not unit.get('vocab_ids'):
        fails.append('%s: an empty unit word list' % unit['id'])
    for wid in unit.get('vocab_ids') or []:
        checked += 1
        if not resolve(wid):
            fails.append('%s: row %s does not resolve to a word' % (unit['id'], wid))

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
    ('data-wid=', 'a row does not carry the word it plays'),
    ('className={\'fm-wordrow', 'the row is not rendered as a control'),
]:
    if need not in body:
        fails.append('Screens.tsx UnitWords: %s (%s)' % (why, need))

# The row's own click must reach the player. A row that also records the word it
# played may do that first, so the pattern accepts a block as well as a bare call -
# but the call to playWord with the row's own word has to be there either way.
if not re.search(r"onClick=\{\(\) => (\{[^{}]*playWord\(w\.id, w\.en\)[^{}]*\}|playWord\(w\.id, w\.en\))\}", body):
    fails.append('Screens.tsx UnitWords: the unit word row is not wired to the player '
                 '(onClick -> playWord(w.id, w.en))')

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

print('units listed: %d, unit word rows checked: %d' % (len(units), checked))
print('bank words: %d, clip paths checked: %d, registered aliases: %d'
      % (len(vocab), 2 * len(vocab) if os.path.isdir(CLIPS) else 0, len(alias)))

if fails:
    print('\nFAIL: %d' % len(fails))
    for f in fails:
        print('  ' + f)
    sys.exit(1)

print('\nPASS: all unit rows resolve and all bank entries have voiceable text and both clip paths.')
