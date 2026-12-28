"""No explanation may name an option by its position.

The options are shuffled when the item renders, so "the first uses is with a
plural" points at a different option on every sitting. The learner reads a
confident sentence about the wrong thing, on the same screen as the thing it
describes. docs/positional-why-backlog.tsv records the ones already written; it
may only shrink, and a new one fails here by name.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs', 'positional-why-backlog.tsv')
PAT = re.compile(r'\bthe (first|second|third|fourth|fifth)\b', re.I)


def current():
    out = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'src', 'data', '*.ts'))):
        text = open(path, encoding='utf-8').read()
        for m in re.finditer(r'"why":\s*"([^"]*)"', text):
            why = m.group(1)
            if PAT.search(why):
                out.append((os.path.basename(path), why.replace('\n', ' ')[:90]))
    return out


def main():
    now = current()
    if not os.path.exists(BACKLOG):
        print('FAIL: docs/positional-why-backlog.tsv is missing')
        return 1
    known = set()
    for line in open(BACKLOG, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) == 2:
            known.add((parts[0], parts[1]))
    new = [r for r in now if r not in known]
    stale = [r for r in known if r not in set(now)]
    for f, why in new:
        print('FAIL: %s names an option by position: %s' % (f, why))
    for f, why in stale:
        print('FAIL: backlog row no longer matches the tree (stale, remove it): %s - %s' % (f, why))
    print('positional why strings: %d now, %d in the backlog' % (len(now), len(known)))
    return 1 if (new or stale) else 0


if __name__ == '__main__':
    sys.exit(main())
