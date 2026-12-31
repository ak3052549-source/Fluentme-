"""Press the dashboard's one button and see where the learner lands.

On 31 December it opened unit 22 lesson 1 from unit 21, with unit 21 seven rows outstanding and unit
22 not shown as available, and the lesson played. tests/continue_target_test.py asserts the order the
resolver follows; this presses the real button in a real build and checks the screen it opens, which
is the half a pure test cannot see.

The state is the one the walk calls day one: a learner placed at A1 with nothing done in it. The
button must open that unit's words row - «كلمات الوحدة» - and must not open a lesson.

What it cannot conclude: it presses the button once, in one state. The exam, the paper and the
nothing-left steps are asserted in continue_target_test.py and not here.

Run: python3 tests/press_continue.py
"""
import json
import os
import re
import shutil
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/wordnav'
COPY = '/tmp/presscheck'
PORT = 8347

PROBE = r"""
<script>
(function () {
  function out(o) {
    var pre = document.createElement('pre');
    pre.id = 'press';
    pre.textContent = JSON.stringify(o);
    document.body.appendChild(pre);
  }
  function q(s) { return document.querySelector(s); }
  function text(s) { var e = q(s); return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  var waited = 0;
  function go() {
    var btn = q('.fm-mission-btn');
    if (!btn && waited < 400) { waited++; return setTimeout(go, 25); }
    if (!btn) { out({ error: 'no mission button on the dashboard' }); return; }
    var label = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    var disabled = !!btn.disabled;
    if (disabled) { out({ label: label, disabled: true, none: !!q('[data-continue-none]') }); return; }
    btn.click();
    var t = 0;
    (function after() {
      var moved = q('.fm-heardcount') || q('.fm-lessontop') || q('.fm-screentop');
      if (t < 240 && !moved) { t++; return setTimeout(after, 25); }
      out({
        label: label,
        disabled: false,
        wordsScreen: !!q('.fm-heardcount'),
        wordsTitle: text('.fm-screenh'),
        lesson: !!q('.fm-lessontop'),
        paper: /امتحان المستوى/.test(text('.fm-screenh')),
        exam: !!q('.fm-examq') || /امتحان الوحدة/.test(text('.fm-screenh')),
        stillDashboard: !!q('.fm-mission') && !moved,
        heading: text('.fm-bigh') || text('h1') || text('h2')
      });
    })();
  }
  go();
})();
</script>
"""


def build():
    if not os.path.isdir(os.path.join(WORK, 'dist')):
        r = subprocess.run(['python3', os.path.join(ROOT, 'tests', 'walk_nav.py'), '--build-only'],
                           cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stdout[-1500:])
            sys.exit('press_continue: the build failed')


def press(query):
    shutil.rmtree(COPY, ignore_errors=True)
    shutil.copytree(os.path.join(WORK, 'dist'), COPY)
    idx = os.path.join(COPY, 'index.html')
    html = open(idx, encoding='utf-8').read()
    open(idx, 'w', encoding='utf-8').write(html.replace('</body>', PROBE + '</body>'))
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=COPY,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        r = subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                            '--window-size=430,900', '--virtual-time-budget=40000', '--dump-dom',
                            'http://localhost:%d/%s' % (PORT, query)],
                           capture_output=True, text=True, timeout=180)
        dom = r.stdout
    finally:
        srv.terminate()
    m = re.search(r'<pre id="press">(.*?)</pre>', dom, re.S)
    if not m:
        print(dom[:1500])
        sys.exit('press_continue: the probe did not report for %s' % query)
    return json.loads(m.group(1).replace('&quot;', '"').replace('&amp;', '&')
                      .replace('&lt;', '<').replace('&gt;', '>'))


def main():
    build()
    shutil.rmtree(COPY, ignore_errors=True)
    shutil.copytree(os.path.join(WORK, 'dist'), COPY)
    idx = os.path.join(COPY, 'index.html')
    html = open(idx, encoding='utf-8').read()
    open(idx, 'w', encoding='utf-8').write(html.replace('</body>', PROBE + '</body>'))
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=COPY,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        r = subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                            '--window-size=430,900', '--virtual-time-budget=40000', '--dump-dom',
                            'http://localhost:%d/?level=A1' % PORT],
                           capture_output=True, text=True, timeout=180)
        dom = r.stdout
    finally:
        srv.terminate()
    fails = 0
    # Case one: a fresh A1 learner. The button must open the first unit's own words row.
    got = press('?level=A1')
    print('press_continue: day one, button «%s»' % got.get('label'))
    if got.get('error'):
        print('FAIL: ' + got['error']); fails += 1
    elif got.get('disabled'):
        print('FAIL: on a fresh A1 learner the button must open the first unit, not refuse'); fails += 1
    elif got.get('lesson'):
        print('FAIL: the button opened a lesson; it must open the unit\'s own next row'); fails += 1
    elif not got.get('wordsScreen'):
        print('FAIL: the button opened neither a lesson nor the words row - %r' % got); fails += 1
    else:
        print('  landed on the words row: %s' % got.get('wordsTitle'))

    # Case two: C2 with every lesson and unit done, which is where the walker pressed it and the old
    # build did nothing at all. Step three of the five is the level paper.
    got2 = press('?level=C2&seed=done')
    print('press_continue: C2 done, button «%s»' % got2.get('label'))
    if got2.get('error'):
        print('FAIL: ' + got2['error']); fails += 1
    elif got2.get('disabled'):
        if got2.get('none'):
            print('  the button says nothing is left, and says so on the screen')
        else:
            print('FAIL: the button is disabled and the screen does not say why'); fails += 1
    elif got2.get('paper'):
        print('  landed on the level paper: %s' % got2.get('wordsTitle'))
    elif got2.get('wordsScreen') or got2.get('exam') or got2.get('lesson'):
        print('  landed on %r - not the paper, but not nothing either'
              % (got2.get('wordsTitle') or got2.get('heading')))
    elif got2.get('stillDashboard'):
        print('FAIL: the button was pressed and the screen did not change - the old behaviour'); fails += 1
    else:
        print('FAIL: the press went somewhere unrecognised - %r' % got2); fails += 1

    if fails:
        sys.exit('FAIL: %d case(s)' % fails)
    print('PASS: the button opens the unit\'s own row on day one, and does not sit inert at the end of a level')


if __name__ == '__main__':
    main()
