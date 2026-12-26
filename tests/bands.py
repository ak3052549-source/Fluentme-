#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The level bands the checks read, from the CEFR-J list and nothing else.

The Oxford tables are gone: his rule is that the words and the level judgements
stay but nothing of a publisher's list does, and a file of their banded words is
their list. The CEFR-J Wordlist is what this course's bands were already re-based
on, so it is the only band source here.

What it can and cannot say is the point. CEFR-J covers A1 to B2 and stops, so a
word it does not carry is **above the list's ceiling**, not below its floor, and
never "B2 by default". `band()` returns the band or None; `above_ceiling()` says
whether a word is past the list; and a check that finds an above-ceiling word
must either accept it with a recorded reason or fail - it must not band it.
"""
import io
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABLE = os.path.join(ROOT, 'docs', 'sources', 'cefrj-bands.tsv')
BANDS = ('A1', 'A2', 'B1', 'B2')


def load(path=None):
    """headword -> band, from the generated table."""
    out = {}
    for line in io.open(path or TABLE, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        f = line.rstrip('\n').split('\t')
        if len(f) >= 2:
            out[f[0].strip().lower()] = f[1].strip()
    return out


def band(word, table=None):
    return (table if table is not None else load()).get((word or '').strip().lower())


def above_ceiling(word, table=None):
    """A word the list does not carry: past B2, not below it."""
    return band(word, table) is None


def at_or_below(word, level, table=None):
    b = band(word, table)
    return b is not None and BANDS.index(b) <= BANDS.index(level)
