#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the C2 word list from the recognised C2 sources, and record where each word came from.

A word and its level are facts and belong to nobody; a particular list's selection and arrangement is
what is owned. So this reads several C2 sources and takes headwords only - no wording, no ordering, no
entries - and every word carries the sources that carried it. Nothing here reproduces a list.

The three sources, consulted free on 20 December 2026:
  esl-lounge  https://www.esl-lounge.com/student/reference/c2-cefr-vocabulary-word-list.php
  engxam      https://engxam.com/wp-content/uploads/2025/07/C2-Proficiency-CPE-Vocabulary-List-PDF.pdf
  mocktests   https://www.cambridgemocktests.com/c2-proficiency/vocabulary/

There is no official Cambridge C2 word list to work from: Cambridge's published vocabulary lists stop at
B1 Preliminary and the CEFR contains no word lists at all. The sources above are therefore the evidence
that a word is taught as C2 vocabulary, and the level's own reason still carries the claim.

Two mechanical filters, both by name and both printed with the count:
  absent from the CEFR-J list at every band   docs/sources/cefrj-bands.tsv
  absent from the CEFR-J Wordlist 1.6    A1 to B2, the same file the re-base used

Run:
  python3 scripts/build_c2_word_list.py --esl /tmp/c2src.json --more /tmp/c2src2.json \
      --cefrj '/tmp/cefrj16/CEFR-J Wordlist Ver1.6.xlsx' --write

The two --esl/--more files are the web_fetch results for the pages above, which is how the text is
obtained without parsing HTML here; the CEFR-J workbook is the official download recorded in
docs/c2/c2-word-basis.md.
"""
import argparse, io, json, os, re, sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CEFRJ_TABLE = os.path.join(ROOT, 'docs', 'sources', 'cefrj-bands.tsv')
OUT = os.path.join(ROOT, 'docs', 'c2', 'c2-word-list.tsv')
POSMAP = {'v': 'verb', 'n': 'noun', 'adj': 'adjective', 'adv': 'adverb', 'phr v': 'phrasal verb',
          'idiom': 'idiom', 'conj': 'conjunction', 'prep': 'preposition'}


def esl_words(text, src, pos):
    for m in re.finditer(r"(?:to\s+)?([a-z][a-z'\- ]{1,30}?)\s*\((v|n|adj|adv|phr v|idiom|conj|prep)\)", text):
        w = re.sub(r'^to\s+', '', m.group(1).strip())
        if 1 < len(w) <= 30:
            src[w].add('esl-lounge')
            pos[w].add(POSMAP[m.group(2)])


def table_words(text, name, src, pos):
    for line in text.split('\n'):
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) < 2 or not cells[0] or not cells[1]:
            continue
        head = cells[0]
        m = re.match(r'(.+?)\s+(adjective|noun|verb|adverb|phrasal verb|idiom)$', head)
        if m:
            src[m.group(1)].add(name)
            pos[m.group(1)].add(m.group(2))
        elif re.fullmatch(r"[a-z][a-z' \-]+", head) and head not in ('word', 'meaning', 'examples'):
            src[head].add(name)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--esl', required=True)
    ap.add_argument('--more', required=True)
    ap.add_argument('--cefrj', required=True)
    ap.add_argument('--write', action='store_true')
    a = ap.parse_args()
    src, pos = defaultdict(set), defaultdict(set)
    esl_words(json.load(io.open(a.esl, encoding='utf-8'))[0]['text'], src, pos)
    more = json.load(io.open(a.more, encoding='utf-8'))
    table_words(more[0]['text'], 'engxam', src, pos)
    table_words(more[1]['text'], 'mocktests', src, pos)
    listed = {l.split('\t')[0].strip().lower() for l in io.open(CEFRJ_TABLE, encoding='utf-8') if not l.startswith('#')}
    try:
        import openpyxl
    except ImportError:
        sys.exit('openpyxl is needed to read the CEFR-J workbook')
    wb = openpyxl.load_workbook(a.cefrj, read_only=True)
    cefrj = set()
    for row in wb['ALL'].iter_rows(min_row=2, values_only=True):
        if row[0]:
            for v in str(row[0]).lower().split('/'):
                cefrj.add(v.strip())
    sys.path.insert(0, os.path.join(ROOT, 'scripts'))
    import pool_query
    seen, nfiles, nskip = pool_query.taken()
    rows = []
    for w in sorted(src):
        if w in listed or w in cefrj:
            continue
        rows.append((w, '/'.join(sorted(pos.get(w) or [])), ','.join(sorted(src[w])),
                     'yes' if w.lower() in seen else 'no'))
    taken = sum(1 for r in rows if r[3] == 'yes')
    print('build_c2_word_list: %d word(s); %d already cards in the tree, %d free; '
          '%d multiword; %d carried by two or more sources'
          % (len(rows), taken, len(rows) - taken, sum(1 for r in rows if ' ' in r[0]),
             sum(1 for r in rows if len(r[2].split(',')) > 1)))
    if a.write:
        header = io.open(os.path.join(ROOT, 'docs', 'c2', 'c2-word-list-header.txt'),
                         encoding='utf-8').read() if os.path.exists(
            os.path.join(ROOT, 'docs', 'c2', 'c2-word-list-header.txt')) else ''
        with io.open(OUT, 'w', encoding='utf-8') as f:
            f.write(header + ''.join('%s\t%s\t%s\t%s\n' % r for r in rows))
        print('wrote', os.path.relpath(OUT, ROOT), len(rows), 'rows')


if __name__ == '__main__':
    main()
