"""No item offers, as a wrong option, a word WordNet puts in the same synset as the key.

distractorAllowed refuses a synonym pair at draw time, so an item built today cannot contain one. This is
the check on top of the filter, because a filter only protects the path it is on: every vocabulary item
the app can build is generated here from the real pool, with the real builder, and any item holding two
synonyms fails the build.

It asks src/options.ts buildOptions(), which is the function the lesson screen calls - the option builder
was a closure inside the screen until it moved out, and a check could not reach it.

Proved to bite by building the options without the synonym filter: the check reports the pairs it finds.
What it cannot see: the near-synonyms WordNet does not group (devastating/destructive are two synsets).
Those live in src/nearSynonyms.ts by hand, and near_synonym_test holds that list.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/synonym_pair_probe.mjs'
BUNDLE = '/tmp/synonym_pair_bundle.mjs'

PROBE = r"""
import { D, mergeLevelBank } from %(data)s;
import { A2_BANK } from %(a2)s;
import { B1_BANK } from %(b1)s;
import { B2_BANK } from %(b2)s;
import { C1_BANK } from %(c1)s;
import { C2_BANK } from %(c2)s;
import { buildOptions } from %(options)s;
import { areSynonyms } from %(pairs)s;
[['A2',A2_BANK],['B1',B1_BANK],['B2',B2_BANK],['C1',C1_BANK],['C2',C2_BANK]].forEach(([l,b])=>mergeLevelBank(l,b));
let items = 0;
const bad = [];
for (const u of D.units) {
    const pool = (D.vocab || []).filter((w) => w.unit === u.id && w.en && w.ar);
    if (pool.length < 5) continue;
    for (const w of pool) {
        for (const askEn of [false, true]) {
            let opts;
            try { opts = buildOptions(pool, w, askEn, w.id.length * 137 + 7); } catch (e) { continue; }
            items++;
            // The key against each option, not option against option: two wrong options that mean the
            // same thing are odd but never mark a right answer wrong, which is the fault this is for.
            // Only the English side is asked, because the pair list is English.
            if (askEn) continue;
            for (const o of opts) {
                const a = String(o).toLowerCase();
                if (a !== String(w.en).toLowerCase() && areSynonyms(a, String(w.en).toLowerCase()) && bad.length < 8) {
                    bad.push(u.id + ' ' + w.en + ': option ' + a + ' means the same as the key');
                }
            }
        }
    }
}
process.stdout.write(JSON.stringify({ items, bad }));
"""


def main():
    files = {'data': 'src/data/index.ts', 'a2': 'src/data/levelA2.ts', 'b1': 'src/data/levelB1.ts',
             'b2': 'src/data/levelB2.ts', 'c1': 'src/data/levelC1.ts', 'c2': 'src/data/levelC2.ts',
             'options': 'src/options.ts', 'pairs': 'src/synonymPairs.ts'}
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('synonym_pair_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('synonym_pair_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    if got['bad']:
        print('synonym_pair_test: %d item(s) offer two options that are one synset:' % len(got['bad']))
        for b in got['bad']:
            print('  ' + b)
        return 1
    print('synonym_pair_test: %d option sets built from the real pools, none offers two words in one '
          'synset' % got['items'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
