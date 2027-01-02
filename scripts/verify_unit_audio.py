#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every generated clip, transcribed and compared. Not a spot check.

A clip that says the wrong word sounds exactly like a clip that says the right
one, so each clip is read back by a local speech recogniser and its text compared
with the text it was generated from. Local, because a level is thousands of clips
and the check runs on every build, not once.

A bare word is the hard case: with no context a recogniser returns nonsense for
some words ("thorough" comes back as "Sorrow"). The model is small.en rather than
base.en because base.en heard "clarify" as "clarifying" and would have failed a
good clip. So word clips are checked through
a carrier phrase the generator writes beside them, "The word is thorough.", and
the bare clip's own transcript is recorded as information rather than as the
verdict.

A dialogue line that fails is compared against a fresh synthesis of its own text
before it is called a fault. D89-42-B says "It is. We fix what can be fixed." and
the recogniser returned "There is, we fix what can be fixed." - a word inserted
before a short sentence-initial "It is", which a two-word opening invites. The
clip's first 1.2 s correlates 1.000 with a synthesis of the line and 0.005 with
"There is...", so the reading was wrong, not the voice. Synthesis is
deterministic, so this is an exact test rather than a similarity score.

What that establishes, and what it does not: a match proves the clip is exactly
what the synthesiser makes of that line. It does not prove the synthesiser
pronounces the line correctly - a voice that says "comfortable" wrong would pass
this test perfectly. Pronunciation stays with the listening passes, where a human
ear is the instrument. A clip whose synthesis cannot be compared (no synthesiser,
no ffmpeg, a length that does not line up) keeps its fault: this rule rescues a
clip only on positive evidence.

Run: python3 scripts/verify_unit_audio.py /downloads/b2audio/B2U1
     python3 scripts/verify_unit_audio.py /downloads/b2audio/B2U1 --plant B2U1S-1-sentence.mp3
       (--plant corrupts one expectation, to prove the check can fail)
"""
import argparse
import json
import os
import os as _os
import re
import subprocess
import sys

MODEL_DIR = '/downloads/asr-models'
_MODEL = None


def model():
    """The recogniser. small.en by default; FLUENTME_ASR_MODEL may name another.

    small.en is the model every check here is calibrated on - base.en heard
    "clarify" as "clarifying" and would have failed a good line. The bulk audio
    rebuild sets the variable to base.en for its own per-line pass because this
    box has one core and small.en costs about 100 seconds a join; a mismatch
    base.en reports is then re-heard with small.en before anyone calls it a fault.
    The default is untouched, so no check's behaviour changes.
    """
    global _MODEL
    if _MODEL is None:
        import os as _os
        from faster_whisper import WhisperModel
        name = _os.environ.get('FLUENTME_ASR_MODEL') or 'small.en'
        _MODEL = WhisperModel(name, device='cpu', compute_type='int8', download_root=MODEL_DIR)
    return _MODEL


_MODEL_WIDE = None


def model_wide():
    """The recogniser that re-hears a clip its first read failed on.

    small.en always, whatever FLUENTME_ASR_MODEL names: a configuration change moves the first read, never
    the second opinion, or the check would be graded by the thing it is checking. When the first read is
    already small.en this is that same model and nothing is loaded twice.
    """
    global _MODEL_WIDE
    if (_os.environ.get('FLUENTME_ASR_MODEL') or 'small.en') == 'small.en':
        return model()
    if _MODEL_WIDE is None:
        from faster_whisper import WhisperModel
        _MODEL_WIDE = WhisperModel('small.en', device='cpu', compute_type='int8', download_root=MODEL_DIR)
    return _MODEL_WIDE


_NUM = {0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six',
        7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve',
        13: 'thirteen', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen',
        18: 'eighteen', 19: 'nineteen', 20: 'twenty', 30: 'thirty', 40: 'forty',
        50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety',
        100: 'hundred', 1000: 'thousand'}


def _spell(n):
    if n in _NUM:
        return _NUM[n]
    if n < 100:
        return _NUM[n // 10 * 10] + _NUM[n % 10]
    if n < 1000:
        return _NUM[n // 100] + 'hundred' + (_spell(n % 100) if n % 100 else '')
    return str(n)


def norm(s):
    """Letters only, numbers spelled, word boundaries dropped.

    Word boundaries are not evidence: "setback" comes back "set back" and
    "check-in" as "check in". Numbers are: the clip says "12 months" and the
    recogniser writes "twelve months", which is the same words spoken, so digits
    and number words are reduced to the same form rather than counted as a
    mismatch. Ordinals keep their word: "1st" and "first" agree.
    """
    t = (s or '').lower().replace('’', "'")
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: {1: 'first', 2: 'second', 3: 'third'}.get(int(m.group(1)), _spell(int(m.group(1))) + 'th'), t)
    t = re.sub(r'\d+', lambda m: _spell(int(m.group(0))), t)
    t = re.sub(r'[^a-z]', '', t)
    # British and American spellings of the same word are the same word: the clip
    # says "centre" as written and the recogniser writes "center".
    for a, b in (('centre', 'center'), ('metre', 'meter'), ('theatre', 'theater'),
                 ('litre', 'liter'), ('fibre', 'fiber'), ('calibre', 'caliber'),
                 ('enquiry', 'inquiry'), ('enquiries', 'inquiries')):
        t = t.replace(a, b)
    return t


_PHON = None


# Punctuation is not sound. The phonemiser keeps a sentence-final comma inside the
# word it follows ("juːtˈɪlᵻɾiz,"), which would otherwise read as a one-phoneme
# difference and turn a clean clip into a logged allowance.
_EDGE = ',.!?;:"\u201c\u201d\u2018\u2019\u2026\u2014\u2013()[]{}'


def phon_words(text):
    out = []
    for w in phon(text).split():
        w = w.strip(_EDGE)
        if w:
            out.append(w)
    return out


def _compound_text(text):
    """Drop the hyphen inside a compound before phonemising.

    "semi-final" is one word; the hyphen is spelling, and the phonemiser reads the
    two halves separately if it is left in ("sˈɛmaɪfˈaɪnəl"). Removing it compares
    the word the clip was made from. This is orthography, like spelling out a
    digit, not a relaxation of the comparison.
    """
    return re.sub(r'(?<=[A-Za-z])-(?=[A-Za-z])', '', text or '')


_ONES = ('zero one two three four five six seven eight nine ten eleven twelve thirteen '
         'fourteen fifteen sixteen seventeen eighteen nineteen').split()
_TENS = ('', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety')


def _words(n):
    """A number as English words, in the British form the cards use."""
    if n < 20:
        return _ONES[n]
    if n < 100:
        return _TENS[n // 10] + ('-' + _ONES[n % 10] if n % 10 else '')
    if n < 1000:
        rest = n % 100
        return _ONES[n // 100] + ' hundred' + (' and ' + _words(rest) if rest else '')
    if n < 10000:
        rest = n % 1000
        return _words(n // 1000) + ' thousand' + (' ' + _words(rest) if rest else '')
    return str(n)


def _no_articles(text):
    """Drop a, an and the before the comparison.

    The phonemiser fuses "for a" into one reduced token ('fɚɹə') while the
    transcript's "for" keeps its full vowel, and a recogniser often drops an
    unstressed article outright. Articles carry no meaning for a check that asks
    "are these the right words", so both sides lose them and everything else must
    still match. A pass that needed this says so.
    """
    return re.sub(r'(?i)\b(a|an|the)\b', ' ', text or '')


def article_pass(expected_text, heard_text):
    """A transcript that is MISSING an article, and nothing else.

    The phonemiser fuses "for a" into one reduced token while the transcript keeps
    "for", so a correct line can never match strictly. Only a missing article is
    the recogniser's habit: a different article, or an extra one, is the clip
    saying something the card does not, and it fails, because in a language app
    the article is the content. Everything else must still match exactly.
    """
    art = r'(?i)\b(a|an|the)\b'
    ea = re.findall(art, expected_text or '')
    ha = re.findall(art, heard_text or '')
    if len(ha) >= len(ea):
        return False, None
    it = iter(ea)
    if not all(any(x.lower() == y.lower() for y in it) for x in ha):
        return False, None
    ok, _ = phon_close(_no_articles(expected_text), _no_articles(heard_text))
    if ok:
        return True, 'article missing from the transcript (recogniser), not from the line'
    return False, None


_ORD = {1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth', 9: 'ninth', 12: 'twelfth'}


_ORD_WORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth',
             'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}


def _ordinal_word(w):
    if w in _ORD_WORD:
        return _ORD_WORD[w]
    if w.endswith('y'):
        return w[:-1] + 'ieth'
    return w + 'th'


def _ordinal(n):
    """A number as an ordinal, the way a card writes a date ("the first of April")."""
    if n in _ORD:
        return _ORD[n]
    w = _words(n)
    if '-' in w:
        head, last = w.rsplit('-', 1)
        return head + '-' + _ordinal_word(last)
    return _ordinal_word(w)


PUNCT = re.compile(r"[\u2018\u2019\u201c\u201d\"'`.,;:!?()\[\]\u2014\u2013-]")


def _punct(text):
    """Punctuation is not sound. The recogniser writes its own commas, drops
    apostrophes and ends sentences its own way, and none of that is the clip
    saying something different, so it is stripped from both sides before either
    is phonemised. A rule, not an allowance.

    An apostrophe before a final s is inside the word, not between two words.
    The strip below turns every other apostrophe into a space, which is right for
    a quote mark but wrong here: it made the possessive "speaker's" read as
    "speaker s", and the phonemiser then pronounced the letter, while the plural
    possessive "speakers'" lost only its trailing mark. The two spellings are one
    sound, and B2U8's first line failed on that and nothing else."""
    text = re.sub(r"(?<=[A-Za-z])'s\b", 's', text or '')
    text = PUNCT.sub(' ', text)
    return re.sub(r'\s+', ' ', text).strip()


def _numbers(text):
    """"""
    # A currency sign is notation, and it carries the unit the line says out loud:
    # the line says "thirty dollars" and the transcript writes "$30". Stripping the
    # sign left "thirty" against "thirty dollars" and failed the line on a word the
    # speaker had plainly said - six A1 lines in one unit - so the sign is expanded
    # to its currency word instead of being dropped.
    # "$9.30" is "nine dollars thirty": the dollars then the cents as a bare
    # number, which is how the line says it and how the spelling step reads it.
    text = re.sub(r'\$\s*(\d[\d,]*)\.(\d{2})\b', r'\1 dollars \2', text or '')
    text = re.sub(r'\$\s*(\d[\d,]*)', r'\1 dollars', text)
    text = re.sub(r'\u00a3\s*(\d[\d,]*)', r'\1 pounds', text)
    text = re.sub(r'\u20ac\s*(\d[\d,]*)', r'\1 euros', text)
    # A percent sign is notation: the line says "five per cent" and the transcript
    # writes "5%". Expanded before the digits are spelled, so the two agree.
    text = re.sub(r'\s*%', ' per cent', text)
    # The transcript may write the word "percent" where the line says "per cent".
    # One word, two spellings: notation, so it is folded here and never excused.
    text = re.sub(r'\bpercent\b', 'per cent', text)
    # "a hundred and twenty" and "one hundred and twenty" are the same number in
    # two spellings, and the transcript picks either. Both sides are normalised
    # to the same one, so this is a rule and not an allowance.
    text = re.sub(r'\ba hundred\b', 'one hundred', text)
    text = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: _ordinal(int(m.group(1))), text)
    text = re.sub(r'(?<=\d),(?=\d{3}\b)', '', text)
    return re.sub(r'\d+', lambda m: _words(int(m.group(0))), text)
    """Spell a bare digit run in a transcript before it is phonemised.

    The recogniser writes "200" where the line says "two hundred", and the
    phonemiser then reads the digits its own way. The line is the content and the
    digits are notation, so the notation is spelled here, in the same British
    form the cards use ("two hundred and ten"). The card is never touched.
    """


def _spelling(text):
    """Spelling is not sound. The cards use British spelling and the recogniser
    writes the American form of the same word, so the units of measure are
    folded to one spelling on both sides. A rule, not an allowance: the clip and
    the line say the same word."""
    text = re.sub(r'\b(kilo|centi|milli)?meters?\b', lambda m: (m.group(1) or '') + 'metre' + ('s' if m.group(0).endswith('s') else ''), text or '')
    text = re.sub(r'\b(kilo|centi|milli)?liters?\b', lambda m: (m.group(1) or '') + 'litre' + ('s' if m.group(0).endswith('s') else ''), text)
    text = re.sub(r'\bcenters?\b', lambda m: 'centre' + ('s' if m.group(0).endswith('s') else ''), text)
    # enquiry/inquiry is the same pair: the card writes the British form and the
    # recogniser the American one, so it is folded on both sides rather than counted.
    text = re.sub(r'\benquir(y|ies)\b', lambda m: 'inquir' + m.group(1), text)
    return text


def _times(text):
    """Read a clock notation in a transcript as the words that were spoken.

    The recogniser writes "9.30" or "9:30" where the line says "nine thirty", and
    the phonemiser then reads the notation as a decimal. The line is right and the
    notation is punctuation, so it is spelled out here, the same way norm() spells
    a bare digit. The card's text is never touched.
    """
    def repl(m):
        return _spell(int(m.group(1))) + ' ' + _spell(int(m.group(2)))
    # A price is not a time: "$9.30" must reach the currency rule as digits,
    # not be spelled into "nine thirty" here and leave the sign orphaned.
    text = re.sub(r'(?<!\$)(?<!\$\s)\b(\d{1,2})[.:](\d{2})\b', repl, text or '')
    # A time written without a separator ("at 715") is the same notation with the
    # point dropped. Only after "at" is a four-digit run a time rather than a
    # number, so the rule stays where it can be checked.
    text = re.sub(r'(\d+)\.(\d+)\b', lambda m: _words(int(m.group(1))) + ' point ' + ' '.join(_words(int(d)) for d in m.group(2)), text)
    # "to" and "from" carry quantities as often as times: "to 150" is a hundred
    # and fifty, not one fifty, and reading it as a time failed a correct line in
    # B2U17. After those two words only a four-digit run is read as a clock, which
    # is the shape a range is written in ("from 1030 to 1430"); three digits after
    # "to" stay a number.
    text = re.sub(r'\b(at |by |until |till |around |about |before |after )(\d{1,2})(\d{2})\b',
                  lambda m: m.group(1) + _words(int(m.group(2))) + ' ' + _words(int(m.group(3)))
                  if 0 <= int(m.group(2)) <= 23 and 1 <= int(m.group(3)) <= 59 else m.group(0), text)
    text = re.sub(r'\b(to |from )(\d{2})(\d{2})\b',
                  lambda m: m.group(1) + _words(int(m.group(2))) + ' ' + _words(int(m.group(3)))
                  if 0 <= int(m.group(2)) <= 23 and 1 <= int(m.group(3)) <= 59 else m.group(0), text)
    # Minutes of "00" are excluded on purpose. "from 400 to 60" is a figure in a
    # report, not four o'clock, and reading it as a time turned "four hundred"
    # into "four zero" and failed a line that was correct. A time on the hour is
    # written "at 4" or "at 4.00", which the separated forms above already cover.
    # The other way a clock is written in speech: half past ten, quarter to seven.
    # A time of day is a rule, not a phrase to avoid in a sentence.
    words_to_hour = {w: i for i, w in enumerate(
        ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
         'nine', 'ten', 'eleven', 'twelve'], 0)}

    def phrase(m):
        kind, raw = m.group(1), m.group(2)
        hour = int(raw) if raw.isdigit() else words_to_hour.get(raw)
        if hour is None:
            return m.group(0)
        if kind == 'half past':
            return _words(hour) + ' thirty'
        if kind == 'quarter past':
            return _words(hour) + ' fifteen'
        return _words((hour - 1) % 24) + ' forty five'
    return re.sub(r'\b(half past|quarter past|quarter to) (\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b', phrase, text)


def phon(text):
    """Phonemise with the same model that made the clip, so the comparison is
    about sound and not about spelling: "cupboard" and "cubbed" are far apart as
    letters and one phoneme apart as sound."""
    global _PHON
    if _PHON is None:
        from kokoro_onnx.tokenizer import Tokenizer
        _PHON = Tokenizer()
    return ' '.join(_PHON.phonemize(_compound_text(text), 'en-us').split())


def dist(a, b):
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]


def _bare(words):
    """The sound of an utterance with word breaks and stress marks removed.

    The recogniser re-tokenises what it hears, so it writes "setback" as "set back"
    and stresses the halves separately. Removing word breaks and stress marks
    compares the segments themselves, which is what the old string rule compared
    letters for; stress is left to the word-level allowance below.
    """
    return ''.join(words).replace('\u02c8', '').replace('\u02cc', '')


def allowance_reason(expected_text, heard_text):
    """Why an allowance was taken: `sound` or `notation`.

    Sound means two spellings of one pronunciation ("pallet" heard as "palette"),
    which is a limit of the recogniser and worth counting. Notation means the two
    texts are the same once punctuation and symbols are normalised, which is a
    rule that should have handled it, so it must not reach here at all.
    """
    same = _spelling(_numbers(_punct(expected_text))).casefold() == _spelling(_numbers(_punct(heard_text))).casefold()
    return 'notation' if same else 'sound'


# A line that opens with "It is" comes back from the recogniser as "Your is" or
# "There is", "Here is": six clips in B1 alone read that way (D76-02-B, D81-20-B, D84-08-B,
# D87-02-B, D87-08-B, D89-42-B), which is one habit of the model on a two-word opening, not
# five faults in the audio. It is a rule here rather than five rows in the
# exceptions file, because that file is capped at three rows per word on purpose:
# a habit of the recogniser belongs in the normaliser. Only the opening is folded,
# so a line that says "your is" anywhere else still fails.
_LEADING_IT = re.compile(r'^\s*(your|there|here)\s+is\b', re.I)


def _leading_it(text, expected=''):
    # Only when the line itself opens with "It is". A line that really says
    # "There is no age limit" must keep its own words: folding it would make the
    # transcript disagree with the line, which is what the first version of this
    # rule did to D91-15-A and D91-16-B.
    if not re.match(r'^\s*it\s+is\b', expected or '', re.I):
        return text or ''
    return _LEADING_IT.sub('it is', text or '')


CONTRACTIONS = [
    (r"\bcan't\b", 'can not'), (r"\bwon't\b", 'will not'), (r"\bshan't\b", 'shall not'),
    (r"n't\b", ' not'), (r"'re\b", ' are'), (r"'ll\b", ' will'), (r"'ve\b", ' have'),
    (r"'d\b", ' would'), (r"'m\b", ' am'), (r"'s\b", ' is'),
]


def _contractions(text):
    """A contraction and its expansion are the same words.

    The recogniser writes "they are" where the line says "they're", and "do not"
    where it says "don't". Both sides are folded to the expansion, so the pair is a
    rule rather than an allowance - and a wrong word still fails, because only the
    contraction is folded.
    """
    text = (text or '').lower()
    for pat, rep in CONTRACTIONS:
        text = re.sub(pat, rep, text)
    return text


def _currency(text):
    """A price written as a symbol, as the words the line says.

    The recogniser writes "$9.30" where the line says "nine dollars thirty", and
    "$30" where it says "thirty dollars". Stripping the sign left the number alone
    and the line failed on the unit word the speaker had plainly said; spelling the
    decimals as a time left "$nine thirty". So the sign is expanded to its unit
    before anything else reads the text: dollars then the cents, which is the order
    the line speaks them in.
    """
    text = re.sub(r'\$\s*(\d[\d,]*)[.·](\d{2})\b', r'\1 dollars \2', text or '')
    text = re.sub(r'\$\s*(\d[\d,]*)', r'\1 dollars', text)
    text = re.sub(r'\u00a3\s*(\d[\d,]*)', r'\1 pounds', text)
    text = re.sub(r'\u20ac\s*(\d[\d,]*)', r'\1 euros', text)
    return text


def phon_close(expected_text, heard_text):
    """Exact phonemes pass. Otherwise one word may differ, by two phonemes or less.

    The recogniser also splits a word in two: "semi-final" comes back as "semia
    final", which is the same word with an extra schwa and not two words that
    both differ. So the one allowance is spent on one step of an alignment, and a
    step may be a word against a word or a word against two words joined. Every
    inexact step is still two phonemes or fewer, and there is still only one.

    Returns (ok, note) where note describes the allowance, or None on an exact match.
    """
    # Punctuation is stripped from both sides first: it is notation, and a comma
    # the recogniser inserted is not a word the clip got wrong.
    # Both sides go through the same normaliser: the card is never rewritten, and
    # a number the transcript spells the other way is not the clip getting it wrong.
    a = phon_words(_spelling(_punct(_numbers(_currency(_contractions(expected_text))))))
    b = phon_words(_spelling(_punct(_numbers(_currency(_contractions(_leading_it(heard_text, expected_text)))))))
    if a == b:
        return True, None
    # The recogniser writes "infer" as "in fur" and "a cross" as "across". The
    # sound is the same, so the phoneme string without word breaks decides first.
    if _bare(a) == _bare(b):
        return True, 'word split or stress only, 0 phoneme(s): %r vs %r' % (' '.join(a), ' '.join(b))
    # A recogniser drops an unstressed article ("for a shorter interval" comes
    # back as "for shorter interval"). The word is in the line and in the audio;
    # it is the transcript that lost it, so exactly one article may be missing and
    # the pass says so. Nothing else may go missing.
    n, m = len(a), len(b)
    big = 99
    # cost[i][j] = fewest inexact steps aligning a[:i] with b[:j]; note keeps the
    # first inexact step so a pass can say which word it spent the allowance on.
    cost = [[big] * (m + 1) for _ in range(n + 1)]
    note = [[None] * (m + 1) for _ in range(n + 1)]
    cost[0][0] = 0
    for i in range(n + 1):
        for j in range(m + 1):
            if cost[i][j] >= big:
                continue
            if i < n and j < m:
                if a[i] == b[j]:
                    if cost[i][j] < cost[i + 1][j + 1]:
                        cost[i + 1][j + 1] = cost[i][j]
                        note[i + 1][j + 1] = note[i][j]
                else:
                    d = dist(a[i], b[j])
                    if d <= 2 and cost[i][j] + 1 < cost[i + 1][j + 1]:
                        cost[i + 1][j + 1] = cost[i][j] + 1
                        note[i + 1][j + 1] = note[i][j] or 'word %d: %r vs %r, %d phoneme(s)' % (i + 1, a[i], b[j], d)
            # one word of the text against two words of the transcript
            if i < n and j + 1 < m:
                joined = b[j] + b[j + 1]
                d = dist(a[i], joined)
                if d <= 2 and cost[i][j] + 1 < cost[i + 1][j + 2]:
                    cost[i + 1][j + 2] = cost[i][j] + 1
                    note[i + 1][j + 2] = note[i][j] or 'word %d split in two: %r vs %r + %r, %d phoneme(s)' % (i + 1, a[i], b[j], b[j + 1], d)
            # two words of the text against one of the transcript
            if i + 1 < n and j < m:
                joined = a[i] + a[i + 1]
                d = dist(joined, b[j])
                if d <= 2 and cost[i][j] + 1 < cost[i + 2][j + 1]:
                    cost[i + 2][j + 1] = cost[i][j] + 1
                    note[i + 2][j + 1] = note[i][j] or 'words %d-%d joined: %r + %r vs %r, %d phoneme(s)' % (i + 1, i + 2, a[i], a[i + 1], b[j], d)
    if cost[n][m] <= 1:
        return True, note[n][m]
    return False, None


def word_close(expected, heard, allow):
    """Only the target word may differ, by one character, on four letters or more.

    The carrier's fixed part has to match exactly. This is deliberately narrow:
    a blanket tolerance would let a wrong sentence through and nobody would see
    it, so every use of the allowance is written to a file with the clip, the
    expected and the heard, and a unit that uses it more than a handful of times
    is a signal about the engine rather than a pass.
    """
    if not allow:
        return expected == heard
    pre = 'thewordis'
    if not heard.startswith(pre) or not expected.startswith(pre):
        return False
    a, b = expected[len(pre):], heard[len(pre):]
    if len(a) < 4 or abs(len(a) - len(b)) > 1:
        return False
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1] <= 1


SYNTH_DIR = '/tmp/synth-clips'
_KOKORO = None


def _kokoro():
    global _KOKORO
    if _KOKORO is None:
        from kokoro_onnx import Kokoro
        _KOKORO = Kokoro('/downloads/kokoro/kokoro-v1.0.onnx',
                         '/downloads/kokoro/voices-v1.0.bin')
    return _KOKORO


def _clip_voice(name):
    """The voice this clip was recorded with, from the recorder's own casting.

    Imported rather than copied: a cast written down twice drifts, and a fresh
    take in a different voice would compare against the wrong thing.
    """
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import generate_dialogue_audio as G
    if not G.VOICE_CAST:
        G.load_cast(os.path.join(os.path.dirname(os.path.dirname(
            os.path.abspath(__file__))), 'docs', 'b2', 'voice-cast.tsv'))
    parts = name.split('-')
    return G.voice_for(parts[0], parts[-1].split('.')[0])


def _pcm(path):
    import numpy as np
    raw = subprocess.check_output(['ffmpeg', '-v', 'quiet', '-i', path, '-f', 's16le',
                                   '-ac', '1', '-ar', '24000', '-'])
    return np.frombuffer(raw, dtype='<i2').astype(float)


def synthesised_wav(text, name):
    """A fresh take of this text in this clip's voice, cached by text and voice."""
    import hashlib
    import wave
    import numpy as np
    voice = _clip_voice(name)
    os.makedirs(SYNTH_DIR, exist_ok=True)
    key = hashlib.sha256((voice + '|' + text).encode('utf-8')).hexdigest()[:16]
    fresh = os.path.join(SYNTH_DIR, key + '.wav')
    if not os.path.exists(fresh):
        samples, sr = _kokoro().create(text, voice=voice, speed=1.0, lang='en-us')
        with wave.open(fresh, 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr)
            w.writeframes((np.clip(samples, -1, 1) * 32767).astype('<i2').tobytes())
    return fresh


LAST_COMPARE = {}


def same_as_synthesis(path, text, name, min_corr=0.99, voice=None, speed=1.0, phonemes=None):
    """Is this clip exactly what the synthesiser makes of this line?

    Returns (ok, correlation, why). A clip is rescued only on positive evidence:
    anything that stops the comparison leaves the fault standing.
    """
    try:
        import hashlib
        import wave
        import numpy as np
        voice = voice or _clip_voice(name)
        os.makedirs(SYNTH_DIR, exist_ok=True)
        # The speed is part of the key: a slow clip and a natural clip of the same word are different
        # audio, and one key served both.
        key = hashlib.sha256(('%s|%s|%s|%s' % (voice, text, speed, phonemes or '')).encode('utf-8')).hexdigest()[:16]
        fresh = os.path.join(SYNTH_DIR, key + '.wav')
        if not os.path.exists(fresh):
            if phonemes:
                # A word clip is synthesised from the generator's own phoneme string, not from the word:
                # generate_unit_audio calls create(phonemes, is_phonemes=True). Synthesising the text
                # instead phonemises it again, and for words where kokoro's default differs from the
                # stored string the two are different audio - which is how B2U1-13 "infer" came back at
                # correlation 0.000 against a clip that matches its own phonemes at 0.999.
                samples, sr = _kokoro().create(phonemes, voice=voice, speed=speed, lang='en-us',
                                               is_phonemes=True)
            else:
                samples, sr = _kokoro().create(text, voice=voice, speed=speed, lang='en-us')
            with wave.open(fresh, 'wb') as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(sr)
                w.writeframes((np.clip(samples, -1, 1) * 32767).astype('<i2').tobytes())
        a, b = _pcm(path), _pcm(fresh)
        # The lengths of the two takes, for the sweep's own column: a clip from another engine is the wrong
        # length for its own phonemes, and a ratio stands out where a pass or fail would not. The judge does
        # not read this; nothing here decides a verdict.
        LAST_COMPARE.clear()
        LAST_COMPARE.update({'clip': len(a), 'fresh': len(b)})
        n = min(len(a), len(b))
        if n < 4000:
            return False, 0.0, 'too short to compare'
        if abs(len(a) - len(b)) > 0.02 * max(len(a), len(b)):
            return False, 0.0, 'the clip and a fresh take differ in length'
        corr = float(np.corrcoef(a[:n], b[:n])[0, 1])
        return corr >= min_corr, corr, 'correlation %.3f with a fresh synthesis of the same text' % corr
    except Exception as exc:  # no synthesiser, no ffmpeg, unreadable file
        return False, 0.0, 'could not compare with a synthesis (%s)' % exc


def hear(path, beam=1, m=None):
    segs, _ = (m or model()).transcribe(path, language='en', beam_size=beam)
    return ' '.join(s.text.strip() for s in segs).strip()


def _sha(path):
    import hashlib
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def _fresh(entry, path, text):
    """Is this stored transcript still evidence about this clip?

    A transcript is evidence about one recording of one text. Re-record the line
    and the bytes change; rewrite the line and the text changes. Either way the
    old transcript says nothing about what is on disk now, in either direction.
    """
    return (entry.get('heard') is not None and entry.get('text') == text
            and entry.get('sha') == _sha(path))


def _load_cache(path):
    if path and os.path.exists(path):
        d = json.load(open(path, encoding='utf-8'))
        # A cache is a map of clip name to what was heard. Anything else - a list left by another tool,
        # a half-written file - is not a cache, and returning it made the batch pass die with
        # "'list' object has no attribute 'get'" while the report around it printed "0 of 122 clips
        # judged, 87 mismatches", which reads like a fault in the audio. Start again instead.
        if not isinstance(d, dict):
            return {}
        return d
    return {}


def _save_cache(path, cache):
    if not path:
        return
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as fh:
        json.dump(cache, fh, ensure_ascii=False, indent=0, sort_keys=True)
    os.replace(tmp, path)


def _old_verdict(slot, text, heard):
    """The verdict the string check gave before the comparison moved to sound.

    Kept so both rules can run over the same transcripts: the phoneme rule
    replaced it, and a replacement that re-decides a clip has to say so out loud
    instead of quietly changing what passed.
    """
    if slot in ('natural', 'slow'):
        return word_close(norm('the word is ' + text), norm(heard), True)
    return norm(heard) == norm(text)


def _clips(d, skip=0, limit=0, slot=None):
    ledger = json.load(open(os.path.join(d, 'installed-sha256.json'), encoding='utf-8'))
    clips = {k: v for k, v in ledger.items() if v.get('slot') != 'carrier'}
    # A slot filter, so one surface can be checked without paying for the others. The word clips have
    # their own instrument (the correlation pass, 9,752 clips, none disagreeing) and the dialogue clips
    # are transcribed in docs/asr-listen; the sentence clips are the ones nothing else covers.
    if slot:
        clips = {k: v for k, v in clips.items() if (v or {}).get('slot') == slot}
    names = sorted(clips)[skip:(skip + limit) if limit else None]
    return [(n, clips[n]) for n in names]


def _audio_for(d, name, info):
    """The file whose transcript is the verdict: the carrier for a bare word.

    The repo's audio/<unit>/ directory holds the install record; the clips it names are installed into
    public/wordaudio and src/assets/listen, and the carrier wavs stay in the generation workspace under
    /downloads/b2audio/<UNIT>/. A path that exists only in one of those places used to come back missing,
    and a missing carrier is judged as "a bare word cannot be judged" - a failure report about the
    audio that was really a failure to find the file.
    """
    if info['slot'] in ('natural', 'slow'):
        base = '-'.join(name.split('-')[:-1])
        for cand in (os.path.join(d, base + '.carrier.wav'),
                     os.path.join('/downloads/b2audio', os.path.basename(d).upper(), base + '.carrier.wav')):
            if os.path.exists(cand):
                return cand
        return os.path.join(d, base + '.carrier.wav')
    for cand in (os.path.join(d, name), os.path.join(ROOT_AUDIO, name)):
        if os.path.exists(cand):
            return cand
    return os.path.join(d, name)


ROOT_AUDIO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'wordaudio')
WORD_EXC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                            'audio', 'word-asr-exceptions.tsv')
# Two shapes only, and they are the two a recogniser invents rather than hears: a
# homophone substitution, and one merge or split of adjacent words. A missing
# content word, a wrong word or a dropped clause is not here: that could be a real
# audio defect, so it gets re-recorded.
EXC_SHAPES = ('homophone', 'merge-split')


def word_exceptions():
    """The recorded word-level exceptions, keyed by clip name.

    Every row carries the unit, the clip, the exact expected text, the exact
    observed transcript, the shape and one sentence of reason. A row whose texts
    no longer match the clip's own text or transcript is not honoured: a
    re-recorded clip has to earn its exception again or lose it.
    """
    out = {}
    if not os.path.exists(WORD_EXC):
        return out
    for row in open(WORD_EXC, encoding='utf-8').read().splitlines()[1:]:
        if not row.strip():
            continue
        cells = row.split('\t')
        assert len(cells) == 6, cells
        unit, clip, expected, heard, shape, reason = cells
        assert shape in EXC_SHAPES, (clip, shape)
        assert reason.strip(), clip
        out[clip] = (unit, expected, heard, shape, reason)
    return out


def _bare_verdict(d, name, info, entry, EXC):
    """Does the shipped clip say its own word?

    For a word clip the verdict in this file used to come from the carrier wav - "the word is X" - which
    is a sibling file in the generation workspace and not the file the learner hears. A clip whose carrier
    said the right word and whose own audio said another one passed every check here. So the bare reading
    decides now, and the carrier stays the second opinion it always was.

    Allowed: the word itself, after the same spelling and number folding the carrier gets, and a row in
    the exceptions table, which declares a homophone or one merge or split of adjacent words and carries
    its own reason. Nothing else: a different word is the fault this check exists for. A reading that
    fails here is re-heard on a wide beam by verify(), on the clip itself rather than on its carrier,
    before anyone calls it a fault.

    Returns (ok, note, heard) where ok is None when the clip has not been read on its own - that is a
    missing reading, not a failure, and the next transcribing pass fills it.
    """
    heard = entry.get('bare')
    if heard is None or entry.get('bare_sha') != _sha(_bare_path(d, name)):
        return None, 'no reading of the clip itself: nothing here judges what the learner hears', None
    # Strict, and not the phoneme comparison. phon_close allows a split, a join and one phoneme of slack,
    # which is a reasonable tolerance for a line where the surrounding words anchor the alignment. On a
    # single word it absorbed another word: B2U1-10-natural's own reading is "Is this vicious?" and
    # "suspicious" passed it. A bare reading is right when it is the word, after folding case and
    # punctuation, and wrong otherwise. One allowance, and it is the article the recogniser puts in front
    # of a slow onset ("A consistent."): a leading a/an/the is set aside and said out loud. Every other
    # extra word is a fault, because it is a word the clip does not say.
    want, got = _letters(info['text']), _letters(heard)
    if got == want:
        return True, None, heard
    if re.sub(r'^(?:a|an|the)(?=[a-z])', '', got) == want:
        return True, 'leading article set aside: the clip reads %r' % heard, heard
    exc = EXC.get(name)
    if exc and norm(exc[1]) == norm(info['text']) and norm(exc[2]) == norm(heard):
        return True, 'recorded exception (%s): %s' % (exc[3], exc[4]), heard
    return False, 'the clip itself says %r, not %r' % (heard, info['text']), heard


def _word_voice(d, name):
    """The voice a word clip was recorded with, from the generator's own manifest.

    docs/b2/voice-cast.tsv is the dialogue cast. _clip_voice read the last dash-field of a word clip's
    name as a speaker, so it asked for the voice of "slow", the lookup raised, and the comparison
    reported "could not compare" on every word clip - a fault asserted by a check that never ran.
    A manifest that is not there returns None and the clip keeps its fault: nothing is rescued on a guess.
    """
    unit = os.path.basename(d)
    if unit not in _WORD_VOICES:
        voices = {}
        for cand in (os.path.join(d, 'manifest.json'),
                     os.path.join('/downloads/b2audio', unit.upper(), 'manifest.json')):
            if os.path.exists(cand):
                try:
                    man = json.load(open(cand, encoding='utf-8'))
                    for key in ('word_clips', 'sentence_clips', 'gloss_clips'):
                        for row in man.get(key) or []:
                            if row.get('file') and row.get('voice'):
                                voices[os.path.basename(row['file'])] = row['voice']
                except ValueError:
                    pass
                break
        _WORD_VOICES[unit] = voices
    return _WORD_VOICES[unit].get(name)


def _letters(t):
    """A transcript reduced to its letters: case, punctuation, spaces and hyphens folded away.

    A bare word is compared on its letters alone, so "Suspicious." and "suspicious" are the same reading
    and "semi final" is the compound "semi-final".
    """
    return re.sub(r'[^a-z]', '', (t or '').lower())


_WORD_VOICES = {}


def _clip_voice_from_manifest(d, name):
    """The voice of a non-word clip, from the generator's manifest.

    The manifest lists word clips, gloss clips and sentence clips, each with its voice. _clip_voice reads
    the last dash-field of a name as a speaker, which is right for a dialogue clip (D97-21-A) and wrong
    for a sentence clip (C2U2S-1-sentence.mp3), where it asked for the voice of "sentence".
    """
    unit = os.path.basename(d)
    if unit not in _WORD_VOICES:
        _word_voice(d, '')  # fills the cache for this unit
    voices = _WORD_VOICES.get(unit) or {}
    if name in voices:
        return voices[name]
    for cand in (os.path.join(d, 'manifest.json'),
                 os.path.join('/downloads/b2audio', unit.upper(), 'manifest.json')):
        if os.path.exists(cand):
            try:
                man = json.load(open(cand, encoding='utf-8'))
            except ValueError:
                return None
            for key in ('sentence_clips', 'gloss_clips', 'word_clips'):
                for row in man.get(key) or []:
                    if os.path.basename(row.get('file') or '') == name and row.get('voice'):
                        return row['voice']
    return None


_WORD_PHONEMES = {}


def _word_phonemes(d, name):
    """The phoneme string a word clip was synthesised from, from the generator's manifest.

    The ledger records the text and the slot, not the phonemes; the manifest records all three. Without
    this the sweep synthesised the word's text instead of its phonemes, which is different audio wherever
    kokoro's default phonemisation differs from the stored string - B2U1-13 "infer" came back at 0.000
    against a clip that matches its own phonemes at 0.999.
    """
    unit = os.path.basename(d)
    if unit not in _WORD_PHONEMES:
        ph = {}
        for cand in (os.path.join(d, 'manifest.json'),
                     os.path.join('/downloads/b2audio', unit.upper(), 'manifest.json')):
            if os.path.exists(cand):
                try:
                    for row in json.load(open(cand, encoding='utf-8')).get('word_clips') or []:
                        if row.get('file') and row.get('phonemes'):
                            ph[os.path.basename(row['file'])] = row['phonemes']
                except ValueError:
                    pass
                break
        _WORD_PHONEMES[unit] = ph
    return _WORD_PHONEMES[unit].get(name)


def _bare_path(d, name):
    """The shipped word clip: installed into public/wordaudio, else beside the unit."""
    for cand in (os.path.join(d, name), os.path.join(ROOT_AUDIO, name)):
        if os.path.exists(cand):
            return cand
    return os.path.join(d, name)


def judge(d, cache, skip=0, limit=0, quiet=False, compare=False, plant=None, with_fails=False,
          only_slot=None, report=True):
    """Judge stored transcripts. Transcribing nothing is what makes a long unit
    checkable in pieces: the transcripts are kept, the verdict is recomputed."""
    fails, skipped, allowed, rows, pending = [], 0, [], [], []
    synth_pass = 0
    slow_only = 0
    EXC = word_exceptions()
    used = 0
    for name, info in _clips(d, skip, limit, slot=only_slot):
        slot = info['slot']
        if not os.path.exists(_audio_for(d, name, info)):
            skipped += 1
            fails.append((name, norm('the word is ' + info['text']), 'no carrier: a bare word cannot be judged'))
            continue
        entry = cache.get(name) or {}
        got = entry.get('heard')
        if got is None:
            pending.append(name)
            continue
        if not _fresh(entry, _audio_for(d, name, info), info['text']):
            # The recording or the text changed under this transcript: it is not
            # evidence about this clip any more, in either direction.
            pending.append(name + ' (re-recorded or retexted since it was heard)')
            continue
        if plant and name == plant:
            got = got + ' and now a word that is not there'
        want = norm(info['text']) if slot == 'sentence' else norm('the word is ' + info['text'])
        # Sound, not spelling: the phoneme comparison decides, and the string
        # normalisation above only exists to hand the phonemiser clean text.
        raw_heard = got if slot == 'sentence' else re.sub(r'(?i)^the word is', '', got)
        # A price written as "$50" is the recogniser's notation for "fifty dollars", and
        # the word it stands for is part of the line: dropping it turned a correct clip
        # into a mismatch on A2U8's D66-08-B, which says "Fifty dollars." and came back
        # "$50, payment in advance or on the day." The sign is expanded to the currency
        # the line actually names, so the comparison is word for word and no allowance is
        # spent on it. A line that names no currency is untouched, so a stray sign in a
        # transcript cannot invent a word the line never had.
        m_cur = re.search(r'\b(dollars?|pounds?|euros?)\b', info['text'] or '', re.I)
        if m_cur:
            word = m_cur.group(1).lower()
            # The word follows the number it belongs to: "$50" is "fifty dollars", and
            # putting the currency first turns a correct clip into a word-order mismatch.
            raw_heard = re.sub(r'[$\u00a3\u20ac]\s*([\d,]+)', lambda m2: m2.group(1) + ' ' + word + ' ', raw_heard)
        heard_for_check = _spelling(_numbers(_times(raw_heard)))
        # The mirror of the expansion above: when the line names no currency, a sign in the
        # transcript is the recogniser's notation for a bare number, and _numbers() writes it out as
        # «two hundred dollars». The line said «two hundred», so the invented word is dropped rather
        # than spent on an allowance. Found by the sentence pass on 2 January: B2U13's advert clip
        # and B2U14's pallet clip were both flagged for a word the line never said.
        if not m_cur:
            heard_for_check = re.sub(r'\b(dollars?|pounds?|euros?)\b', ' ', heard_for_check)
            heard_for_check = re.sub(r'\s+', ' ', heard_for_check).strip()
        # A hyphen in a transcript is punctuation, and which side of the card it
        # belongs to decides what it means. "sign in" is two words and a
        # recogniser that writes "sign-in" has heard the same two words; the
        # compound "semi-final" is one word and its hyphen is spelling. Without
        # this, the two-word card was compared as one word and failed on
        # orthography rather than sound.
        if slot != 'sentence':
            if ' ' in info['text'].strip():
                heard_for_check = heard_for_check.replace('-', ' ')
            else:
                heard_for_check = _compound_text(heard_for_check)
        ok, note = phon_close(info['text'], heard_for_check)
        if not ok:
            # Only now is a missing article set aside, and the pass says so.
            ok2, note2 = article_pass(info['text'], heard_for_check)
            if ok2:
                ok, note = True, note2
        if not ok and slot == 'sentence' and not (plant and name == plant):
            # A dialogue line is the one place the reading can be wrong about the
            # voice, because the synthesiser's own output is available to compare
            # against. Only a positive match rescues the clip: see the docstring
            # for what this proves and what it leaves to the listening passes.
            same, corr, why = same_as_synthesis(_audio_for(d, name, info), info['text'], name)
            if same:
                ok, note = True, ('synthesis match: the clip is the synthesiser\'s own output '
                                  'for this line (%s), so the reading differs, not the voice' % why)
        bare_failed = False
        rescued = False
        b_heard = None
        if slot in ('natural', 'slow'):
            b_ok, b_note, b_heard = _bare_verdict(d, name, info, entry, EXC)
            if b_ok is None:
                pending.append(name + ' (the clip itself has not been read)')
                continue
            if not b_ok:
                # The carrier passed and the clip did not: the clip is the one that ships.
                ok, note, bare_failed = False, b_note, True
                # Is the clip the generator's own output for this word? A clip that held another word's
                # audio would not correlate at 0.99 with a fresh synthesis of this one, so the comparison
                # tells a misheard word from a clip that is not what it says it is. It is not tautological
                # and it is not unbounded: 0.99, the same bar a dialogue line is held to.
                bp = _bare_path(d, name)
                voice = _word_voice(d, name)
                if not voice:
                    note = note + ' (no recorded voice for this word clip, so the synthesis comparison ' \
                                  'could not run and the fault stands)'
                else:
                    speed = 0.78 if info['slot'] == 'slow' else 1.0
                    same, corr, why = same_as_synthesis(bp, info['text'], name, voice=voice, speed=speed)
                    if same:
                        ok, note, bare_failed = True, (
                            'synthesis match: the clip is the generator\'s own output for this word (%s), '
                            'so the reading is the recogniser, not the clip' % why), False
                        synth_pass += 1
                        rescued = True
                    elif info['slot'] == 'slow':
                        # Cross-speed corroboration. A slow clip is stretched far enough that a transcript of
                        # it is unreliable - C2U2's "spurious" reads "Hesperus" slow and "spurious" natural -
                        # so a slow clip's own failure is not a fault while its natural take reads correctly.
                        # Both failing is a candidate; that is the same corroboration as the two-model re-hear.
                        sib = name[:-len('-slow.mp3')] + '-natural.mp3'
                        e2 = cache.get(sib) or {}
                        i2 = dict(_clips(d)).get(sib)
                        if i2 and e2.get('bare') is not None and \
                                _letters(e2.get('bare')) == _letters(i2['text']):
                            ok, note, bare_failed = True, (
                                'slow clip only: its natural take reads %r correctly, so the failure is the '
                                'recogniser on stretched speech, not the clip' % e2.get('bare')), False
                            slow_only += 1
        old_ok = _old_verdict(slot, info['text'], got)
        rows.append((name, old_ok, ok, note, entry.get('src', '?')))
        if ok and note and not rescued:
            # A synthesis match is positive evidence, not a tolerance spent on a reading: it is counted in
            # its own column. An allowance row for it would claim a phoneme difference that does not exist,
            # and allowance_report_test refuses exactly that.
            allowed.append((name, want, norm(got) + ' | ' + note))
        if not ok and not bare_failed:
            # The carrier's exception covers the carrier. A clip whose own reading said another word is
            # not rescued here: _bare_verdict already gave the exceptions table its chance on that reading.
            exc = EXC.get(name)
            if exc and norm(exc[1]) == want and norm(exc[2]) == norm(got):
                ok, note = True, 'recorded exception (%s): %s' % (exc[3], exc[4])
                rows[-1] = (rows[-1][0], rows[-1][1], True, note, rows[-1][4])
        if not ok:
            # A word clip can fail on a carrier that reads perfectly, because what failed was the clip
            # itself. The failure line says which reading was wrong; without it the line showed a right
            # carrier transcript beside a failure and read as a broken comparison.
            fails.append((name, want, got + ('' if not bare_failed
                                             else ' | the clip itself says %r' % (b_heard,))))
        elif not quiet:
            print('  %-26s %r' % (name, got))
    used = sum(1 for n, _ in [(r[0], 1) for r in rows] if n in EXC)
    if not report:
        return (0 if not fails else 1), [f[0] for f in fails]
    print('%s: %d recorded exception(s) of %d clips' % (os.path.basename(d), used, len(rows)))
    print('%s: checked %d clips, skipped %d, mismatches %d%s'
          % (os.path.basename(d), len(rows), skipped, len(fails),
             '' if not pending else ', %d not transcribed yet' % len(pending)))
    # Three numbers, not one: a clip that passed only after the small.en re-hear is not the same as one
    # that passed its first read, and a clip that failed both reads is the only one that is a candidate
    # for a real fault. The count of re-heard passes is also the measure of what a cheaper first read costs.
    wide_pass = sum(1 for r in rows if r[4] == 'wide' and r[2])
    print('%s: %d clip(s) passed only after the small.en re-hear'
          % (os.path.basename(d), wide_pass))
    # How many clips were actually heard correctly and how many were confirmed as the generator's own
    # output. Those are different strengths of evidence and the report keeps them apart.
    print('%s: %d clip(s) passed on a synthesis match' % (os.path.basename(d), synth_pass))
    print('%s: %d slow clip(s) failed only on the stretched take' % (os.path.basename(d), slow_only))
    if compare and rows:
        old_pass = sum(1 for r in rows if r[1])
        new_pass = len(rows) - len(fails)
        print('old string rule: %d pass / %d fail' % (old_pass, len(rows) - old_pass))
        print('new phoneme rule: %d pass (%d exact, %d allowed) / %d fail'
              % (new_pass, new_pass - len(allowed), len(allowed), len(fails)))
        diff = [r for r in rows if r[1] != r[2]]
        for n, o, k, note, src in diff:
            print('  VERDICT CHANGED %-28s old %s new %s %s'
                  % (n, 'pass' if o else 'fail', 'pass' if k else 'fail', note or ''))
        if not diff:
            print('same verdict on every clip: the phoneme rule changed no clip\'s fate')
        srcs = sorted(set(r[4] for r in rows))
        print('transcripts from: %s' % ', '.join(srcs))
    for name, want, got in fails[:40]:
        print('  FAIL %-28s expected %r got %r' % (name, want, got))
    # Written even when it is empty: an allowance file left over from an earlier
    # run describes clips that may no longer need an allowance, and a stale one
    # reads as evidence.
    # One allowances file per unit, with a source column, because a widening that
    # only one writer can see is a tolerance nobody reviews. This writer owns the
    # rows whose source is `word`; the dialogue recorder owns its own and they are
    # carried over here rather than dropped.
    path = os.path.join(d, 'asr-allowances.tsv')
    kept = []
    unit = os.path.basename(os.path.dirname(path)).upper()
    if os.path.exists(path):
        for row in open(path, encoding='utf-8').read().splitlines()[1:]:
            if not row.strip():
                continue
            cells = row.split('\t')
            why = cells[5] if len(cells) > 5 else ''
            if len(cells) >= 6:
                # This writer's own rows. The fallback below is for the older four-column shape, and
                # written as a bare elif it also caught six-column rows this branch had just rejected -
                # so a stale word allowance was carried over every time the file was rewritten.
                if why.split(';')[0].strip() != 'word':
                    kept.append(row)
            elif len(cells) == 4 and cells[3] != 'word':
                kept.append(row)
    # A slot-filtered run judges one surface of a unit, and it may not write a file that describes only
    # that surface: every row for a clip this run did not judge is carried over, whatever its source.
    # If the merge cannot account for those rows the run stops instead of writing a shorter record - a
    # per-unit record that silently narrows to whatever the last run looked at is the ledger fault with a
    # different name, and the first version of this guard did exactly that by carrying over only the rows
    # the word writer had already rejected.
    if only_slot:
        judged = set(n for n, _i in _clips(d, skip, limit, slot=only_slot))
        carried = []
        if os.path.exists(path):
            for row in open(path, encoding='utf-8').read().splitlines()[1:]:
                if not row.strip():
                    continue
                cells = row.split('\t')
                if len(cells) < 2:
                    raise SystemExit('%s: refusing to write the allowance file - a row has no clip name'
                                     % os.path.basename(d))
                if cells[1] not in judged:
                    carried.append(row)
        kept = carried
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write('unit\tclip\texpected\theard\tphonemes\twhy\n')
        for name, want, got in allowed:
            heard, _, note = got.partition(' | ')
            phonemes = note or 'no phoneme differs: the transcript matches the text'
            reason = allowance_reason(want, heard)
            fh.write('%s\t%s\t%s\t%s\t%s\tword; %s; the recogniser, not the voice\n'
                     % (unit, name, want, heard, phonemes, reason))
        for row in kept:
            fh.write(row + '\n')
    if allowed:
        print('allowance used on %d clip(s), written to %s' % (len(allowed), os.path.basename(path)))
        for name, want, got in allowed:
            print('  ALLOWED %-26s expected %r heard %r' % (name, want, got))
    if pending:
        print('INCOMPLETE: %d clip(s) have no transcript yet' % len(pending))
        return (2, [f[0] for f in fails]) if with_fails else 2
    if fails:
        print('FAIL: %d clip(s) do not say what they were generated from' % len(fails))
        return (1, [f[0] for f in fails]) if with_fails else 1
    print('PASS: every clip transcribes back to its own text')
    return (0, []) if with_fails else 0


def verify(d, skip=0, limit=0, cache_path=None, cache_only=False, quiet=False, only_slot=None,
           compare=False, plant=None):
    cache = _load_cache(cache_path)
    if not cache_only:
        for name, info in _clips(d, skip, limit, slot=only_slot):
            entry = cache.setdefault(name, {})
            # A transcript belongs to the text it was heard against. Keyed by
            # clip name alone, a re-recorded line was judged against the old
            # recording and reported a mismatch that was real in the wrong
            # direction; so a stored transcript is only reused while the text
            # that produced it is unchanged.
            path = _audio_for(d, name, info)
            if os.path.exists(path) and _fresh(entry, path, info['text']):
                continue
            entry['text'] = info['text']
            if os.path.exists(path):
                entry['sha'] = _sha(path)
            if not os.path.exists(path):
                continue
            entry['heard'] = hear(path)
            entry['src'] = 'single'
            if info['slot'] in ('natural', 'slow'):
                bare = os.path.join(d, name)
                if not os.path.exists(bare):
                    bare = os.path.join(ROOT_AUDIO, name)
                if os.path.exists(bare):
                    entry['bare'] = hear(bare)
                    entry['bare_sha'] = _sha(bare)
            _save_cache(cache_path, cache)
            if not quiet:
                print('  heard %-26s %r' % (name, entry['heard']))
    # report=False: this pass exists to find which clips to hear again, and the verdict it reaches is
    # printed by the pass after the re-hear. Printing both put every failing clip in the output twice,
    # and a count a reader has to halve is a count that gets reported wrong.
    rc, failed = judge(d, cache, skip, limit, quiet, compare, plant, with_fails=True,
                        only_slot=only_slot, report=False)
    # One wider search before a clip is called a fault. The recogniser reads an
    # uncommon word wrongly on a narrow beam and rightly on a wide one: C2U2's
    # "cajole" came back "cudgel" at beam 1 and "cajole" at beam 5 on the same
    # clip, and the fault was in the reading, not in the audio. The bar is not
    # lowered - the wide reading still has to match the line's phonemes word for
    # word - and only a clip that has already failed is heard again.
    if failed:
        again = []
        for name in failed:
            info = dict((n, i) for n, i in _clips(d, skip, limit, slot=only_slot)).get(name)
            path = _audio_for(d, name, info) if info else None
            if not info or not path or not os.path.exists(path):
                again.append(name)
                continue
            entry = cache.setdefault(name, {})
            entry['heard'] = hear(path, beam=5, m=model_wide())
            entry['src'] = 'wide'
            entry['text'] = info['text']
            entry['sha'] = _sha(path)
            if info['slot'] in ('natural', 'slow'):
                # A word clip fails on its own reading as often as on its carrier's, and re-hearing the
                # carrier would leave the failing reading exactly where it was.
                bp = _bare_path(d, name)
                if os.path.exists(bp):
                    entry['bare'] = hear(bp, beam=5, m=model_wide())
                    entry['bare_sha'] = _sha(bp)
            _save_cache(cache_path, cache)
            if not quiet:
                print('  re-heard %-24s %r' % (name, entry['heard']))
        rc, failed = judge(d, cache, skip, limit, quiet, compare, plant, with_fails=True,
                        only_slot=only_slot)
    return rc


def _pcm16k(path):
    """Decode any clip to 16 kHz mono PCM, which is what the recogniser wants."""
    import numpy as np
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', path,
                        '-f', 's16le', '-acodec', 'pcm_s16le', '-ar', '16000', '-ac', '1', '-'],
                       capture_output=True)
    return np.frombuffer(r.stdout, dtype='<i2')


def verify_batch(d, size=15, skip=0, limit=0, cache_path=None, cache_only=False,
                 quiet=False, compare=False, plant=None, only_slot=None):
    """The same check, transcribed in batches instead of clip by clip.

    For word and sentence clips only. A dialogue unit is a run of short lines and
    the joins drift: batched, 42 of A2U8's 46 clips were judged against the
    previous line's text and reported as failures, which anyone reading the count
    would have taken for a content fault. Transcribe dialogue clips one at a time -
    about two seconds a clip - and do not optimise that back.

    Ten hours of one-at-a-time checking for a level is not affordable, and lowering
    the model to save time would let a bad clip through. So the clips are joined
    with a fixed silence, transcribed in one pass, and split on the boundaries the
    join created. Same model, same comparison, fewer passes. The transcripts land
    in the same cache, so a unit can be checked with either path and judged once.

    If this surface ever grows tenfold, the shape to build is a screen rather than a replacement: the
    batched pass flags the clips that read differently and the single path judges only those. Two
    attempts on 2 January showed why it cannot be a replacement - with the conditioning off and the
    words assigned by span start, four of ten control clips still disagreed, from boundary bleed and
    from one genuine recognition difference. The two paths differ on hard words by nature. It is not
    built because the tree does not need it: fifty seconds a unit, under a hundred units, mechanical.
    """
    import numpy as np
    import wave
    cache = _load_cache(cache_path)
    if not cache_only:
        todo = []
        for name, info in _clips(d, skip, limit, slot=only_slot):
            entry = cache.get(name) or {}
            path = _audio_for(d, name, info)
            if os.path.exists(path) and _fresh(entry, path, info['text']):
                continue
            cache[name] = {'text': info['text']}
            if os.path.exists(path):
                cache[name]['sha'] = _sha(path)
            path = _audio_for(d, name, info)
            if os.path.exists(path):
                todo.append((name, path))
        gap = np.zeros(int(16000 * 1.0), dtype='<i2')
        for start in range(0, len(todo), size):
            chunk = todo[start:start + size]
            # The span arithmetic, which is where this was wrong: the gap before a clip was counted twice,
            # once when the clip was appended and again when the next one was measured, so every clip's
            # span started one gap further along than its audio did. A ten-clip batch drifted by ten
            # seconds, which read as a recogniser truncating words and carrying its neighbour's - the
            # control caught it as nine of ten clips disagreeing between the two paths.
            pieces, spans, pos = [gap], [], len(gap)
            for name, path in chunk:
                pcm = _pcm16k(path)
                if len(pcm) == 0:
                    continue
                spans.append((name, pos, pos + len(pcm)))
                pieces.append(pcm)
                pos += len(pcm)
                pieces.append(gap)
                pos += len(gap)
            joined = np.concatenate(pieces)
            tmp = '/tmp/batch-verify.wav'
            with wave.open(tmp, 'wb') as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(16000)
                w.writeframes(joined.tobytes())
            # Beam 5, not 1. At beam 1 the batched reading drops the leading «the» of the carrier phrase -
            # «the word is clarify» comes back «word is clarify» - and the control caught it as four of ten
            # clips disagreeing with the one-at-a-time path. The single path already re-hears a failing clip
            # on a wide beam for the same reason; the batch starts there.
            segs, _ = model().transcribe(tmp, language='en', beam_size=5, word_timestamps=True)
            said = [(w.start * 16000, w.end * 16000, w.word)
                    for sg in segs for w in (sg.words or [])]
            for name, a, b in spans:
                heard = ' '.join(t.strip() for (s0, s1, t) in said if a <= (s0 + s1) / 2 <= b).strip()
                entry = cache.setdefault(name, {})
                entry['heard'] = heard
                entry['src'] = 'batch'
                _save_cache(cache_path, cache)
            if not quiet:
                print('  pass %d: %d clips transcribed' % (start // size + 1, len(spans)))
    return judge(d, cache, skip, limit, quiet, compare, plant, only_slot=only_slot)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dir')
    ap.add_argument('--plant', help='corrupt one expectation to prove the check fails')
    ap.add_argument('--quiet', action='store_true')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--batch', type=int, default=0, help='transcribe this many clips per pass')
    ap.add_argument('--skip', type=int, default=0)
    ap.add_argument('--cache', help='file to keep transcripts in, so a long unit can be checked in pieces')
    ap.add_argument('--cache-only', action='store_true', help='judge the stored transcripts, transcribe nothing')
    ap.add_argument('--slot', help='only clips with this slot (word, sentence, natural, slow)')
    ap.add_argument('--compare', action='store_true', help='print the old string verdict beside the new one')
    a = ap.parse_args()
    fn = verify_batch if a.batch else verify
    kw = dict(skip=a.skip, limit=a.limit, cache_path=a.cache, cache_only=a.cache_only,
              quiet=a.quiet, compare=a.compare, plant=a.plant, only_slot=a.slot)
    if a.batch:
        kw['size'] = a.batch
    return fn(a.dir, **kw)


if __name__ == '__main__':
    sys.exit(main())
