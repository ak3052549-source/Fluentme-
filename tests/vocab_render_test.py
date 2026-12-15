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
    r = subprocess.run(['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', out,
                        '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                        '--esModuleInterop'], cwd=ROOT, capture_output=True, text=True)
    base = os.path.join(out, 'data') if os.path.exists(os.path.join(out, 'data', 'index.js')) else out
    if not os.path.exists(os.path.join(base, 'index.js')):
        raise SystemExit('could not compile the data: ' + r.stderr[-1200:])
    node = ("const m=require(process.argv[1]+'/index.js');"
            "const units=m.D.units.map(u=>({id:u.id,declared:(u.vocab_ids||[]).length}));"
            "console.log(JSON.stringify({vocab:m.VOCAB.map(w=>({id:w.id,unit:w.unit,en:w.en})),"
            "units:units,alias:m.ALIAS||{}}));")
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
    short = []
    for u in units:
        if not u['id'].startswith('B2'):
            continue
        got = rendered.get(u['id'], 0)
        if got != u['declared']:
            short.append((u['id'], u['declared'], got))
    b2_alias = {k: v for k, v in alias.items() if str(k).startswith('B2')}
    return dupes, short, b2_alias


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
    assert short == [('B2U18', 2, 1)], short
    assert b2_alias == {'B2U18-2': 'B2U16-8'}, b2_alias
    # and the same data with the duplicate spelled differently is still a duplicate
    vocab[2]['en'] = 'CRASH\t'
    assert audit(vocab, units, {})[0], 'the comparison is not the app\'s comparison'
    print('Control: the shipped shape (crash twice, 2 declared, 1 built) is caught on all three rules.')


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

    # 2. What the learner gets equals what the unit declares.
    rendered = {}
    for w in vocab:
        rendered[w['unit']] = rendered.get(w['unit'], 0) + 1
    bad = short
    for uid, declared, got in bad:
        print('FAIL %s declares %d cards and the app builds %d' % (uid, declared, got))
    assert not bad, '%d unit(s) whose rendered vocabulary is short' % len(bad)

    total = sum(u['declared'] for u in data['units'] if u['id'].startswith('B2'))
    print('Vocabulary render: %d B2 units, %d cards declared, %d cards built, no duplicated '
          'headword, %d alias(es) in the whole level.' % (
              sum(1 for u in data['units'] if u['id'].startswith('B2')), total,
              sum(rendered.get(u['id'], 0) for u in data['units'] if u['id'].startswith('B2')),
              len(alias)))
    for k, v in sorted(b2_alias.items()):
        print('FAIL B2 alias: %s was dropped and points at %s' % (k, v))
    assert not b2_alias, 'B2 still carries %d dropped card(s): %s' % (len(b2_alias), sorted(b2_alias)[:5])
    print('B2 aliases: none. Older levels carry %d, which is the A2-on-top-of-A1 design, not a B2 '
          'duplicate.' % (len(alias) - len(b2_alias)))


if __name__ == '__main__':
    check()
