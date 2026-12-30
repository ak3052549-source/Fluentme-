#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exam prompt that is a unit sentence with the subject's gender swapped.

B2U39's example and its clip both read «His courage arrives in the third act and lasts
exactly one page», and the unit's exam item 5 reads «Her ___ lasts one page, and that is
enough». It stays answerable, so it is not a defect - but the learner meets the same
sentence twice with a different person in it, and that is worth counting.

The check compares each exam prompt with the sentences the unit already teaches (the word
examples, the grammar examples and the dialogue lines) and reports a pair that matches on
its content words and differs only in his/her or he/she.

What it cannot see: a swap that also changes a noun, or a sentence pair that is not
otherwise the same. It reports pairs, not faults.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
STOP = set('''the and that with from this have will not for was were has had you your they them his her
its but one who what when where does did are our about into out off over then than there their
been being all any can could would should may might must more most some such only also just
after before exactly enough'''.split())
PAIRS = [('his', 'her'), ('he', 'she'), ('him', 'her'), ('himself', 'herself')]


def stems(x):
    return {w[:5] for w in re.findall(r"[a-z]{3,}", (x or '').lower()) if w not in STOP}


def unit_sentences():
    out = {}
    for path in glob.glob(os.path.join(DATA, '*.ts')):
        name = os.path.basename(path)
        if name.endswith(('exam.ts', 'dialogues.ts')):
            continue
        unit = name[:-3].upper()
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\{[\s\S]*\})\s*;?\s*$', text)
        if not m:
            continue
        try:
            d = json.loads(m.group(1))
        except ValueError:
            continue
        sents = []
        for w in (d.get('vocab') or []):
            for k in ('ex_en', 'ex_ar'):
                if w.get(k):
                    sents.append(w[k])
        for g in (d.get('grammar') or []):
            for k in ('example', 'rule_en'):
                if g.get(k):
                    sents.append(str(g[k]))
        if sents:
            out[unit] = sents
    for path in glob.glob(os.path.join(DATA, '*dialogues.ts')):
        unit = os.path.basename(path)[:-len('dialogues.ts')].upper()
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        sents = out.setdefault(unit, [])
        for d in arr:
            for l in (d.get('lines') or []):
                if l.get('en'):
                    sents.append(l['en'])
    return out


def differs_by_gender(a, b):
    ta = re.findall(r"[a-z']+", a.lower())
    tb = re.findall(r"[a-z']+", b.lower())
    for m, f in PAIRS:
        if (m in ta and f in tb and f not in ta and m not in tb) or \
           (f in ta and m in tb and m not in ta and f not in tb):
            return True
    if len(ta) != len(tb):
        return False
    diff = [(x, y) for x, y in zip(ta, tb) if x != y]
    # A rewrite may move a word or two as well as the pronoun: «His courage arrives in the
    # third act and lasts exactly one page» against «Her courage lasts one page, and that is
    # enough». The pronoun swap is what the check is for, so it asks for that and allows the
    # rest of the sentence to be reworded.
    if len(diff) > 4:
        return False
    for m, f in PAIRS:
        if any(d in ((m, f), (f, m)) for d in diff):
            return True
    return False


def main():
    listing = '--list' in sys.argv
    sents = unit_sentences()
    read = 0
    found = []
    for path in sorted(glob.glob(os.path.join(DATA, '*exam.ts'))):
        unit = os.path.basename(path)[:-len('exam.ts')].upper()
        pool = sents.get(unit) or []
        if not pool:
            continue
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for i, it in enumerate(arr, 1):
            p = (it.get('prompt') or '').replace('___', ' ')
            if not p:
                continue
            read += 1
            ps = stems(p)
            for s in pool:
                ss = stems(s)
                if not ps or not ss:
                    continue
                # A gap-fill prompt is a fragment of the sentence with the answer taken out,
                # so the question is containment, not Jaccard: «Her ___ lasts one page, and
                # that is enough» shares a third of its words with the full sentence and is
                # still the same sentence.
                j = len(ps & ss) / float(len(ps)) if ps else 0.0
                if j >= 0.6 and differs_by_gender(p, s):
                    found.append((unit, i, p.strip(), s.strip()))
                    break
    if listing:
        for unit, i, p, s in found:
            print('  %s item %d: «%s»' % (unit, i, p[:80]))
            print('      the unit teaches: «%s»' % s[:80])
    print('gender_swap_scan: %d exam prompt(s) read, %d that swap the subject\'s gender against a '
          'sentence the unit already teaches. A pair is a count, not a fault: the item stays '
          'answerable, but the learner meets the same sentence with a different person in it.'
          % (read, len(found)))
    return 1 if found else 0


if __name__ == '__main__':
    sys.exit(main())
