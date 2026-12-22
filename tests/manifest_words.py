# -*- coding: utf-8 -*-
"""The word-audio manifest: one row per word the app can play.

Run: python3 tests/manifest_words.py [out.csv]

The bank is assembled the way src/data/index.ts assembles it (first headword
wins, later repeats drop and their ids are aliased), then every unit's listing
is resolved through that alias map so the "listed in" column is what the
screens actually show. The English is copied byte for byte from the data: the
clip has to say what the learner reads, so nothing is cleaned up here.

Columns:
  id, en, kind, level, home, pos, slow_file, natural_file, listed_in
  kind        word or phrase (a phrase is spoken whole, not word by word)
  home        the unit that owns the entry, or the topic shelf it sits on
  slow_file   the two names the build will look for, so a clip can be dropped
  natural_file  in without a rename step
  listed_in   every unit whose word list shows this entry
"""
from collections import Counter
import csv, json, sys

import word_bank

def build():
    bank = word_bank.snapshot()
    by_id = {w['id']: w for w in bank['vocab']}
    alias = bank['aliases']
    listings = {u['id']: (u.get('vocab_ids') or []) for u in bank['units']}
    levels = {unit['id']: unit['level'] for unit in bank['units']}
    for topic in bank['topics']:
        listings['topic:' + topic['id']] = topic.get('vocab_ids') or []

    listed_in = {}
    for location, ids in listings.items():
        for wid in ids:
            # UnitWords uses aliases. A topic's standalone shelf uses live IDs.
            got = by_id.get(wid) or (by_id.get(alias.get(wid)) if location in levels else None)
            if not got:
                raise ValueError('%s lists an unresolved word: %s' % (location, wid))
            listed_in.setdefault(got['id'], []).append(location)

    rows = []
    for wid, w in by_id.items():
        en = w['en']
        home = w.get('unit') or ('shelf:' + str(w.get('topic')) if w.get('topic') else 'shelf')
        level = levels[w['unit']] if w.get('unit') else 'A1'
        rows.append({
            'id': wid,
            'en': en,
            'kind': 'phrase' if ' ' in en.strip() else 'word',
            'level': level,
            'home': home,
            'pos': w.get('pos') or '',
            'slow_file': '%s-slow.mp3' % wid,
            'natural_file': '%s-natural.mp3' % wid,
            'listed_in': ';'.join(listed_in.get(wid, [])),
        })
    return rows


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else '/downloads/fluentme-word-audio-manifest.csv'
    rows = build()
    cols = ['id', 'en', 'kind', 'level', 'home', 'pos', 'slow_file', 'natural_file', 'listed_in']
    with open(out, 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)
    with open(out.replace('.csv', '.json'), 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False, indent=1)

    phrases = [r for r in rows if r['kind'] == 'phrase']
    by_level = Counter(r['level'] for r in rows)
    print('words: %d (%s)' % (len(rows), ', '.join('%s %d' % row for row in sorted(by_level.items()))))
    print('phrases: %d, single words: %d' % (len(phrases), len(rows) - len(phrases)))
    print('clip slots: %d (two per word)' % (len(rows) * 2))
    print('ids unique: %s, headwords unique: %s'
          % (len({r['id'] for r in rows}) == len(rows),
             len({r['en'].lower() for r in rows}) == len(rows)))
    print('entries not linked from a unit or topic: %d'
          % len([r for r in rows if not r['listed_in']]))
    print('written: %s and .json' % out)
    for r in phrases[:6]:
        print('   phrase: %s  %s  (%s)' % (r['id'], r['en'], r['home']))


if __name__ == '__main__':
    main()
