#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A speaker label's sex is read from the label, and a possessive does not hide it.

1 January 2027: two labels read «صديقتك» - "your female friend" - over am_michael at 120 Hz, while
eighteen other rows of the same voice read «صديقك». The audio gender audit recorded the expected sex
as m and the verdict as agree, because the gender lexicon strips the possessive, answers for «صديق» -
the masculine - and was consulted before the label's own ending. The label was never compared with
anything, so the fault survived every check that reads the table.

The fix reads the head word's ending first: «صديقتك» is «صديقة» + «ك» and its ة is written ت before the
suffix, so the head ends in ت and the label is a woman's. And it reads the head, not the whole label,
because «صاحب الحكاية» is "the owner of the story" and the ة belongs to the story - reading the full
label's ending turned three male speakers into women on the first attempt.

This runs the audit's own --self-test, which asserts both directions through the same path the audit
uses: the planted label «صديقتك» must read f and the fixed «صديقك» must read m. A check that only
asserts one direction can go green by being wrong in the same way twice.

What it cannot conclude: that every label in the tree is right. It asserts the reading, not the rows -
the audit's table is what covers the rows, and it must be re-run for that.

Run: python3 tests/audio_gender_label_test.py
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, 'scripts', 'audio_gender_audit.py')


def main():
    r = subprocess.run(['python3', SCRIPT, '--self-test'], cwd=ROOT, capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip()
    print(out[-1500:])
    if r.returncode != 0:
        print('FAIL: the audit cannot tell a feminine label from a masculine one')
        return 1
    print('PASS: a possessive label reads its own ending, in both directions')
    return 0


if __name__ == '__main__':
    sys.exit(main())
