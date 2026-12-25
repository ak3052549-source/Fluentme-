"""A practice item and an exam item must not be the same question.

B2U24's grammar practice offered the exam's own four options, because one had been
written from the other. Practice is where the learner meets the pattern and the exam
is where it is tested, so sharing the options wastes one of them and tells the
learner the exam answer before the exam does.

The rule: within a unit, no two items may offer the same set of options, compared
after trimming and casefolding each option and sorting the set.
"""
import glob, json, os, re
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src/data')


def load(path, name):
    s = open(path, encoding='utf-8').read()
    head = 'export const %s' % name
    i = s.index(head) + len(head)
    opens = [x for x in (s.find('[', i), s.find('{', i)) if x != -1]
    return json.JSONDecoder().raw_decode(s[min(opens):])[0]


def sets_of_unit(level, n):
    out = []
    g = os.path.join(DATA, '%su%dgrammar.ts' % (level, n))
    e = os.path.join(DATA, '%su%dexam.ts' % (level, n))
    if not (os.path.exists(g) and os.path.exists(e)):
        return out
    for point in load(g, '%sU%d_GRAMMAR' % (level.upper(), n)):
        for ex in point.get('exercises', []):
            # A fix, order or say exercise has no options, so it cannot share a set of them.
            # This check read ex['options'] directly and crashed on the first such exercise it
            # met - which no B2 unit had until a point was written into one.
            if not ex.get('options'):
                continue
            out.append(('%s practice' % point['id'], ex.get('q', ''),
                        tuple(sorted(o.strip().casefold() for o in ex['options']))))
    for i, item in enumerate(load(e, '%sU%d_EXAM' % (level.upper(), n)), 1):
        out.append(('exam item %d' % i, item.get('prompt', ''),
                    tuple(sorted(o.strip().casefold() for o in item['options']))))
    return out


def control():
    """The exact shape B2U24 shipped: one practice item and one exam item offering
    the same four strings. If this comes back clean the check proves nothing."""
    items = [('B2G99 practice', 'Which sentence is right?',
              tuple(sorted(['a, b, c.', 'a, that b, c.', 'a, b, c, it is.', 'a, b, are c.']))),
             ('exam item 8', 'Which sentence is right?',
              tuple(sorted(['a, b, c.', 'a, that b, c.', 'a, b, c, it is.', 'a, b, are c.'])))]
    shared = shared_sets(items)
    assert shared == [(0, 1)], shared
    print('Control: the shipped shape (practice and exam sharing four options) is caught.')


def shared_sets(items):
    out = []
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i][2] == items[j][2]:
                out.append((i, j))
    return out


BASELINE = os.path.join(HERE, 'option_sets_baseline.json')


def current_pairs():
    bad = []
    units = 0
    # Every level, not B2 alone: the rule is that no two options in one set may both be right, and
    # it says nothing about which level the set is in. B2 alone was the scope the fault was found in.
    for path in sorted(glob.glob(os.path.join(DATA, '*u[0-9]*grammar.ts'))):
        m = re.match(r'([a-z0-9]+)u(\d+)grammar\.ts$', os.path.basename(path))
        if not m:
            continue
        items = sets_of_unit(m.group(1), int(m.group(2)))
        if not items:
            continue
        units += 1
        for i, j in shared_sets(items):
            bad.append(['%sU%d' % (m.group(1).upper(), int(m.group(2))), items[i][0], items[j][0]])
    return units, bad


def check():
    control()
    units, bad = current_pairs()
    base = json.load(open(BASELINE, encoding='utf-8'))
    known = {tuple(p) for p in base['pairs']}
    new = [p for p in bad if tuple(p) not in known]
    for n, a, b in new:
        print('FAIL %s: %s and %s offer the same options, and that pair is not in '
              'the baseline' % (n, a, b))
    print('Option sets: %d unit(s) checked, %d shared pair(s) remaining, baseline %d.'
          % (units, len(bad), base['count']))
    assert len(bad) <= base['count'], (
        'the debt went up: %d pairs against a baseline of %d' % (len(bad), base['count']))
    assert not new, ('%d new pair(s) of items sharing their options; the baseline may only '
                     'go down' % len(new))


if __name__ == '__main__':
    check()
