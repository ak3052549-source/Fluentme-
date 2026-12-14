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
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

FILES = ['topics.ts'] + ['u%d.ts' % i for i in range(1, 10)] + ['a2u%d.ts' % i for i in range(1, 5)]


def load_first_array(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            depth += 1
        elif s[j] == ']':
            depth -= 1
            if depth == 0:
                break
    return json.loads(s[i:j + 1])


def load_core():
    s = open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def load_alias():
    s = open(os.path.join(DATA, 'index.ts'), encoding='utf-8').read()
    i = s.index('ALIAS: Record<string, string> = {')
    i = s.index('{', i)
    return json.loads(s[i:s.index('};', i) + 1])


def build():
    core = load_core()
    alias = load_alias()
    by_id, by_en, order = {}, {}, []
    for name in FILES:
        for w in load_first_array(os.path.join(DATA, name)):
            key = w['en'].strip().lower()
            if key in by_en:
                alias.setdefault(w['id'], by_en[key])
                continue
            by_en[key] = w['id']
            by_id[w['id']] = w
            order.append(w['id'])

    def resolve(wid):
        if wid in by_id:
            return by_id[wid]
        t = alias.get(wid)
        return by_id.get(t) if t else None

    # which units list each entry, exactly as the screens render them
    listings = {u['id']: (u.get('vocab_ids') or []) for u in core.get('units', [])}
    for uid in ['A2U1', 'A2U2', 'A2U3', 'A2U4']:
        p = os.path.join(DATA, uid.lower() + '.ts')
        if os.path.exists(p):
            listings[uid] = [w['id'] for w in load_first_array(p)]
    # The topic shelf is a listing too: a word on it is reachable from that
    # topic's grid, so the column is never empty.
    for t in core.get('topics', []):
        listings['topic:' + t['id']] = t.get('vocab_ids') or []
    listed_in = {}
    for uid in [u['id'] for u in core.get('units', [])] + ['A2U1', 'A2U2', 'A2U3', 'A2U4'] + \
            ['topic:' + t['id'] for t in core.get('topics', [])]:
        for wid in listings.get(uid, []):
            got = resolve(wid)
            if got:
                listed_in.setdefault(got['id'], []).append(uid)

    rows = []
    for wid in order:
        w = by_id[wid]
        en = w['en']
        home = w.get('unit') or ('shelf:' + str(w.get('topic')) if w.get('topic') else 'shelf')
        level = 'A2' if wid.startswith('A2U') else 'A1'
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
    print('words: %d (A1 %d, A2 %d)' % (len(rows),
                                        len([r for r in rows if r['level'] == 'A1']),
                                        len([r for r in rows if r['level'] == 'A2'])))
    print('phrases: %d, single words: %d' % (len(phrases), len(rows) - len(phrases)))
    print('clips to record: %d (two per word)' % (len(rows) * 2))
    print('ids unique: %s, headwords unique: %s'
          % (len({r['id'] for r in rows}) == len(rows),
             len({r['en'].lower() for r in rows}) == len(rows)))
    print('entries no unit lists (shelf only): %d'
          % len([r for r in rows if not r['listed_in']]))
    print('written: %s and .json' % out)
    for r in phrases[:6]:
        print('   phrase: %s  %s  (%s)' % (r['id'], r['en'], r['home']))


if __name__ == '__main__':
    main()
