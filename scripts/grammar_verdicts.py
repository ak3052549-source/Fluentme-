#!/usr/bin/env python3
"""Print every grammar row's panel and verdicts side by side, for reading.

Why this exists: a verdict is the last thing a learner reads and it is where the rule is
taken away. B2U27's item 2 verdict taught the opposite of the panel two lines above it and
no test could see it, because nothing put the two texts next to each other. This does.

    python3 scripts/grammar_verdicts.py            # every row, for reading
    python3 scripts/grammar_verdicts.py --unit B2U27
    python3 scripts/grammar_verdicts.py --count    # rows, verdicts, per level
"""
import argparse
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def level_of(path, text):
    m = re.search(r'"level":\s*"([A-Z0-9]+)"', text)
    if m:
        return m.group(1)
    m = re.match(r'([a-z]\d)u\d+grammar\.ts$', os.path.basename(path))
    return m.group(1).upper() if m else '?'


def rows():
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'src/data/*grammar.ts'))):
        text = open(f, encoding='utf-8').read()
        m = re.search(r'=\s*(\[.*\]);\s*$', text, re.S)
        if not m:
            continue
        try:
            data = json.loads(m.group(1))
        except Exception as e:
            sys.exit('grammar_verdicts: %s does not parse as JSON: %s' % (f, e))
        lvl = level_of(f, text)
        for g in data:
            out.append({
                'file': os.path.basename(f),
                'level': g.get('level') or lvl,
                'unit': g.get('unit', ''),
                'id': g.get('id', ''),
                'title': g.get('title_ar', ''),
                'rule': g.get('rule_ar', ''),
                'examples': g.get('examples') or [],
                'exercises': g.get('exercises') or [],
            })
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--unit')
    ap.add_argument('--level')
    ap.add_argument('--count', action='store_true')
    args = ap.parse_args()
    rs = rows()
    if args.unit:
        rs = [r for r in rs if r['unit'] == args.unit]
    if args.level:
        rs = [r for r in rs if r['level'] == args.level]
    if args.count:
        per = {}
        for r in rs:
            d = per.setdefault(r['level'], [0, 0])
            d[0] += 1
            d[1] += len(r['exercises'])
        tot = [0, 0]
        for lv in sorted(per):
            print('%-4s rows %3d  verdicts %4d' % (lv, per[lv][0], per[lv][1]))
            tot[0] += per[lv][0]
            tot[1] += per[lv][1]
        print('all  rows %3d  verdicts %4d' % (tot[0], tot[1]))
        return
    for r in rs:
        print('=' * 78)
        print('%s %s  %s  %s' % (r['level'], r['unit'], r['id'], r['title']))
        print('PANEL: ' + r['rule'])
        if r['examples']:
            print('EXAMPLES: ' + ' | '.join(r['examples']))
        for i, ex in enumerate(r['exercises']):
            opts = ex.get('options') or []
            ans = ex.get('answer')
            right = opts[ans] if isinstance(ans, int) and 0 <= ans < len(opts) else ''
            print('  [%d] %s  Q: %s' % (i + 1, ex.get('kind', ''), ex.get('q', ex.get('prompt', ''))))
            if opts:
                print('      KEY: %s' % right)
            print('      WHY: %s' % ex.get('why', ''))


if __name__ == '__main__':
    main()
