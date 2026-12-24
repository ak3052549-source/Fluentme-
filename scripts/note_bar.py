# -*- coding: utf-8 -*-
"""Cut a letter note when the letters do what they usually do (Ahmed, 24 Dec)."""
import re

CITE = re.compile(r'the ([a-z]{1,5}(?: [a-z]{1,5})?) in ([a-z][a-z\'\- ]*)')
CITE2 = re.compile(r'the ([a-z]{1,5}(?: [a-z]{1,5})?) says')
OWN = set('bdfghjklmnpqrstvwz')
DOUBLED = {'ll': 'l', 'ff': 'f', 'ss': 's', 'pp': 'p', 'tt': 't', 'mm': 'm',
           'nn': 'n', 'rr': 'r', 'dd': 'd', 'bb': 'b', 'gg': 'g', 'zz': 'z', 'ck': 'k'}
GROUPS = {'tch': 'ch', 'ch': 'ch', 'sh': 'sh', 'th': 'th',
          'tion': 'shun', 'tial': 'shul', 'ee': 'the long ee', 'ea': 'the long ee',
          'oo': 'the long oo', 'ar': 'ar', 'or': 'or', 'aw': 'aw', 'ay': 'ay',
          'oi': 'oy', 'oy': 'oy', 'ow': 'ow', 'oa': 'oh'}


def _letters(note):
    m = CITE.search(note)
    if m:
        return m.group(1)
    m = CITE2.search(note)
    return m.group(1) if m else ''


def _ident(letters, note):
    m = re.search(r'says ([A-Za-z\-]+)', note)
    if not m:
        return False
    return re.sub(r'[^a-z]', '', m.group(1).lower()) == letters.replace(' ', '')


def usual(note):
    letters = _letters(note)
    n = note.lower()
    L = letters.replace(' ', '')
    # a cluster of ordinary consonants announced as "said" (bl, br, nt, st) teaches nothing;
    # the phrasing alone is not the test, the letters are.
    if 'is said' in n and len(L) >= 2 and all(ch in OWN for ch in L):
        return 'a cluster of ordinary consonants announced as said'
    if _ident(letters, note):
        return 'spells the sound back with the same letters'
    m = re.search(r'says ([a-z\-\' ]+)', n)
    said = m.group(1).strip() if m else ''
    tok = said.split()[0] if said else ''
    if L and len(L) == 1 and L in OWN and tok == L:
        return '%s says its own sound' % L
    if L in DOUBLED and tok == DOUBLED[L]:
        return '%s says %s, its usual value' % (L, DOUBLED[L])
    if L in GROUPS and said.startswith(GROUPS[L]):
        return '%s as %s, its usual value' % (L, GROUPS[L])
    if L in ('a', 'e', 'i', 'o', 'u') and 'is short' in n:
        return 'a short vowel is its usual value'
    return ''
