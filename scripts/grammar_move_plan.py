#!/usr/bin/env python3
"""The plan for moving grammar points to the level Cambridge and Oxford put them at.

Reads the research verdicts (a TSV outside the repo: its entries quote the English Grammar Profile,
which is personal non-commercial use, so nothing of it is copied in here) and writes the plan Ahmed
reads before anything is touched:

  docs/grammar-move-plan-points.tsv    one row per moving point
  docs/grammar-move-plan-units.tsv     one row per unit that loses or gains a point
  docs/grammar-move-plan-levels.tsv    totals per level before and after

Only the level judgement is carried into these files, never the source's wording. A move is a
RELOCATION when the destination level teaches nothing of the same form, and a REMOVAL when the
destination already teaches it - the recycled C1 and C2 points are mostly the second kind.

    python3 scripts/grammar_move_plan.py /path/to/grammar-bands-verdicts.tsv
"""
import glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
RANK = {l: i for i, l in enumerate(LEVELS)}


def points():
    out = []
    core = io.open(os.path.join(ROOT, 'src/data/core.ts'), encoding='utf-8').read()
    i = core.index('"grammar": [')
    for e in json.JSONDecoder().raw_decode(core[i + len('"grammar": '):])[0]:
        out.append(e)
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*grammar.ts'))):
        s = io.open(p, encoding='utf-8').read()
        m = re.search(r'export const [A-Z0-9_]+[^=]*=', s)
        if not m:
            continue
        for e in json.JSONDecoder().raw_decode(s[s.index('[', m.end()):])[0]:
            if isinstance(e, dict) and e.get('title_en'):
                out.append(e)
    return out


def unit_cards(unit):
    """headword -> card id for one unit, so a point's words_used can be counted as cards.

    A1's cards live inside core.ts under the unit blocks; A2 to C2 have one file per unit. The pair
    is read by position rather than by parsing the whole file, because the shapes differ by level.
    """
    key = (unit or '').lower()
    if not key or key == 'a1u?':
        path = os.path.join(ROOT, 'src/data/core.ts')
    elif re.match(r'^(a1)?u\d+$', key):
        path = os.path.join(ROOT, 'src/data/core.ts')
    else:
        m = re.match(r'^([a-z0-9]+)u(\d+)$', key)
        path = os.path.join(ROOT, 'src/data/%su%s.ts' % (m.group(1), m.group(2))) if m else ''
    out = {}
    if not path or not os.path.exists(path):
        return out
    s = io.open(path, encoding='utf-8').read()
    for m in re.finditer(r'"id":\s*"([^"]+)"', s):
        window = s[m.end():m.end() + 400]
        e = re.search(r'"en":\s*"([^"]+)"', window)
        if e:
            out[e.group(1).strip().lower()] = m.group(1)
    return out


def card_ids(level):
    """Every card id and headword in a level, for a words_used entry that names one."""
    ids, words = set(), set()
    pats = ['src/data/%su[0-9]*.ts' % level.lower(), 'src/data/core.ts']
    for p in [q for pat in pats for q in glob.glob(os.path.join(ROOT, pat))]:
        if 'dialogues' in p or 'exam' in p or 'grammar' in p:
            continue
        s = io.open(p, encoding='utf-8').read()
        ids.update(re.findall(r'"id":\s*"([A-Z0-9]+-\d+)"', s))
        words.update(w.strip().lower() for w in re.findall(r'"en":\s*"([^"]+)"', s))
    return ids, words


def norm(t):
    return re.sub(r'[^a-z0-9 ]+', ' ', (t or '').lower()).split()


def main():
    if len(sys.argv) < 2:
        sys.exit('usage: grammar_move_plan.py <grammar-bands-verdicts.tsv>')
    verdicts = {}
    with io.open(sys.argv[1], encoding='utf-8') as f:
        head = f.readline().rstrip('\n').split('\t')
        for line in f:
            if not line.strip():
                continue
            f2 = line.rstrip('\n').split('\t')
            row = dict(zip(head, f2))
            verdicts[row.get('id', '')] = row
    allrows = list(verdicts.values())
    pts = points()
    by_level = {l: [] for l in LEVELS}
    for p in pts:
        by_level[p.get('level', 'A1')].append(p)
    # what each level already teaches, by the words of the title
    teaches = {l: [set(norm(q.get('title_en'))) for q in by_level[l]] for l in LEVELS}

    prow, urow = [], {}
    moves = []
    for p in pts:
        v = verdicts.get(p.get('id', ''))
        if not v:
            continue
        verdict = (v.get('verdict') or '').strip()
        if verdict not in ('MOVE_UP', 'MOVE_DOWN'):
            continue
        dest = (v.get('reference_level') or v.get('nearest_source_level') or '').strip()
        if not dest:
            continue
        # Some verdicts name two levels ("A2/B1"). The plan keeps both rather than picking one, and
        # the level totals count the point as leaving its own level without arriving anywhere, so
        # the "after" numbers are a lower bound until that destination is decided.
        dest_key = dest if dest in RANK else ''
        if not dest_key:
            dest_pair = dest
        src = p.get('level', 'A1')
        # A move is a removal when the destination level already teaches the same form: the same
        # profile entry, or the same entry family with the same words in the title. Otherwise it is
        # a relocation and the destination has to make room for it.
        same_entry = any(r.get('level') == dest_key and r.get('egp_entry')
                         and r.get('egp_entry') == v.get('egp_entry') for r in allrows)
        same_family = any(r.get('level') == dest_key and r.get('egp_category')
                          and r.get('egp_category') == v.get('egp_category')
                          and len(set(norm(r.get('title'))) & set(norm(p.get('title_en')))) >= 2
                          for r in allrows)
        kind = 'REMOVAL' if (same_entry or same_family) else 'RELOCATION'
        words = p.get('words_used') or []
        ids, heads = card_ids(src)
        own = unit_cards(p.get('unit') or '')
        cards = [w for w in words
                 if w in ids or (w or '').strip().lower() in own or (w or '').strip().lower() in heads]
        moves.append((p, src, dest, kind, len(words), len(cards)))
        prow.append((p.get('id', ''), p.get('title_en', ''), src, p.get('unit', ''), dest, kind,
                     str(len(words)), str(len(cards)), verdict,
                     'DESTINATION_TO_DECIDE' if dest not in RANK else ''))

    for p, src, dest, kind, nwords, ncards in moves:
        u = p.get('unit') or src
        if src == 'A1':
            u = 'A1 (reference block)' if u in ('?', 'A1U?') else ('A1' + u if u.startswith('U') else u)
        d = urow.setdefault(u, {'out': [], 'cards': 0, 'label_only': True})
        d['out'].append('%s->%s' % (p.get('id'), dest))
        d['cards'] += ncards

    out = os.path.join(ROOT, 'docs/grammar-move-plan-points.tsv')
    with io.open(out, 'w', encoding='utf-8') as f:
        f.write('# The grammar moves, one row per point. Levels are the judgement; no source wording.\n'
                '# id\ttitle\tfrom_level\tfrom_unit\tto_level\tkind\twords_used\tcards_touched\tverdict\tflag\n')
        for r in sorted(prow, key=lambda x: (RANK.get(x[2], 9), x[3], x[0])):
            f.write('\t'.join(r) + '\n')

    out2 = os.path.join(ROOT, 'docs/grammar-move-plan-units.tsv')
    with io.open(out2, 'w', encoding='utf-8') as f:
        f.write('# One row per unit a move touches. label_only means no card text changes, so no clip.\n'
                '# unit\tpoints_leaving\tcards_touched\twork\n')
        for u in sorted(urow, key=lambda x: (RANK.get(x[:2], 9), x)):
            d = urow[u]
            work = 'no card text changes' if d['cards'] == 0 else 'cards to edit'
            f.write('%s\t%s\t%d\t%s\n' % (u, ' '.join(d['out']), d['cards'], work))

    out3 = os.path.join(ROOT, 'docs/grammar-move-plan-levels.tsv')
    with io.open(out3, 'w', encoding='utf-8') as f:
        f.write('# Points per level before and after the moves. "after" is a lower bound: points whose\n'
                '# destination is still two levels leave without arriving anywhere.\n'
                '# level\tbefore\tleaving\tarriving\tafter\tremovals\n')
        for l in LEVELS:
            before = len(by_level[l])
            leaving = sum(1 for p, src, dest, k, a, b in moves if src == l)
            arriving = sum(1 for p, src, dest, k, a, b in moves if dest == l and k == 'RELOCATION')
            removals = sum(1 for p, src, dest, k, a, b in moves if src == l and k == 'REMOVAL')
            f.write('%s\t%d\t%d\t%d\t%d\t%d\n' % (l, before, leaving, arriving,
                                                      before - leaving + arriving, removals))

    print('moves: %d (%d relocations, %d removals)'
          % (len(moves), sum(1 for m in moves if m[3] == 'RELOCATION'),
             sum(1 for m in moves if m[3] == 'REMOVAL')))
    for l in LEVELS:
        before = len(by_level[l])
        leaving = sum(1 for p, src, dest, k, a, b in moves if src == l)
        arriving = sum(1 for p, src, dest, k, a, b in moves if dest == l and k == 'RELOCATION')
        print('%s: %d -> %d (out %d, in %d)' % (l, before, before - leaving + arriving, leaving, arriving))
    print('wrote docs/grammar-move-plan-{points,units,levels}.tsv')


if __name__ == '__main__':
    main()
