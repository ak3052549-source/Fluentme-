# -*- coding: utf-8 -*-
"""Walk the way back: a lesson, the path it was opened from, and the level bar.

Run: python3 tests/walk_nav.py            every level
     python3 tests/walk_nav.py A1         one level

A learner's most common move is not forward. He opens a lesson from the path,
closes it, and is back on the path - and on 22 December 2026 that path came
back blank: the level bar drawn, the screen above it empty, every time. The
blocks were in the page and none of them was visible, so a check that only
asked whether the path existed would have called that screen healthy.

So this walks it in a browser and asks what a learner sees: open the first
lesson the path offers, close it, and require the path back with its blocks
actually drawn, not merely mounted. It does that for every level, because the
path is rebuilt per level and A1 alone says nothing about the rest.

What it cannot check: whether the drawn path is the one he expects, or the
lesson's own content. It checks that the way back lands on a screen with
something on it.
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/wordnav'
PORT = 8343
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

HARNESS = """import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import { D } from './data';
import { buildLessons } from './Lesson';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const q = new URLSearchParams(location.search);
const level = q.get('level') || 'A1';
const at = LEVELS.indexOf(level);
{
    // A learner reaches B2 with A1 behind him, not by jumping. Seed the levels
    // below as done so the path opens where he would actually be standing.
    const lessons = buildLessons();
    const units: any = {};
    const done: any = {};
    for (const u of ((D.units || []) as any[])) {
        if (LEVELS.indexOf(u.level || 'A1') < at) units[u.id] = { passed: true, day: '' };
    }
    for (const l of lessons) {
        const u = ((D.units || []) as any[]).find((x: any) => x.id === l.unitId);
        if (u && LEVELS.indexOf(u.level || 'A1') < at) done[l.id] = { score: 8, total: 8, day: '' };
    }
    window.localStorage.setItem('fm3', JSON.stringify({ v: 2, p: {
        xp: 0, streak: 0, lastDay: '', lessons: done, weak: {}, seen: {}, placement: level,
        days: {}, paid: {}, placed: true, srs: {}, units, steps: {}, start: '',
    } }));
}
const root = createRoot(document.getElementById('root')!);
root.render(
    <React.Suspense fallback={null}>
        <App />
    </React.Suspense>,
);
"""

AUDIT = """<script>
(function () {
  var MODE = new URLSearchParams(location.search).get('back') || 'x';
  var out = { level: null, mode: MODE, steps: [] };
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function q(sel) { return document.querySelector(sel); }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function opacity(el) {
    if (!el) return null;
    var cs = window.getComputedStyle(el);
    var o = parseFloat(cs.opacity);
    // An element with no box is not drawn however its opacity reads.
    var box = el.getBoundingClientRect();
    if (!box.height && !box.width) return 0;
    return isNaN(o) ? 1 : o;
  }
  // What a learner can see: the path's blocks, and how many of them are drawn.
  function look() {
    var path = q('.fm-path');
    var nodes = all('.fm-node');
    var revs = all('[data-rev]');
    var shown = revs.filter(function (e) { return e.classList.contains('fm-in'); });
    var drawn = shown.filter(function (e) { return opacity(e) > 0.5; });
    var nodesShown = nodes.filter(function (e) { return e.classList.contains('fm-in'); });
    return {
      path: !!path,
      pathOpacity: opacity(path),
      nodes: nodes.length,
      nodeIn: nodesShown.length,
      nodeDrawn: nodesShown.filter(function (e) { return opacity(e) > 0.5; }).length,
      nodeOpacity: nodes.length ? opacity(nodes[0]) : null,
      revs: revs.length,
      revShown: shown.length,
      revDrawn: drawn.length,
      lesson: !!q('.fm-lessontop'),
      scrollY: Math.round(window.scrollY || 0),
      scrollH: Math.round(document.documentElement.scrollHeight || 0),
      innerH: Math.round(window.innerHeight || 0),
      text: (document.body.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 160),
    };
  }

  async function openLesson() {
    var start = all('.fm-circle').filter(function (b) { return !b.disabled; })[0];
    if (!start) return false;
    out.opened = out.opened || (start.getAttribute('aria-label') || '').slice(0, 80);
    start.click();
    var tries = 0;
    while (tries < 120 && !q('.fm-lessontop')) { await wait(25); tries++; }
    await wait(120);
    return !!q('.fm-lessontop');
  }

  async function run() {
    var tries = 0;
    while (tries < 120 && !q('.fm-node') && !q('.fm-lessontop')) { await wait(25); tries++; }
    out.steps.push({ at: 'home', state: look() });

    if (!(await openLesson())) {
      out.fail = 'the path offered no lesson to open';
      return finish();
    }
    // A learner answers before he leaves: the lesson writes progress on every
    // answer, and a screen that comes back blank after real work is the report
    // this check exists for.
    var opt = q('.fm-opts button');
    if (opt) { opt.click(); await wait(400); }
    out.steps.push({ at: 'lesson', state: look() });

    // First the app's own X, then the phone's back from the same place: a
    // history pop must land on the screen the X lands on.
    var back = q('.fm-lessontop .fm-x') || q('.fm-x');
    if (!back) { out.fail = 'the lesson had no way back'; return finish(); }
    back.click();
    await wait(900);
    out.steps.push({ at: 'back', state: look() });

    if (await openLesson()) {
      out.steps.push({ at: 'before-history', state: look() });
      history.back();
      await wait(1400);
      out.steps.push({ at: 'back-history', state: look() });
    }
    finish();
  }

  function finish() {
    var pre = document.createElement('pre');
    pre.id = 'nav';
    pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
    document.title = 'NAV_DONE';
  }
  window.addEventListener('load', function () { setTimeout(run, 60); });
})();
</script>
"""


def build():
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    subprocess.run(['rsync', '-a', '--exclude', 'node_modules', '--exclude', 'dist', '--exclude', '.git',
                    ROOT + '/', WORK + '/'], check=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(WORK, 'node_modules'))
    open(os.path.join(WORK, 'src', 'main.tsx'), 'w', encoding='utf-8').write(HARNESS)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    # The reveal is a CSS transition, and a headless browser on virtual time
    # freezes transitions at their start: every block reads as opacity 0 and a
    # healthy screen looks exactly like the blank one this check hunts. Turning
    # the transition off leaves the end state the learner ends up seeing.
    css = '<style>[data-rev],[data-rev].fm-in,.fm-node[data-rev],.fm-node[data-rev].fm-in' \
          '{transition:none!important;animation:none!important}</style>'
    open(idx, 'w', encoding='utf-8').write(html.replace('</head>', css + AUDIT + '</head>'))
    b = subprocess.run(['npm', 'run', 'build'], cwd=WORK, capture_output=True, text=True)
    if b.returncode != 0:
        print(b.stdout[-2000:])
        print(b.stderr[-2000:])
        sys.exit('build failed')


def run(level, back='x'):
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=os.path.join(WORK, 'dist'),
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        r = subprocess.run([
            'google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--window-size=430,900', '--virtual-time-budget=60000', '--dump-dom',
            'http://localhost:%d/?level=%s&back=%s' % (PORT, level, back),
        ], capture_output=True, text=True, timeout=300)
        dom = r.stdout
    finally:
        srv.terminate()
    m = re.search(r'<pre id="nav">(.*?)</pre>', dom, re.S)
    if not m:
        print(dom[:1200])
        sys.exit('%s: the walk did not finish' % level)
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>'))
    return json.loads(raw)


def main():
    args = [a for a in sys.argv[1:]]
    back = 'x'
    if '--back' in args:
        i = args.index('--back')
        back = args[i + 1]
        del args[i:i + 2]
    no_build = '--no-build' in args
    levels = [a.upper() for a in args if a != '--no-build'] or LEVELS
    for lv in levels:
        if lv not in LEVELS:
            sys.exit('unknown level %r; one of %s' % (lv, ', '.join(LEVELS)))
    if not no_build:
        build()
    fails = []
    for lv in levels:
        got = run(lv, back)
        steps = {s['at']: s['state'] for s in got['steps']}
        home, back = steps.get('home', {}), steps.get('back', {})
        hist = steps.get('back-history', {})
        lesson = steps.get('lesson', {})
        print('%s: path %d blocks, %d drawn before (scroll %s/%s); lesson opened: %s; after back: '
              'path %d blocks, %d drawn, %d of %d animated blocks drawn, opacity %s, scroll %s/%s'
              % (lv, home.get('nodes', 0), home.get('revDrawn', 0), home.get('scrollY'), home.get('scrollH'),
                 'yes' if lesson.get('lesson') else 'no',
                 back.get('nodes', 0), back.get('nodeIn', 0), back.get('revDrawn', 0),
                 back.get('revs', 0), back.get('pathOpacity'), back.get('scrollY'), back.get('scrollH')))
        if got.get('fail'):
            fails.append('%s: %s' % (lv, got['fail']))
            continue
        if not lesson.get('lesson'):
            fails.append('%s: the lesson never opened, so the way back was not walked' % lv)
            continue
        if not back.get('path'):
            fails.append('%s: the path did not come back at all' % lv)
            continue
        if back.get('nodes', 0) == 0:
            fails.append('%s: the path came back with no lesson blocks in it' % lv)
            continue
        if not hist:
            fails.append('%s: the phone back was never walked' % lv)
        elif hist.get('nodeDrawn', 0) == 0 or hist.get('revDrawn', 0) == 0:
            fails.append('%s: after the phone back the screen drew nothing (path %s blocks, %s drawn, '
                         'opacity %s, text %r)'
                         % (lv, hist.get('nodes'), hist.get('nodeDrawn'), hist.get('pathOpacity'),
                            hist.get('text', '')[:80]))
        if back.get('nodeDrawn', 0) == 0:
            fails.append('%s: the path came back with every block invisible (opacity %s, '
                         '%d of %d blocks marked drawn, text: %r)'
                         % (lv, back.get('pathOpacity'), back.get('nodeDrawn'), back.get('revs'),
                            back.get('text', '')[:80]))
        elif back.get('revDrawn', 0) < home.get('revDrawn', 0):
            fails.append('%s: the path came back with %d of %d blocks drawn, and had %d before '
                         'the lesson' % (lv, back.get('revDrawn', 0), back.get('revs', 0),
                                         home.get('revDrawn', 0)))
    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails:
            print('  ' + f)
        sys.exit(1)
    print('\nPASS: the way back lands on a drawn path at every level walked.')


if __name__ == '__main__':
    main()
