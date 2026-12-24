# -*- coding: utf-8 -*-
"""The note bar: cut a note when the letters do what they usually do.

Ahmed's rule, final, 24 Dec 2026: a note goes on a card only where the spelling
misleads - a silent letter, a consonant that changes, a letter group saying
something other than its usual value, or a written vowel that is not said.
A note that says a letter makes its own sound, that ll says l, that tion says
shun, that ee says the long ee, or that a sound "is said", teaches nothing.

  python3 scripts/note_bar.py            # report what would be cut, per level
  python3 scripts/note_bar.py --apply    # rewrite the tsv files without it
"""
import io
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
    if re.match(r'the [a-z]{1,3}( in [a-z\'\- ]+)? is said', n):
        return 'announces that a sound is said'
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


def main(argv):
    import glob, os
    apply = '--apply' in argv
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for path in sorted(glob.glob(os.path.join(root, 'docs', '*-letter-notes.tsv'))):
        level = os.path.basename(path).split('-')[0].upper()
        lines = io.open(path, encoding='utf-8').read().splitlines()
        head = [l for l in lines if l.startswith('#')]
        rows = [l.split('\t') for l in lines if l and not l.startswith('#')]
        kept, cut = [], []
        for r in rows:
            reason = usual(r[2])
            (cut if reason else kept).append((r, reason))
        print('%s: %d rows, %d cut' % (level, len(rows), len(cut)))
        for r, reason in cut:
            print('   %s | %s | %s' % (r[1], r[2], reason))
        if apply and cut:
            io.open(path, 'w', encoding='utf-8').write(
                '\n'.join(head) + '\n' + '\n'.join('\t'.join(r) for r, _ in kept) + '\n')


if __name__ == '__main__':
    import sys
    main(sys.argv[1:])
