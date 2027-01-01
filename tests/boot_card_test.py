#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The load-failure card never outlives the failure.

31 December, three times on the walk: the card «تعذّر تحميل التطبيق» with its «حاول تاني» button sat
over a working app - once across several row screens, drawing the row's own buttons underneath as if
they were tappable, and a tap aimed at an option landed on the retry and reloaded the app.

The cause was in index.html, not in React: the boot script showed the card when #root was still empty
after eight seconds, and on showing it disconnected the MutationObserver that watches #root. If the app
mounted a moment later, nothing was watching any more, so nothing took the card down.

What this asserts, reading index.html:
  - the card is only shown when #root has no children;
  - showing it does not stop the observer;
  - the observer takes the card down when #root gets a child;
  - the card is a full-screen opaque layer, so a tap cannot reach live content beneath it;
  - the retry is the only control on it, and it reloads.

What it cannot conclude: that the browser behaves this way. It reads the source; tests/boot_guard_test.py
is what proves the screen, in a real browser process.

Run: python3 tests/boot_card_test.py
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, 'index.html')


def main():
    html = io.open(PAGE, encoding='utf-8').read()
    fails = []

    # The guard takes a reason and a URL since 1 January, so the pattern reads its parameter list
    # rather than requiring it to be empty. What the checks below assert is unchanged.
    m = re.search(r'window\.__fmBootFail\s*=\s*function\s*\(([^)]*)\)\s*\{(.*?)\n        \};', html, re.S)
    if not m:
        print('FAIL: index.html has no __fmBootFail to read')
        return 1
    body = m.group(2)

    if 'root.childElementCount' not in body:
        fails.append('the card is shown without checking that #root is empty')
    if 'mo.disconnect()' in body:
        fails.append('showing the card stops the observer, so a late mount leaves the card up')

    obs = re.search(r'var mo = new MutationObserver\(function \(\) \{(.*?)\n        \}\);', html, re.S)
    if not obs:
        fails.append('there is no observer on #root')
    else:
        if 'done()' not in obs.group(1):
            fails.append('the observer does not take the card down when the app renders')
        if 'childElementCount' not in obs.group(1):
            fails.append('the observer does not look at #root before acting')

    # The layer has to own the screen: fixed, full-viewport, and opaque.
    css = re.search(r'#fm-open \{(.*?)\}', html, re.S)
    if not css:
        fails.append('there is no #fm-open layer')
    else:
        block = css.group(1)
        for need in ('position: fixed', 'inset: 0', 'background:'):
            if need not in block:
                fails.append('#fm-open is not a full-screen opaque layer (missing %r)' % need)

    # One control, and it reloads.
    if 'id="fm-retry"' not in html:
        fails.append('the card has no retry control')
    if 'location.reload()' not in html:
        fails.append('the retry does not reload')
    buttons = len(re.findall(r'<button', html))
    if buttons != 1:
        fails.append('index.html has %d buttons; the card is meant to carry one' % buttons)

    for f in fails:
        print('FAIL ' + f)
    if fails:
        return 1
    print('PASS: the failure card is shown only over an empty #root, comes down when the app renders, '
          'and owns the screen while it is there')
    return 0


if __name__ == '__main__':
    sys.exit(main())
