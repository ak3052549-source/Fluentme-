"""No item offers two words that mean one thing.

The option builder refuses a distractor whose Arabic gloss equals the key's. That covers the two pairs in
the tree that write the same gloss twice («someone / somebody», «cut back / scale back») and it cannot
cover two different glosses that mean one thing: C1U28-5 «deadly» carries «قاتل» and C1U28-30 «lethal»
carries «فتّاك», and an item asking «which word means قاتل» with lethal among the options marks a right
answer wrong. A learner met exactly that on 30 December.

So the pairs are listed by hand in src/nearSynonyms.ts, and the builder refuses them. This checks that
every listed pair is refused, that a pair in either direction is refused, and that unrelated words are
still allowed - a filter that refuses everything would pass the first two and break every item.

Proved to bite by emptying the list: the pair assertions fail. What it cannot see: the pairs nobody has
found yet. It holds the list, not the class.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/near_syn_probe.mjs'
BUNDLE = '/tmp/near_syn_bundle.mjs'

PROBE = r"""
import { NEAR_SYNONYM_PAIRS, distractorAllowed } from %(near)s;
const out = { pairs: NEAR_SYNONYM_PAIRS.length, refused: [], allowed: [] };
for (const [a, b] of NEAR_SYNONYM_PAIRS) {
    if (!distractorAllowed(a, b)) out.refused.push(a + '/' + b);
    if (!distractorAllowed(b, a)) out.refused.push(b + '/' + a);
    if (distractorAllowed(a, b) || distractorAllowed(b, a)) out.allowed.push(a + '/' + b);
}
out.same = distractorAllowed('bread', 'bread');
out.unrelated = distractorAllowed('bread', 'window');
out.empty = distractorAllowed('', 'window');
process.stdout.write(JSON.stringify(out));
"""


def main():
    probe = PROBE % {'near': json.dumps(os.path.join(ROOT, 'src/nearSynonyms.ts'))}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--outfile=' + BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('near_synonym_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('near_synonym_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['pairs'] == 0:
        fails.append('the list of near-synonym pairs is empty, so nothing is refused')
    if got['allowed']:
        fails.append('a listed pair is still allowed as a distractor: %s' % ', '.join(got['allowed']))
    if got['same']:
        fails.append('a word is allowed beside itself')
    if not got['unrelated']:
        fails.append('two unrelated words are refused, so the filter refuses everything')
    if got['empty']:
        fails.append('an empty word is allowed beside a real one')
    if fails:
        print('near_synonym_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('near_synonym_test: %d pair(s) refused in both directions, unrelated words still allowed, a '
          'word refused beside itself and an empty word refused' % got['pairs'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
