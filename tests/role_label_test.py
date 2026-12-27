"""Who is speaking, by the name the screen will print.

The label is one function, roleLabel in src/listening.ts, and three screens read
it: the dialogue screen, the unit conversation and the marathon player. The
marathon had its own two-letter version of it - `whoAt === 'B' ? roles.b :
roles.a` - which is right while a dialogue has two speakers and puts the A name
on a C line as soon as it has three. In D99 that is the letting agent's name over
the couple's words, which is the one thing a wrong label must never do.

So this asks the function itself, on the dialogues that would have shown it, and
then asks that no screen has gone back to reading the letters by hand.

Run: python3 tests/role_label_test.py
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.roleprobe')
SCREENS = ['src/Learn.tsx', 'src/UnitTalk.tsx', 'src/Drill.tsx']


def probe():
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/roleprobe.ts',
                        '--outDir', '.roleprobe', '--logLevel', 'error'],
                       cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not build\n' + (r.stdout + r.stderr)[-1200:])
        return None
    r = subprocess.run(['node', os.path.join(PROBE, 'roleprobe.js')], cwd=ROOT,
                       capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run\n' + (r.stdout + r.stderr)[-1200:])
        return None
    return json.loads(r.stdout.strip().splitlines()[-1])


def main():
    rows = probe()
    if rows is None:
        return 1
    bad = [x for x in rows if x['got'] != x['exp']]
    for x in bad:
        print('  %s speaker %s: got %r, expected %r' % (x['d'], x['w'], x['got'], x['exp']))
    # The regression itself: the couple's lines must not carry the agent's name.
    for d in ('D99', 'D102', 'D110', 'D161'):
        a = next((x['got'] for x in rows if x['d'] == d and x['w'] == 'A'), None)
        c = next((x['got'] for x in rows if x['d'] == d and x['w'] == 'C'), None)
        if a is not None and c is not None and a == c:
            print('  %s: C is labelled with A\'s name (%r)' % (d, a))
            bad.append({'d': d})
    # And no screen may go back to labelling by hand.
    for f in SCREENS:
        s = open(os.path.join(ROOT, f), encoding='utf-8').read()
        if 'roleLabel(' not in s:
            print('  %s: does not use roleLabel' % f)
            bad.append({'d': f})
        if "whoAt === 'B' ?" in s or 'roles.b ||' in s:
            print('  %s: still labels the speakers itself' % f)
            bad.append({'d': f})
    if bad:
        print('FAIL: %d' % len(bad))
        return 1
    print('PASS: %d labels, three screens reading one function.' % len(rows))
    return 0


if __name__ == '__main__':
    sys.exit(main())
