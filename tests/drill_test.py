#!/usr/bin/env python3
"""The nine A1 drill tracks must match the bank and their own manifest.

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


def unit_words():
    out = os.path.join('/tmp', 'drill_test_build')
    subprocess.run(['rm', '-rf', out], check=False)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', out,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        raise SystemExit('FAIL: the data module does not compile')
    base = out + '/data' if os.path.exists(out + '/data/index.js') else out
    node = ("const {D,VOCAB}=require(process.argv[1]+'/index.js');"
            "const o={};for(const u of D.units.filter(x=>/^U\\d$/.test(x.id))){"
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
    manifest = json.load(open(MANIFEST, encoding='utf-8'))
    units = unit_words()
    total = 0
    for unit in sorted(units, key=lambda x: int(x[1:])):
        words = units[unit]
        track = os.path.join(ROOT, 'public/drill/%s.mp3' % unit)
        if not os.path.exists(track):
            fails.append('%s: no track' % unit)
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
        block = re.search(r'%s: \{\s*duration: ([\d.]+),\s*entries: \[(.*?)\],\s*\}' % unit, src, re.S)
        if not block:
            fails.append('%s: missing from src/data/drill.ts' % unit)
            continue
        if abs(float(block.group(1)) - m['duration']) > 0.001:
            fails.append('%s: src/data/drill.ts has a different duration' % unit)
        ids = re.findall(r'id: "([^"]+)"', block.group(2))
        if ids != [e['id'] for e in m['entries']]:
            fails.append('%s: src/data/drill.ts lists different entries' % unit)

    # the marathon is the nine tracks back to back
    mpath = os.path.join(ROOT, 'public/drill/marathon.json')
    if not os.path.exists(mpath):
        fails.append('no marathon manifest')
    else:
        mm = json.load(open(mpath, encoding='utf-8'))
        track = os.path.join(ROOT, 'public/drill/marathon.mp3')
        if not os.path.exists(track):
            fails.append('no marathon track')
        else:
            length = measured(track)
            if abs(length - mm['duration']) > 0.1:
                fails.append('marathon: the track is %.2f s, the manifest says %.2f' % (length, mm['duration']))
            order = [u['unit'] for u in mm['units']]
            if order != sorted(units, key=lambda x: int(x[1:])):
                fails.append('marathon: the units are not in course order')
            last_end = 0.0
            for u in mm['units']:
                src = manifest['units'].get(u['unit'])
                if not src:
                    fails.append('marathon: %s is not a unit drill' % u['unit'])
                    continue
                if abs(u['start'] - last_end) > 0.05 and last_end:
                    fails.append('marathon: %s starts at %.2f, the unit before ends at %.2f' % (u['unit'], u['start'], last_end))
                if [e['id'] for e in u['entries']] != [e['id'] for e in src['entries']]:
                    fails.append('marathon: %s carries different entries than its unit drill' % u['unit'])
                for a, b in zip(u['entries'], src['entries']):
                    if abs((a['start'] - u['start']) - b['start']) > 0.02:
                        fails.append('marathon: %s entry %d is not where the unit drill puts it' % (u['unit'], a['i']))
                last_end = u['start'] + src['duration'] + mm.get('gap_between_units', 3)
            print('marathon: %7.2f s  %d units  %d entries' % (length, len(mm['units']), sum(len(u['entries']) for u in mm['units'])))

    print('total entries: %d' % total)
    if fails:
        for f in fails:
            print('FAIL: ' + f)
        return 1
    print('PASS: nine tracks and the marathon, lengths and entry times match the manifests and the bank.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
