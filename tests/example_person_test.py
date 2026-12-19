# -*- coding: utf-8 -*-
"""A word's English example and its Arabic example must be the same sentence.

The fault this exists for: in unit two sixteen of the twenty entries carried an
English sentence in the third person and an Arabic sentence in the first, so the
learner read "His mother is a teacher" beside "أمي مدرّسة". A reader catches it,
a test can too.

The Arabic side matches whole words only. An earlier version matched substrings
and reported thirty-two mismatches of which most were first person in both
languages, which is worse than no check: it sends a reader to look at entries
that are right.

Run: python3 tests/example_person_test.py [--selftest]
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FIRST_EN = re.compile(r"\b(my|our|mine|ours)\b", re.I)
THIRD_EN = re.compile(r"\b(his|her|their|hers|theirs)\b", re.I)
# Arabic possessives, whole tokens after the diacritics are stripped. A shadda
# inside a word splits it otherwise: منبّهي breaks into منب and هي, and هي then
# reads as third person in a first-person sentence.
FIRST_AR = set("""لي لنا معي معنا أمي أبي أختي أخي ابني ابنتي زوجتي زوجي عمي عمتي خالتي
خالي جدي جدتي حفيدي طفلي والداي والديّ عائلتي أسرتي بيتي سيارتي منبّهي هاتفي عملي""".split())
THIRD_AR = set("""له لها لهم لهن معه معها أمه أمها أبوه أبوها أخته أخوها ابنه ابنها ابنته
ابنتها زوجته زوجه زوجها عمه عمها خالته خالها جده جدها جدته جدتها طفله طفلها والداه
والداها عائلته عائلتها بيته بيتها سيارته سيارتها هاتفه هاتفها""".split())
HARAKAT = re.compile(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]')




def is_card_file(name):
    """True for the 114 unit card files, decided by the name and not by a failure.

    A skip decided by an exception is a lie about coverage: the check cannot tell a
    grammar file from a card file that is broken, so it skipped both, and the green
    line then covered words it never read. Unit card files are named a1u1.ts,
    b1u3.ts, c2u14.ts and the legacy u1.ts; every other file is not a card file, and
    a card file that will not parse stops the check.
    """
    return bool(re.match(r'^(?:[abc][0-9]+u[0-9]+|u[0-9]+)\.ts$', name))

def tokens_ar(text):
    return re.findall(r'[\u0621-\u064A]+', HARAKAT.sub('', text or ''))


def person(en, ar):
    """The possessive on the sentence's subject, in each language."""
    e = 'first' if FIRST_EN.search(en) else ('third' if THIRD_EN.search(en) else None)
    toks = tokens_ar(ar)
    a = None
    for t in toks:
        if t in FIRST_AR:
            a = 'first'
            break
        if t in THIRD_AR:
            a = 'third'
            break
    return e, a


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


def check(words):
    bad = []
    for w in words:
        e, a = person(w['ex_en'], w['ex_ar'])
        if e and a and e != a:
            bad.append((w['id'], e, a, w['ex_en'], w['ex_ar']))
    return bad


def selftest():
    """Prove the check goes red on the fault and stays green on a good pair."""
    planted = [{'id': 'X-1', 'ex_en': 'His mother is a teacher.', 'ex_ar': 'أمي مدرّسة.'}]
    clean = [{'id': 'X-2', 'ex_en': 'My mother is a teacher.', 'ex_ar': 'أمي مدرّسة.'}]
    red = check(planted)
    green = check(clean)
    print('planted third-against-first: %d flagged (must be 1)' % len(red))
    print('clean first-against-first:   %d flagged (must be 0)' % len(green))
    return 0 if len(red) == 1 and len(green) == 0 else 1


def main():
    if '--selftest' in sys.argv:
        ok = selftest() == 0
        print('PASS: the check catches a planted mismatch and clears a good pair.' if ok
              else 'FAIL: the check does not behave on the fixtures')
        return 0 if ok else 1
    words = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        if not is_card_file(os.path.basename(p)):
            continue
        try:
            data = arr(p)
        except Exception as e:
            raise SystemExit('example_person_test: %s will not parse: %s' % (os.path.basename(p), e))
        for w in data:
            if isinstance(w, dict) and w.get('ex_en') and w.get('ex_ar'):
                words.append(w)
    bad = check(words)
    print('entries %d, person mismatches %d' % (len(words), len(bad)))
    for i, e, a, en, ar in bad:
        print('  %s: English %s, Arabic %s | %s | %s' % (i, e, a, en, ar))
    if bad:
        print('FAIL: %d entries where the two examples are not the same sentence' % len(bad))
        return 1
    print('PASS: every English example and its Arabic are the same sentence.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
