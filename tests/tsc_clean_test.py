"""The gate typechecks the app.

On 30 December a helper was deleted while the path still called it, and the dashboard threw
ReferenceError for every returning learner - on the live preview, on every load. The gate did not
see it: the build runs through vite, which strips types and never resolves an identifier, and the
walk's seeds never produced a dashboard with a done unit group. A missing name is a runtime error
to esbuild and a compile error to tsc, so tsc belongs in the gate.

The tree was at three errors when this was written and is at zero now, so this fails on any error
rather than on a baseline. If it ever goes red for a reason nobody is going to fix today, the
honest move is to fix it or delete the check, not to record a baseline: a gate that starts red
gets ignored, and that is worse than no gate.

What it cannot see: a type error is not a behaviour error, and a green tsc says nothing about
whether a screen renders. The walk answers that, and the seed with a closed unit group is the
other half of this fix.
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    p = subprocess.run(['npx', 'tsc', '--noEmit', '-p', '.'], cwd=ROOT,
                       capture_output=True, text=True, timeout=300)
    out = (p.stdout or '') + (p.stderr or '')
    errors = [ln for ln in out.splitlines() if re.search(r'error TS\d+', ln)]
    for ln in errors[:10]:
        print('  ' + ln.strip())
    if len(errors) > 10:
        print('  ... and %d more' % (len(errors) - 10))
    print('tsc_clean_test: %d type error(s).' % len(errors))
    if errors:
        return 1
    print('PASS: tsc --noEmit is clean, so a name that does not exist fails the gate and not the learner')
    return 0


if __name__ == '__main__':
    sys.exit(main())
