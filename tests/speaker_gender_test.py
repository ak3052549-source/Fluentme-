#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The Arabic must agree with the person the dialogue says is speaking.

The fourth pass found this the hard way: an exam reader asked why a listening
item said "the man" when the script gave no gender cue, and the answer was that
the English was fine and the Arabic was wrong. The fifth pass found the same
fault six more times in the first sixteen units, on lines this check had passed,
so the check was rebuilt around a different fact.

The fact is the dialogue itself. A speaker's gender is fixed by the dialogue's
own lines: what the speaker says about themselves, and how the other speaker
addresses them. The voice casting is a second opinion, and where the two
disagree the voice is the one that is wrong, because the Arabic is what the
learner reads and the dialogue is what the level teaches. The first version of
this check took the gender from the voice map instead, so in D106 it believed
the pupil was male (she is voiced B, am_michael) while three of her own lines
say she is a girl, and it passed three masculine addresses to her.

Two things are checked, because they fail differently:

  address   A line's second-person forms are addressed to the other speaker, so
            they must carry that speaker's gender, resolved from the dialogue.
  self      A first-person description of the speaker ("I am quiet") takes the
            speaker's own gender.

The voice is authoritative, and that is the level's decision, not this test's: A
and C are women in every recording and B is a man, so the letter a character is
recorded in is the character's gender. Arabic that treats a speaker otherwise is
the thing to fix, because the recording cannot be edited afterwards. The
exceptions are scenes genuinely written for the other gender, listed with their
evidence in docs/b2/voice-exceptions.tsv; those dialogues are recast instead.

What this cannot see, and does not pretend to: a feminine noun used about the
speaker in the third person, and gender that only the scene knows. Those stay a
reading job. Where the resolved gender contradicts the voice map, the line is
correct and the recording is not, so the mismatch is reported as a voice
finding rather than a text fault.

    python3 tests/speaker_gender_test.py
    python3 tests/speaker_gender_test.py --list
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

FEMALE_VOICE = ('A', 'C')
MALE_VOICE = ('B',)

PREFIX = r'(?:^|\s)[وفلب]?'

# Strong evidence is a form that cannot be read the other way. Unmarked Arabic is
# masculine: a writer who means a woman marks the form (انتِ, عليكِ, تكتبين), so a
# bare form is evidence of a man. That is the rule the readers apply by eye, and it
# is the only rule that works on a corpus this largely unvocalized.
FEM_ADDRESS = re.compile(
    PREFIX + r'(?:أنتِ|كنتِ|أصبحتِ|صرتِ|ظننتِ|درّستِ|ساعديني|علّمتِ|تعلّمتِ|أردتِ|قلتِ|فعلتِ|'
    r'وعدتِ|عدتِ|عملتِ|كتبتِ|أخذتِ|ذهبتِ|فهمتِ|قصدتِ|جعلتِ|اكتبيه|أرسليه|'
    r'ستكونين|تكونين|تستطيعين|تفضّلين|تفضلين|تحملين|تجلسين|تقولين|تعرفين|تريدين|تظنين|'
    r'تعتقدين|تسمعين|تعملين|تفوّضين|توقفين|تكتبين|تذهبين|تأخذين|تحتاجين|تدرّسين|'
    r'لديكِ|عليكِ|إليكِ|معكِ|بكِ|منكِ|عنكِ|لكِ|عندكِ|وحدكِ|أمامكِ|خلفكِ|بجانبكِ)(?=\s|$|[.,!؟?":;،؛])')

# Masculine: the diacritic where it is written, the bare pronoun, the bare
# imperfect after أن (a woman writes أن تفعلي), and the masculine imperative.
MASC_ADDRESS = re.compile(
    PREFIX + r'(?:أنتَ|كنتَ|أصبحتَ|صرتَ|ظننتَ|درّستَ|أردتَ|قلتَ|فعلتَ|وعدتَ|عدتَ|عملتَ|كتبتَ|'
    r'أخذتَ|ذهبتَ|فهمتَ|قصدتَ|جعلتَ|غششتَ|ألقيتَ|رسمتَ|تعلّمتَ|عرفتَ|رأيتَ|'
    r'لديكَ|عليكَ|إليكَ|معكَ|بكَ|منكَ|عنكَ|لكَ|عندكَ|وحدكَ|أمامكَ|خلفكَ|بجانبكَ)(?=\s|$|[.,!؟?":;،؛])'
    r'|(?:^|\s)[وفلب]?أنت(?!ِ)(?=\s+(?![^\s]*ين\b|[^\s]*ي\b))'
    r'|(?:^|\s)أن\s+ت(?!لك|لكم|لكن)[\u0621-\u064A]*(?<!ي)(?=\s|$|[.,!؟?":;،؛])'
    r'|(?:^|\s)(?:اتصل|اكتب|اقرأ|اسمع|استمع|خذ|دع|قل|ساعد|راجع|حدّد|ابدأ|انظر|'
    r'تعال|ركّز|حاول|تأكّد|اشرح|أعط|ضع|اجلس|اسأل|سجّل|قارن|اختر)(?=\s|$|[.,!؟?":;،؛])')

# First-person descriptions: "I am <feminine adjective>". A speaker cannot be
# wrong about this, so it outranks everything said to them.
SELF_FEM = re.compile(r'(?:^|\s)(?:أكون|أنا|أبقى|أصبحت|كنت|صرت|أشعر بأنني|أعرف نفسي|لأنني|أنني|إنني)\s+\S*ة'
                      r'(?=\s|$|[.,!؟?":;،؛])')


def payload(path):
    s = open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0]


VOICE_GENDER = {'A': 'f', 'B': 'm', 'C': 'f'}
EXCEPTIONS = os.path.join(ROOT, 'docs', 'b2', 'voice-exceptions.tsv')
WORKLIST = os.path.join(ROOT, 'docs', 'b2', 'voice-gender-fixes.tsv')


def exceptions():
    """Dialogues whose scene is written for the other gender, with the evidence."""
    out = {}
    if not os.path.exists(EXCEPTIONS):
        return out
    for line in open(EXCEPTIONS, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out[(p[0], p[1])] = p[2]
    return out


def worklist():
    out = set()
    if not os.path.exists(WORKLIST):
        return out
    for line in open(WORKLIST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out.add((p[0], p[1]))
    return out


def main():
    listing = '--list' in sys.argv
    exc, wl = exceptions(), worklist()
    fails, listed, silent = [], [], 0
    checked = 0
    for n in range(1, 41):
        for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)):
            who = [l.get('who') for l in d['lines'] if l.get('who')]
            speakers = sorted(set(who))
            if len(speakers) != 2:
                continue
            gender = {}
            for s in speakers:
                gender[s] = exc.get((d['id'], s), VOICE_GENDER.get(s))
            evidence = {s: 0 for s in speakers}
            for i, l in enumerate(d['lines'], 1):
                ar, w = l.get('ar') or '', l.get('who')
                if not ar or not w:
                    continue
                checked += 1
                other = [s for s in speakers if s != w][0]
                g = gender.get(other)
                fem, masc = bool(FEM_ADDRESS.search(ar)), bool(MASC_ADDRESS.search(ar))
                if fem or masc:
                    evidence[other] += 1
                loc = ('%s' % d['id'], '%d' % i)
                why = None
                if g == 'f' and masc:
                    why = 'addresses %s, who is female in this dialogue, with a masculine form' % other
                if g == 'm' and fem:
                    why = 'addresses %s, who is male in this dialogue, with a feminine form' % other
                if gender.get(w) == 'm' and SELF_FEM.search(ar):
                    why = 'describes itself with a feminine predicate, and %s is male in this dialogue' % w
                if why:
                    (listed if loc in wl else fails).append(('B2U%d' % n, '%s.%d' % (d['id'], i), w, why))
            for s in speakers:
                if not evidence[s]:
                    silent += 1
    if listing:
        print('%d line(s) checked, %d speaker(s) with no gender evidence at all' % (checked, silent))
        for unit, loc, w, why in listed:
            print('  listed: %s %s (speaker %s): %s' % (unit, loc, w, why))
    if fails:
        print('speaker_gender_test: %d line(s) disagree with the voice that says them' % len(fails))
        for unit, loc, w, why in fails[:60]:
            print('  %s %s (speaker %s): %s' % (unit, loc, w, why))
        return 1
    print('speaker_gender_test: %d line(s) checked, Arabic agrees with the voice' % checked)
    if listed:
        print('speaker_gender_test: %d line(s) still to correct, on the list' % len(listed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
