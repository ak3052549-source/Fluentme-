#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A verdict that names a structure the row's own panel never mentions.

The verdict is the last thing a learner reads and it is where the rule is taken away.
B2U27's item 2 verdict taught the opposite of the panel two lines above it and no test could
see it, because nothing put the two texts side by side.

This check puts them side by side cheaply. It reads the grammar term each verdict names -
present perfect, passive, gerund, reported speech and the rest - and asks whether the row's
panel (its rule, its pattern and its form labels) names the same term. A verdict that
explains an item with a structure the panel never taught is either a verdict attached to
the wrong item or a row that is teaching something it does not say it teaches, and both
need a human to read them.

What it cannot see: a verdict that contradicts the panel while using the panel's own words.
«The past perfect is used for an action completed before another» against a panel that says
the opposite is invisible here, because both name the same term. Those are what the reading
list is for; this check only keeps the list short enough to read.

Run: python3 scripts/verdict_panel_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

TERMS = [
    'present simple', 'present continuous', 'present perfect continuous', 'present perfect',
    'past simple', 'past continuous', 'past perfect continuous', 'past perfect',
    'future', 'passive', 'gerund', 'infinitive', 'modal', 'conditional', 'relative clause',
    'reported speech', 'reported', 'comparative', 'superlative', 'article', 'preposition',
    'phrasal verb', 'imperative', 'participle', 'clause', 'conjunction', 'quantifier',
    'countable', 'uncountable', 'determiner', 'pronoun', 'adverb', 'adjective', 'tense',
]


# The panels are Arabic-first, so a verdict saying "passive" is answered by a panel saying
# «المبني للمجهول». Reading only the English terms reported 30 candidates that were all
# Arabic panels naming the same structure in Arabic.
AR_TERMS = {
    'passive': ('المجهول', 'للمجهول'),
    'past': ('الماضي',),
    'present': ('المضارع',),
    'future': ('المستقبل',),
    'perfect': ('التام', 'التصريف الثالث'),
    'conditional': ('الشرط', 'الشرطي'),
    'reported': ('المنقول',),
    'gerund': ('المصدر',),
    'infinitive': ('المصدر',),
    'modal': ('الناقصة',),
    'imperative': ('الأمر',),
    'participle': ('التصريف الثالث', 'اسم المفعول'),
}


def ar_terms(text):
    t = text or ''
    return {k for k, forms in AR_TERMS.items() if any(f in t for f in forms)}


def terms(text):
    t = ' ' + re.sub(r'\s+', ' ', (text or '').lower()) + ' '
    out = set()
    for term in TERMS:
        if ' ' + term + ' ' in t or (term in t and ' ' not in term):
            out.add(term)
    return out


def rows():
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for row in arr:
            yield os.path.basename(path), row


CLEARED = os.path.join(ROOT, 'docs', 'verdict-panel-cleared.tsv')


def read_cleared():
    out = set()
    try:
        rows = io.open(CLEARED, encoding='utf-8').read().splitlines()
    except OSError:
        return out
    for row in rows:
        if not row.strip() or row.startswith('#'):
            continue
        c = row.split('\t')
        if len(c) >= 2:
            out.add((c[0].strip(), c[1].strip()))
    return out


def main():
    listing = '--list' in sys.argv
    read = 0
    flagged = []
    cleared = read_cleared()
    for where, row in rows():
        panel = ' '.join([row.get('rule_ar') or '', row.get('rule_en') or '',
                          row.get('pattern') or '', row.get('pattern_ar') or '',
                          ' '.join((f.get('label') or '') + ' ' + (f.get('example') or '')
                                   for f in (row.get('forms') or []))])
        pterms = terms(panel)
        for i, ex in enumerate(row.get('exercises') or [], 1):
            why = ex.get('why') or ''
            if not why:
                continue
            read += 1
            # Only the terms that carry a rule. «pronoun» or «clause» in a verdict is ordinary
            # explanation and the panel has no reason to say the word; «present perfect» where
            # the panel teaches the past perfect is the fault this check exists for.
            RULE = ('present', 'past', 'future', 'perfect', 'passive', 'conditional',
                    'reported', 'gerund', 'infinitive', 'modal', 'imperative', 'participle')
            vterms = {t for t in terms(why) if any(r in t for r in RULE)}
            pterms = {t for t in pterms if any(r in t for r in RULE)} | ar_terms(panel)
            if not vterms:
                continue
            extra = vterms - pterms
            if extra and (where, str(i)) not in cleared:
                flagged.append((where, row.get('title_ar') or '', i, sorted(extra), why))
    if listing:
        for where, title, i, extra, why in flagged:
            print('  %s «%s» item %d names %s, which the panel never does' % (where, title[:40], i, ', '.join(extra)))
            print('      verdict: %s' % why[:120])
    print('verdict_panel_scan: %d verdict(s) read, %d naming a structure the row\'s panel does '
          'not mention. A row here is a candidate: read it against the panel before calling it '
          'a fault, because a verdict can contradict the panel while using its own words and '
          'this check cannot see that.' % (read, len(flagged)))
    return 1 if flagged else 0


if __name__ == '__main__':
    sys.exit(main())
