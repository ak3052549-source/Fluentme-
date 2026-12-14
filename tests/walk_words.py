# -*- coding: utf-8 -*-
"""Walk every word control in the app and make it play.

Run: python3 tests/walk_words.py      exit 1 when any control does not play.

Three passes, each on a throwaway build of the real app, with the browser's
audio and speech replaced by recorders:

  clips     the recorded clips load: every row and every tile must ask for its
            own <id>-slow.mp3 and then its own <id>-natural.mp3.
  fallback  the clips fail to load and the phone has a voice: every control must
            fall back to the phone saying the word, twice, slow then natural.
  silent    the clips fail and the phone has no English voice: every control
            must show the muted mark and the screen must say why.

Every pass walks the whole list, not a sample, and names a failure by the word.

What it cannot check: the sound leaving a real speaker. The clips themselves are
measured by tests/check_word_clips.py.
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/wordwalk'
PORT = 8341

HARNESS = """import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import { D } from './data';
import { UnitWords } from './Screens';
import { Topics } from './Topics';

const root = createRoot(document.getElementById('root')!);
if (location.search.indexOf('wordwalk') >= 0) {
    const units = ((D.units || []) as any[]).map((u: any) => u.id);
    root.render(
        <React.Suspense fallback={null}>
            <div>
                <Topics onExit={() => {}} />
                {units.map((id: string) => (
                    <UnitWords key={id} unitId={id} onExit={() => {}} />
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
  var MODE = '__MODE__';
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
    if (rows().length === 0 || document.querySelectorAll('.fm-topiccard').length === 0) {
      setTimeout(start, 25);
      return;
    }
    run();
  }
  window.addEventListener('load', function () { setTimeout(start, 80); });
})();
</script>
"""


def load_first_array(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            depth += 1
        elif s[j] == ']':
            depth -= 1
            if depth == 0:
                break
    return json.loads(s[i:j + 1])


def expected_rows():
    """The rows the app should render: every unit's listing, alias resolved."""
    data = os.path.join(ROOT, 'src', 'data')
    files = ['topics.ts'] + ['u%d.ts' % i for i in range(1, 10)] + ['a2u%d.ts' % i for i in range(1, 5)]
    by_id, by_en, alias = {}, {}, {}
    for name in files:
        for w in load_first_array(os.path.join(data, name)):
            key = w['en'].strip().lower()
            if key in by_en:
                alias.setdefault(w['id'], by_en[key])
            else:
                by_en[key] = w['id']
                by_id[w['id']] = w
    s = open(os.path.join(data, 'index.ts'), encoding='utf-8').read()
    i = s.index('ALIAS: Record<string, string> = {')
    i = s.index('{', i)
    alias.update(json.loads(s[i:s.index('};', i) + 1]))

    def resolve(wid):
        if wid in by_id:
            return by_id[wid]
        t = alias.get(wid)
        return by_id.get(t) if t else None

    cs = open(os.path.join(data, 'core.ts'), encoding='utf-8').read()
    core = json.loads(cs[cs.index('{'):cs.rindex('}') + 1])
    unit_ids = [u['id'] for u in core.get('units', [])] + ['A2U1', 'A2U2', 'A2U3', 'A2U4']
    # The screen renders the unit's own vocab_ids, not the file that defines
    # the words: a unit can list an id its file does not define (an alias to a
    # word taught earlier), and a file can hold a word the unit no longer
    # lists. Read the same source the screen reads.
    listings = {u['id']: u.get('vocab_ids') or [] for u in core.get('units', [])}
    for uid in ['A2U1', 'A2U2', 'A2U3', 'A2U4']:
        p = os.path.join(data, uid.lower() + '.ts')
        if os.path.exists(p):
            listings[uid] = [w['id'] for w in load_first_array(p)]
    out = []
    for uid in unit_ids:
        for wid in listings.get(uid, []):
            got = resolve(wid)
            if got:
                out.append((uid, got['id'], got['en']))
    return out


def expected_tiles():
    """Every word on the picture shelf: each unit's words plus the topic shelf."""
    data = os.path.join(ROOT, 'src', 'data')
    out = list(expected_rows())
    for w in load_first_array(os.path.join(data, 'topics.ts')):
        out.append(('shelf', w['id'], w['en']))
    return out


def build_and_run(mode):
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    subprocess.run(['rsync', '-a', '--exclude', 'node_modules', '--exclude', 'dist', '--exclude', '.git',
                    ROOT + '/', WORK + '/'], check=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(WORK, 'node_modules'))
    open(os.path.join(WORK, 'src', 'main.tsx'), 'w', encoding='utf-8').write(HARNESS)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    html = html.replace('</head>', AUDIT.replace('__MODE__', mode) + '</head>')
    open(idx, 'w', encoding='utf-8').write(html)

    b = subprocess.run(['npm', 'run', 'build'], cwd=WORK, capture_output=True, text=True)
    if b.returncode != 0:
        print(b.stdout[-2000:])
        print(b.stderr[-2000:])
        sys.exit('build failed')

    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=os.path.join(WORK, 'dist'),
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        r = subprocess.run([
            'google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--window-size=430,900', '--virtual-time-budget=900000', '--dump-dom',
            'http://localhost:%d/?wordwalk=1' % PORT,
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
        from collections import Counter
        for (wid, en), n in (Counter(exp_pairs) - Counter(got_pairs)).items():
            fails.append('%s: %s (%s) has %d control(s) missing' % (label, en, wid, n))

    ok = 0
    for r in got:
        wid, en = r['wid'], r['en'].strip()
        if mode == 'clips':
            want = ['%s-slow.mp3' % wid, '%s-natural.mp3' % wid]
            got = [x.split('wordaudio/')[-1] for x in r['srcs']]
            if got != want:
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


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    exp_rows = expected_rows()
    exp_tiles = expected_tiles()
    fails = []
    if only:
        mode = only
        data = build_and_run(mode)
        ok_rows = check_controls(data['results'], exp_rows, mode + '/word list', mode, fails)
        ok_tiles = check_controls(data['tileResults'], exp_tiles, mode + '/picture shelf', mode, fails)
        print('%s: %d of %d word rows and %d of %d tiles behaved'
              % (mode, ok_rows, len(data['results']), ok_tiles, len(data['tileResults'])))
        if mode == 'silent':
            print('muted marks: %d, screens with a reason: %d'
                  % (data['mutedMarks'], len([n for n in data['notes'] if 'English' in n])))
            if data['mutedMarks'] == 0:
                fails.append('silent: no control showed the muted mark')
            if not any('English' in n for n in data['notes']):
                fails.append('silent: no screen said why there is no sound')
        if fails:
            print('FAIL: %d' % len(fails))
            for f in fails[:25]:
                print('  ' + f)
            if len(fails) > 25:
                print('  ... and %d more' % (len(fails) - 25))
            sys.exit(1)
        print('PASS (%s)' % mode)
        return

    clips = build_and_run('clips')
    rows_ok = check_controls(clips['results'], exp_rows, 'clips/word list', 'clips', fails)
    tiles_ok = check_controls(clips['tileResults'], exp_tiles, 'clips/picture shelf', 'clips', fails)
    print('clips: %d word rows and %d tiles, %d + %d asked for their own two clips'
          % (len(clips['results']), len(clips['tileResults']), rows_ok, tiles_ok))

    fb = build_and_run('fallback')
    frows = check_controls(fb['results'], exp_rows, 'fallback/word list', 'fallback', fails)
    ftiles = check_controls(fb['tileResults'], exp_tiles, 'fallback/picture shelf', 'fallback', fails)
    print('fallback: %d of %d rows and %d of %d tiles said the word on the phone voice'
          % (frows, len(fb['results']), ftiles, len(fb['tileResults'])))

    si = build_and_run('silent')
    srows = check_controls(si['results'], exp_rows, 'silent/word list', 'silent', fails)
    stiles = check_controls(si['tileResults'], exp_tiles, 'silent/picture shelf', 'silent', fails)
    print('silent: %d of %d rows and %d of %d tiles played nothing, as they must'
          % (srows, len(si['results']), stiles, len(si['tileResults'])))
    if si['mutedMarks'] == 0:
        fails.append('silent: no control showed the muted mark')
    if not any('English' in n for n in si['notes']):
        fails.append('silent: no screen said why there is no sound')

    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails[:40]:
            print('  ' + f)
        if len(fails) > 40:
            print('  ... and %d more' % (len(fails) - 40))
        sys.exit(1)
    print('\nPASS: every row and tile plays its own clip, falls back to the phone voice when '
          'the clip fails, and says so when neither works.')


if __name__ == '__main__':
    main()
