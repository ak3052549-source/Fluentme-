"""Press the dashboard's one button and see where the learner lands.

On 31 December it opened unit 22 lesson 1 from unit 21, with unit 21 seven rows outstanding and unit
22 not shown as available, and the lesson played. tests/continue_target_test.py asserts the order the
resolver follows; this presses the real button in a real build and checks the screen it opens, which
is the half a pure test cannot see.

The state is the one the walk calls day one: a learner placed at A1 with nothing done in it. The
button must open that unit's words row - «كلمات الوحدة» - and must not open a lesson.

What it cannot conclude: it presses the button once, in one state. The exam, the paper and the
nothing-left steps are asserted in continue_target_test.py and not here.

The driver is Chrome over CDP, waiting for the button to appear, because the previous one used
--dump-dom and that flag dumps the page before the module runs: on 1 January it returned the static
index.html of the live site and of a HEAD build alike, so it never once measured the app. Every
reading here comes from a page that has actually mounted.

Run: python3 tests/press_continue.py
"""
import json, os, re, shutil, subprocess, sys, threading, time, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import websocket

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/wordnav'
COPY = '/tmp/presscheck'
PORT = 8347
LABELS = ('لنبدأ', 'تابع التعلّم', 'لا شيء متبقٍ')


class H(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class Browser:
    def __init__(self):
        self.prof = '/tmp/press-prof-%d' % os.getpid()
        shutil.rmtree(self.prof, ignore_errors=True)
        self.p = subprocess.Popen(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                                   '--window-size=430,900', '--remote-debugging-port=9417',
                                   '--user-data-dir=' + self.prof, '--no-first-run',
                                   '--no-default-browser-check', 'about:blank'],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(100):
            try:
                tabs = json.load(urllib.request.urlopen('http://127.0.0.1:9417/json/list', timeout=1))
                break
            except Exception:
                time.sleep(0.2)
        else:
            raise RuntimeError('devtools never answered')
        page = [t for t in tabs if t['type'] == 'page'][0]
        self.ws = websocket.create_connection(page['webSocketDebuggerUrl'], timeout=1)
        self.id = 0
        for m in ('Runtime.enable', 'Page.enable'):
            self.send(m)

    def send(self, method, params=None):
        self.id += 1
        self.ws.send(json.dumps({'id': self.id, 'method': method, 'params': params or {}}))
        return self.id

    def js(self, expr):
        mid = self.send('Runtime.evaluate', {'expression': expr, 'returnByValue': True, 'awaitPromise': True})
        end = time.time() + 8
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

    def wait_for(self, expr, seconds):
        end = time.time() + seconds
        while time.time() < end:
            if self.js(expr):
                return True
            time.sleep(0.2)
        return False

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


# The state the probe reads, and nothing about how it got there.
STATE = """(function(){
  function q(s){return document.querySelector(s);}
  function text(s){var e=q(s);return e?(e.textContent||'').replace(/\\s+/g,' ').trim():'';}
  var btn=q('.fm-mission-btn');
  return JSON.stringify({
    mounted: !!(document.getElementById('root')||{}).childElementCount,
    dashboard: !!q('.fm-mission'),
    placement: !!q('.fm-place') || /تحديد المستوى/.test(text('.fm-bigh')),
    hasBtn: !!btn,
    label: btn ? (btn.textContent||'').replace(/\\s+/g,' ').trim() : '',
    disabled: btn ? !!btn.disabled : null,
    none: !!q('[data-continue-none]'),
    wordsScreen: !!q('.fm-heardcount'),
    wordsTitle: text('.fm-screenh'),
    lesson: !!q('.fm-lessontop'),
    paper: /امتحان المستوى/.test(text('.fm-screenh')),
    exam: !!q('.fm-examq') || /امتحان الوحدة/.test(text('.fm-screenh')),
    heading: text('.fm-bigh') || text('h1') || text('h2')
  });
})()"""


def build():
    if not os.path.isdir(os.path.join(WORK, 'dist')):
        r = subprocess.run(['python3', os.path.join(ROOT, 'tests', 'walk_nav.py'), '--build-only'],
                           cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stdout[-1500:])
            sys.exit('press_continue: the build failed')


TODAY = ("(function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();})()")

# A learner who has finished today's three lessons. The seed writes lessons with an empty day, so
# no seeded state can reach the mission-done label; this stamps three of them with today's key,
# which is exactly what the app writes when a lesson is finished.
MISSION_DONE = """(function(){
  var o=JSON.parse(localStorage.getItem('fm3')||'{}'); var p=o.p||{}; var ls=p.lessons||{};
  var ks=Object.keys(ls); if (ks.length < 3) return false;
  var d=new Date(); var t=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  ks.slice(0,3).forEach(function(k){ ls[k].day=t; }); p.lessons=ls; o.p=p;
  localStorage.setItem('fm3', JSON.stringify(o)); return true;})()"""

# A learner who has passed the last level's paper: with every unit done, nothing is left open.
NOTHING_LEFT = """(function(){
  var o=JSON.parse(localStorage.getItem('fm3')||'{}'); var p=o.p||{}; var lv=p.placement||'C2';
  var d=new Date(); var t=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  p.levels=p.levels||{}; p.levels[lv]={passed:true, day:t, route:'exam', paper:{passed:true, day:t, score:20, total:20}};
  p.exams=p.exams||{}; p.exams['level:'+lv]={i:0, score:20, answers:[], day:t};
  o.p=p; localStorage.setItem('fm3', JSON.stringify(o)); return true;})()"""


def press(query, prep=None):
    """Load the app, wait for it to mount, then press the mission button once."""
    b = Browser()
    try:
        b.open('http://127.0.0.1:%d/%s' % (PORT, query))
        if not b.wait_for('!!(document.getElementById("root")||{}).childElementCount', 40):
            return {'error': 'the app never mounted'}
        if prep:
            if not b.js(prep):
                return {'error': 'the state for this case could not be written'}
            b.open('http://127.0.0.1:%d/%s' % (PORT, query))
            if not b.wait_for('!!(document.getElementById("root")||{}).childElementCount', 40):
                return {'error': 'the app never mounted after the state was written'}
        # The placement offer is a screen of its own and can be up before the dashboard; leave it
        # through its own control rather than pressing a button behind it.
        if not b.wait_for('!!document.querySelector(".fm-mission-btn")', 12):
            b.js("""(function(){
              var b=[].slice.call(document.querySelectorAll('button,a'));
              var x=b.filter(function(e){return /تحديد المستوى|لاحق|بعدين|تخطي|رجوع/.test(e.textContent||'')})[0];
              if(x) x.click(); return !!x;})()""")
            b.wait_for('!!document.querySelector(".fm-mission-btn")', 12)
        if not b.wait_for('!!document.querySelector(".fm-mission-btn")', 5):
            return {'error': 'no mission button on the dashboard', 'state': json.loads(b.js(STATE) or '{}')}
        # The button exists before the dashboard has settled: the level bank arrives asynchronously
        # and the continue target is computed from it, so a press in that window reads a target the
        # learner would never see. Two readings a second apart must agree before the press, and a
        # beat after that for the reveal to finish. Without this the same case passed and failed
        # between two runs of this file with nothing changed.
        first = b.js(STATE)
        time.sleep(1.0)
        second = b.js(STATE)
        if first != second:
            time.sleep(1.5)
        before = json.loads(b.js(STATE) or '{}')
        if before.get('disabled'):
            return before
        b.js("document.querySelector('.fm-mission-btn').click()")
        b.wait_for('!document.querySelector(".fm-mission")', 12)
        after = json.loads(b.js(STATE) or '{}')
        after['label'] = before.get('label')
        after['disabled'] = False
        after['stillDashboard'] = bool(after.get('dashboard')) and after.get('label') == before.get('label')
        return after
    finally:
        b.close()


def main():
    build()
    shutil.rmtree(COPY, ignore_errors=True)
    shutil.copytree(os.path.join(WORK, 'dist'), COPY)
    srv = ThreadingHTTPServer(('127.0.0.1', PORT), lambda *a, **k: H(*a, directory=COPY, **k))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    fails = []
    seen = {}
    try:
        # Case one: a fresh A1 learner. The button must open the first unit's own words row.
        got = press('?level=A1')
        print('press_continue: day one, button «%s»' % got.get('label'))
        seen[got.get('label')] = got
        if got.get('error'):
            fails.append(got['error'])
        elif got.get('disabled'):
            fails.append('on a fresh A1 learner the button must open the first unit, not refuse')
        elif got.get('lesson'):
            fails.append('the button opened a lesson; it must open the unit\'s own next row')
        elif not got.get('wordsScreen'):
            fails.append('the button opened neither a lesson nor the words row - %r' % got)
        else:
            print('  landed on the words row: %s' % got.get('wordsTitle'))

        # Case two: C2 with every lesson and unit done, where the old build did nothing at all.
        got2 = press('?level=C2&seed=done')
        print('press_continue: C2 done, button «%s»' % got2.get('label'))
        seen[got2.get('label')] = got2
        if got2.get('error'):
            fails.append(got2['error'])
        elif got2.get('disabled'):
            if got2.get('none'):
                print('  the button says nothing is left, and says so on the screen')
            else:
                fails.append('the button is disabled and the screen does not say why')
        elif got2.get('paper'):
            print('  landed on the level paper: %s' % got2.get('wordsTitle'))
        elif got2.get('wordsScreen') or got2.get('exam') or got2.get('lesson'):
            print('  landed on %r - not the paper, but not nothing either'
                  % (got2.get('wordsTitle') or got2.get('heading')))
        elif got2.get('stillDashboard'):
            fails.append('the button was pressed and the screen did not change - the old behaviour')
        else:
            fails.append('the press went somewhere unrecognised - %r' % got2)

        # Case three: the learner has done today's three lessons, so the button changes what it says
        # and must still take him somewhere.
        got3 = press('?level=C2&seed=mission')
        print('press_continue: mission done, button «%s»' % got3.get('label'))
        seen[got3.get('label')] = got3
        if got3.get('error'):
            fails.append(got3['error'])
        elif got3.get('disabled'):
            if not got3.get('none'):
                fails.append('with the mission done the button is disabled and the screen does not say why')
            else:
                print('  the button says nothing is left, and says so on the screen')
        elif got3.get('stillDashboard'):
            fails.append('with the mission done the button was pressed and the screen did not change')
        else:
            print('  landed on %r' % (got3.get('wordsTitle') or got3.get('heading')))

        # Case four: everything done and the last paper passed, so there is nothing left to open.
        got4 = press('?level=C2&seed=none')
        print('press_continue: nothing left, button «%s»' % got4.get('label'))
        seen[got4.get('label')] = got4
        if got4.get('error'):
            fails.append(got4['error'])
        elif got4.get('disabled'):
            if got4.get('none'):
                print('  the button is disabled and the screen says why')
            else:
                fails.append('nothing is left and the button is disabled without saying why')
        elif got4.get('stillDashboard'):
            fails.append('nothing is left and the button was pressed with no effect')
        else:
            fails.append('nothing was left but the press opened %r' % (got4.get('wordsTitle') or got4.get('heading'),))
    finally:
        srv.shutdown()
        shutil.rmtree(COPY, ignore_errors=True)

    # The three label states the button can carry. A run that only ever saw one of them has not
    # covered the control.
    missing = [l for l in LABELS if l not in seen or not seen.get(l)]
    if missing:
        fails.append('the button never showed %s - covered %s'
                     % (', '.join('«%s»' % m for m in missing),
                        ', '.join('«%s»' % k for k in seen if k) or 'nothing'))
    for f in fails:
        print('FAIL: ' + f)
    if fails:
        sys.exit('FAIL: %d problem(s)' % len(fails))
    print('PASS: the button carries all three labels, opens the unit\'s own row on day one, and '
          'either acts or says on the screen why it cannot')


if __name__ == '__main__':
    main()
