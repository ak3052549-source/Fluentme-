#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One rule decides whether a level is behind the learner, and it runs here.

The fact used to be stored. examPassLevels wrote levels[lv].passed only when the level's units were
finished, and a paper passed before them was held in levels[lv].paper and promoted by a second
write the moment the last unit closed. Two paths can close a unit - the unit exam's scoring, and
the carry that repairs units closed under the old rule - and the first version of the promotion ran
on only one of them. Two paths, one promotion, and a fact with two answers.

The rule is now src/levelRule.ts: no imports, three booleans, one answer. This test runs that file
under node and drives it, so the rule is exercised rather than read. The four states are the ones
that matter, and the placement state is the one where a naive derivation gets it wrong: a learner
placed past a level has its pass without its units, and asking for the units would lock them out.

What this cannot conclude: it drives levelIsBehind, not the app. finish.ts's levelPassed feeds it
from the record and the unit list, and that wiring is checked by reading, in the tests that read
App.tsx and finish.ts. The rule itself is checked by running it.

Run: python3 tests/level_rule_test.py
"""
import io
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RULE = os.path.join(ROOT, 'src', 'levelRule.ts')

PROBE = """
import { levelIsBehind } from %s;
const cases = [
  // storedPassed, heldPaper, unitsFinished, placement
  { name: 'stored pass (old rule, units were done)', args: [true, false, false, false], want: true },
  { name: 'stored pass, units finished now', args: [true, false, true, false], want: true },
  { name: 'held paper, units finished', args: [false, true, true, false], want: true },
  { name: 'held paper, units open', args: [false, true, false, false], want: false },
  { name: 'failed paper, units finished', args: [false, false, true, false], want: false },
  { name: 'nothing, units finished', args: [false, false, true, false], want: false },
  { name: 'placed past the level, units open', args: [false, false, false, true], want: true },
  { name: 'placed past, everything done', args: [true, false, true, true], want: true }
];
const bad = [];
for (const c of cases) {
  const got = levelIsBehind(c.args[0], c.args[1], c.args[2], c.args[3]);
  if (got !== c.want) bad.push(c.name + ': expected ' + c.want + ', got ' + got);
}
process.stdout.write(JSON.stringify({ bad: bad, ran: cases.length }));
"""


def main():
    if not os.path.exists(RULE):
        print('level_rule_test: FAIL -- src/levelRule.ts is not there, so this check asserted nothing')
        return 1
    probe = os.path.join('/tmp', 'level_rule_probe.mjs')
    io.open(probe, 'w', encoding='utf-8').write(PROBE % json.dumps(RULE))
    r = subprocess.run(['node', '--experimental-strip-types', probe],
                       capture_output=True, text=True, timeout=120)
    if r.returncode != 0:
        print('level_rule_test: FAIL -- the rule did not run under node:')
        print((r.stderr or r.stdout or '')[:600])
        return 1
    try:
        out = json.loads(r.stdout)
    except ValueError:
        print('level_rule_test: FAIL -- the probe printed something that is not JSON: %r' % r.stdout[:200])
        return 1
    for b in out.get('bad') or []:
        print('  FAIL ' + b)
    if out.get('bad'):
        print('FAIL: %d state(s) where the rule and the record disagree' % len(out['bad']))
        return 1
    print('level_rule_test: %d state(s) driven, and the rule answers the same for each - including the '
          'placement state, where asking for the units would lock a placed learner out' % out.get('ran', 0))
    return 0


if __name__ == '__main__':
    sys.exit(main())
