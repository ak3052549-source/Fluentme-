#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The Arabic must agree with the voice that says the line.

The fourth pass found this the hard way: an exam reader asked why a listening
item said "the man" when the script gave no gender cue, and the answer was that
the English was fine and the Arabic was wrong. D107's key line is speaker B, B is
the male voice (SPEAKER_VOICE in scripts/generate_dialogue_audio.py: A af_heart,
B am_michael, C af_bella), and three of B's lines carried feminine forms.

Neither reader could have found it alone: the English reader had no casting and
the Arabic reader had no prompt. So the rule lives here.

Two things are checked, because they fail differently:

  address   A line's second-person forms are addressed to the other speaker, so
            they must carry that speaker's gender. A line to B takes masculine
            forms; a line to A or C takes feminine ones.
  self      A first-person description of the speaker ("I am talkative") takes
            the speaker's own gender, so a line spoken by B cannot carry a
            feminine predicate.

What this cannot see, and does not pretend to: a feminine noun used about the
speaker in the third person, and gender that only the scene knows. Those stay a
reading job.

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

FEMALE = ('A', 'C')
MALE = ('B',)

# Second-person forms. Feminine ones address a woman, masculine ones a man.
FEM_ADDRESS = re.compile(r'(?:^|\s)(أنتِ|كنتِ|أصبحتِ|ستكونين|تستطيعين|تفضّلين|تفضلين|'
                         r'تحملين|تجلسين|تقولين|تعرفين|تريدين|تظنين|تعتقدين|'
                         r'تسمعين|لديكِ|عليكِ|إليكِ|معكِ|بكِ)(?=\s|$|[.,!؟?])')
# Only forms that can ONLY be second person masculine. A bare imperfect verb
# (تحمل, تقول) is also third person, so it is not evidence of anything and is
# deliberately absent: a check that fires on those would have failed 33 lines,
# most of them correct.
MASC_ADDRESS = re.compile(r'(?:^|\s)(أنتَ|كنتَ|أصبحتَ|لديكَ|عليكَ|إليكَ|معكَ|بكَ)'
                          r'(?=\s|$|[.,!؟?])')

# First-person descriptions: "I am <adjective>" where the adjective is feminine.
SELF_FEM = re.compile(r'(?:^|\s)(أكون|أنا|أبقى|أشعر بأنني|أعرف نفسي)\s+\S*ة'
                      r'(?=\s|$|[.,!؟?])')


def payload(path):
    s = open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def main():
    listing = '--list' in sys.argv
    fails = []
    checked = 0
    for n in range(1, 41):
        for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)):
            who = [l.get('who') for l in d['lines'] if l.get('who')]
            speakers = sorted(set(who))
            for i, l in enumerate(d['lines'], 1):
                ar = l.get('ar') or ''
                w = l.get('who')
                if not ar or not w:
                    continue
                checked += 1
                others = [s for s in speakers if s != w]
                # address: only meaningful when there is exactly one other speaker
                if len(others) == 1:
                    other = others[0]
                    if other in MALE and FEM_ADDRESS.search(ar):
                        fails.append(('B2U%d' % n, '%s.%d' % (d['id'], i), w,
                                      'addresses the male speaker with a feminine form'))
                    if other in FEMALE and MASC_ADDRESS.search(ar):
                        fails.append(('B2U%d' % n, '%s.%d' % (d['id'], i), w,
                                      'addresses the female speaker with a masculine form'))
                if w in MALE and SELF_FEM.search(ar):
                    fails.append(('B2U%d' % n, '%s.%d' % (d['id'], i), w,
                                  'describes the male speaker with a feminine predicate'))
    if listing:
        print('%d line(s) checked' % checked)
    if fails:
        print('speaker_gender_test: %d line(s) disagree with the voice that says them'
              % len(fails))
        for unit, loc, w, why in fails[:60]:
            print('  %s %s (speaker %s): %s' % (unit, loc, w, why))
        return 1
    print('speaker_gender_test: %d line(s) checked, Arabic agrees with the voice'
          % checked)
    return 0


if __name__ == '__main__':
    sys.exit(main())
