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
    # The home screen a learner on a slow connection sees before B2's bank lands:
    # no percentage, a skeleton path. Needs --slow-ms so the chunk really is in flight.
    'home-loading': (
        ('(function(){var srs={};'
         "localStorage.setItem('fm3',JSON.stringify({v:2,p:{xp:0,streak:0,lastDay:'',"
         "lessons:{},weak:{},seen:{},placement:'B2',days:{},paid:{},placed:true,srs:srs,"
         "units:{},steps:{},start:'',levels:{}}}));})();"),
        '(function(){ done(); })()'),
    # B2U15's review row, opened: the unit the label fault was found on.
    'review-b2u15': (
        ('(function(){var srs={};'
         "localStorage.setItem('fm3',JSON.stringify({v:2,p:{xp:0,streak:0,lastDay:'',"
         "lessons:{},weak:{},seen:{},placement:'B2',days:{},paid:{},placed:true,srs:srs,"
         "units:{'B2U15':{byPlacement:true}},steps:{'R:B2U15':1},start:'',levels:{}}}));})();"),
        """(function(){
             var node=document.querySelector('[data-unit="B2U15"] .fm-unitsteps');
             if(!node) return done();
             var b=[].slice.call(node.querySelectorAll('button')).filter(function(x){
               return (x.textContent||'').indexOf('مراجعة')>=0 && !x.disabled; })[0];
             if(!b) return done();
             b.click();
             setTimeout(done, 1200);
           })()"""),
    # B2U8's review row, opened. The row is only drawn under the unit's last lesson,
    # so the walk finds the node by data-unit rather than scrolling a long path.
    'review-b2': (
        ('(function(){var srs={};'
         "localStorage.setItem('fm3',JSON.stringify({v:2,p:{xp:0,streak:0,lastDay:'',"
         "lessons:{},weak:{},seen:{},placement:'B2',days:{},paid:{},placed:true,srs:srs,"
         "units:{'B2U8':{byPlacement:true}},steps:{'R:B2U8':1},start:'',levels:{}}}));})();"),
        """(function(){
             var node=document.querySelector('[data-unit="B2U8"] .fm-unitsteps');

             if(!node) return done();
             var b=[].slice.call(node.querySelectorAll('button')).filter(function(x){
               return (x.textContent||'').indexOf('مراجعة')>=0 && !x.disabled; })[0];
             if(!b) return done();
             b.click();
             setTimeout(done, 1200);
           })()"""),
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
  ready(function(){ setTimeout(function(){ try{ DRIVE }catch(e){ done(); } }, 2500); });
})();
"""


SLOW_SERVER = r'''
import os, sys, time, http.server, socketserver
port = int(os.environ["SHOT_PORT"])
delay_ms = DELAY_MS
match = MATCH

class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if match in self.path:
            sys.stderr.write("shot: holding %s for %d ms\n" % (self.path, delay_ms))
            time.sleep(delay_ms / 1000.0)
        return super().do_GET()
    def log_message(self, *a):
        pass

socketserver.TCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("127.0.0.1", port), H) as httpd:
    httpd.serve_forever()
'''


def _slow_handler(delay_ms, match):
    return SLOW_SERVER.replace('DELAY_MS', str(delay_ms)).replace('MATCH', repr(match))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--preset', required=True, choices=sorted(PRESETS))
    ap.add_argument('--out', required=True)
    ap.add_argument('--size', default='430,900')
    ap.add_argument('--budget', type=int, default=30000)
    ap.add_argument('--seed', type=int, default=0,
                    help='fix Math.random so a shuffled pick is repeatable')
    ap.add_argument('--slow-ms', type=int, default=0,
                    help='delay matching requests by this many ms, to shoot a loading state')
    ap.add_argument('--slow-match', default='level',
                    help='substring of the request path to delay (default: the level chunks)')
    ap.add_argument('--dump', action='store_true',
                    help='print the DOM instead of trusting the picture for a string')
    args = ap.parse_args()

    seed, drive = PRESETS[args.preset]
    if args.seed:
        seed = ('(function(){var s=%d;Math.random=function(){'
                's=(s*1103515245+12345)%%2147483648;return s/2147483648;};})();' % args.seed) + seed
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

    if args.slow_ms:
        # A slow connection cannot be faked from inside the page: the level chunk is a
        # real request, so hold it at the server and shoot while it is still out there.
        handler = _slow_handler(args.slow_ms, args.slow_match)
        srv = subprocess.Popen(['python3', '-c', handler], cwd=WORK,
                               stdout=open('/tmp/slow.out','w'), stderr=open('/tmp/slow.out','w'),
                               env=dict(os.environ, SHOT_PORT=str(PORT)))
    else:
        srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=WORK,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.0)
    shot_flag = '--dump-dom' if args.dump else '--screenshot=' + args.out
    try:
        r = subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                            '--window-size=' + args.size, '--virtual-time-budget=%d' % args.budget,
                            '--user-data-dir=/tmp/shotprofile', shot_flag,
                            'http://localhost:%d/' % PORT],
                           capture_output=True, text=True, timeout=180)
        if args.dump:
            import re as _re
            h = _re.search(r'<h2 class="fm-screenh">(.*?)</h2>', r.stdout, _re.S)
            print('shot: header %r' % (h.group(1) if h else None))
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
