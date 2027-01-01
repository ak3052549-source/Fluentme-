# -*- coding: utf-8 -*-
"""The splash's three states, in a real browser process, with real waiting.

The walker failed twice at cold start on 31 December and 1 January: the page showed
«تعذّر تحميل التطبيق · يبدو أن الاتصال انقطع أثناء التحميل» with «حاول تاني», and the app
underneath was fine - a manual reload fixed it. Nothing was written to fm.err, because the
React boundary was never reached; the message came from the splash guard in index.html. The
guard could not say whether the bundle had failed or the clock had run out, because both
branches produced the same card.

So the guard now has three states and this walks all three in Chrome, by real seconds, on a
page served from dist:

  slow   the bundle is held back for twelve seconds. At nine seconds the splash must still be
         up, must carry the slow-connection line, must NOT carry a retry button and must not
         say the app failed. At twenty seconds the app must be mounted and the splash gone.
  fail   the bundle 404s. Within three seconds the failure card must be up, with a retry
         button, and window.__fmBootReason.why must name the failure.
  retry  on that same page, the bundle is served again and #fm-retry is clicked. The app must
         mount. The walker never pressed the button - it reloaded by hand - so whether the
         button recovers the app was not known until this ran.

BOOT_PLANT=1 serves the old guard instead (one card at eight seconds, with a retry button) and
the slow case must then fail: a probe that cannot fail is not evidence.

What it cannot conclude: that a real slow network behaves like a held response, that the
wording is right for a learner, or that a crash inside React shows this card - ScreenBoundary
has its own. It reads dist, so dist must be current (npm run build) before it means anything.

Run: python3 tests/boot_guard_test.py      [BOOT_PLANT=1 for the planted run]
"""
import json, os, re, shutil, subprocess, sys, threading, time, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import websocket

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
WORK = '/tmp/bootguard'
PORT = 8471
PLANT = bool(os.environ.get('BOOT_PLANT'))
MODE = {'m': 'hold'}
SLOW_NOTE = 'الشبكة بطيئة'


def fresh_dist():
    """dist must be newer than the source it came from, or this reads an old bundle."""
    src = [os.path.join(ROOT, 'index.html')] + [os.path.join(d, f) for d, _, fs in os.walk(os.path.join(ROOT, 'src')) for f in fs]
    newest = max(os.path.getmtime(f) for f in src if os.path.exists(f))
    built = os.path.join(DIST, 'index.html')
    if not os.path.exists(built) or os.path.getmtime(built) < newest:
        print('boot_guard_test: dist is older than src - building')
        r = subprocess.run(['npm', 'run', 'build'], cwd=ROOT, capture_output=True, text=True)
        assert r.returncode == 0, 'build failed: ' + r.stdout[-600:] + r.stderr[-600:]


def prepare():
    shutil.rmtree(WORK, ignore_errors=True)
    shutil.copytree(DIST, WORK)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    if PLANT:
        # the old guard: eight seconds, one card, a button - what shipped before today
        html = html.replace("          note('الشبكة بطيئة، ولسه بنحمّل. أول فتح بياخد وقت أطول.');",
                            "          window.__fmBootFail('slow');", 1)
        assert "__fmBootFail('slow')" in html, 'plant failed'
    open(idx, 'w', encoding='utf-8').write(html)
    m = re.search(r'<script type="module"[^>]*src="([^"]+)"', html)
    assert m, 'no module tag'
    # the built tag is relative (./assets/index-....js) and the request arrives as /assets/...
    return '/' + m.group(1).lstrip('./')


class H(SimpleHTTPRequestHandler):
    module = ''

    def log_message(self, *a):
        pass

    def do_GET(self):
        if self.path.split('?')[0] == self.module:
            if MODE['m'] == 'fail':
                self.send_error(404)
                return
            if MODE['m'] == 'hold':
                time.sleep(12)
        return SimpleHTTPRequestHandler.do_GET(self)


def serve(module):
    H.module = module
    srv = ThreadingHTTPServer(('127.0.0.1', PORT), lambda *a, **k: H(*a, directory=WORK, **k))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


class Browser:
    def __init__(self):
        self.prof = '/tmp/bootguard-prof-%d' % os.getpid()
        shutil.rmtree(self.prof, ignore_errors=True)
        self.p = subprocess.Popen(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                                   '--window-size=430,900', '--remote-debugging-port=9413',
                                   '--user-data-dir=' + self.prof, '--no-first-run',
                                   '--no-default-browser-check', 'about:blank'],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(80):
            try:
                tabs = json.load(urllib.request.urlopen('http://127.0.0.1:9413/json/list', timeout=1))
                break
            except Exception:
                time.sleep(0.2)
        else:
            raise RuntimeError('devtools never answered')
        page = [t for t in tabs if t['type'] == 'page'][0]
        self.ws = websocket.create_connection(page['webSocketDebuggerUrl'], timeout=1)
        self.id = 0
        self.console = []
        for m in ('Runtime.enable', 'Page.enable', 'Log.enable'):
            self.send(m)

    def send(self, method, params=None):
        self.id += 1
        self.ws.send(json.dumps({'id': self.id, 'method': method, 'params': params or {}}))
        return self.id

    def pump(self, seconds):
        end = time.time() + seconds
        while time.time() < end:
            try:
                msg = json.loads(self.ws.recv())
                if msg.get('method') in ('Runtime.consoleAPICalled', 'Runtime.exceptionThrown', 'Log.entryAdded'):
                    self.console.append(json.dumps(msg)[:300])
            except Exception:
                time.sleep(0.05)

    def js(self, expr):
        mid = self.send('Runtime.evaluate', {'expression': expr, 'returnByValue': True, 'awaitPromise': True})
        end = time.time() + 6
        while time.time() < end:
            try:
                msg = json.loads(self.ws.recv())
                if msg.get('method'):
                    continue
                if msg.get('id') == mid:
                    return (msg.get('result', {}).get('result') or {}).get('value')
            except Exception:
                time.sleep(0.02)
        return None

    STATE = """JSON.stringify({
      root: (document.getElementById('root')||{}).childElementCount|0,
      splash: !!document.getElementById('fm-open'),
      note: (document.getElementById('fm-open-note')||{}).textContent||'',
      retry: !!document.getElementById('fm-retry'),
      text: (document.getElementById('fm-open')||{}).innerText||'',
      reason: window.__fmBootReason,
      err: (function(){try{return localStorage.getItem('fm.err')}catch(e){return 'x'}})()
    })"""

    def state(self):
        return json.loads(self.js(self.STATE) or '{}')

    def open(self, url):
        self.send('Page.navigate', {'url': url})

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass
        self.p.terminate()
        try:
            self.p.wait(5)
        except Exception:
            self.p.kill()
        shutil.rmtree(self.prof, ignore_errors=True)


fails = []
checks = [0]


def check(name, ok, detail):
    checks[0] += 1
    print(('PASS ' if ok else 'FAIL ') + name + ' :: ' + detail)
    if not ok:
        fails.append(name)


fresh_dist()
module = prepare()
srv = serve(module)
URL = 'http://127.0.0.1:%d/' % PORT
try:
    # --- clean: nothing held, nothing broken. The app must mount and fm.err must stay empty.
    # This case exists because on 1 January the built app crashed on the first render with
    # "Maximum call stack size exceeded" - a derived level rule that called itself through the
    # unit check - and nothing in the gate ran the built bundle and asked whether it came up.
    MODE['m'] = 'ok'
    b = Browser()
    b.open(URL)
    b.pump(4)
    s = b.state()
    check('clean: app mounts', s.get('root', 0) > 0, json.dumps(s, ensure_ascii=False)[:220])
    check('clean: nothing crashed', not s.get('err'), 'fm.err=%s' % (s.get('err') or '')[:120])
    check('clean: splash taken down', not s.get('splash'), 'splash=%s' % s.get('splash'))
    b.close()

    # --- slow: held twelve seconds, read at nine and at twenty
    MODE['m'] = 'hold'
    b = Browser()
    b.open(URL)
    b.pump(9)
    s = b.state()
    check('slow: splash still up at 9s', s.get('splash') and s.get('root') == 0, json.dumps(s, ensure_ascii=False)[:220])
    check('slow: says the line is slow', SLOW_NOTE in (s.get('note') or ''), 'note=%r' % (s.get('note') or '')[:80])
    check('slow: no retry button while loading', not s.get('retry'), 'retry=%s' % s.get('retry'))
    check('slow: does not say the app failed', 'تعذّر تحميل' not in (s.get('text') or ''), 'text=%r' % (s.get('text') or '')[:80])
    check('slow: reason recorded', (s.get('reason') or {}).get('why') == 'slow', 'reason=%s' % (s.get('reason'),))
    b.pump(13)
    s = b.state()
    check('slow: app mounted by 22s', s.get('root', 0) > 0, 'root=%s' % s.get('root'))
    check('slow: splash gone once mounted', not s.get('splash'), 'splash=%s' % s.get('splash'))
    b.close()

    # --- fail: the module 404s
    MODE['m'] = 'fail'
    b = Browser()
    b.open(URL)
    b.pump(3)
    s = b.state()
    check('fail: failure card up', s.get('retry') and 'تعذّر تحميل' in (s.get('text') or ''), json.dumps(s, ensure_ascii=False)[:220])
    check('fail: reason names the failure', (s.get('reason') or {}).get('why') in ('script-error', 'module-error'),
          'reason=%s' % (s.get('reason'),))

    # --- retry: serve it again, press the button
    MODE['m'] = 'ok'
    b.js("document.getElementById('fm-retry') && document.getElementById('fm-retry').click()")
    b.pump(6)
    s = b.state()
    check('retry: app mounts after pressing it', s.get('root', 0) > 0, json.dumps(s, ensure_ascii=False)[:220])
    b.close()
finally:
    srv.shutdown()
    shutil.rmtree(WORK, ignore_errors=True)

print('SUMMARY %d checks, %d failed%s' % (checks[0], len(fails), ' PLANTED' if PLANT else ''))
sys.exit(1 if fails else 0)
