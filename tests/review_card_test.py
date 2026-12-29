#!/usr/bin/env python3
"""A review card with nothing to ask is dropped, and an abandoned one goes to the back.

Two faults, one mechanism. On 29 December the walker saw «مراجعة اليوم» / «٥ من ١٢» /
«قاعدة:» and nothing else, twice, and three sessions in a row served only grammar
points while the home card said 57 words were waiting.

The mechanism: the review serves the first twelve due keys in due-date order, and a
card is only graded when it is finished. A key whose card the tree no longer holds
can never be finished, and neither can a card the learner opens and closes - so both
sat at the head of the queue for ever and every word stayed behind them.

The fix has three parts, and this holds each:
  - the schedule is pruned when it loads, against a static list of every card id in
    the tree (src/cardids.ts), because D holds only the level the learner has loaded
    and a prune against it once deleted the whole schedule;
  - a card that does not resolve skips itself at render, for a key that dies while
    the screen is open;
  - a card left unanswered is stamped, and the queue sorts stamped cards behind the
    ones not yet seen today. It is not graded: the interval is untouched.
"""
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def read(path):
    return open(os.path.join(ROOT, path), encoding='utf-8').read()


def grammar_rows():
    rows = []
    for f in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        s = open(f, encoding='utf-8').read()
        try:
            d = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except ValueError:
            continue
        if isinstance(d, list):
            rows.extend(r for r in d if isinstance(r, dict) and r.get('id'))
    core = os.path.join(DATA, 'core.ts')
    if os.path.exists(core):
        raw = open(core, encoding='utf-8').read()
        try:
            rows.extend(json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0].get('grammar', []))
        except ValueError:
            pass
    return rows


def main():
    fails = []
    cardkeys = read('src/cardkeys.ts')
    if 'WORD_IDS.has' not in cardkeys or 'GRAMMAR_IDS.has' not in cardkeys:
        fails.append('resolvesCard no longer checks the static id list')
    if "from './cardids'" not in cardkeys:
        fails.append('cardkeys no longer imports the generated id list')
    progress = read('src/progress.ts')
    if 'pruneSchedule' not in progress:
        fails.append('the schedule is not pruned when it loads')
    srs = read('src/srs.ts')
    if 'left[a]' not in srs or 'left[b]' not in srs:
        fails.append('the due list does not sort an abandoned card behind the others')
    learn = read('src/Learn.tsx')
    if 'resolvesCard(card)' not in learn:
        fails.append('a card that does not resolve does not skip itself')
    if 'onLeft?.' not in learn:
        fails.append('leaving a card does not stamp it')

    rows = grammar_rows()
    if not rows:
        fails.append('read 0 grammar rows - the parse returned nothing')
    empty = [r['id'] for r in rows if not (r.get('exercises') or r.get('quiz_ids') or r.get('forms'))]
    if empty:
        fails.append('a live grammar card with nothing to ask: %s' % ', '.join(empty[:5]))

    # The id list must match the data it was built from, or a live card is pruned.
    before = read('src/cardids.ts')
    subprocess.run([sys.executable, os.path.join(ROOT, 'scripts', 'build_cardids.py')],
                   capture_output=True)
    after = read('src/cardids.ts')
    if before != after:
        open(os.path.join(ROOT, 'src', 'cardids.ts'), 'w', encoding='utf-8').write(before)
        fails.append('src/cardids.ts is stale: run python3 scripts/build_cardids.py')

    # The completion screen's number is the score, so it has to say so. Twelve cards
    # with one wrong on purpose ended «١١ من ١٢» right after the last card's header
    # read «١٢ من ١٢»: a correct number that reads as a miscount.
    learn = read('src/Learn.tsx')
    if 'صحيحة</h2>' not in learn:
        fails.append('the completion screen prints the score without saying it is a score')
    if 'هذه نتيجتك في هذه المراجعة' not in learn:
        fails.append('the completion screen does not say the review is over')

    words = len(re.findall(r'[A-Z0-9]+-\d+', after.split('GRAMMAR_IDS')[0]))
    print('grammar rows read: %d; card ids listed: %d word(s) and %d grammar point(s)'
          % (len(rows), words, len(rows)))
    if fails:
        for f in fails:
            print('FAIL: %s' % f)
        return 1
    print('ok: stale keys are pruned and skipped, an abandoned card sorts behind the rest, '
          'and the id list matches the tree')
    return 0


if __name__ == '__main__':
    sys.exit(main())
