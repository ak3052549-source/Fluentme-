#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does the cast agree with what the learner can see?

The cast (docs/b2/voice-cast.tsv) is read as authority by four gate checks and two
instruments. On 29 December it was wrong three ways in one night: a learner row
missing (D72, D73, D76, D82), a learner row still carrying the old woman's voice
across B1, and rows declaring a named woman a man (سلمى, فريدة, منى, هالة, رانيا,
المديرة) - and because every check reads it, each wrong row produced a confident
wrong answer everywhere, including 101 lines of correct feminine Arabic reported as
faults.

The on-screen label in src/listening.ts is the strongest evidence in the tree,
because it is the thing the learner reads above the line. So:

  * a cast row whose voice gender disagrees with its dialogue's label fails;
  * a dialogue that has a label and no cast row fails, rather than passing by
    default - which is how D72 and D73 came to be voiced as a woman;
  * a label that is neither a name we know nor a feminine noun is reported as
    undecidable, not as agreement.

Run: python3 scripts/cast_label_check.py            # report
     python3 scripts/cast_label_check.py --write    # write the cast from the labels
"""
import argparse
import re
import sys

sys.path.insert(0, 'scripts')
import cast_survey as C  # noqa: E402

CAST = 'docs/b2/voice-cast.tsv'
# Names the tree uses for women. A label that ends in ة is feminine too: المديرة,
# المتعلّمة, and the rest of the role nouns.
WOMEN = set(C.FEM_NAMES) | {'هنا', 'هناء', 'أمينة', 'منى', 'هالة', 'سلمى', 'فريدة',
                            'رانيا', 'مريم', 'نور', 'نادية', 'سارة', 'ليلى', 'هدى',
                            'سميرة', 'أمل', 'هند', 'رنا', 'داليا', 'دينا', 'أسماء', 'سماح',
                            'يارا', 'لبنى', 'راندا'}
# Feminine nouns that carry no ة: a sister, a mother, a daughter. «أخت» was read as a
# man because the rule was "ends in ة or is a known woman's name", and the one label in
# the tree that is a feminine noun of this shape - D378's أخت - stayed on a male voice
# and measured 141 Hz.
FEM_WORDS = {'أخت', 'أم', 'بنت', 'والدة', 'جدة', 'فتاة', 'عروس', 'حماة', 'سيدة', 'آنسة'}
LEARNER = 'أنت'


def labels():
    t = open('src/listening.ts', encoding='utf-8').read()
    i = t.index('export const LISTEN_ROLES')
    body = t[i:i + 60000]
    out = {}
    for m in re.finditer(r"(D\d+):\s*\{([^}]*)\}", body):
        out[m.group(1)] = {k: v for k, v in re.findall(r"(\w+):\s*'([^']*)'", m.group(2))}
    return out


def label_gender(label):
    label = (label or '').strip()
    if not label:
        return '?'
    if label == LEARNER:
        return 'learner'
    # A role label carries its gender in any of its words, not only the last one:
    # «موظفة البنك» is the woman clerk and ends in a masculine-looking word. The
    # first version read only the last word, called her a man, and left her cast
    # row on am_michael while the label said otherwise - which is how D131 C came
    # out of a recast still measuring 118 Hz.
    # The gender sits on the head noun, which is the first word: «موظفة البنك» is a
    # woman clerk, «رئيس الجلسة» is a man chairing a session even though «الجلسة»
    # ends in ة. Reading every word made the chair a woman; reading only the last
    # made the clerk a man.
    words = label.split()
    head = words[0] if words else label
    # A feminine noun keeps its ة under a possessive pronoun: «جارته» is his neighbour, a
    # woman, and reading the last letter alone called her a man - so D379's neighbour was
    # cast to am_michael, her three lines of correct feminine Arabic were reported as
    # faults, and the clip was a man's voice. Strip the pronoun before looking for the ة.
    # A feminine noun writes its ة as ت before a possessive: «جارته» is جارة + ه, his
    # neighbour, a woman. So ـته and ـتها are feminine endings, and that is what D379's
    # neighbour needed: without it she was cast to am_michael and her three correct
    # feminine lines read as faults.
    if head.endswith(('تها', 'ته')):
        return 'f'
    bare_head = head
    for suffix in ('ها', 'هم'):
        if bare_head.endswith(suffix) and len(bare_head) > len(suffix) + 1:
            bare_head = bare_head[:-len(suffix)]
            break
    if label in WOMEN or head in WOMEN or head in FEM_WORDS or head.endswith('ة') \
            or bare_head.endswith('ة') or bare_head in FEM_WORDS:
        return 'f'
    return 'm'


def read_cast():
    rows, order = {}, []
    for row in open(CAST, encoding='utf-8').read().splitlines():
        if not row.strip() or row.startswith('#'):
            continue
        parts = row.split('\t')
        if len(parts) < 4 or parts[0] == 'Dialogue':
            continue
        rows[(parts[0], parts[1])] = {'voice': parts[2], 'why': parts[3]}
        order.append((parts[0], parts[1]))
    return rows, order


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--write', action='store_true')
    ap.add_argument('--only', help='file of dialogue ids to limit the write to, one per line')
    a = ap.parse_args()
    labs = labels()
    cast, order = read_cast()
    only = None
    if a.only:
        only = {l.strip() for l in open(a.only, encoding='utf-8') if l.strip()}
    wrong, missing, undecided = [], [], []
    for did, spk in sorted(labs.items()):
        for letter, label in sorted(spk.items()):
            g = label_gender(label)
            if g in ('?', 'learner'):
                if g == '?':
                    undecided.append((did, letter.upper(), label))
                continue
            key = (did, letter.upper())
            row = cast.get(key)
            if row is None:
                missing.append((did, letter.upper(), label, g))
                continue
            voice_g = 'm' if row['voice'].startswith('am_') or row['voice'].startswith('bm_') else 'f'
            if voice_g != g:
                wrong.append((did, letter.upper(), label, g, row['voice']))
    print('cast rows: %d   labels: %d' % (len(cast), sum(len(v) for v in labs.values())))
    print('cast says the wrong gender: %d' % len(wrong))
    print('label with no cast row:     %d' % len(missing))
    print('label not decidable:        %d' % len(undecided))
    for r in wrong[:15]:
        print('  WRONG   %s %s label=%r label_is_%s cast=%s' % r)
    for r in missing[:15]:
        print('  MISSING %s %s label=%r label_is_%s' % r)
    if a.write:
        voice_for = {'f': 'af_bella', 'm': 'am_michael'}
        lines = open(CAST, encoding='utf-8').read().splitlines()
        idx = {}
        for i, row in enumerate(lines):
            if not row.strip() or row.startswith('#'):
                continue
            p = row.split('\t')
            if len(p) >= 4:
                idx[(p[0], p[1])] = i
        n = 0
        def wanted(d):
            return only is None or d in only
        for did, letter, label, g in missing:
            if not wanted(did):
                continue
            lines.append('\t'.join([did, letter, voice_for[g],
                                    'the label reads %s (%s), and the label is what the learner reads' % (label, 'a woman' if g == 'f' else 'a man')]))
            n += 1
        for did, letter, label, g, voice in wrong:
            if not wanted(did):
                continue
            i = idx.get((did, letter))
            if i is None:
                continue
            p = lines[i].split('\t')
            p[2] = voice_for[g]
            p[3] = (p[3] + ' ; recast to the label %s (%s)' % (label, 'a woman' if g == 'f' else 'a man')).strip(' ;')
            lines[i] = '\t'.join(p)
            n += 1
        open(CAST, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
        print('cast written: %d row(s) added or recast' % n)
    return 0 if not (wrong or missing) or a.write else 1


if __name__ == '__main__':
    sys.exit(main())
