# -*- coding: utf-8 -*-
"""What a lesson screen must show, measured in a browser, in both themes.

Run: python3 tests/check_lesson_screens.py        exit 1 when a screen breaks one

Three things a learner depends on and cannot check for himself:

  counter   the screen knows how long it is. "1 / 0" is a lesson that will never
            end, and he met it on his phone.
  tap       a chosen answer looks chosen before it is graded - a different fill,
            a different border, and a mark, so it reads without colour. He
            tapped an option, saw nothing, and pressed تحقق not knowing whether
            his tap had landed.
  contrast  the button that moves the lesson on is readable: its label meets
            4.5:1 against its own fill. A primary action that looks unavailable
            is an action he will not take.

Each screen is rendered on its own, with the app's real components and real
data, and walked in both themes. Transitions are turned off first: a headless
browser on virtual time freezes CSS transitions at their start, so a button that
begins in its disabled style and enables on a tap measures as disabled forever -
which is how a healthy button was once read as broken.
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/screens'
PORT = 8349

HARNESS = """import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { GrammarRun } from './GrammarRun';
import { GrammarReturn } from './GrammarReturn';
import { UnitExam } from './UnitExam';
import { LessonRun, buildLessons } from './Lesson';

const q = new URLSearchParams(location.search);
const what = q.get('what') || 'grammar';
const id = q.get('id') || '';
const noop = () => {};
const lessons = buildLessons();
const lesson = id ? (lessons.find((l: any) => l.id === id) || lessons[0]) : lessons[0];
const screens: any = {
    grammar: <GrammarRun pointId="G10" onExit={noop} onFinish={noop} />,
    review: <GrammarReturn unitId="U1" onExit={noop} onDone={noop} />,
    exam: <UnitExam unitId="U1" onExit={noop} onDone={noop} />,
    lesson: <LessonRun lesson={lesson} onExit={noop} onDone={noop} />,
};
const root = createRoot(document.getElementById('root')!);
root.render(<React.Suspense fallback={null}>{screens[what]}</React.Suspense>);
"""

AUDIT = """<script>
(function () {
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function q(sel) { return document.querySelector(sel); }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function lum(c) {
    var m = (c || '').match(/[\\d.]+/g);
    if (!m || m.length < 3) return null;
    var rgb = [m[0], m[1], m[2]].map(function (v) {
      v = Number(v) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  function contrast(fg, bg) {
    var a = lum(fg), b = lum(bg);
    if (a == null || b == null) return null;
    return Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100;
  }
  function style(el) {
    if (!el) return null;
    var cs = getComputedStyle(el);
    return { bg: cs.backgroundColor, border: cs.borderColor, width: cs.borderWidth,
             color: cs.color, mark: getComputedStyle(el, '::after').content };
  }
  function counterText() {
    var el = q('.fm-count') || q('.fm-ask.fm-dim') || q('.fm-ask');
    return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : '';
  }
  async function run() {
    var theme = new URLSearchParams(location.search).get('theme') || 'light';
    if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
    var t = 0;
    while (t < 120 && !q('.fm-choice')) { await wait(25); t++; }
    await wait(200);
    var counter = counterText();
    var first = q('.fm-choice');
    if (first) { first.click(); await wait(350); }
    var opts = all('.fm-choice');
    var cta = all('.fm-cta').filter(function (b) { return !b.disabled; }).pop();
    var out = {
      theme: theme,
      counter: counter,
      selected: style(opts[0]),
      unselected: style(opts[1]),
      cta: cta ? { style: style(cta), disabled: cta.disabled } : null,
      ctaContrast: cta ? contrast(getComputedStyle(cta).color, getComputedStyle(cta).backgroundColor) : null,
      text: (document.body.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 80),
    };
    var pre = document.createElement('pre');
    pre.id = 'screens';
    pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
  }
  window.addEventListener('load', function () { setTimeout(run, 60); });
})();
</script>
"""

SCREENS = [('grammar', 'G10'), ('review', 'U1'), ('exam', 'U1'), ('lesson', '')]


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
    css = '<style>*{transition:none!important;animation:none!important}</style>'
    open(idx, 'w', encoding='utf-8').write(html.replace('</head>', css + AUDIT + '</head>'))
    b = subprocess.run(['npm', 'run', 'build'], cwd=WORK, capture_output=True, text=True)
    if b.returncode != 0:
        print(b.stdout[-2000:])
        print(b.stderr[-2000:])
        sys.exit('build failed')


def run(what, ident, theme):
    url = 'http://localhost:%d/?what=%s&id=%s&theme=%s' % (PORT, what, ident, theme)
    r = subprocess.run([
        'google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
        '--window-size=430,900', '--virtual-time-budget=30000', '--dump-dom', url,
    ], capture_output=True, text=True, timeout=300)
    m = re.search(r'<pre id="screens">(.*?)</pre>', r.stdout, re.S)
    if not m:
        print(r.stdout[:800])
        return None
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>'))
    return json.loads(raw)


def main():
    if '--no-build' not in sys.argv[1:]:
        build()
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=os.path.join(WORK, 'dist'),
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    fails = []
    try:
        for what, ident in SCREENS:
            for theme in ('light', 'dark'):
                got = run(what, ident, theme)
                label = '%s/%s' % (what, theme)
                if not got:
                    fails.append('%s: the screen did not render' % label)
                    continue
                counter = got.get('counter') or ''
                sel, unsel = got.get('selected'), got.get('unselected')
                cta = got.get('cta')
                print('%-14s counter %-9s selected %s vs %s, cta contrast %s'
                      % (label, counter or '(none)',
                         (sel or {}).get('bg'), (unsel or {}).get('bg'), got.get('ctaContrast')))
                # 1. A screen that knows how long it is.
                nums = re.findall(r'([0-9\\u0660-\\u0669]+)', counter)
                if not counter:
                    fails.append('%s: the screen shows no position counter at all' % label)
                elif len(nums) >= 2:
                    total = nums[-1].translate({0x660 + i: 0x30 + i for i in range(10)})
                    if int(total) == 0:
                        fails.append('%s: the counter reads "%s" - a lesson with no length' % (label, counter))
                # 2. A tap that looks tapped, without colour.
                if not sel or not unsel:
                    fails.append('%s: no options to tap' % label)
                else:
                    if sel.get('bg') == unsel.get('bg'):
                        fails.append('%s: the chosen option has the same fill as an unchosen one (%s)'
                                     % (label, sel.get('bg')))
                    if sel.get('border') == unsel.get('border'):
                        fails.append('%s: the chosen option has the same border as an unchosen one (%s)'
                                     % (label, sel.get('border')))
                    if not sel.get('mark') or sel.get('mark') in ('none', 'normal', '""'):
                        fails.append('%s: the chosen option carries no mark (%r)' % (label, sel.get('mark')))
                # 3. The action that moves the lesson on is readable.
                if not cta:
                    fails.append('%s: no enabled primary action on the screen' % label)
                elif got.get('ctaContrast') is None or got.get('ctaContrast') < 4.5:
                    fails.append('%s: the primary action label is %s:1 against its own fill, under 4.5:1'
                                 % (label, got.get('ctaContrast')))
    finally:
        srv.terminate()
    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails:
            print('  ' + f)
        sys.exit(1)
    print('\nPASS: every lesson screen counts itself, shows a tap, and keeps its action readable, '
          'in both themes.')


if __name__ == '__main__':
    main()
