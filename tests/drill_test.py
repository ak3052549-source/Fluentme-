#!/usr/bin/env python3
"""Every drill track must match the bank and its own manifest.

Checks, per unit: a track exists, its measured length matches the manifest, the
entries are the unit's words in the unit's order, every entry has a word clip to
play, and the start times rise and stay inside the track. Also checks that
src/data/drill.ts and public/drill/manifest.json say the same thing, because the
app reads one and the build reads the other.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'public/drill/manifest.json')
DATA = os.path.join(ROOT, 'src/data/drill.ts')


def _pathmap():
    """The unit-to-text map the app itself uses, read from src/pathmap.ts."""
    pm = open(os.path.join(ROOT, 'src/pathmap.ts'), encoding='utf-8').read()
    single = dict(re.findall(r"(\w+): '(D\d+)'", pm))
    multi = {}
    for m in re.finditer(r"(\w+): \[([^\]]*)\]", pm):
        ids = re.findall(r"'(D\d+)'", m.group(2))
        if ids:
            multi[m.group(1)] = ids
    return single, multi


UNIT_DIALOGUE, UNIT_TEXTS = _pathmap()


def unit_words():
    out = os.path.join('/tmp', 'drill_test_build')
    subprocess.run(['rm', '-rf', out], check=False)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', out,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        raise SystemExit('FAIL: the data module does not compile')
    base = out + '/data' if os.path.exists(out + '/data/indexAll.js') else out
    node = ("const {D,VOCAB}=require(process.argv[1]+'/indexAll.js');"
            "const o={};for(const u of D.units.filter(x=>/^(A2|B1|B2)?U\\d+$/.test(x.id))){"
            "o[u.id]=(u.vocab_ids||[]).map(id=>{const w=VOCAB.find(x=>x.id===id);return w?w.id:null}).filter(Boolean);}"
            "console.log(JSON.stringify(o));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        print(r.stderr)
        raise SystemExit('FAIL: could not read the bank')
    return json.loads(r.stdout)


def measured(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                        '-of', 'csv=p=0', path], capture_output=True, text=True)
    return float(r.stdout.strip()) if r.returncode == 0 else None


def main():
    fails = []
    pending = []
    manifest = json.load(open(MANIFEST, encoding='utf-8'))
    units = unit_words()
    total = 0
    def order(u):
        # A1, then A2, then B1, then the B2 pilot: the order a learner meets them, so a missing
        # track stands out where it belongs rather than at the end of a list.
        return (0 if u.startswith('U') else (1 if u.startswith('A') else 3 if u.startswith('B2') else 2), int(u.split('U')[-1]))
    for unit in sorted(units, key=order):
        words = units[unit]
        track = os.path.join(ROOT, 'public/drill/%s.mp3' % unit)
        if not os.path.exists(track):
            # A unit is registered as soon as its word clips exist, and its drill
            # follows once the gloss and sentence clips arrive. No manifest entry
            # and no file is that pending state, and it is reported rather than
            # failed. A manifest entry with no file is a real fault.
            if unit in manifest['units']:
                fails.append('%s: the manifest lists a drill but there is no track' % unit)
            else:
                pending.append(unit)
            continue
            continue
        m = manifest['units'].get(unit)
        if not m:
            fails.append('%s: not in the manifest' % unit)
            continue
        length = measured(track)
        if abs(length - m['duration']) > 0.1:
            fails.append('%s: the track is %.2f s, the manifest says %.2f' % (unit, length, m['duration']))
        entries = m['entries']
        if len(entries) != len(words):
            fails.append('%s: %d entries, the unit has %d words' % (unit, len(entries), len(words)))
        if [e['id'] for e in entries] != words:
            fails.append('%s: the entries are not the unit\'s words in order' % unit)
        last = -1.0
        for e in entries:
            if e['start'] <= last:
                fails.append('%s: entry %d starts before the one before it' % (unit, e['i']))
            last = e['start']
            if e['start'] >= length:
                fails.append('%s: entry %d starts past the end' % (unit, e['i']))
            if not os.path.exists(os.path.join(ROOT, 'public/wordaudio/%s-natural.mp3' % e['id'])):
                fails.append('%s: %s has no word clip' % (unit, e['id']))
        total += len(entries)
        print('%s: %7.2f s  %2d entries  last starts %6.2f' % (unit, length, len(entries), entries[-1]['start']))

    # the typed copy the app imports must agree with the json
    src = open(DATA, encoding='utf-8').read()
    for unit, m in manifest['units'].items():
        block = re.search(r'(?<![A-Za-z0-9])%s: \{\s*duration: ([\d.]+),\s*entries: \[(.*?)\],\s*\}' % unit, src, re.S)
        if not block:
            fails.append('%s: missing from src/data/drill.ts' % unit)
            continue
        if abs(float(block.group(1)) - m['duration']) > 0.001:
            fails.append('%s: src/data/drill.ts has a different duration' % unit)
        ids = re.findall(r'id: "([^"]+)"', block.group(2))
        if ids != [e['id'] for e in m['entries']]:
            fails.append('%s: src/data/drill.ts lists different entries' % unit)

    # the marathons: each level, each unit's own texts then its drill
    for level, mpath, mtrack in (
            ('A1', 'public/drill/marathon-a1.json', 'public/drill/marathon-a1.mp3'),
            ('A2', 'public/drill/marathon-a2.json', 'public/drill/marathon-a2.mp3'),
            ('B1', 'public/drill/marathon-b1.json', 'public/drill/marathon-b1.mp3')):
        path = os.path.join(ROOT, mpath)
        if not os.path.exists(path):
            fails.append('no %s marathon manifest' % level)
            continue
        mm = json.load(open(path, encoding='utf-8'))
        track = os.path.join(ROOT, mtrack)
        if not os.path.exists(track):
            fails.append('no %s marathon track' % level)
            continue
        length = measured(track)
        if abs(length - mm['duration']) > 0.1:
            fails.append('%s marathon: the track is %.2f s, the manifest says %.2f' % (level, length, mm['duration']))
        gap = mm.get('gap', 3)
        last_end = 0.0
        for u in mm['units']:
            if abs(u['start'] - last_end) > 0.05 and last_end:
                fails.append('%s marathon: %s starts at %.2f, the unit before ends at %.2f' % (level, u['unit'], u['start'], last_end))
            talk = [p for p in u['parts'] if p['kind'] == 'talk']
            drill = [p for p in u['parts'] if p['kind'] == 'drill']
            if len(drill) != 1 or not talk:
                fails.append('%s marathon: %s does not have one drill and at least one text' % (level, u['unit']))
                continue
            # the texts are the unit's own, in order, at their own lengths
            texts = UNIT_TEXTS.get(u['unit']) or ([UNIT_DIALOGUE[u['unit']]] if u['unit'] in UNIT_DIALOGUE else [])
            if [t['dialogue'] for t in talk] != texts:
                fails.append('%s marathon: %s plays %r, its texts are %r' % (level, u['unit'], [t['dialogue'] for t in talk], texts))
            for t0 in talk:
                audio = os.path.join(ROOT, 'src/assets/listen/%s.mp3' % t0['dialogue'])
                if os.path.exists(audio) and abs(measured(audio) - t0['duration']) > 0.1:
                    fails.append('%s marathon: %s conversation is %.2f s, the recording is %.2f' % (level, u['unit'], t0['duration'], measured(audio)))
                timing = json.load(open(os.path.join(ROOT, 'src/assets/listen/%s.json' % t0['dialogue']), encoding='utf-8'))
                if len(timing['lines']) != len(t0['lines']):
                    fails.append('%s marathon: %s conversation lists %d lines, the recording has %d' % (level, u['unit'], len(t0['lines']), len(timing['lines'])))
                for a, b in zip(t0['lines'], timing['lines']):
                    if abs((a['start'] - t0['start']) - b['start']) > 0.02:
                        fails.append('%s marathon: %s line %d is not where the recording puts it' % (level, u['unit'], a['i']))
            d0 = drill[0]
            src = manifest['units'].get(u['unit'])
            if not src:
                fails.append('%s marathon: %s has no drill' % (level, u['unit']))
            else:
                if abs(d0['duration'] - src['duration']) > 0.1:
                    fails.append('%s marathon: %s drill part is %.2f s, the drill is %.2f' % (level, u['unit'], d0['duration'], src['duration']))
                if [e['id'] for e in d0['entries']] != [e['id'] for e in src['entries']]:
                    fails.append('%s marathon: %s drill carries different entries' % (level, u['unit']))
                for a, b in zip(d0['entries'], src['entries']):
                    if abs((a['start'] - d0['start']) - b['start']) > 0.02:
                        fails.append('%s marathon: %s entry %d is not where its drill puts it' % (level, u['unit'], a['i']))
            closes = sum(p['duration'] for p in u['parts']) + gap * (len(u['parts']) - 1)
            if abs(closes - u['duration']) > 0.05:
                fails.append('%s marathon: %s span is %.2f, its parts close to %.2f' % (level, u['unit'], u['duration'], closes))
            last_end = u['start'] + u['duration'] + gap
        print('%s marathon: %7.2f s  %d units  %d texts + %d drills'
              % (level, length, len(mm['units']),
                 sum(len([p for p in u['parts'] if p['kind'] == 'talk']) for u in mm['units']), len(mm['units'])))

    print('total entries: %d' % total)
    if fails:
        for f in fails:
            print('FAIL: ' + f)
        return 1
    for unit in pending:
        print('%s: no drill yet, waiting on its clips' % unit)
    print('PASS: %d tracks and %d marathons, lengths and entry times match the manifests and the bank.'
          % (len([u for u in units if u not in pending]), 3))
    return 0


if __name__ == '__main__':
    sys.exit(main())
