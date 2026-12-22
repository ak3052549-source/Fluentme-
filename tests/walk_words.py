# -*- coding: utf-8 -*-
"""Walk a level's word controls in the real app and make them play.

Run: python3 tests/walk_words.py A1                  every pass, all of A1
     python3 tests/walk_words.py A1 clips            one pass
     python3 tests/walk_words.py shelf               the picture shelf, every pass
     python3 tests/walk_words.py B2 --units 1-20     B2 in two batches

Three passes, each on a throwaway build of the real app, with the browser's
audio and speech replaced by recorders:

  clips     the recorded clips load: every control must ask for its own
            <id>-slow.mp3 and then its own <id>-natural.mp3.
  fallback  the clips fail to load and the phone has a voice: every control must
            fall back to the phone saying the word, twice, slow then natural.
  silent    the clips fail and the phone has no English voice: every control
            must show the muted mark and the screen must say why.

A learner meets one level at a time, so the walk renders one level's units and
nothing else. The controls it expects come from the assembled bank
(tests/word_bank.py) rather than from a list written here: this file used to
carry a hand-written A1 and A2 roster, so every other level was walked against
a short list and reported as if it had been measured.

A level that does not fit the browser's virtual time budget is split with
--units, never given a bigger budget: the budget is the amount of a learner's
time the walk is allowed to stand in for.

What it cannot check: the sound leaving a real speaker. The recorders stand in
for the phone, so a pass proves which clip and which voice a tap asked for, not
that either was audible. The clip files are measured by tests/check_word_clips.py.
"""
import json, os, re, shutil, subprocess, sys, time
from collections import Counter

import unit_files, word_bank

ROOT = unit_files.ROOT
WORK = '/tmp/wordwalk'
PORT = 8341
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
MODES = ['clips', 'fallback', 'silent']

# The two numbers the walk may not move: how long a tap is given before the next
# one, and how much virtual time Chromium will spend on the whole walk.
GAP_MS = 330
BUDGET_MS = 900000

HARNESS = """import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import { D } from './data';
import { UnitWords } from './Screens';
import { Topics } from './Topics';

const root = createRoot(document.getElementById('root')!);
const q = new URLSearchParams(location.search);
if (q.get('wordwalk')) {
    // Only the units asked for, and only their own topics: a learner opens one
    // level, not the whole book, and a walk of all 124 units at once measures a
    // wall that no learner ever sees.
    const want = (q.get('units') || '').split(',').filter(Boolean);
    const shelf = q.get('shelf') === '1';
    const units = ((D.units || []) as any[]).filter((u: any) => want.indexOf(u.id) >= 0);
    (D as any).units = shelf ? [] : units;
    if (!shelf) (D as any).topics = [];
    root.render(
        <React.Suspense fallback={null}>
            <div>
                <Topics onExit={() => {}} />
                {units.map((u: any) => (
                    <UnitWords key={u.id} unitId={u.id} onExit={() => {}} />
                ))}
            </div>
        </React.Suspense>,
    );
} else {
    root.render(
        <React.Suspense fallback={null}>
            <App />
        </React.Suspense>,
    );
}
"""

AUDIT = """<script>
(function () {
  // The pass is chosen per page, so one build serves every pass and every
  // level: the walk is the same app either way.
  var q = new URLSearchParams(location.search);
  var MODE = q.get('mode') || 'clips';
  var failClips = MODE !== 'clips';
  var noVoice = MODE === 'silent';

  // The recorder stands in for the phone's own audio.
  window.__rec = { srcs: [], utts: [] };
  window.Audio = function (src) {
    var self = this;
    this.src = src;
    this.preload = '';
    this.pause = function () {};
    this.addEventListener = function () {};
    this.play = function () {
      return new Promise(function (resolve, reject) {
        setTimeout(function () {
          if (failClips) {
            if (self.onerror) self.onerror();
            reject(new Error('clip unavailable'));
            return;
          }
          window.__rec.srcs.push(self.src);
          if (self.onplaying) self.onplaying();
          setTimeout(function () {
            if (self.onended) self.onended();
            resolve();
          }, 1);
        }, 0);
      });
    };
  };
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text; this.rate = 1; this.pitch = 1; this.lang = '';
    this.voice = null; this.onstart = null; this.onend = null; this.onerror = null;
  };
  var synth = {
    getVoices: function () { return noVoice ? [] : [{ name: 'Walk', lang: 'en-US' }]; },
    addEventListener: function () {}, removeEventListener: function () {},
    cancel: function () {}, resume: function () {}, pause: function () {},
    speak: function (u) {
      if (noVoice) {
        setTimeout(function () { if (u.onerror) u.onerror({ error: 'voice-unavailable' }); }, 0);
        return;
      }
      window.__rec.utts.push({ t: u.text, r: u.rate });
      setTimeout(function () { if (u.onstart) u.onstart(); }, 0);
      setTimeout(function () { if (u.onend) u.onend(); }, 1);
    }
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });

  function rows() { return Array.prototype.slice.call(document.querySelectorAll('.fm-wordrow')); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var out = { mode: MODE, rows: [], tiles: [] };

  async function tap(el, enEl) {
    window.__rec.srcs.length = 0;
    window.__rec.utts.length = 0;
    try { el.click(); } catch (e) { /* recorded as nothing */ }
    // Long enough for the slow clip, the gap and the natural clip.
    await wait(330);
    return {
      wid: el.getAttribute('data-wid'),
      en: enEl ? enEl.textContent : '',
      // Whether this control already carried the mute mark when it was tapped.
      // The shelf shows its tiles only while a topic is open, so counting marks
      // in the page at the end of the walk finds none there and proves nothing.
      marked: !!el.querySelector('.fm-wrowspk-off, .fm-tile-spk-off'),
      srcs: window.__rec.srcs.slice(),
      utts: window.__rec.utts.slice(),
    };
  }

  async function walkRows() {
    var n = rows().length;
    for (var i = 0; i < n; i++) {
      var el = rows()[i];
      if (!el) continue;
      out.rows.push(await tap(el, el.querySelector('.fm-en')));
    }
  }

  async function walkTiles() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.fm-topiccard'));
    var seen = 0;
    while (seen < cards.length) {
      var card = document.querySelectorAll('.fm-topiccard')[seen];
      if (!card) break;
      card.click();
      await wait(10);
      var n = document.querySelectorAll('.fm-tile').length;
      for (var j = 0; j < n; j++) {
        var tile = document.querySelectorAll('.fm-tile')[j];
        if (!tile) continue;
        out.tiles.push(await tap(tile, tile.querySelector('.fm-tile-en')));
        var close = document.querySelector('.fm-wcback');
        if (close) close.click();
        await wait(2);
      }
      var back = document.querySelector('.fm-x');
      if (back) back.click();
      await wait(10);
      seen++;
    }
  }

  async function run() {
    await walkRows();
    await walkTiles();
    var marks = document.querySelectorAll('.fm-wrowspk-off, .fm-tile-spk-off').length;
    var notes = Array.prototype.slice.call(document.querySelectorAll('.fm-voicenote'))
      .map(function (n) { return n.textContent; });
    var pre = document.createElement('pre');
    pre.id = 'audit';
    pre.textContent = JSON.stringify({
      mode: out.mode, rows: out.rows.length, tiles: out.tiles.length,
      results: out.rows, tileResults: out.tiles,
      mutedMarks: marks, notes: notes,
    });
    document.body.appendChild(pre);
    document.title = 'AUDIT_DONE';
  }

  function start() {
    if (rows().length === 0 && document.querySelectorAll('.fm-topiccard').length === 0) {
      setTimeout(start, 25);
      return;
    }
    run();
  }
  window.addEventListener('load', function () { setTimeout(start, 80); });
})();
</script>
"""


def bank():
    """The assembled bank, with its unit roster checked against the tree."""
    return word_bank.snapshot()


def resolver(data):
    by_id = {w['id']: w for w in data['vocab']}
    alias = data['aliases']

    def resolve(wid):
        return by_id.get(wid) or by_id.get(alias.get(wid))

    return resolve


def level_units(data, level):
    """Every unit of one level, in the order the app holds them."""
    units = [u for u in data['units'] if (u.get('level') or 'A1') == level]
    if not units:
        raise ValueError('the bank has no %s unit' % level)
    return [u['id'] for u in units]


def parse_units(arg):
    """'1-20' or '3' or '1,4,9': positions within the level's unit list."""
    if not arg:
        return None
    picked = []
    for part in arg.split(','):
        part = part.strip()
        if '-' in part:
            a, b = part.split('-', 1)
            picked.extend(range(int(a), int(b) + 1))
        elif part:
            picked.append(int(part))
    return picked


def expected_rows(data, unit_ids):
    """The rows the unit word screen draws: each unit's listing, alias resolved."""
    resolve = resolver(data)
    by_unit = {u['id']: u for u in data['units']}
    out = []
    for uid in unit_ids:
        for wid in (by_unit[uid].get('vocab_ids') or []):
            w = resolve(wid)
            if w:
                out.append((uid, w['id'], w['en']))
    return out


def expected_shelf(data):
    """Every word on the picture shelf, topic by topic, empty topics dropped."""
    resolve = resolver(data)
    out = []
    for t in data['topics']:
        words = [w for w in (resolve(i) for i in (t.get('vocab_ids') or [])) if w]
        if not words:
            continue  # bankTopics drops a topic with no words left
        for w in words:
            out.append((t['id'], w['id'], w['en']))
    return out


def estimated_ms(rows, tiles, cards):
    return len(rows) * GAP_MS + len(tiles) * (GAP_MS + 2) + cards * 10


def build():
    """One throwaway build of the real app, with the harness and the recorder."""
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    subprocess.run(['rsync', '-a', '--exclude', 'node_modules', '--exclude', 'dist', '--exclude', '.git',
                    ROOT + '/', WORK + '/'], check=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(WORK, 'node_modules'))
    open(os.path.join(WORK, 'src', 'main.tsx'), 'w', encoding='utf-8').write(HARNESS)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    open(idx, 'w', encoding='utf-8').write(html.replace('</head>', AUDIT + '</head>'))

    b = subprocess.run(['npm', 'run', 'build'], cwd=WORK, capture_output=True, text=True)
    if b.returncode != 0:
        print(b.stdout[-2000:])
        print(b.stderr[-2000:])
        sys.exit('build failed')


def run(mode, unit_ids, shelf):
    """One pass of the built app, in a browser with the phone's audio recorded."""
    query = '?wordwalk=1&mode=%s' % mode
    query += '&shelf=1' if shelf else '&units=' + ','.join(unit_ids)
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=os.path.join(WORK, 'dist'),
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        r = subprocess.run([
            'google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--window-size=430,900', '--virtual-time-budget=%d' % BUDGET_MS, '--dump-dom',
            'http://localhost:%d/%s' % (PORT, query),
        ], capture_output=True, text=True, timeout=600)
        dom = r.stdout
    finally:
        srv.terminate()
    m = re.search(r'<pre id="audit">(.*?)</pre>', dom, re.S)
    if not m:
        print(dom[:1200])
        sys.exit('the %s pass did not finish: no audit block in the page' % mode)
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>'))
    return json.loads(raw)


def check_controls(got, exp, label, mode, fails):
    """Every control must play its own word, by the rules of the pass."""
    if len(got) != len(exp):
        fails.append('%s: the page showed %d controls, the data has %d' % (label, len(got), len(exp)))
    exp_pairs = sorted((wid, en.strip()) for _, wid, en in exp)
    got_pairs = sorted((r['wid'], r['en'].strip()) for r in got)
    if exp_pairs != got_pairs:
        for (wid, en), n in (Counter(exp_pairs) - Counter(got_pairs)).items():
            fails.append('%s: %s (%s) has %d control(s) missing' % (label, en, wid, n))
        for (wid, en), n in (Counter(got_pairs) - Counter(exp_pairs)).items():
            fails.append('%s: %s (%s) has %d control(s) the data does not have'
                         % (label, en, wid, n))

    ok = 0
    for r in got:
        wid, en = r['wid'], r['en'].strip()
        if mode == 'clips':
            want = ['%s-slow.mp3' % wid, '%s-natural.mp3' % wid]
            got_srcs = [x.split('wordaudio/')[-1] for x in r['srcs']]
            if got_srcs != want:
                fails.append('%s: %s (%s) asked for %r, not its own two clips'
                             % (label, en, wid, r['srcs']))
                continue
            if r['utts']:
                fails.append('%s: %s (%s) fell back to the phone voice while its clip worked'
                             % (label, en, wid))
                continue
        else:
            rates = [round(float(u['r']), 2) for u in r['utts']]
            texts = [u['t'] for u in r['utts']]
            if mode == 'fallback':
                if len(r['utts']) != 2 or rates != [0.6, 0.9] or \
                        any(t.strip().lower() != en.lower() for t in texts):
                    fails.append('%s: %s (%s) did not fall back to the phone voice saying the '
                                 'word twice (%r at %r)' % (label, en, wid, texts, rates))
                    continue
            else:
                if r['utts']:
                    fails.append('%s: %s (%s) spoke although the phone has no English voice'
                                 % (label, en, wid))
                    continue
        ok += 1
    return ok


def one_pass(mode, unit_ids, shelf, rows_exp, tiles_exp, cards, fails):
    """Walk one scope in one pass and report how much of it behaved."""
    data = run(mode, unit_ids, shelf)
    label = mode + ('/shelf' if shelf else '/word list')
    rows_ok = check_controls(data['results'], rows_exp, label, mode, fails)
    tile_label = mode + ('/shelf' if shelf else '/unit grid')
    tiles_ok = check_controls(data['tileResults'], tiles_exp, tile_label, mode, fails)
    print('%s: %d of %d rows, %d of %d tiles behaved'
          % (mode, rows_ok, len(rows_exp), tiles_ok, len(tiles_exp)))
    if mode == 'silent':
        walked = data['results'] + data['tileResults']
        marked = len([r for r in walked if r['marked']])
        print('  mute mark on %d of %d controls tapped, screens saying why: %d'
              % (marked, len(walked), len([n for n in data['notes'] if 'English' in n])))
        # The first control tapped is the one that finds the phone has no voice,
        # so its own mark is drawn after the tap; every later control must
        # already show it, or the screen is telling the learner nothing.
        late = [r for r in walked[1:] if not r['marked']]
        if not walked:
            fails.append('silent: no control was walked, so no mark could be measured')
        elif late:
            fails.append('silent: %d of %d controls after the first showed no mute mark, '
                         'starting with %s (%s)'
                         % (len(late), len(walked) - 1, late[0]['en'].strip(), late[0]['wid']))
        if not any('English' in n for n in data['notes']):
            fails.append('silent: no screen said why there is no sound')
    return data


def main():
    args = [a for a in sys.argv[1:]]
    unit_range = None
    if '--units' in args:
        i = args.index('--units')
        unit_range = args[i + 1]
        del args[i:i + 2]
    if not args:
        sys.exit(__doc__.split('\n')[2])
    scope = args[0].upper() if args[0].lower() != 'shelf' else 'shelf'
    modes = [m.lower() for m in args[1:]] or MODES
    for m in modes:
        if m not in MODES:
            sys.exit('unknown pass %r; one of %s' % (m, ', '.join(MODES)))

    data = bank()
    shelf = scope == 'shelf'
    if shelf:
        unit_ids = []
        rows_exp = []
        tiles_exp = expected_shelf(data)
        cards = len({tid for tid, _, _ in tiles_exp})
        scope_name = 'shelf'
    else:
        if scope not in LEVELS:
            sys.exit('unknown level %r; one of %s or shelf' % (scope, ', '.join(LEVELS)))
        unit_ids = level_units(data, scope)
        picked = parse_units(unit_range)
        if picked:
            bad = [p for p in picked if not 1 <= p <= len(unit_ids)]
            if bad:
                sys.exit('%s has %d units; %r is outside it' % (scope, len(unit_ids), bad))
            unit_ids = [unit_ids[p - 1] for p in picked]
        rows_exp = expected_rows(data, unit_ids)
        tiles_exp = list(rows_exp)
        cards = len(unit_ids)
        scope_name = scope + (' units ' + unit_range if unit_range else '')

    need = estimated_ms(rows_exp, tiles_exp, cards)
    print('%s: %d units, %d word rows, %d tiles, %d cards, ~%d ms of virtual time'
          % (scope_name, len(unit_ids), len(rows_exp), len(tiles_exp), cards, need))
    if need > BUDGET_MS:
        sys.exit('this scope needs %d ms and the budget is %d: split it with --units, '
                 'do not raise the budget' % (need, BUDGET_MS))

    build()
    fails = []
    for mode in modes:
        one_pass(mode, unit_ids, shelf, rows_exp, tiles_exp, cards, fails)

    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails[:40]:
            print('  ' + f)
        if len(fails) > 40:
            print('  ... and %d more' % (len(fails) - 40))
        sys.exit(1)
    print('\nPASS: every control in %s plays its own clip, falls back to the phone voice '
          'when the clip fails, and says so when neither works.' % scope_name)


if __name__ == '__main__':
    main()
