#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One place that decides which units exist.

Three checks have now failed the same way: a unit list written by hand stopped at
the last unit the writer remembered. The exam reuse check walked range(1, 14) and
called unit 14 clean; the dialogue echo check walked range(1, 13) and stayed quiet
about unit 15's echoes; each was found only because a reader had already found the
fault by hand.

A check must ask the tree which units exist, never a number someone typed. Import
this and call it, so the fourth check does not get written with a range either.
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def c1_units():
    """Every C1 unit that has a card file on disk, as integers, ascending."""
    out = set()
    for f in glob.glob(os.path.join(DATA, 'c1u*.ts')):
        m = re.match(r'c1u(\d+)(grammar|dialogues|exam)?\.ts$', os.path.basename(f))
        if m:
            out.add(int(m.group(1)))
    return sorted(out)


def c1_with(kind):
    """The C1 units that have a <kind> file (grammar, dialogues, exam), ascending."""
    out = set()
    for f in glob.glob(os.path.join(DATA, 'c1u*%s.ts' % kind)):
        m = re.match(r'c1u(\d+)%s\.ts$' % kind, os.path.basename(f))
        if m:
            out.add(int(m.group(1)))
    return sorted(out)


def longest_shared_run(a, b):
    """The longest run of consecutive words that appears in both sentences.

    Containment is not enough to catch reuse. Unit 20's exam stems were card
    sentences with one word swapped, and unit 20's dialogue lines were card
    sentences with a clause added: both pass `x in y` and neither is a new
    sentence. Comparing on a shared run asks the question the rule needs - did
    this line take six or more of its words in order from that sentence.
    """
    at, bt = a.split(), b.split()
    if not at or not bt:
        return 0
    best = 0
    prev = [0] * (len(bt) + 1)
    for i in range(len(at) - 1, -1, -1):
        cur = [0] * (len(bt) + 1)
        for j in range(len(bt) - 1, -1, -1):
            if at[i] == bt[j]:
                cur[j] = prev[j + 1] + 1
                if cur[j] > best:
                    best = cur[j]
        prev = cur
    return best
