#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The load-failure card comes down when the app renders after it - watched, not read.

boot_card_test.py reads index.html and asserts the mechanism: the observer is still connected when the
card is shown. That is a property of the source, and 31 December is a day of reminders that a source
that reads correctly and a screen that behaves correctly are two different claims.

So this serves the built app with its bundle held back by twelve seconds, and reads the page twice:
  - at nine seconds, past the eight-second backstop and before the bundle lands: the card must be up,
    over an empty #root;
  - at sixty seconds, after the bundle has landed and the app has mounted: the card must be gone and
    #root must have children.
That is the sequence the walker hit twice: card up, app working underneath, card cleared only by a
hand reload.

BOOT_PLANT=1 puts the old fault back in the copy it serves - showing the card disconnects the observer -
and the probe must then fail. A probe that cannot fail is not evidence.

What it cannot conclude: that a real slow network behaves like a held bundle, or that the card's own
wording is right. It reads two moments of one page, in a headless browser, from dist - so dist has to
be current (npm run build) before it means anything.

Run: python3 scripts/boot_card_probe.py     [BOOT_PLANT=1 for the planted run]
"""
import os, re, shutil, subprocess, sys, time, tempfile, glob
ROOT='/downloads/fluentme-a1'
DIST=os.path.join(ROOT,'dist')
work=tempfile.mkdtemp(prefix='bootprobe-')
shutil.copytree(DIST, os.path.join(work,'dist'))
idx=os.path.join(work,'dist','index.html')
html=open(idx,encoding='utf-8').read()
m=re.search(r'<script type="module"[^>]*src="([^"]+)"[^>]*></script>', html)
assert m, 'no module tag'
src=m.group(1)
html=html.replace(m.group(0),
  '<script>setTimeout(function(){var s=document.createElement("script");s.type="module";s.src="%s";document.body.appendChild(s);},12000);</script>' % src)
if os.environ.get('BOOT_PLANT'):
    # put the old fault back in the copy the probe serves: showing the card stops the observer
    html=html.replace("          failed = true;\n", "          failed = true;\n          if (mo) mo.disconnect();\n", 1)
    assert 'if (mo) mo.disconnect();' in html, 'plant failed'
open(idx,'w',encoding='utf-8').write(html)
PORT=8467
srv=subprocess.Popen(['python3','-m','http.server',str(PORT)], cwd=os.path.join(work,'dist'),
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
def shot(budget, out):
    r=subprocess.run(['google-chrome','--headless=new','--disable-gpu','--hide-scrollbars',
        '--window-size=430,900','--virtual-time-budget=%d'%budget,'--dump-dom',
        'http://localhost:%d/'%PORT], capture_output=True, text=True, timeout=240)
    dom=r.stdout
    open(out,'w',encoding='utf-8').write(dom)
    return dom
try:
    early=shot(9000, '/tmp/boot_early.html')
    late=shot(60000, '/tmp/boot_late.html')
finally:
    srv.terminate()
    shutil.rmtree(work, ignore_errors=True)
def has_card(d):
    # the script text carries the card's own strings, so the element is what is looked for
    return '<div id="fm-open"' in d
def root_children(d):
    m=re.search(r'<div id="root">(.*?)</div>\s*<div id="fm-open"', d, re.S)
    if not m:
        m=re.search(r'<div id="root">(.*?)</div>', d, re.S)
    return len(m.group(1).strip()) if m else -1
print('early: card=%s root_len=%d' % (has_card(early), root_children(early)))
print('late : card=%s root_len=%d' % (has_card(late), root_children(late)))
ok = has_card(early) and not has_card(late) and root_children(late)>0
print('PASS' if ok else 'FAIL')
sys.exit(0 if ok else 1)
