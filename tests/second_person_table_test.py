#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every address in a dialogue agrees with the gender the scene gives its addressee,
read from a curated table of the second-person forms this tree actually uses.

The hand pass caught four forms in A2 unit 8 that no check could see - متفرّغ،
تتأخر، تستطيع، سافر - because the address check only knows the imperative pairs in
docs/arabic-imperatives.tsv and the vocalized patterns in speaker_gender_test. The
lesson of that night, in the parent's words: the hand pass is the one step no check
can stand in for, and "I remembered to do it" is the guarantee that failed.

This test is that step made mechanical. It reads docs/arabic-second-person.tsv, a
curated table of masculine/feminine second-person pairs, finds the masculine form of
a pair in a line whose addressee the scene gives as a woman (or the feminine form
where the addressee is a man), and reports it. Findings are listed in
docs/second-person-backlog.tsv, which may only shrink.

1 January 2027: this check read ZERO over 7,242 lines with a known cast, and an audit reading
seven units by eye found three addresses in one clip. The zero was not a pass, it was a
tokeniser. Two blind spots, both now closed:

  Diacritics split a word. The token pattern stops at a haraka, so «تردّي» arrived as «ترد» and
  «ي» - and the masculine form then looked present in the line, which is exactly the condition
  that silences the rule. The table's own forms carried their diacritics too, so a form with a
  shadda could never match the same form in the text. Both sides are stripped before comparing.

  A word carries its conjunction. «فأخبرينا» is «أخبرينا» with a ف in front and a set membership
  test cannot see it. Every token is now also tried with و ف ل ب ك or ثم removed.

With both closed the same instrument found four, all addressing a man, and found nothing else
across the tree. A zero from a check whose forms cannot match its own text is worth nothing;
that is what this header is here to keep in front of the next person who reads a zero from it.

Run: python3 tests/second_person_table_test.py [--list]
"""
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import unit_files as U            # noqa: E402
import speaker_gender_test as G   # noqa: E402  the cast resolution, reused

TABLE = os.path.join(ROOT, 'docs', 'arabic-second-person.tsv')
BACKLOG = os.path.join(ROOT, 'docs', 'second-person-backlog.tsv')


def pairs():
    out = []
    if not os.path.exists(TABLE):
        return out
    for line in io.open(TABLE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3 and p[0] != 'kind':
            # The table's forms carry their own diacritics, and the line's are stripped before it
            # is split into words. Both sides have to be read the same way or a form with a shadda
            # in it never matches the same form in the text - which is how «تردّي» stayed invisible.
            strip = lambda w: re.sub(r'[\u064B-\u0652\u0670\u0640]', '', w.strip())
            out.append((p[0].strip(), strip(p[1]), strip(p[2])))
    return out


def backlog():
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out.add((p[0], p[1]))
    return out


def cast_of(dialogue, roles):
    who = [l.get('who') for l in dialogue['lines'] if l.get('who')]
    speakers = sorted(set(who))
    if len(speakers) != 2:
        return {}, None
    lab = roles.get(dialogue['id'], {})
    exc, _ = G.exceptions(), None
    # The cast file is where Ahmed's decision (the learner is a man in every level)
    # is recorded per dialogue, so it decides before the letter's default. Without it
    # this check called every corrected A2 line a masculine form aimed at a woman.
    cast = G.cast_gender()
    gender = {}
    for s in speakers:
        gender[s] = (exc.get((dialogue['id'], s))
                     or G.label_gender(lab.get(s))
                     or cast.get((dialogue['id'], s))
                     or G.VOICE_GENDER.get(s))
    return gender, speakers


def main():
    listing = '--list' in sys.argv
    table = pairs()
    if not table:
        print('second_person_table_test: FAIL -- no table, so this check asserted nothing')
        return 1
    roles = G.roles()
    known = backlog()
    fails, listed = [], []
    checked = 0
    for key, path in U.paths('dialogues'):
        unit = key.upper()
        for d in G.payload(path):
            gender, speakers = cast_of(d, roles)
            if not speakers:
                continue
            for i, l in enumerate(d['lines'], 1):
                ar, w = l.get('ar') or '', l.get('who')
                if not ar or not w:
                    continue
                other = [s for s in speakers if s != w][0]
                g = gender.get(other)
                if g not in ('f', 'm'):
                    continue
                checked += 1
                # Diacritics break a word in two. The token pattern stops at a haraka, so «تردّي»
                # arrives as «ترد» and «ي» - and the masculine form then looks present, which is
                # exactly the condition that silences this check. Found 1 January 2027: the audit
                # read «لا تردّي على تلك الرسالة» by eye in a clip this test had passed. The marks
                # are removed before the split; the letters are what carries the address.
                seq = re.findall(r'[\u0621-\u064A]+', re.sub(r'[\u064B-\u0652\u0670\u0640]', '', ar))
                # A word carries its conjunction: «فأخبرينا» is «أخبرينا» with a ف in front, and a
                # set membership test on the whole token cannot see it. The audit read that line by
                # eye in a clip this check had passed, which is what a blind spot looks like from
                # the outside. Every token is also tried with a leading conjunction or preposition
                # removed: و ف ل ب ك, and ثم.
                def forms(tok):
                    out = {tok}
                    if len(tok) > 3 and tok[0] in 'وفلبك':
                        out.add(tok[1:])
                    if len(tok) > 4 and tok.startswith('ثم'):
                        out.add(tok[2:])
                    return out
                words = set()
                for tok in seq:
                    words |= forms(tok)
                bad = None
                for kind, masc, fem in table:
                    # An adjective's masculine form can only be a man, so it is
                    # evidence when the addressee is a woman. A verb's masculine
                    # form is also the third person feminine, so it is never read;
                    # only its feminine form is, and only for a man.
                    # An adjective describes the person it follows, so it counts
                    # as an address only when أنت is within three words before it.
                    # "طبيب الأسنان مشغول" describes the dentist, not the listener.
                    if kind == 'adj' and g == 'f' and masc in words and fem not in words:
                        for k, tok in enumerate(seq):
                            if tok != masc:
                                continue
                            window = seq[max(0, k - 3):k]
                            if any(t.startswith('أنت') for t in window):
                                bad = masc
                                break
                    if kind == 'verb' and g == 'm' and fem in words and masc not in words:
                        bad = fem
                    if bad:
                        break
                if not bad:
                    continue
                loc = (unit, '%s.%d' % (d['id'], i))
                msg = '%s %s.%d (speaker %s): "%s" addresses %s, who is %s in this scene' % (
                    unit, d['id'], i, w, bad, other, 'female' if g == 'f' else 'male')
                (listed if loc in known else fails).append((loc, msg))
    if listing:
        for loc, msg in listed + fails:
            print('  ' + msg)
    new = [m for loc, m in fails if loc not in known]
    stale = [k for k in known if k not in {loc for loc, _ in fails}]
    for unit, loc in stale[:20]:
        print('FAIL stale row %s %s: no finding there any more' % (unit, loc))
    for m in new[:40]:
        print('FAIL ' + m)
    if new or stale:
        print('FAIL: %d new address(es) and %d stale backlog row(s)' % (len(new), len(stale)))
        return 1
    print('second_person_table_test: %d line(s) with a known cast, %d listed, no new addresses'
          % (checked, len(listed)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
