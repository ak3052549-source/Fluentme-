# -*- coding: utf-8 -*-
"""A unit's audio manifest must say what the word bank says.

The manifest is generated from the bank by scripts/make_clip_manifest.py, but it
is a snapshot: nothing regenerates it when the bank changes. On 14 Dec the bank
and the manifest drifted the other way round, the clip for insist was recorded
with a gloss the bank had not taken yet, so for a few minutes the tile and the
audio said different words. Two sources that are supposed to be one is exactly
how that happens twice.

So: every manifest entry's text must equal the bank's own text for that id.

Run: python3 tests/manifest_bank_test.py
"""
import glob
import json
import os
import re
import subprocess
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/manifest_bank_build'
STALE = os.path.join(ROOT, 'docs/audio-stale.md')


def spoken(x):
    """What a gloss clip says: the headword alone.

    Eight A1 glosses carry a parenthetical disambiguator on screen, like
    أهلًا (غير رسمية). Spoken aloud the bracket becomes words, so the clip says
    the headword and the bracket stays on the tile. This is the rule, so the test
    compares the clip with the headword, not with the whole tile text.
    """
    return re.split(r'\s*\(', x or '')[0].strip()


def bare(x):
    """The word without the marks, so عَقْد and عقد are the same word."""
    x = unicodedata.normalize('NFC', x or '')
    return ''.join(c for c in x if not (0x064B <= ord(c) <= 0x0652 or ord(c) in (0x0670, 0x0640))).strip()


def listed():
    """Clips whose audio says an older line, from the re-record table only.

    The page has a second table of clips that say the right thing but that nobody
    has heard, and those must not be excused from the comparison: they already
    match the bank, so allowing them to differ would hide a real drift.
    """
    out = set()
    if not os.path.exists(STALE):
        return out
    inside = False
    for line in open(STALE, encoding='utf-8'):
        if line.startswith('## '):
            inside = 're-record' in line
            continue
        if not inside or not line.startswith('|'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) > 1 and cells[0] not in ('clip', '(none)', '') and not re.fullmatch(r'-+', cells[0]):
            out.add(cells[0])
    return out


def bank():
    subprocess.run(['rm', '-rf', BUILD], check=False)
    subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    base = BUILD + '/data' if os.path.exists(BUILD + '/data/indexAll.js') else BUILD
    node = ("const {VOCAB}=require(process.argv[1]+'/indexAll.js');"
            "const o={};for(const w of VOCAB){o[w.id]={en:w.en,ar:w.ar,ex:w.ex_en};}"
            "console.log(JSON.stringify(o));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        print(r.stderr)
        raise SystemExit('FAIL: could not read the bank')
    return json.loads(r.stdout)


def main():
    words = bank()
    stale = listed()
    bad = []
    checked = 0
    for path in sorted(glob.glob(os.path.join(ROOT, 'audio/*/manifest.json'))):
        man = json.load(open(path, encoding='utf-8'))
        for kind, key in (('word_clips', 'en'), ('gloss_clips', 'ar'), ('sentence_clips', 'ex')):
            for entry in man.get(kind, []):
                name = os.path.basename(entry.get('file', ''))
                m = re.match(r'(.+?)(?:G|S)?-(\d+)(?:-(?:slow|natural|sentence|gloss))?\.mp3$', name)
                if not m:
                    continue
                wid = '%s-%s' % (m.group(1), m.group(2))
                if wid not in words:
                    bad.append((path, name, entry.get('text'), 'no such word in the bank'))
                    continue
                checked += 1
                want = spoken(words[wid][key]) if key == 'ar' else words[wid][key]
                if bare(entry.get('text')) != bare(want) and name not in stale:
                    bad.append((path, name, entry.get('text'), words[wid][key]))
    print('manifest entries checked %d, listed as stale audio %d, disagreeing with the bank %d'
          % (checked, len(stale), len(bad)))
    for path, name, said, should in bad:
        print('  %s %s: manifest says %r, the bank says %r' % (os.path.relpath(path, ROOT), name, said, should))
    if bad:
        print('FAIL: a manifest says something the word bank does not')
        return 1
    print('PASS: every manifest entry matches the word bank.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
