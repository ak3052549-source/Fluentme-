#!/usr/bin/env python3
"""The C2 banding file must describe the tree that is here now.

docs/c2/c2-bands.tsv carries one row per C2 card, and the whole level's band
argument is read from it. On 24 December it was found describing a tree that no
longer existed: 840 rows, only 252 of whose ids were still cards, because units
1 to 14 had been rebuilt and their slots held different words under the same
ids. Every below-B2 count read from it was wrong, and the mistake cost a day of
work on a premise that had already gone.

So the file is checked against the cards rather than trusted: every card has a
row, every row has a card, and nothing is counted on either side that the other
does not have. Regenerate with

    python3 scripts/cefrj_bands.py --list '<CEFR-J Wordlist Ver1.6.xlsx>' --write
"""
import glob, io, json, os, re, sys

BANDS = ('A1', 'A2', 'B1', 'B2', 'above B2')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def card_ids():
    ids = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/c2u*.ts')),
                    key=lambda x: int(re.search(r'u(\d+)', os.path.basename(x)).group(1))):
        s = io.open(p, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9_]+) =', s)
        if not m:
            sys.exit('c2_bands_test: no exported array in %s' % os.path.basename(p))
        i = s.index('[', m.end())
        for c in json.JSONDecoder().raw_decode(s[i:])[0]:
            if isinstance(c, dict) and c.get('en') and c.get('id'):
                ids.append(c['id'])
    return ids


def rows():
    path = os.path.join(ROOT, 'docs/c2/c2-bands.tsv')
    out = []
    for n, line in enumerate(io.open(path, encoding='utf-8').read().splitlines(), 1):
        if not line.strip() or line.startswith('#'):
            continue
        f = line.split('\t')
        if len(f) < 5:
            sys.exit('c2_bands_test: %s line %d has %d columns, needs 5' % (path, n, len(f)))
        if f[3] not in BANDS:
            sys.exit('c2_bands_test: %s line %d band %r is not one of %s'
                     % (path, n, f[3], ', '.join(BANDS)))
        out.append((f[0], f[3]))
    return out


def main():
    cards = card_ids()
    banded = rows()
    have = [r[0] for r in banded]
    missing = [c for c in cards if c not in set(have)]      # a card with no row
    extra = [h for h in have if h not in set(cards)]        # a row with no card
    dupes = sorted({h for h in have if have.count(h) > 1})
    if missing or extra or dupes:
        for c in missing[:20]:
            print('c2_bands_test: card with no row: %s' % c)
        for h in extra[:20]:
            print('c2_bands_test: row with no card: %s' % h)
        for h in dupes[:20]:
            print('c2_bands_test: card banded twice: %s' % h)
        print('c2_bands_test: FAILED %d cards, %d rows, %d missing, %d extra, %d duplicate'
              % (len(cards), len(banded), len(missing), len(extra), len(dupes)))
        sys.exit(1)
    print('c2_bands_test: ok %d cards, %d rows, none missing, none extra' % (len(cards), len(banded)))


if __name__ == '__main__':
    main()
