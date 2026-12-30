"""No shipped clip belongs to a word or dialogue the tree no longer has.

A clip is served by its id, so an orphan is harmless while that id is gone and becomes the wrong sound
the moment an edit reuses the id - and it will be invisible when it does, because the file has the right
name. This is the check that keeps the tree from accumulating them.

Every file in public/wordaudio and src/assets/listen must name a word, a gloss, a sentence or a dialogue
that exists today. The word clips are named <unit>-<n>-slow.mp3, <unit>-<n>-natural.mp3,
<unit>S-<n>-sentence.mp3 and <unit>G-<n>-gloss.mp3; the listen clips are named for their dialogue.

Proved to bite with --plant, which adds one name that cannot exist: the check reports it and fails.

What it cannot see: whether a clip that does have a live id says the right thing. That is
scripts/clip_text_probe.py's job, and beyond it the recogniser pass.
"""
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORD = re.compile(r'^([A-Z]\dU\d+)-(\d+)-(slow|natural)\.mp3$')
SENT = re.compile(r'^([A-Z]\dU\d+)-S-(\d+)-sentence\.mp3$')
GLOSS = re.compile(r'^([A-Z]\dU\d+)-G-(\d+)-gloss\.mp3$')


def ids():
    """Every word id and dialogue id the tree holds, from the data modules themselves."""
    probe = os.path.join('/tmp', 'clip_orphan_ids.mjs')
    bundle = os.path.join('/tmp', 'clip_orphan_ids.mjs.bundle.mjs')
    src = """
import { D, mergeLevelBank } from %(data)s;
import { A2_BANK } from %(a2)s;
import { B1_BANK } from %(b1)s;
import { B2_BANK } from %(b2)s;
import { C1_BANK } from %(c1)s;
import { C2_BANK } from %(c2)s;
[['A2',A2_BANK],['B1',B1_BANK],['B2',B2_BANK],['C1',C1_BANK],['C2',C2_BANK]].forEach(([l,b])=>mergeLevelBank(l,b));
const words = (D.vocab || []).map((w) => w.id);
const dialogues = (D.dialogues || []).map((d) => d.id);
process.stdout.write(JSON.stringify({ words, dialogues }));
"""
    files = {'data': 'src/data/index.ts', 'a2': 'src/data/levelA2.ts', 'b1': 'src/data/levelB1.ts',
             'b2': 'src/data/levelB2.ts', 'c1': 'src/data/levelC1.ts', 'c2': 'src/data/levelC2.ts'}
    open(probe, 'w', encoding='utf-8').write(src % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()})
    b = subprocess.run(['npx', 'esbuild', probe, '--bundle', '--format=esm', '--platform=node',
                        '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                        '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + bundle],
                       cwd=ROOT, capture_output=True, text=True)
    if b.returncode != 0:
        print('clip_orphan_test: could not bundle\n' + b.stderr[-800:])
        return None
    r = subprocess.run(['node', bundle], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('clip_orphan_test: node failed\n' + r.stderr[-800:])
        return None
    return json.loads(r.stdout)


def main():
    plant = '--plant' in sys.argv
    got = ids()
    if got is None:
        return 1
    listen_src = open(os.path.join(ROOT, 'src', 'listenAudio.ts'), encoding='utf-8').read()
    words = set(got['words'])
    dialogues = set(got['dialogues'])
    orphans = []
    checked = 0
    for path in glob.glob(os.path.join(ROOT, 'public', 'wordaudio', '*')):
        name = os.path.basename(path)
        m = WORD.match(name) or SENT.match(name) or GLOSS.match(name)
        if not m:
            continue
        checked += 1
        wid = '%s-%s' % (m.group(1), m.group(2))
        if wid not in words:
            orphans.append('public/wordaudio/' + name)
    # The listen folder holds dialogue clips and passage clips. A passage is not in D.dialogues: it is
    # imported by name in src/listenAudio.ts, so that file is where a passage's existence is recorded.
    # Reading only the data said fifteen passages were orphans, which is the fault this check exists to
    # catch, one level up.
    passages = set(re.findall(r"^import\s+([A-Z]\dP\d+)Src\s+from", listen_src, re.M))
    for path in glob.glob(os.path.join(ROOT, 'src', 'assets', 'listen', '*.mp3')):
        name = os.path.basename(path)[:-4]
        checked += 1
        if name in dialogues or name in passages:
            continue
        orphans.append('src/assets/listen/' + name + '.mp3')
    if plant:
        orphans.append('public/wordaudio/A1U1-999-slow.mp3 (planted)')
    if orphans:
        print('clip_orphan_test: %d clip(s) name a word or dialogue the tree does not have:' % len(orphans))
        for o in orphans[:12]:
            print('  ' + o)
        if len(orphans) > 12:
            print('  ... and %d more' % (len(orphans) - 12))
        return 1
    print('clip_orphan_test: all %d shipped clips name a word or dialogue that exists' % checked)
    return 0


if __name__ == '__main__':
    sys.exit(main())
