#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Where a unit's listen row and its exam ask the same question, do they key the same answer?

B2U38's exam item 12 asked who fetches the missing person and keyed «The man», while the
unit's listen row asked the same question over the same clip and accepted «Nour» - the
woman, who is the one who says «I will fetch him». The learner answered the clip correctly
and was marked wrong, and nothing in the tree compared the two keys.

This check does that comparison. For every exam listening item it finds the row item that
asks the same thing about the same listening, and then asks whether the option the exam
keys is the option the row keys. Paraphrase is normal, so an option matches another when
their content words overlap; a row key with no match among the exam's options is reported
as unmatched rather than wrong.

What it cannot do: decide which of the two is right. The row has been the better witness
every time this has come up, so every report names the row's key first and the exam's
second, and a human reads it before anything changes.

Run: python3 scripts/row_exam_key_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
STOP = set('''the and that with from this have will not for was were has had you your they them
his her its but one who what when where does did are our about into out off over then than
there their been being all any can could would should may might must more most some such
only also just after before'''.split())


def stems(x):
    return {w[:5] for w in re.findall(r"[a-z]{3,}", (x or '').lower()) if w not in STOP}


def listen_no(q):
    m = re.search(r'listening\s*(\d)', q or '', re.I)
    return int(m.group(1)) if m else None


def dialogue_units():
    """Which unit each dialogue belongs to, from the data file that holds it."""
    out = {}
    for path in glob.glob(os.path.join(DATA, '*dialogues.ts')):
        unit = os.path.basename(path)[:-len('dialogues.ts')].upper()
        text = io.open(path, encoding='utf-8').read()
        for d in re.findall(r'"id":\s*"(D\d+)"', text):
            out[d] = unit
    return out


def rows():
    """The listen rows in src/listening.ts, grouped by the unit their dialogue belongs to."""
    text = io.open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    did_unit = dialogue_units()
    out = {}
    for m in re.finditer(r'(D\d+)\s*:\s*\[', text):
        unit = m.group(1)
        i = m.end()
        depth = 1
        while i < len(text) and depth:
            if text[i] == '[':
                depth += 1
            elif text[i] == ']':
                depth -= 1
            i += 1
        block = text[m.end():i - 1]
        items = []
        for it in re.finditer(r'\{ q: "([^"]+)", options: \[(.*?)\], answer: (\d+), why: (\"[^\"]*\"|\'[^\']*\')', block, re.S):
            opts = [a or b for a, b in re.findall(r'"([^"]*)"|\'([^\']*)\'', it.group(2))]
            if opts and int(it.group(3)) < len(opts):
                items.append({'q': it.group(1), 'options': opts, 'answer': int(it.group(3)),
                              'why': it.group(4).strip('\"\'')})
        unit = did_unit.get(m.group(1))
        if unit:
            out.setdefault(unit, []).extend(items)
    return out


def exams():
    out = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*exam.ts'))):
        unit = os.path.basename(path)[:-len('exam.ts')].upper()
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for it in arr:
            if it.get('kind') == 'listen' and it.get('options') and isinstance(it.get('answer'), int):
                if it['answer'] < len(it['options']):
                    out.setdefault(unit, []).append(it)
    return out


def best_match(q, why, items, n):
    """The row item that asks this question about the same listening.

    The reveal is the identity, not the question text. «What does Mariam say about the
    straight bowls» and «what does the woman say about the bowls that are not straight»
    are two different items on two different lines, and matching them on question words
    paired them - which is how a comparison check starts inventing disagreements.
    """
    qs = stems(q)
    ws = stems(why)
    best, score = None, 0.0
    for it in items:
        if listen_no(it['q']) != n:
            continue
        s = stems(it['q'])
        if not s:
            continue
        j = len(qs & s) / float(len(qs | s))
        if ws and stems(it.get('why')) and (ws & stems(it['why'])):
            j += 0.5
        if j > score:
            best, score = it, j
    return best if score >= 0.75 else None


def key_of(opts, ans):
    return opts[ans]


def match_option(key, options):
    ks = stems(key)
    best, score = None, 0.0
    for o in options:
        s = stems(o)
        if not s:
            continue
        j = len(ks & s) / float(len(ks | s))
        if j > score:
            best, score = o, j
    return (best, score) if score >= 0.5 else (None, score)


def main():
    listing = '--list' in sys.argv
    R, E = rows(), exams()
    compared = 0
    disagreements = []
    unmatched = []
    for unit, eitems in sorted(E.items()):
        ritems = R.get(unit) or []
        if not ritems:
            continue
        for it in eitems:
            n = listen_no(it.get('prompt'))
            if n is None:
                continue
            row = best_match(it['prompt'], it.get('why') or '', ritems, n)
            if not row:
                continue
            compared += 1
            rkey = key_of(row['options'], row['answer'])
            ekey = key_of(it['options'], it['answer'])
            if stems(rkey) & stems(ekey):
                continue
            same, score = match_option(rkey, it['options'])
            if same is not None:
                disagreements.append((unit, it['prompt'], rkey, ekey, same))
            else:
                unmatched.append((unit, it['prompt'], rkey, ekey))
    if listing:
        for unit, q, rkey, ekey, same in disagreements:
            print('  %s: %s' % (unit, q))
            print('      row keys «%s»; the exam keys «%s», though its own options carry «%s»'
                  % (rkey, ekey, same))
        for unit, q, rkey, ekey in unmatched:
            print('  %s: %s' % (unit, q))
            print('      row keys «%s»; the exam keys «%s» and no option matches the row' % (rkey, ekey))
    print('row_exam_key_scan: %d row/exam pair(s) compared, %d disagree on the key, %d where '
          'the row\'s key has no counterpart in the exam. It cannot say which is right: the row '
          'is the better witness until a disagreement is read.' % (compared, len(disagreements), len(unmatched)))
    return 1 if (disagreements or unmatched) else 0


if __name__ == '__main__':
    sys.exit(main())
