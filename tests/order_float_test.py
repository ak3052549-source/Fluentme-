"""A word-order item accepts what its entry declares, and nothing else.

Two ways to declare an accepted order: `ex_en_alt` lists the orders outright, and `ex_en_float`
{word, slots} names a word and the slots it may occupy, from which the orders are generated. The second
exists so an author cannot produce a placement nobody thought about - the class of defect that showed a
learner «What was fringe in 1990 is now mainstream in the school» and marked it wrong.

The field is optional and purely additive. This checks the three cases that matter:

  - an entry with no declaration accepts exactly its `ex_en_alt` and nothing else, so no existing item
    changes behaviour;
  - an entry with a declaration accepts the declared placement;
  - and it still rejects a placement that was not declared.

Proved to bite by accepting every placement of a movable word regardless of the declaration: the third
case fails and names the sentence it should have refused. What it cannot see: whether a declared slot is
good English. That is the author's judgement, and this test only holds them to it.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/order_float_probe.mjs'
BUNDLE = '/tmp/order_float_bundle.mjs'

PROBE = r"""
import { acceptedOrders, floatOrders } from %(order)s;
const plain = { ex_en: 'I only want a small snack.', ex_en_alt: ['I want only a small snack.'] };
const declared = { ex_en: 'What was fringe in 1990 is mainstream in the school now.',
                   ex_en_float: { word: 'now', slots: [6] } };
const other = { ex_en: 'What was fringe in 1990 is mainstream in the school now.',
                ex_en_float: { word: 'now', slots: [6] } };
process.stdout.write(JSON.stringify({
  plainAccept: acceptedOrders(plain),
  plainRefuses: acceptedOrders(plain).indexOf('Only I want a small snack.') < 0,
  declaredAccept: acceptedOrders(declared),
  declaredHasMid: acceptedOrders(declared).indexOf('What was fringe in 1990 is now mainstream in the school.') >= 0,
  undeclaredSlot: floatOrders('What was fringe in 1990 is mainstream in the school now.', { word: 'now', slots: [6] }).filter((o) => o.indexOf('is now mainstream') < 0),
  declaredRefusesOther: acceptedOrders(other).indexOf('What was now fringe in 1990 is mainstream in the school.') < 0,
  missingWord: floatOrders('A sentence with no adverb in it.', { word: 'now', slots: [1] }),
}));
"""


def main():
    probe = PROBE % {'order': json.dumps(os.path.join(ROOT, 'src/order.ts'))}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--outfile=' + BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('order_float_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('order_float_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['plainAccept'] != ['I want only a small snack.']:
        fails.append('an entry with no declaration accepted %s - it must accept exactly its ex_en_alt'
                     % got['plainAccept'])
    if not got['plainRefuses']:
        fails.append('an entry with no declaration accepted an order nobody declared')
    if not got['declaredHasMid']:
        fails.append('a declared placement is not accepted: %s' % got['declaredAccept'])
    if not got['declaredRefusesOther']:
        fails.append('a declared item accepted an undeclared placement of the same word')
    if got['undeclaredSlot']:
        fails.append('a slot that was not declared produced an order: %s' % got['undeclaredSlot'])
    if got['missingWord']:
        fails.append('a declaration naming a word the sentence does not contain produced orders')
    if fails:
        print('order_float_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('order_float_test: an undeclared entry accepts exactly its ex_en_alt, a declared one accepts '
          'its declared placement and refuses the rest, and a declaration naming a missing word '
          'produces nothing')
    return 0


if __name__ == '__main__':
    sys.exit(main())
