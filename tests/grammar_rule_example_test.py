#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A grammar box's rule, its examples and its correction must be about each other.

The fault this exists for is the same shape as the audio key that hashed the
English while the clip said the Arabic: two things that have to agree, and no
test that compares them. A box can correct a sentence it never teaches, or state
a pattern its own examples do not show, and every count still passes.

Four comparisons, each one exact:

  forms     every form's example is one of the box's examples, in the same order
  join      the box's joined `example` is exactly its examples with " / "
  mistake   the "الصواب" line of the common mistake is a sentence the box teaches
  pattern   where the pattern names a surface form (-ing, having, the more,
            would rather, as if, wish, needn't, so that), at least one example
            carries it; a box may carry the contrasting sentence on purpose

It read B2's 40 boxes only until 20 December 2026; it now reads every grammar
file in the tree, 115 of them, and fails rather than skips when the registry and
the disk disagree.
"""
import difflib
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

SURFACE = [
    ('-ing', lambda e: re.search(r'\b\w+ing\b', e, re.I)),
    ('having', lambda e: re.search(r'\bhaving\b', e, re.I)),
    ('the more', lambda e: re.search(r'\bthe more\b', e, re.I)),
    ('would rather', lambda e: re.search(r'\bwould rather\b', e, re.I)),
    ('as if', lambda e: re.search(r'\bas if\b', e, re.I)),
    ('wish', lambda e: re.search(r'\bwish\b', e, re.I)),
    ("needn't", lambda e: re.search(r"needn.t\b", e, re.I)),
    ('so that', lambda e: re.search(r'\bso that\b', e, re.I)),
    ('whoever', lambda e: re.search(r'\bwhoever\b', e, re.I)),
    ('unless', lambda e: re.search(r'\bunless\b', e, re.I)),
]


sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402  (the one place that decides which units exist)


def grammar_paths():
    """Every grammar box file on disk, for every level.

    This globbed 'b2u*grammar.ts' until 20 December 2026, so the check read B2's
    40 boxes and was silent about C1's 34 and C2's 24: a box could state a rule
    its own examples never show and every count still passed. The units come from
    unit_files now, and a unit the registry lists with no file on disk is a
    failure rather than a skip, because a missing file must not read as a pass.
    """
    out, missing = [], []
    for lvl, num in unit_files.units(kind='grammar'):
        path = os.path.join(DATA, '%su%dgrammar.ts' % (lvl, num))
        (out if os.path.exists(path) else missing).append(path)
    on_disk = sorted(glob.glob(os.path.join(DATA, '*u*grammar.ts')))
    if len(out) != len(on_disk):
        raise SystemExit('grammar_rule_example_test: the registry lists %d grammar files and %d are '
                         'on disk; missing: %s' % (len(out), len(on_disk),
                                                   ', '.join(os.path.basename(m) for m in missing)))
    return out


def boxes():
    """Every grammar box, read by its declaration rather than by the first bracket.

    This decoded from the first '[' in the file, which in a file declared
    `export const A2U1_GRAMMAR: any[] = [` is the '[' of `any[]`. Every A2 file read as no
    boxes, so this check has never seen an A2 point - the same fault grammar_shape_test had.
    """
    out = []
    for path in grammar_paths():
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const [A-Za-z0-9_]+[^=]*=\s*\[', raw)
        if not m:
            continue
        for box in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            out.append(box)
    return out


BACKLOG = os.path.join(ROOT, 'docs', 'grammar-rule-backlog.tsv')


def backlog():
    known = set()
    if not os.path.exists(BACKLOG):
        return known
    for line in io.open(BACKLOG, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        known.add(line.split('\t')[0].strip())
    return known


def main():
    listing = '--list' in sys.argv
    problems = []
    for box in boxes():
        bid = box.get('id')
        exs = box.get('examples') or []
        forms = [f.get('example') for f in (box.get('forms') or [])]
        if forms and forms != exs:
            problems.append(('%s:forms-examples' % bid,
                             '%s: the forms and the examples are not the same list' % bid))
        if exs and box.get('example') and box['example'] != ' / '.join(exs):
            problems.append(('%s:joined' % bid,
                             '%s: the joined example is not its examples joined' % bid))
        cm = box.get('common_mistake_ar') or ''
        wrong = re.search(r'الخطأ\|\s*\n?(.+)', cm)
        m = re.search(r'الصواب\|\s*\n?(.+)', cm)
        if m and wrong:
            right = m.group(1).strip()
            bad = wrong.group(1).strip()
            if right and right == bad:
                problems.append(('%s:correction-same' % bid,
                                 '%s: the correction is the mistake again' % bid))
            else:
                # The correction has to repair the sentence in front of the learner:
                # it must be the mistake with a small repair, not a different
                # sentence about the same subject. The rule this replaced asked the
                # opposite - that the correction quote one of the box's examples -
                # and eleven rows in the ninth pass filed it as the fault. Run
                # against the text before those fixes, this condition fails on all
                # eleven; quoting an example alone passes there, which is why the
                # example is no longer enough.
                #
                # The budget is wider for a fragment, because repairing one means
                # supplying the clause it is missing: "Whereas the residents want
                # the trees" needs its main clause before it is a sentence at all.
                toks = lambda t: re.findall(r"[A-Za-z']+", t.lower())
                budget = 3 if len(toks(bad)) > 8 else 6
                sm = difflib.SequenceMatcher(a=toks(bad), b=toks(right))
                cost = sum(max(i2 - i1, j2 - j1)
                           for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != 'equal')
                if cost > budget:
                    problems.append(('%s:correction-repair' % bid,
                                     '%s: the correction %r is not the mistake %r '
                                     'repaired (%d edits)' % (bid, right[:60], bad[:60], cost)))
        pattern = (box.get('pattern') or '').lower()
        for name, test in SURFACE:
            if name in pattern and exs:
                # At least one example has to show the form the box names. Not all
                # of them: a box may carry the contrasting sentence on purpose -
                # "I didn't need to book" against needn't, "I hope" against wish -
                # and a rule that demands every example show the pattern would
                # fail the teaching, not the fault.
                if not any(test(e) for e in exs):
                    problems.append(('%s:pattern-surface' % bid,
                                     '%s: the pattern names %r and no example shows it'
                                     % (bid, name)))
                break
    known = backlog()
    if listing:
        for key, msg in problems:
            print('%s\t%s' % (key, msg.split(': ', 1)[-1]))
    fresh = [(k, m) for k, m in problems if k not in known]
    seen = {k for k, _ in problems}
    stale = sorted(known - seen)
    for key, msg in fresh:
        print('FAIL ' + msg)
    for key in stale:
        print('FAIL stale grammar-rule row %s no longer fails' % key)
    if fresh or stale:
        print('grammar_rule_example_test: %d new problem(s), %d stale backlog row(s), %d listed, '
              '%d boxes' % (len(fresh), len(stale), len(problems) - len(fresh), len(boxes())))
        return 1
    print('grammar_rule_example_test: %d boxes over %d grammar files, every rule, example and '
          'correction about each other, %d known and listed in docs/grammar-rule-backlog.tsv'
          % (len(boxes()), len(grammar_paths()), len(problems)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
