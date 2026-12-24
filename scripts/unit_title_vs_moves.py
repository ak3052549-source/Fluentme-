#!/usr/bin/env python3
"""A unit's title must not name grammar the unit no longer teaches.

B1U3's title is "العمل والفلوس: gerund و infinitive" and both of its points are leaving the unit,
so after the moves it would keep a title advertising grammar a learner will not find there. That is
the kind of thing a reader catches and a check should not have to.

This reads docs/grammar-move-plan-points.tsv - the plan, so it works before the moves are made - and
compares each departing point's words with its unit's title, in English and in the Arabic terms the
titles actually use. A hit is printed; nothing is edited.

    python3 scripts/unit_title_vs_moves.py
"""
import glob, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAN = os.path.join(ROOT, 'docs/grammar-move-plan-points.tsv')
STOP = set('the and with for that from into after before about than this their other what when '
           'form forms verb verbs sentence'.split())
AR = {'المجهول': 'passive', 'الشرط': 'conditional', 'المضارع': 'present', 'الماضي': 'past',
      'المستقبل': 'future', 'الاستفهام': 'question', 'السؤال': 'question', 'الأمر': 'imperative',
      'التفضيل': 'superlative', 'المقارنة': 'comparative', 'المباشر': 'reported', 'المبني': 'passive',
      'الجر': 'preposition', 'حروف': 'preposition', 'التوكيد': 'emphasis', 'التقديم': 'inversion',
      'الشرطية': 'conditional', 'التام': 'perfect', 'المنفصل': 'participle'}


def titles():
    out = {}
    for p in glob.glob(os.path.join(ROOT, 'src/data/*u[0-9]*.ts')):
        m = re.match(r'([a-z0-9]+u\d+)\.ts$', os.path.basename(p))
        if not m:
            continue
        u = m.group(1).upper()
        s = io.open(p, encoding='utf-8').read()
        mm = re.search(r'"id":\s*"%s"[\s\S]{0,500}?"title_ar":\s*"([^"]+)"' % u, s)
        if mm:
            out[u] = mm.group(1)
    return out


def main():
    t = titles()
    hits = 0
    for line in io.open(PLAN, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        f = line.rstrip('\n').split('\t')
        unit, pid, title = f[3], f[0], f[1]
        ut = t.get(unit)
        if not ut:
            continue
        low = ut.lower()
        named = [w for w in re.findall(r'[a-zA-Z][a-zA-Z-]{3,}', title.lower())
                 if w not in STOP and w in low]
        named += ['%s~%s' % (ar, en) for ar, en in AR.items()
                  if ar in ut and en in title.lower()]
        if named:
            hits += 1
            print('title names a departing point: %s %r names %s (%s) -> %s'
                  % (unit, ut, pid, title, ', '.join(sorted(set(named)))))
    print('unit_title_vs_moves: %d title(s) name a departing point' % hits)


if __name__ == '__main__':
    main()
