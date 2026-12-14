# -*- coding: utf-8 -*-
"""Walk every word row in the app and make it play.

Run: python3 tests/walk_words.py      exit 1 when any row does not play.

The static test (tests/word_audio_test.py) proves every word is sayable and
every row is wired. This proves the wiring works for the whole list, in a real
browser, by clicking each row and catching what the player asks the phone to
say. The device's speech engine is replaced with a recorder for the run, so a
row that plays nothing, plays the wrong word, or plays once instead of twice is
named here by the word itself.

What it cannot check: the sound leaving a real phone's speaker. It checks that
every row asks for the word, twice, slow then natural. A device with no English
voice installed is handled by the app's own message, not by this test.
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
// Replace the device voice with a recorder, before the app boots.
(function () {
  var rec = [];
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text; this.rate = 1; this.pitch = 1; this.lang = ''; this.voice = null;
    this.onstart = null; this.onend = null; this.onerror = null;
  };
  var synth = {
    speaking: false, pending: false, paused: false,
    getVoices: function () { return [{ name: 'Walk', lang: 'en-US', default: true }]; },
    addEventListener: function () {}, removeEventListener: function () {},
    cancel: function () {}, resume: function () {}, pause: function () {},
    speak: function (u) {
      rec.push({ t: u.text, r: u.rate });
      setTimeout(function () { if (u.onstart) u.onstart(); }, 0);
      setTimeout(function () { if (u.onend) u.onend(); }, 1);
    }
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.__rec = rec;
})();

(function () {
  function rows() { return Array.prototype.slice.call(document.querySelectorAll('.fm-wordrow')); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var out = { rows: [], tiles: [] };

  async function walkRows() {
    var n = rows().length;
    for (var i = 0; i < n; i++) {
      var el = rows()[i];
      if (!el) continue;
      var enEl = el.querySelector('.fm-en');
      window.__rec.length = 0;
      try { el.click(); } catch (e) { /* no utterances recorded */ }
      out.rows.push({
        wid: el.getAttribute('data-wid'),
        en: enEl ? enEl.textContent : '',
        utts: window.__rec.slice(),
      });
      await wait(1);
    }
  }

  // The picture shelf: a learner opens a topic, taps a word, hears it. Walk it
  // the same way, one tile at a time, so a tile that plays nothing is named.
  async function walkTiles() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.fm-topiccard'));
    var seen = 0;
    while (seen < cards.length) {
      var card = document.querySelectorAll('.fm-topiccard')[seen];
      if (!card) break;
      card.click();
      await wait(8);
      var n = document.querySelectorAll('.fm-tile').length;
      for (var j = 0; j < n; j++) {
        var tile = document.querySelectorAll('.fm-tile')[j];
        if (!tile) continue;
        var enEl = tile.querySelector('.fm-tile-en');
        window.__rec.length = 0;
        try { tile.click(); } catch (e) { /* recorded as no utterances */ }
        out.tiles.push({
          wid: tile.getAttribute('data-wid'),
          en: enEl ? enEl.textContent : '',
          utts: window.__rec.slice(),
        });
        var close = document.querySelector('.fm-wcback');
        if (close) close.click();
        await wait(2);
      }
      var back = document.querySelector('.fm-x');
      if (back) back.click();
      await wait(8);
      seen++;
    }
  }

  async function run() {
    await walkRows();
    await walkTiles();
    var pre = document.createElement('pre');
    pre.id = 'audit';
    pre.textContent = JSON.stringify({
      rows: out.rows.length, tiles: out.tiles.length,
      results: out.rows, tileResults: out.tiles,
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


NOVOICE_AUDIT = """<script>
// A phone with no English voice installed: the engine refuses every word.
(function () {
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text; this.rate = 1; this.pitch = 1; this.lang = '';
    this.voice = null; this.onstart = null; this.onend = null; this.onerror = null;
  };
  var synth = {
    getVoices: function () { return []; },
    addEventListener: function () {}, removeEventListener: function () {},
    cancel: function () {}, resume: function () {}, pause: function () {},
    speak: function (u) {
      setTimeout(function () {
        if (u.onerror) u.onerror({ error: 'voice-unavailable' });
      }, 0);
    }
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
})();

(function () {
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function run() {
    var out = {};
    var row = document.querySelector('.fm-wordrow');
    if (row) { row.click(); await wait(900); }
    var rows = Array.prototype.slice.call(document.querySelectorAll('.fm-wordrow'));
    out.rows = rows.length;
    out.rowsMarked = rows.filter(function (r) {
      return !!r.querySelector('.fm-wrowspk-off');
    }).length;
    var note = document.querySelector('.fm-voicenote');
    out.rowNote = note ? note.textContent : '';

    var card = document.querySelector('.fm-topiccard');
    if (card) { card.click(); await wait(60); }
    var tile = document.querySelector('.fm-tile');
    if (tile) { tile.click(); await wait(900); }
    var tiles = Array.prototype.slice.call(document.querySelectorAll('.fm-tile'));
    out.tiles = tiles.length;
    out.tilesMarked = tiles.filter(function (t) {
      return !!t.querySelector('.fm-tile-spk-off');
    }).length;
    var close = document.querySelector('.fm-wcback');
    if (close) close.click();
    await wait(30);
    var notes = Array.prototype.slice.call(document.querySelectorAll('.fm-voicenote'));
    out.tileNote = notes.length ? notes[notes.length - 1].textContent : '';

    var pre = document.createElement('pre');
    pre.id = 'audit';
    pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
    document.title = 'AUDIT_DONE';
  }
  function start() {
    if (document.querySelectorAll('.fm-wordrow').length === 0) { setTimeout(start, 25); return; }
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

    core = json.loads(open(os.path.join(data, 'core.ts'), encoding='utf-8').read().split('{', 1)[1].rsplit('}', 1)[0].join(['{', '}']))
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


def build_and_run(audit=AUDIT, dump_to=None):
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    subprocess.run(['rsync', '-a', '--exclude', 'node_modules', '--exclude', 'dist', '--exclude', '.git',
                    ROOT + '/', WORK + '/'], check=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(WORK, 'node_modules'))
    open(os.path.join(WORK, 'src', 'main.tsx'), 'w', encoding='utf-8').write(HARNESS)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    html = html.replace('</head>', audit + '</head>')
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
            '--window-size=430,900', '--virtual-time-budget=120000', '--dump-dom',
            'http://localhost:%d/?wordwalk=1' % PORT,
        ], capture_output=True, text=True, timeout=300)
        return r.stdout
    finally:
        srv.terminate()


def expected_tiles():
    """Every word on the picture shelf: each unit's words plus the topic shelf."""
    data = os.path.join(ROOT, 'src', 'data')
    out = list(expected_rows())
    for w in load_first_array(os.path.join(data, 'topics.ts')):
        out.append(('shelf', w['id'], w['en']))
    return out


def check(got, exp, label, fails):
    from collections import Counter
    if len(got) != len(exp):
        fails.append('%s: the page showed %d, the data has %d' % (label, len(got), len(exp)))
    exp_c = Counter((wid, en.strip()) for _, wid, en in exp)
    got_c = Counter((r['wid'], r['en'].strip()) for r in got)
    for (wid, en), n in (exp_c - got_c).items():
        fails.append('%s: %s (%s) has %d missing' % (label, en, wid, n))
    for (wid, en), n in (got_c - exp_c).items():
        fails.append('%s: %s (%s) appears %d time(s) more than the data lists' % (label, en, wid, n))
    played = 0
    for r in got:
        utts = r['utts']
        rates = [round(float(u['r']), 2) for u in utts]
        texts = [u['t'] for u in utts]
        if len(utts) != 2:
            fails.append('%s: %s (%s) asked for %d sounds, not two' % (label, r['en'], r['wid'], len(utts)))
            continue
        if rates != [0.6, 0.9]:
            fails.append('%s: %s (%s) played at %s, not slow then natural' % (label, r['en'], r['wid'], rates))
            continue
        if any(t.strip().lower() != r['en'].strip().lower() for t in texts):
            fails.append('%s: %s (%s) played %r' % (label, r['en'], r['wid'], texts))
            continue
        played += 1
    return played


def main():
    exp_rows = expected_rows()
    exp_tiles = expected_tiles()
    dom = build_and_run()
    m = re.search(r'<pre id="audit">(.*?)</pre>', dom, re.S)
    if not m:
        print(dom[:1200])
        sys.exit('the walk did not finish: no audit block in the page')
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>'))
    data = json.loads(raw)
    open('/tmp/wordwalk-audit.json', 'w', encoding='utf-8').write(
        json.dumps(data, ensure_ascii=False, indent=1))

    fails = []
    rows_played = check(data['results'], exp_rows, 'word list', fails)
    tiles_played = check(data['tileResults'], exp_tiles, 'picture shelf', fails)

    print('word list rows: %d shown, %d expected, %d played the word twice'
          % (len(data['results']), len(exp_rows), rows_played))
    print('picture tiles:  %d shown, %d expected, %d played the word twice'
          % (len(data['tileResults']), len(exp_tiles), tiles_played))
    print('rows that did not play: %d' % (len(data['results']) - rows_played
                                          + len(data['tileResults']) - tiles_played))

    # A phone that cannot speak must say so on the row, not stay silent and
    # look like a word that works. Walk that case too.
    dom2 = build_and_run(NOVOICE_AUDIT)
    m2 = re.search(r'<pre id="audit">(.*?)</pre>', dom2, re.S)
    if not m2:
        fails.append('no-voice pass: the page never reported back')
    else:
        raw2 = (m2.group(1).replace('&quot;', '"').replace('&amp;', '&')
                .replace('&lt;', '<').replace('&gt;', '>'))
        nv = json.loads(raw2)
        print('no English voice: %d of %d word rows marked, %d of %d tiles marked'
              % (nv['rowsMarked'], nv['rows'], nv['tilesMarked'], nv['tiles']))
        if nv['rows'] == 0 or nv['rowsMarked'] != nv['rows']:
            fails.append('no-voice pass: %d of %d word rows changed their mark; a row that '
                         'cannot be heard must not look like one that can'
                         % (nv['rowsMarked'], nv['rows']))
        if nv['tiles'] == 0 or nv['tilesMarked'] != nv['tiles']:
            fails.append('no-voice pass: %d of %d tiles changed their mark'
                         % (nv['tilesMarked'], nv['tiles']))
        if 'English' not in nv['rowNote']:
            fails.append('no-voice pass: the word list shows no reason (%r)' % nv['rowNote'])
        if 'English' not in nv['tileNote']:
            fails.append('no-voice pass: the picture shelf shows no reason (%r)' % nv['tileNote'])
    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails[:60]:
            print('  ' + f)
        if len(fails) > 60:
            print('  ... and %d more' % (len(fails) - 60))
        sys.exit(1)
    print('\nPASS: every word row and every picture tile plays its own word, twice.')


if __name__ == '__main__':
    main()
