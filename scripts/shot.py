#!/usr/bin/env python3
"""Take a picture of the app as a learner sees it, from a build in dist/.

Why this exists: every visual claim today was made from the CSS or from a re-render of
a fragment, and the strike-through on the wrong answer shipped invisible because of it.
`google-chrome --headless --screenshot` on the running app came out blank: the reveal
animations (fmrise on .fm-body children, the [data-rev] transitions) hold their blocks
at opacity 0 under virtual time, exactly the trap tests/walk_nav.py records. A blank
frame is not a picture, so this turns both animations off, seeds a store, walks to the
screen, and only then shoots.

Presets are stores, not screenshots: add one when you need a screen.
    python3 scripts/shot.py --preset review-wrong --out /tmp/shot.png
    python3 scripts/shot.py --preset home --out /tmp/home.png --size 430,900
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/shotwork'
PORT = 9137
TODAY = '2026-12-29'

# A store is the fm3 value the app reads: a blank progress with the cards a screen needs.
def store(srs):
    return ('(function(){var srs=%s;'
            "localStorage.setItem('fm3',JSON.stringify({v:2,p:{xp:0,streak:0,lastDay:'',"
            "lessons:{},weak:{},seen:{},placement:'A1',days:{},paid:{},placed:true,srs:srs,"
            "units:{},steps:{},start:'',levels:{}}}));})();"
            % json.dumps(srs))

PRESETS = {
    # Two A1 words due, the first card answered with the wrong option.
    'review-wrong': (
        store({'w:U1-1': {'ease': 2.5, 'ivl': 1, 'reps': 1, 'due': TODAY},
               'w:U1-2': {'ease': 2.5, 'ivl': 1, 'reps': 1, 'due': TODAY}}),
        """(function(){
             var b=document.querySelector('.fm-due-btn'); if(!b) return done();
             b.click();
             setTimeout(function(){
               var o=document.querySelectorAll('.fm-choice');
               if(o.length) o[1].click();
               setTimeout(done, 500);
             }, 600);
           })()"""),
    'home': (store({}), '(function(){ done(); })()'),
}

CSS = ('<style>.fm-body > *, .fm-screen > *, [data-rev] { animation: none !important;'
       ' transition: none !important; opacity: 1 !important; transform: none !important; }</style>')

DRIVER = """
(function(){
  function ready(fn){ var n=0; (function poll(){
      if(document.querySelector('.fm-screen')||document.querySelector('.fm-due-btn')) return fn();
      if(n++>200) return fn(); setTimeout(poll,100); })(); }
  function done(){ var p=document.createElement('pre'); p.id='shot-done'; document.body.appendChild(p); }
  window.__done = done;
  ready(function(){ setTimeout(function(){ try{ DRIVE }catch(e){ done(); } }, 400); });
})();
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--preset', required=True, choices=sorted(PRESETS))
    ap.add_argument('--out', required=True)
    ap.add_argument('--size', default='430,900')
    ap.add_argument('--budget', type=int, default=30000)
    args = ap.parse_args()

    seed, drive = PRESETS[args.preset]
    shutil.rmtree(WORK, ignore_errors=True)
    os.makedirs(WORK)
    src = os.path.join(ROOT, 'dist')
    if not os.path.isdir(src):
        sys.exit('shot: no dist/ - build first (npm run build)')
    subprocess.run('cp -r %s/* %s/' % (src, WORK), shell=True, check=True)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    inject = ('<script>' + seed + '</script>\n<style>' + CSS[len('<style>'):-len('</style>')]
              + '</style>\n<script>' + DRIVER.replace('DRIVE', drive) + '</script>\n')
    html = html.replace('</head>', inject + '</head>', 1)
    open(idx, 'w', encoding='utf-8').write(html)

    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=WORK,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.0)
    try:
        subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                        '--window-size=' + args.size, '--virtual-time-budget=%d' % args.budget,
                        '--user-data-dir=/tmp/shotprofile',
                        '--screenshot=' + args.out, 'http://localhost:%d/' % PORT],
                       capture_output=True, text=True, timeout=180)
    finally:
        srv.terminate()
    size = os.path.getsize(args.out) if os.path.exists(args.out) else 0
    print('shot: %s (%d bytes) preset %s' % (args.out, size, args.preset))
    # A blank frame is the failure this file exists to prevent, so say so rather than
    # hand back a white rectangle that looks like a picture.
    if size < 6000:
        sys.exit('shot: %s is %d bytes, which is a blank frame - not a picture' % (args.out, size))


if __name__ == '__main__':
    main()
