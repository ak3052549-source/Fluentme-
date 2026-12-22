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

It also must not ask about one level: this module globbed c1u*.ts until 20 December
2026, so every check built on it was C1-only by inheritance and read as green about
the rest of the tree. units() now derives every level from the file names, and a
level or a kind is an argument rather than the default.
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


LEVELS = ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')
UNIT_FILE = re.compile(r'^(a1|a2|b1|b2|c1|c2)?u(\d+)(grammar|dialogues|exam)?\.ts$')


def units(level=None, kind=None):
    """Every unit on disk, as (level, number), ascending.

    Derived from the file names rather than from a number someone typed, and from
    every level rather than from one: this module used to glob c1u*.ts, and every
    check that asked it was therefore C1-only by inheritance, green about every
    other level it never listed. A level or a kind narrows the answer; neither is
    the default, because the default is what a new check will get.
    """
    out = set()
    for f in glob.glob(os.path.join(DATA, '*.ts')):
        m = UNIT_FILE.match(os.path.basename(f))
        if not m:
            continue
        lvl, num, k = m.group(1) or '', int(m.group(2)), m.group(3)
        if level and lvl != level:
            continue
        if kind and k != kind:
            continue
        out.add((lvl, num))
    return sorted(out)


def numbers(level=None, kind=None):
    """The unit numbers for one level, or for every level, ascending."""
    return sorted({n for _, n in units(level, kind)})


def c1_units():
    """Every C1 unit that has a card file on disk, as integers, ascending."""
    return numbers('c1')


def c1_with(kind):
    """The C1 units that have a <kind> file (grammar, dialogues, exam), ascending."""
    return numbers('c1', kind)


KIND_SUFFIX = {'card': '', 'grammar': 'grammar', 'dialogues': 'dialogues', 'exam': 'exam'}


def paths(kind='card'):
    """Every unit file of one kind, across every level, as (key, path).

    The replacement for `glob('b2u*.ts')` and for `range(1, 41)`: a check that
    asks this reads every level, and a level that is added tomorrow is read
    without the check being edited. `kind` is one of card, grammar, dialogues,
    exam. Only files that exist are returned.
    """
    suffix = KIND_SUFFIX[kind]
    out = []
    for level, num in units():
        path = os.path.join(DATA, '%su%d%s.ts' % (level, num, suffix))
        if os.path.exists(path):
            out.append(('%su%d' % (level, num), path))
    return out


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
