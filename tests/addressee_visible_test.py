#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every dialogue addresses someone at least once, in a form this tree can detect.

This replaces the old addressee_visible_test, which asked a narrower question in a way that
could not be answered: it asserted that each line's Arabic addressed the other speaker with a
visible gender form, using patterns built on vocalized Arabic. The tree is deliberately
unvocalized - marks go only on words that would otherwise be ambiguous - so on 22 December 2026
that check reported 191 dialogues as silent, and 188 of them did carry an address written
without the diacritics its patterns needed. A check that can only see 5% of the text was green
about nothing and red about the wrong things.

What it asks now, and why this one can be answered:

  does this dialogue contain at least one address a reader can actually see?

Not "does every line". A line-level claim needs to know who that line speaks to, and the data
does not carry it: a scene declaring two women is addressed one woman at a time, so a feminine
singular imperative there is correct, and a rule that said otherwise reported ten faults on
correct Arabic before it was withdrawn. A dialogue-level claim needs only that one address exist
somewhere in the scene, which is a fact about the text.

Detection uses the instrument that works on this tree: the curated pairs in
docs/arabic-imperatives.tsv, whose forms are distinctive shapes - اكتبي cannot be a noun or a
perfect verb - plus the vocalized patterns as an extra, used when the text carries marks and
never depended on. What it cannot see is a line whose only address is an unvocalized ـك suffix
on a verb, because that ending is also لكن and يمكن and يكن and a pattern on it fires on the
commonest words in the language.

A dialogue with no detectable address is a finding: the scene has no line a learner can read an
address from. Those are recorded in docs/addressee-backlog.tsv, which may only shrink - a
dialogue that gains an address fails until its row is removed. If the pairs turn out too narrow
and most dialogues come back with nothing, that count is the answer to whether this check should
exist at all, and it is printed on every run.

Run: python3 tests/addressee_visible_test.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402
import arabic_address_test as A  # noqa: E402  the curated pairs
import speaker_gender_test as G  # noqa: E402  the vocalized patterns, used as an extra

ROOT = os.path.dirname(HERE)
BACKLOG = os.path.join(ROOT, 'docs', 'addressee-backlog.tsv')

DIAC = re.compile('[\u064B-\u0652\u0670]')


def bare(text):
    return DIAC.sub('', text or '')


def forms():
    """The curated imperative forms, both genders, as a set of bare words."""
    out = set()
    for masculine, feminine in A.pairs():
        out.add(bare(masculine))
        out.add(bare(feminine))
    # A bare pronoun is a visible address to the learner even unvocalized: "أنت
    # الشخص الهادئ" is someone being spoken to, and the learner sees it. The
    # speaker-gender check must not read a bare أنت as masculine evidence - it is
    # written for women too - but visibility is a different question from evidence,
    # and this check only asks whether the line addresses anyone at all.
    out.update({'أنت', 'أنتم', 'أنتما', 'أنتن'})
    # A second-person preposition with its pronoun is visible too, in either gender:
    # "فعليك أن تسرع" is addressed to somebody and the learner reads it as such. The
    # pair table is verbs, so these were invisible and a corrected line could lose
    # the only address a dialogue had.
    out.update({'عليك', 'لك', 'معك', 'منك', 'عنك', 'عندك', 'إليك', 'بك', 'أمامك', 'خلفك'})
    return out


def tokens(ar):
    return re.findall('[\u0621-\u064A\u064B-\u0652\u0670]+', ar or '')


def strip_prefix(tok):
    for prefix in A.PREFIXES:
        if tok.startswith(prefix) and len(tok) > len(prefix) + 1:
            return tok[len(prefix):]
    return tok


def addressed(ar, table):
    """True when this line addresses someone in a form the check can see."""
    if not ar:
        return False
    # The curated forms: a distinctive shape, no guessing.
    for tok in tokens(ar):
        if bare(strip_prefix(tok)) in table:
            return True
    # The vocalized patterns, when the line carries marks. An extra, never the basis.
    if DIAC.search(ar) and (G.FEM_ADDRESS.search(ar) or G.MASC_ADDRESS.search(ar)
                            or G.feminine_after_an(ar)):
        return True
    return False


def backlog():
    """Dialogues the tree carries with no detectable address. May only shrink."""
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 1 and parts[0] != 'dialogue':
            out.add(parts[0])
    return out


def main():
    listing = '--list' in sys.argv
    table = forms()
    silent = []
    checked = 0
    with_address = 0
    for key, path in U.paths('dialogues'):
        for dialogue in U.load(path):
            checked += 1
            hits = sum(1 for line in dialogue.get('lines') or []
                       if addressed(line.get('ar'), table))
            if hits:
                with_address += 1
            else:
                silent.append((key.upper(), dialogue['id'],
                               (dialogue.get('scene_ar') or '')[:50]))
            if listing:
                print('%s %s: %d addressed line(s)' % (key.upper(), dialogue['id'], hits))

    known = backlog()
    new = [s for s in silent if s[1] not in known]
    stale = [k for k in known if k not in {s[1] for s in silent}]
    for unit, did, scene in new[:40]:
        print('FAIL %s %s: no line addresses anyone in a form this tree can show | %s'
              % (unit, did, scene))
    for did in stale[:20]:
        print('FAIL stale backlog row %s now addresses someone; remove it' % did)
    print('addressee_visible_test: %d dialogue(s) read, %d address someone detectably, '
          '%d do not (%d new, %d in the backlog), %d stale row(s)'
          % (checked, with_address, len(silent), len(new), len(silent) - len(new), len(stale)))
    if checked == 0:
        print('addressee_visible_test: no dialogue file matched, so this check has not run')
        return 1
    return 1 if (new or stale) else 0


if __name__ == '__main__':
    sys.exit(main())
