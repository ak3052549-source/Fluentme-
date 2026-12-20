"""One list of English inflections, read by every test that needs one.

There were five of these before: bank_test held two maps, and each pilot test held
its own copy of a third. Every new unit found a verb the copy did not know, and the
failure each time was a unit that looked wrong when the map was wrong. So the forms
live here, once, and the callers read them.

`shows_en` is the rule "this example uses this headword": the exact word, its
regular forms, or a documented irregular. It is the only implementation of that
rule in the repository.
"""
import os
import re

# Irregular forms that a regular -s/-ed/-ing rule cannot produce. Keyed by the
# base form, valued with every form a card's example may legitimately use.
# The irregular forms are a file, not a table grown here one word at a time. Three
# times a unit found a hole: -est, the doubled consonant, and bear/born. A table
# extended by the failure that finds it makes every later unit a test case for the
# table, and the tree never asserts what the table covers. docs/sources/irregular-verbs.tsv
# is the whole list now, with its source and licence in its own header, and
# tests/verb_forms_test.py names every verb headword in the bank that the list and the
# spelling rules together cannot account for.
IRREGULAR_FILE = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    'docs', 'sources', 'irregular-verbs.tsv')


def _load_irregular(path=IRREGULAR_FILE):
    """Read the form sets: base, past, past participle, one set per row."""
    out = {}
    with open(path, encoding='utf-8') as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            parts = [p for p in line.split('\t') if p]
            if len(parts) < 2:
                continue
            base, forms = parts[0], parts[1:]
            out.setdefault(base, [])
            for form in forms:
                if form not in out[base]:
                    out[base].append(form)
    return out


IRREGULAR = _load_irregular()

# What no past-tense list can carry: the present forms of be and the third person of
# have. Everything else a card may need is either in the file or produced by the
# spelling rules below.
PRESENT_IRREGULAR = {
    'be': ['am', 'is', 'are', 'being'],
    'have': ['has'],
}
for _base, _extra in PRESENT_IRREGULAR.items():
    IRREGULAR.setdefault(_base, [])
    for _form in _extra:
        if _form not in IRREGULAR[_base]:
            IRREGULAR[_base].append(_form)



# A past form back to the headword it belongs to, for exam answers that use one.
PAST_TO_BASE = {}
for base, forms in IRREGULAR.items():
    for form in forms:
        PAST_TO_BASE.setdefault(form, base)


# What a headword may look like in a sentence, written as data rather than as
# branches, so a reader can see the matcher's whole coverage without reconstructing
# it from the code. Each set is a rule about spelling, and each was earned by a card
# that read as unmet:
#
#   PLAIN_SUFFIXES      added to the word as written        walk -> walked, walks
#   DROP_FINAL_E        the final e goes first             hope -> hoping
#   FINAL_Y             the y becomes i                    carry -> carried
#   DOUBLED_CONSONANT   the last letter doubles            rebut -> rebutted, big -> biggest
#
# DOUBLED_CONSONANT was missing -est until 20 December 2026, so "the biggest of
# the three" did not show the card big and the card read as taught nowhere.
VOWELS = 'aeiou'
PLAIN_SUFFIXES = ('s', 'es', 'ed', 'd', 'ing', 'er', 'est', 'ly')
DROP_FINAL_E = ('ing', 'ed', 'er', 'est')
FINAL_Y = ('ies', 'ied', 'ier', 'iest')
DOUBLED_CONSONANT = ('ing', 'ed', 'er', 'est')


def forms_of(word):
    """Every form of an English word that a sentence may use for it."""
    w = (word or '').strip().lower()
    out = {w}
    if not w or ' ' in w:
        return out
    for suffix in PLAIN_SUFFIXES:
        out.add(w + suffix)
    if w.endswith('e'):
        for suffix in DROP_FINAL_E:
            out.add(w[:-1] + suffix)
    if w.endswith('y'):
        for suffix in FINAL_Y:
            out.add(w[:-1] + suffix)
    if len(w) > 2 and w[-1] not in VOWELS and w[-2] in VOWELS and w[-3] not in VOWELS:
        for suffix in DOUBLED_CONSONANT:
            out.add(w + w[-1] + suffix)
    out |= set(IRREGULAR.get(w, []))
    return out


en_forms = forms_of  # the name bank_test has always used


def token_forms(token):
    """The forms one word of a phrasal verb may take: base, regular, irregular."""
    t = (token or '').strip().lower()
    out = {t}
    if t.endswith('y'):
        out |= {t[:-1] + 'ied', t[:-1] + 'ies'}
    out |= set(IRREGULAR.get(t, []))
    return out


def shows_en(sentence, word):
    """Whether the sentence uses the word: the only implementation of this rule."""
    text = (sentence or '').lower()
    if not word:
        return False
    if any(re.search(r'\b' + re.escape(f) + r'\b', text) for f in forms_of(word)):
        return True
    tokens = [t for t in re.split(r'\s+', word.strip().lower()) if t]
    if len(tokens) > 1:
        pos = -1
        for t in tokens:
            m = re.compile(r'\b(?:' + '|'.join(re.escape(f) for f in token_forms(t)) + r')\w*\b'
                           ).search(text, pos + 1)
            if not m:
                return False
            pos = m.start()
        return True
    return False


def base_of(token):
    """The headword a past form belongs to: the irregular map first, then the
    regular -ed / -ied / doubled-consonant spellings.

    The regular side is a spelling rule, not a dictionary: it cannot tell that
    "decided" ends in -e while "needed" does not. That is acceptable here because
    it only proposes the card an exam answer refers to, and a proposal that finds
    no card fails the test loudly rather than passing it quietly. The irregular
    side, which is what actually goes wrong, is exact.
    """
    t = (token or '').strip().lower()
    if t in PAST_TO_BASE:
        return PAST_TO_BASE[t]
    if t.endswith('ied') and len(t) > 4:
        return t[:-3] + 'y'
    if t.endswith('ed') and len(t) > 3:
        stem = t[:-2]
        if len(stem) > 2 and stem[-1] == stem[-2] and stem[-1] not in 'aeiou':
            return stem[:-1]          # popped -> pop, planned -> plan
        # turned -> turn, announced -> announce: a verb ending in -e keeps it, and
        # the -ed form is the one that looks like it dropped it.
        return stem + 'e' if stem.endswith(('nc', 'rg', 'v', 'us', 'iz', 'is', 'as', 'at', 'cre')) else stem
    if t.endswith('d') and len(t) > 2:
        return t[:-1]                  # announced -> announce
    return t


def past_of(answer):
    """The answer with a leading past mapped back to its headword."""
    return re.sub(r'^(\w+)\b', lambda m: base_of(m.group(1)), answer or '')
