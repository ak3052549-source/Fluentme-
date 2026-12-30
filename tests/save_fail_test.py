"""A save the browser refuses must reach the learner, on whatever screen he is on.

progress.ts used to swallow it: storageOk went false, the app carried on from memory,
and the only sign was a line on the progress screen nobody opens. A learner could do a
week of work and be told nothing until the tab closed. This checks the wiring of the
loud version, because the failure only appears on a device whose storage is full or
blocked, which is exactly the device no walk reaches.

What it cannot see: whether the banner is readable on a phone, or whether a browser
that refuses the first write refuses the rest. It reads the code, not the pixels.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROGRESS = os.path.join(ROOT, 'src', 'progress.ts')
APP = os.path.join(ROOT, 'src', 'App.tsx')
CSS = os.path.join(ROOT, 'src', 'style.css')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def main():
    fails = []
    progress = read(PROGRESS)
    app = read(APP)
    css = read(CSS)

    if 'export function save(p: Progress): boolean' not in progress:
        fails.append('progress.ts: save() does not report whether the write landed')
    if 'lastSaveOk = false' not in progress:
        fails.append('progress.ts: a refused write is not remembered')
    if 'export function saveOk' not in progress:
        fails.append('progress.ts: nothing exposes the last save result')

    # commit() must take the banner from the write's own answer. It used to be a single expression,
    # setSaveFail(!save(next)); it now saves into a local so the merged place can be adopted, so the
    # check reads the shape rather than the exact string: a save(next) in commit(), and a
    # setSaveFail(!...) beside it. A string match would fail the day the call is split for any
    # reason, which is what happened on 30 December when the merge landed.
    commit = app.split('function commit(', 1)[1].split('function ', 1)[0] if 'function commit(' in app else ''
    if 'save(next)' not in commit or 'setSaveFail(!' not in commit:
        fails.append('App.tsx: commit() does not set the banner from the write result')
    n = len(re.findall(r'\{saveBanner\}', app))
    if n < 3:
        fails.append('App.tsx: the banner is rendered in %d of the 3 returns' % n)
    if 'role="alert"' not in app:
        fails.append('App.tsx: the banner is not announced as an alert')

    if '.fm-savefail' not in css:
        fails.append('style.css: .fm-savefail has no style, so the banner has no place on screen')
    elif 'position: fixed' not in css.split('.fm-savefail', 1)[1][:400]:
        fails.append('style.css: .fm-savefail is not fixed, so a screen can hide it')

    for f in fails:
        print('  ' + f)
    print('save_fail_test: %d fault(s). It reads the wiring, not the screen: whether the '
          'banner is legible on a phone is a walker\'s question.' % len(fails))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
