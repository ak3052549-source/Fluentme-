#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Arabic address must agree with the person being addressed.

speaker_gender_test resolves who is speaking and who is addressed, and checks the
forms that carry a pronoun. An imperative carries none: اطبع and اطبعي differ by
one letter and nothing in the sentence says which is which. Unit 14 shipped eight
masculine imperatives given to women, in all three of its dialogues, and every
check passed.

The pairs come from docs/arabic-imperatives.tsv, a curated list, and not from a
rule. A morphological rule cannot tell اكتب/اكتبي from اختيار/اختياري or
يوم/يومي, and a check that cries wolf twenty times for every real fault is a
check that gets switched off.

The addressee is resolved the way speaker_gender_test resolves it: A and C are
voiced as women and B as a man in every recording, so the letter the other
speaker is recorded in is the addressee's gender.

What it covers: an imperative whose masculine form cannot be read as anything
else. What it does not cover, and now stays silent about rather than guessing:

  * a masculine form that begins with hamza (أرسل, أعد), because the same letters
    spell the first person perfect: unit 16's D263:16 said "I will send" and the
    check named it as a masculine imperative given to a woman, which was wrong,
    and a wrong instruction is worse than silence;
  * the number of the address, so a dual imperative passes as long as its gender
    is right;
  * a pronoun attached to a verb, so تنقضانها passes;
  * a masculine imperative written with the feminine suffix present in the line
    for another reason.

A reader found the dual and the pronoun faults; the check is silent about both.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
PAIRS = os.path.join(ROOT, 'docs', 'arabic-imperatives.tsv')
EXCEPTIONS = os.path.join(ROOT, 'docs', 'b2', 'voice-exceptions.tsv')
ROLES = {}

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import speaker_gender_test as SGT  # noqa: E402  the label reader, one copy
# The letters whose default is a woman, when nothing else decides. A is no longer one
# of them: Ahmed's decision of 29 December 2026 makes the learner a man in every level,
# and docs/b2/voice-cast.tsv is where that is recorded per dialogue. The cast is read
# first, below; this set is only the fallback for a dialogue the cast does not name.
WOMEN = {'C'}
PENDING = SGT.pending_levels()


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def pairs():
    out = []
    for line in io.open(PAIRS, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        cells = line.split('\t')
        if len(cells) >= 2 and cells[0] != 'masculine':
            out.append((cells[0].strip(), cells[1].strip()))
    return out


def exceptions():
    """Dialogues whose casting the level moved, with their own gender record.

    The voice map is the default, and docs/b2/voice-exceptions.tsv is where a
    scene that is written for the other gender is recorded. A check that ignores
    it would report every line of those dialogues as a fault.
    """
    out = {}
    if not os.path.exists(EXCEPTIONS):
        return out
    for line in io.open(EXCEPTIONS, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        cells = line.split('\t')
        if len(cells) >= 3:
            out[cells[0].strip()] = cells[2].strip()
    return out


SCENE_WOMEN = {'معلنتان', 'معلنتين', 'معلنات', 'باحثتان', 'باحثتين', 'باحثات',
               'موظفتان', 'موظفتين', 'مديرتان', 'مديرتين', 'سيدتان', 'سيدتين',
               'صحفيتان', 'صحفيتين', 'معلمتان', 'معلمتين', 'طبيبتان', 'طبيبتين',
               'ناقدتان', 'ناقدتين', 'أختان', 'صديقتان', 'صديقتين', 'محاميتان', 'محاميتين', 'صحافيتان', 'صحافيتين'}
SCENE_MEN = {'معلنان', 'معلنين', 'باحثان', 'باحثين', 'موظفان', 'موظفين',
             'مديران', 'مديرين', 'سيدان', 'سيدين', 'صحفيان', 'صحفيين',
             'معلمان', 'معلمين', 'طبيبان', 'طبيبين'}


UNKNOWN = set()

# A dual word in a scene is not always a participant: b2u20's scene names a desk
# with two screens. A scene that names an unclassified dual word fails the check
# until someone either classifies it or records here why it is not a person.
NOT_A_PARTICIPANT = {'b2u20': 'بشاشتين is two screens on a desk, not two people'}


def scene_gender(scene, dialogue=None):
    """Who the scene says is talking, when it says so in the dual or the plural.

    The voice map is a default, not a fact about this dialogue. Unit 21's three
    scenes open with معلنتان, two women, and the Arabic addressed a man through
    all sixty lines; the gender was written down in the scene field and nothing
    read it. Only a dual or a plural participant word is trusted here, because a
    scene that names one man and one woman says nothing about who is addressed.
    """
    toks = set(tokens(scene or ''))
    if toks & SCENE_WOMEN:
        return 'f'
    if toks & SCENE_MEN:
        return 'm'
    # A scene that names a participant word this list does not know used to fall
    # through to the voice map and read every line as addressed by the map's
    # default. That is a silent pass: unit 25's sixty lines were read as addressed
    # to a man because ناقدتان was not on the list. A scene that opens with a dual
    # or plural participant word is now an error until the word is classified.
    # Only the opening words of a scene name its participants; a تان elsewhere is
    # a number, a verb or an adjective (ستين, يثبتان, مختلفتين).
    if (dialogue or '') in NOT_A_PARTICIPANT:
        return None
    for tok in tokens(scene or '')[:3]:
        if tok.endswith(('تان', 'تين')) and tok not in SCENE_WOMEN and tok not in SCENE_MEN:
            UNKNOWN.add(tok)
    return None


PREFIXES = ('\u0648', '\u0641', '\u062b\u0645', '\u0644')


def tokens(ar):
    """The words of a line, each also offered without a conjunction in front.

    The check compares whole tokens, so فابدأ never equals ابدأ and unit 22's two
    imperatives went unseen while unit 21's bare انظر was caught. The same word
    wearing a و, ف, ثم or ل in front is the same word, and it is offered both ways
    so neither spelling hides the other.
    """
    out = []
    for w in re.findall(r'[\u0621-\u064a\u064b-\u0652]+', ar):
        plain = ''.join(c for c in w if not (0x064b <= ord(c) <= 0x0652))
        out.append(plain)
        for pre in PREFIXES:
            if not plain.startswith(pre):
                continue
            rest = w[len(pre):]
            # A damma on the first radical after the prefix marks a passive verb,
            # and وقد وُضع is not the imperative ضع. The mark decides, so the
            # stripped form is offered only when the mark is not there.
            if rest[:1] == '\u064f':
                continue
            if len(plain) > len(pre) + 2:
                out.append(plain[len(pre):])
    return out


def main():
    global ROLES
    ROLES = SGT.roles()
    prs = pairs()
    excs = exceptions()
    if not prs:
        print('FAIL: no imperative pairs loaded from %s' % PAIRS)
        return 1
    bad = []
    checked = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))) + sorted(glob.glob(os.path.join(DATA, 'c1u*dialogues.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9]+)_DIALOGUES = \[', raw)
        if not m:
            continue
        unit = m.group(1)
        # A level whose learner lines are not rewritten yet is not judged here: it is on
        # the same pending list speaker_gender_test reads, with the same owner and the
        # same trigger (that level's render). Named, not skipped silently.
        lv = re.match(r'[ABC][12]', unit.upper())
        if lv and lv.group(0) in PENDING:
            continue
        for d in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            for i, line in enumerate(d['lines'], 1):
                checked += 1
                who = line['who']
                other = next((l['who'] for l in d['lines'] if l['who'] != who), who)
                exc = excs.get(d['id'])
                scene = scene_gender(d.get('scene_ar'), unit.lower())
                # The on-screen label decides, as it does in speaker_gender_test:
                # the letter a character is recorded in stopped being the truth on
                # 26 December 2026, when 133 dialogues were found voicing a speaker
                # against their label and the label was ruled the authority.
                label_g = SGT.label_gender(ROLES.get(d['id'], {}).get(other))
                if label_g:
                    to_woman = label_g == 'f'
                elif scene and not exc:
                    to_woman = scene == 'f'
                elif exc in ('f', 'm') and who in ('A', 'B', 'C'):
                    # whole-dialogue recast: the letter no longer decides
                    to_woman = exc == 'f' if other == who else (exc == 'f')
                    to_woman = (exc == 'f')
                else:
                    cast = SGT.cast_gender().get((d['id'], other))
                    to_woman = (cast == 'f') if cast else (other in WOMEN)
                toks = set(tokens(line['ar']))
                for masc, fem in prs:
                    if masc.startswith('\u0623'):
                        # hamza-initial: the same letters are the first person perfect
                        continue
                    if to_woman and masc in toks and fem not in toks:
                        bad.append((unit, d['id'], i, 'to a woman: %s, not %s' % (masc, fem), line['ar'][:70]))
                    elif not to_woman and fem in toks and masc not in toks:
                        bad.append((unit, d['id'], i, 'to a man: %s, not %s' % (fem, masc), line['ar'][:70]))
    print('arabic_address_test: %d pair(s), %d line(s) checked' % (len(prs), checked))
    # Coverage, per unit, from this run: how many lines this check could actually
    # test and how many it could not. A unit whose dialogues never address the
    # other speaker in a gendered imperative is a unit this check cannot verify,
    # and that has to be visible rather than read as a pass.
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))) + sorted(glob.glob(os.path.join(DATA, 'c1u*dialogues.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9]+)_DIALOGUES = \[', raw)
        if not m:
            continue
        unit = m.group(1)
        lines = addressed = 0
        for d in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            for line in d['lines']:
                lines += 1
                toks = set(tokens(line['ar']))
                if any(masc in toks or fem in toks for masc, fem in prs):
                    addressed += 1
        print('  %s: %d line(s), %d carried an addressed form this check can read, %d did not'
              % (unit, lines, addressed, lines - addressed))
    # Proven red on purpose: an unclassified dual word in a scene must stop the build.
    if UNKNOWN:
        print('FAIL: scene participant word(s) this check cannot classify: %s' % ', '.join(sorted(UNKNOWN)))
        print('      add each to SCENE_WOMEN or SCENE_MEN, or the scene reads as addressed to the default gender.')
        return 1
    # The allowance is per unit and written down in docs/c1/c1-gate-backlog.md.
    # A listed unit may not go over its number, and a unit that is not listed has
    # no allowance at all, so every unit written from 20 onward is enforced from
    # its first commit.
    ALLOWANCE = {'B1U4': 3, 'B1U5': 8, 'B1U6': 4, 'B1U7': 3, 'B1U8': 1, 'B1U9': 1,
                 'B2U5': 1, 'B2U9': 1, 'B2U2': 1}
    counts = {}
    for unit, did, i, why, text in bad:
        counts[unit] = counts.get(unit, 0) + 1
    # Named out loud on every run, including a passing one: a finding this check
    # does not enforce is still a finding, and the word "known" made it read as
    # background. The C1 units here are older than the C1 pass and were not in its
    # scope; the B1 and B2 units are outside C1 altogether.
    exempt = {u: c for u, c in counts.items() if u in ALLOWANCE}
    for u in sorted(exempt):
        print('  EXEMPT %s: %d finding(s) not enforced, backlog records %d'
              % (u, exempt[u], ALLOWANCE[u]))
    if exempt:
        print('arabic_address_test: %d finding(s) exempt in %d unit(s): %s'
              % (sum(exempt.values()), len(exempt),
                 ', '.join('%s %d' % (u, exempt[u]) for u in sorted(exempt))))
    over = [u for u, c in counts.items() if c > ALLOWANCE.get(u, 0)]
    for unit, did, i, why, text in bad:
        if counts.get(unit, 0) <= ALLOWANCE.get(unit, 0):
            continue
        print('  %s %s:%d %s | %s' % (unit, did, i, why, text))
    if over:
        print('FAIL: %d unit(s) with more address findings than the backlog allows' % len(over))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
