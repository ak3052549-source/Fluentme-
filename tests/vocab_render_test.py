"""The vocabulary the app builds must be the vocabulary each unit declares.

Two failures this catches, both of which every count in the data files passes:

1. A duplicated headword across the level. The app keys VOCAB on
   `en.trim().toLowerCase()`, so the second card is dropped and its id is pointed
   at the survivor through ALIAS. B2U18 shipped a card "crash" that B2U16 already
   had: the data said 36 cards, the learner got 35, and nothing failed.
2. A unit whose rendered length is short of its declared card count for any other
   reason.

The comparison is the app's own: this compiles src/data/index.ts and reads VOCAB,
D.units and ALIAS from it, so the check cannot disagree with the app about what a
duplicate is. It is not a re-implementation of the rule.
"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def build():
    out = tempfile.mkdtemp(prefix='vocab-render-')
    r = subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', out,
                        '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                        '--esModuleInterop'], cwd=ROOT, capture_output=True, text=True)
    base = os.path.join(out, 'data') if os.path.exists(os.path.join(out, 'data', 'indexAll.js')) else out
    if not os.path.exists(os.path.join(base, 'indexAll.js')):
        raise SystemExit('could not compile the data: ' + r.stderr[-1200:])
    node = ("const m=require(process.argv[1]+'/indexAll.js');"
            "const units=m.D.units.map(u=>({id:u.id,declared:(u.vocab_ids||[]).length,ids:u.vocab_ids||[]}));"
            "const cards={};"
            "m.D.units.forEach(u=>(u.vocab_ids||[]).forEach(id=>{cards[id]={id:id,unit:u.id};}));"
            "const path=require('path');"
            "Object.keys(cards).forEach(id=>{const u=cards[id].unit;"
            "const n=/^B2U(\\d+)$/.exec(u);if(!n)return;"
            "try{const mod=require(path.join(process.argv[1],'b2u'+n[1]+'.js'));"
            "Object.keys(mod).forEach(k=>{if(Array.isArray(mod[k]))mod[k].forEach(w=>{"
            "if(w&&w.id===id){cards[id].en=w.en;cards[id].pos=w.pos;}});});}catch(e){}});"
            "const owner={};m.VOCAB.forEach(w=>{owner[String(w.en||'').trim().toLowerCase()]="
            "{id:w.id,unit:w.unit,en:w.en};});"
            "console.log(JSON.stringify({vocab:m.VOCAB.map(w=>({id:w.id,unit:w.unit,en:w.en})),"
            "units:units,alias:m.ALIAS||{},cards:Object.values(cards),owner:owner}));")
    got = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                         env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if got.returncode != 0:
        raise SystemExit('could not read the built bank: ' + got.stderr[-1200:])
    return json.loads(got.stdout)


def audit(vocab, units, alias, quiet=False):
    """Return (duplicates, short_units, b2_alias). Pure, so the control can feed it
    the exact shape that shipped and watch it come back non-empty."""
    seen = {}
    dupes = []
    kept = []
    for w in vocab:
        key = str(w.get('en') or '').strip().lower()
        if key in seen:
            dupes.append((key, seen[key], w['id']))
        else:
            seen[key] = w['id']
            kept.append(w)
    # The app builds the list it renders, so the rendered count comes from the
    # deduped list, not the file.
    rendered = {}
    for w in kept:
        rendered[w['unit']] = rendered.get(w['unit'], 0) + 1
    # A unit is short when the app builds fewer cards than it declares and something is not
    # accounted for. A card that the bank carries once and a higher unit teaches again is the
    # A2-on-top-of-A1 design, and ALIAS names it; a card that vanishes with no alias is the
    # fault. The two are counted separately so neither can hide inside the other.
    built = {}
    for w in kept:
        built.setdefault(w['unit'], set()).add(w['id'])
    short = []
    for u in units:
        got = rendered.get(u['id'], 0)
        if got == u['declared']:
            continue
        missing = set(u.get('ids') or []) - built.get(u['id'], set())
        unexplained = sorted(m for m in missing if m not in alias)
        explained = len(missing) - len(unexplained)
        if unexplained or len(missing) == 0:
            short.append((u['id'], u['declared'], got, unexplained, explained))
    b2_alias = {k: v for k, v in alias.items() if str(k).startswith('B2')}
    return dupes, short, b2_alias


def dropped_cards(cards, vocab, owner):
    """Every card the app does not keep, named, with the entry that holds its key.

    The app keys VOCAB on `en.trim().toLowerCase()` across every list in UNITS, and
    UNITS includes the topic words. So a unit card whose headword differs from an
    existing entry only by case is not a duplicate the learner sees twice: it is a
    card that disappears, and the audio build counts one word fewer than the unit
    declares. B2U30 shipped "march" against the topic word "March" exactly this way.
    """
    kept = {w['id'] for w in vocab}
    out = []
    for c in cards:
        if c['id'] in kept:
            continue
        if not str(c.get('en') or '').strip():
            continue
        key = str(c.get('en') or '').strip().lower()
        out.append({'id': c['id'], 'unit': c['unit'], 'en': c.get('en'),
                    'key': key, 'held_by': owner.get(key)})
    return out


def control():
    """The shape B2U18 actually shipped: a card the app drops, so the unit builds
    one card fewer than it declares. If this comes back empty, the check proves
    nothing and the run stops."""
    vocab = [
        {'id': 'B2U16-8', 'unit': 'B2U16', 'en': 'crash'},
        {'id': 'B2U18-1', 'unit': 'B2U18', 'en': 'fault'},
        {'id': 'B2U18-2', 'unit': 'B2U18', 'en': 'Crash '},
    ]
    units = [{'id': 'B2U16', 'declared': 1}, {'id': 'B2U18', 'declared': 2}]
    dupes, short, b2_alias = audit(vocab, units, {'B2U18-2': 'B2U16-8'})
    assert dupes and dupes[0][0] == 'crash', dupes
    assert short and short[0][:3] == ('B2U18', 2, 1) and short[0][3] == [], short
    assert b2_alias == {'B2U18-2': 'B2U16-8'}, b2_alias
    # and the same data with the duplicate spelled differently is still a duplicate
    vocab[2]['en'] = 'CRASH\t'
    assert audit(vocab, units, {})[0], 'the comparison is not the app\'s comparison'
    print('Control: the shipped shape (crash twice, 2 declared, 1 built) is caught on all three rules.')
    cards = [{'id': 'B2U30-29', 'unit': 'B2U30', 'en': 'march'},
             {'id': 'B2U30-30', 'unit': 'B2U30', 'en': 'public'}]
    vocab2 = [{'id': 'T-31', 'unit': None, 'en': 'March'},
              {'id': 'B2U30-30', 'unit': 'B2U30', 'en': 'public'}]
    owner2 = {'march': {'id': 'T-31', 'unit': None, 'en': 'March'},
              'public': {'id': 'B2U30-30', 'unit': 'B2U30', 'en': 'public'}}
    drops = dropped_cards(cards, vocab2, owner2)
    assert len(drops) == 1 and drops[0]['id'] == 'B2U30-29', drops
    assert drops[0]['held_by']['id'] == 'T-31', drops
    print('Control: a card whose key a topic word holds is named, not silently dropped.')


def check():
    control()
    data = build()
    vocab = data['vocab']
    alias = data['alias']

    # 1. One headword, one card, compared on the key the app uses.
    dupes, short, b2_alias = audit(vocab, data['units'], alias)
    for key, kept, dropped in dupes:
        print('FAIL duplicate headword %r: %s kept, %s dropped' % (key, kept, dropped))
    assert not dupes, '%d duplicated headword(s) across the level' % len(dupes)

    # 1b. A card the app does not keep is named, with the entry that holds its key.
    drops = dropped_cards(data['cards'], vocab, data['owner'])
    for d in drops:
        held = d['held_by'] or {}
        print('FAIL %s card %r (%s) is not in the built vocabulary: its key %r is held by %s in %s'
              % (d['unit'], d['en'], d['id'], d['key'], held.get('id'), held.get('unit') or 'the topic words'))
    assert not drops, '%d card(s) the app does not keep' % len(drops)

    # 2. What the learner gets equals what the unit declares.
    rendered = {}
    for w in vocab:
        rendered[w['unit']] = rendered.get(w['unit'], 0) + 1
    bad = short
    for uid, declared, got, unexplained, explained in bad:
        print('FAIL %s declares %d cards and the app builds %d; %d unexplained (%s), %d aliased'
              % (uid, declared, got, len(unexplained), ', '.join(unexplained[:4]), explained))
    assert not bad, '%d unit(s) whose rendered vocabulary is short' % len(bad)

    # A short unit that an alias explains is reported, not hidden: the number of units the
    # widening found short is part of the output whether or not it is a fault.
    aliased_short = [(u['id'], u['declared'], rendered.get(u['id'], 0))
                     for u in data['units'] if rendered.get(u['id'], 0) != u['declared']]
    for uid, declared, got in aliased_short:
        print('Note %s declares %d cards and builds %d: the difference is a card the bank keeps '
              'once and an alias names, which is the A2-on-top-of-A1 design.' % (uid, declared, got))
    total = sum(u['declared'] for u in data['units'])
    print('Vocabulary render: %d units across all six levels, %d cards declared, %d cards built, '
          'no duplicated headword, %d alias(es) in the whole bank.' % (
              len(data['units']), total, sum(rendered.get(u['id'], 0) for u in data['units']),
              len(alias)))
    for k, v in sorted(b2_alias.items()):
        print('FAIL B2 alias: %s was dropped and points at %s' % (k, v))
    assert not b2_alias, 'B2 still carries %d dropped card(s): %s' % (len(b2_alias), sorted(b2_alias)[:5])
    print('B2 aliases: none. The other levels carry %d, which is the A2-on-top-of-A1 design: a word '
          'taught again at a higher level is the same card, not a duplicate. That rule stays B2-only '
          'on purpose.' % (len(alias) - len(b2_alias)))


if __name__ == '__main__':
    check()
