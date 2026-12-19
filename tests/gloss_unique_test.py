# -*- coding: utf-8 -*-
"""No two headwords in the bank share an Arabic gloss, and none looks like another.

Two tiles with the same gloss teach that two different English words mean one
thing, which is wrong for light and lamp and right for baggage and luggage. One
headword may hold two senses (its own note_ar), but two headwords may not share
one primary gloss, so the check reads headwords and their `ar`, never note_ar. The
test cannot tell the two cases apart, so every shared pair has to be listed in
docs/gloss-synonyms.md with its reason, and an unlisted pair fails the build.

Two passes sit on top of the synonym check, both after stripping diacritics,
because عادة and عادةً are different strings to a program and one word to a
learner:

  equal once stripped   the pair fails unless it is a listed synonym pair.
  one edit apart        the pair fails when both words are in the same unit at
                        the same part of speech, unless it is a listed synonym
                        pair or it is on docs/gloss-lookalikes.md with a reason.
                        Everywhere else the count is noise (229 pairs share root
                        letters across the bank), so the check stays in the unit,
                        where the learner sees the two tiles side by side.

Run: python3 tests/gloss_unique_test.py
"""
import glob
import json
import os
import re
import sys
import unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOC = os.path.join(ROOT, 'docs/gloss-synonyms.md')
LOOK = os.path.join(ROOT, 'docs/gloss-lookalikes.md')




def is_card_file(name):
    """True for the 114 unit card files, decided by the name and not by a failure.

    A skip decided by an exception is a lie about coverage: the check cannot tell a
    grammar file from a card file that is broken, so it skipped both, and the green
    line then covered words it never read. Unit card files are named a1u1.ts,
    b1u3.ts, c2u14.ts and the legacy u1.ts; every other file is not a card file, and
    a card file that will not parse stops the check.
    """
    return bool(re.match(r'^(?:[abc][0-9]+u[0-9]+|u[0-9]+)\.ts$', name))

def arr(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def listed(path):
    pairs = set()
    for line in open(path, encoding='utf-8'):
        if not line.startswith('|'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) < 3 or cells[0] == 'English' or set(cells[0]) <= set('- '):
            continue
        pairs.add(frozenset((cells[0], cells[1])))
    return pairs


def approved():
    return listed(DOC)


def lookalikes():
    return listed(LOOK)


def strip_marks(s):
    """The gloss as a learner sees it at 14px, without the marks that vanish."""
    s = unicodedata.normalize('NFC', s)
    return ''.join(c for c in s if not (0x064B <= ord(c) <= 0x0652 or ord(c) in (0x0670, 0x0640))).strip()



def level(word):
    """A1, A2, B1 or B2, from the unit a card belongs to. A bare U3 is A1."""
    unit = word.get('unit') or ''
    m = re.match(r'^(A1|A2|B1|B2)', unit)
    if m:
        return m.group(1)
    m = re.match(r'^([A-Za-z]+)?U\d', unit)
    return 'A1' if m else 'A1'


def first_word(gloss):
    words = re.findall(r'[\u0600-\u06ff]+', strip_marks(gloss))
    return words[0] if words else ''


def stem_first(gloss):
    """The first Arabic word of a gloss, reduced to letters a learner would call the same word.

    يقيّم and يقيّم المستوى are one word with a qualifier bolted on, and exact-match
    uniqueness cannot see it, so the stem pass compares this instead.
    """
    words = re.findall(r'[\u0600-\u06ff]+', strip_marks(gloss))
    if not words:
        return ''
    w = words[0]
    for pre in ('وال', 'بال', 'كال', 'فال', 'ال'):
        if w.startswith(pre) and len(w) > len(pre) + 2:
            w = w[len(pre):]
            break
    for pre in ('ي', 'ت', 'ن', 'أ'):
        if w.startswith(pre) and len(w) > 3:
            w = w[1:]
            break
    for suf in ('هما', 'هم', 'ها', 'كم', 'نا', 'ات', 'ون', 'ين', 'ة', 'ي'):
        if w.endswith(suf) and len(w) > len(suf) + 2:
            w = w[:-len(suf)]
            break
    return w

def one_edit(a, b):
    """0 when equal, 1 when a single insertion, deletion or substitution away, 2 otherwise."""
    if a == b:
        return 0
    if abs(len(a) - len(b)) > 1:
        return 2
    if len(a) == len(b):
        return sum(1 for x, y in zip(a, b) if x != y)
    if len(a) > len(b):
        a, b = b, a
    i = j = 0
    seen = 0
    while i < len(a) and j < len(b):
        if a[i] != b[j]:
            seen += 1
            if seen > 1:
                return 2
            j += 1
        else:
            i += 1
            j += 1
    return seen + (len(b) - j)


POS_AR = {'verb': 'فعل', 'phrasal verb': 'فعل مركب', 'noun': 'اسم', 'adjective': 'صفة', 'adverb': 'ظرف'}


def draft_words(paths):
    """Word rows from a review draft, so a unit is checked before it is code.

    The drafts carry one card per line: 12. **headword** (pos) | sense | gloss | example.
    """
    rows = []
    for path in paths:
        unit = os.path.basename(path)
        for line in open(path, encoding='utf-8'):
            m = re.match(r'^\d+\. \*\*([^*]+)\*\* \(([^)]+)\) \| ([^|]+)\| ([^|]+)\|', line)
            if not m:
                continue
            en, pos, _sense, ar = [x.strip() for x in m.groups()]
            rows.append({'en': en, 'ar': ar, 'pos': POS_AR.get(pos, pos), 'id': '%s:%s' % (unit, en), 'unit': unit})
    return rows


def main():
    words = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        name = os.path.basename(p)
        if not is_card_file(name):
            continue
        try:
            data = arr(p)
        except Exception as e:
            # A file that will not parse used to be skipped, and the check went
            # green over the words it never read. Not knowing is the failure.
            raise SystemExit('gloss_unique_test: %s will not parse: %s' % (name, e))
        for w in data:
            if isinstance(w, dict) and w.get('en') and w.get('ar'):
                words.append(w)
    drafts = [a for a in sys.argv[1:] if a.endswith('.md')]
    if drafts:
        code_en = {w['en'] for w in words}
        extra = [w for w in draft_words(drafts) if w['en'] not in code_en]
        words.extend(extra)
        print('drafts: %d cards from %d file(s)' % (len(extra), len(drafts)))
    by = defaultdict(list)
    for w in words:
        by[w['ar'].strip()].append(w)
    ok = approved()
    shared = {k: v for k, v in by.items() if len(v) > 1}
    bad = []
    for gloss, group in sorted(shared.items()):
        for i, a in enumerate(group):
            for b in group[i + 1:]:
                pair = frozenset((a['en'], b['en']))
                if pair not in ok:
                    bad.append((gloss, a['en'], a['id'], b['en'], b['id']))
    print('words %d, shared glosses %d, approved pairs %d, unapproved %d'
          % (len(words), len(shared), len(ok), len(bad)))
    for gloss, e1, i1, e2, i2 in bad:
        print('  %s: %s (%s) and %s (%s) share one gloss' % (gloss, e1, i1, e2, i2))
    # pass two: glosses that look the same once the diacritics are gone
    same = []
    near = []
    ok = approved()
    look = lookalikes()
    for i, a in enumerate(words):
        for b in words[i + 1:]:
            if a['en'] == b['en']:
                continue
            pair = frozenset((a['en'], b['en']))
            d = one_edit(strip_marks(a['ar']), strip_marks(b['ar']))
            if d == 0 and pair not in ok:
                same.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
            elif d == 1 and pair not in ok and pair not in look \
                    and a.get('unit') == b.get('unit') and a.get('pos') == b.get('pos'):
                near.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
    print('look-alike pass: %d equal once stripped, %d one edit apart in one unit, %d pairs reviewed'
          % (len(same), len(near), len(look)))
    for ga, gb, e1, i1, e2, i2 in same:
        print('  %s and %s read the same: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))
    for ga, gb, e1, i1, e2, i2 in near:
        print('  %s and %s are one letter apart in one unit: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))

    # pass three: one gloss built on another's first word (يقيّم / يقيّم المستوى)
    stems = []
    for w in words:
        st = stem_first(w['ar'])
        if len(st) >= 3:
            stems.append((st, w))
    overlap = []
    cross = []
    ok = approved()
    look = lookalikes()
    for i, (sa, a) in enumerate(stems):
        for sb, b in stems[i + 1:]:
            if a['en'] == b['en']:
                continue
            if a.get('pos') != b.get('pos'):
                continue
            # Only verb-first glosses: a compound noun (غرفة النوم) or a negated
            # phrase (غير قادر) shares its first word for reasons that teach nothing.
            if not (re.match(r'^[يتنأ]', first_word(a['ar'])) and re.match(r'^[يتنأ]', first_word(b['ar']))):
                continue
            pair = frozenset((a['en'], b['en']))
            if not (sa == sb or (len(sa) >= 3 and len(sb) >= 3 and (sa.startswith(sb) or sb.startswith(sa)))):
                continue
            # A shared stem inside one level used to fail with no way to excuse it,
            # which pushed the build towards phrases: scale back took يصغّر to keep
            # away from cut back's يقلّص, and the gloss stopped being a word. The
            # declared pair is the way out now, the same as for a shared gloss, so
            # an approved pair passes and an undeclared one fails.
            if pair in ok or pair in look:
                continue
            if level(a) == level(b):
                overlap.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
            else:
                cross.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
    print('stem pass: %d pair(s) inside one level, %d across levels, %d pairs reviewed'
          % (len(overlap), len(cross), len(look)))
    for ga, gb, e1, i1, e2, i2 in cross:
        print('  WARN across levels, record the decision in docs/gloss-lookalikes.md: '
              '%s and %s share their first word: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))
    for ga, gb, e1, i1, e2, i2 in overlap:
        print('  %s and %s share their first word: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))

    if bad:
        print('FAIL: %d pair(s) share a gloss without being listed in docs/gloss-synonyms.md' % len(bad))
    if same:
        print('FAIL: %d pair(s) read as one gloss once the diacritics are stripped' % len(same))
    if near:
        print('FAIL: %d pair(s) are one edit apart in the same unit and are not on docs/gloss-lookalikes.md' % len(near))
    if overlap:
        print('FAIL: %d pair(s) build one gloss on another\'s first word and are not reviewed' % len(overlap))
    if bad or same or near or overlap:
        return 1
    print('PASS: every shared gloss is an approved synonym pair, no two glosses read the same once stripped, '
          'no gloss is built on another\'s first word, and every close pair inside a unit is on the reviewed list.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
