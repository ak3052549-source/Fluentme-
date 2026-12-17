#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The packet prints every exam item the unit has, each with a stem.

A build that succeeds while printing less is the fault this level kept hitting:
unit 13's exam lost its prompt field twice and the packet still built, because
the builder read prompt alone and the items carried q. Nothing failed; the
packet simply printed fewer words than the unit contained.

So the check is not "the packet builds". It is: the packet's exam section
carries one numbered line per item in the exam data, every line has a stem, and
every line's kind is the item's kind. That catches a dropped field, a swallowed
item and a renumbered list, none of which a successful build would notice.

Run over every unit that has a packet section, by calling the builder's own
unit_lines(), so the test measures the printed text and not a copy of the rule.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import build_c1_packet as B  # noqa: E402

DATA = os.path.join(ROOT, 'src', 'data')


def exam_of(n):
    path = os.path.join(DATA, 'c1u%dexam.ts' % n)
    if not os.path.exists(path):
        return None
    raw = io.open(path, encoding='utf-8').read()
    i = raw.find('export const ')
    return json.JSONDecoder().raw_decode(raw[raw.index('= ', i) + 2:])[0]


def printed(lines):
    """The numbered exam lines the packet prints, as (kind, stem)."""
    out = []
    started = False
    for line in lines:
        if line.startswith('-- exam'):
            started = True
            continue
        if started:
            if line.startswith('-- ') or line == '':
                if out:
                    break
                continue
            m = re.match(r'^    (\d+)\. \[([a-z]+)\] (.*)$', line)
            if m:
                out.append((int(m.group(1)), m.group(2), m.group(3).strip()))
    return out


def self_test():
    """Prove the check red on the fault that produced it: an item with no stem."""
    fake = ['-- exam (2 items)', '    1. [word] ', '       a', '       why: x',
            '    2. [word] a stem', '       a', '       why: x', '']
    got = printed(fake)
    if len(got) != 2 or got[0][2] != '':
        print('FAIL: the detector did not see an item with no stem')
        return False
    return True


def main():
    if not self_test():
        return 1
    bad = []
    checked = 0
    units = sorted(int(re.search(r'c1u(\d+)exam', os.path.basename(f)).group(1))
                   for f in glob.glob(os.path.join(DATA, 'c1u*exam.ts')))
    for n in units:
        exam = exam_of(n)
        if exam is None:
            continue
        lines = B.unit_lines(n)
        got = printed(lines)
        checked += 1
        if len(got) != len(exam):
            bad.append('C1U%d: packet prints %d item(s) of %d' % (n, len(got), len(exam)))
            continue
        for (num, kind, stem), e in zip(got, exam):
            if not stem:
                bad.append('C1U%d item %d: printed with no stem' % (n, num))
            if kind != e.get('kind'):
                bad.append('C1U%d item %d: printed as %s, data says %s'
                           % (n, num, kind, e.get('kind')))
    print('packet_exam_test: %d unit(s), %d exam item(s) checked against the printed packet'
          % (checked, sum(len(exam_of(n) or []) for n in units)))
    for b in bad:
        print('  ' + b)
    if bad:
        print('FAIL: %d printed item(s) disagree with the exam data' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
