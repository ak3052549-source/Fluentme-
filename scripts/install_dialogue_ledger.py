#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Write installed-sha256.json for a unit whose clips are dialogue lines.

A unit whose audio is a set of dialogue-line clips - A2U8, B1U2 to B1U9, the C2
units - kept its clips in `lines/` and had no ledger at all, so
scripts/verify_unit_audio.py could not read them: it opens the ledger first, and
a unit with clips and no ledger is invisible to the pass rather than failing it.
That is the fault tests/audio_ledger_test.py exists for, and it did not see these
units because it counts clips at the top of the directory and these sit one level
down.

The row is the shape generate_unit_audio.py writes, with two differences that
come from what these clips are:

  name   `lines/D66-01-A.mp3` - the path under the unit directory, because the
         verifier opens the ledger's name against that directory and the clip is
         one level down. A bare file name is what made the first hand-written
         ledger report three good clips as "no carrier".
  slot   `sentence` - the voice reads the whole line, so the verdict is the
         sentence rule (a phoneme comparison of the whole line), not the
         bare-word rule that needs a carrier phrase.
  text   the dialogue line's own English sentence, read from the unit's dialogue
         data rather than parsed out of the file name.

Run: python3 scripts/install_dialogue_ledger.py A2U8 B1U2 B1U3
     python3 scripts/install_dialogue_ledger.py --all
"""
import glob
import hashlib
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = '/downloads/b2audio'
DATA = os.path.join(ROOT, 'src', 'data')

sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from generate_unit_audio import clip_key  # noqa: E402


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const %s\b[^=]*=\s*\[' % re.escape(name), raw)
    if not m:
        return None
    return json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]


def dialogues_for(unit):
    base = unit.lower()
    path = os.path.join(DATA, base + 'dialogues.ts')
    if not os.path.exists(path):
        return {}
    got = arr(path, base.upper() + '_DIALOGUES')
    return {d['id']: d for d in got} if got else {}


CLIP = re.compile(r'^(D\d+)-(\d+)-([AB])\.mp3$', re.I)


def ledger_for(unit):
    d = os.path.join(AUDIO, unit)
    lines = os.path.join(d, 'lines')
    if not os.path.isdir(lines):
        return None, 'no lines directory'
    talks = dialogues_for(unit)
    if not talks:
        return None, 'no dialogue data for %s' % unit
    out, skipped = {}, []
    for path in sorted(glob.glob(os.path.join(lines, '*.mp3'))):
        name = os.path.basename(path)
        m = CLIP.match(name)
        if not m:
            skipped.append(name)
            continue
        did, idx = m.group(1).upper(), int(m.group(2))
        talk = talks.get(did)
        if not talk or idx < 1 or idx > len(talk['lines']):
            skipped.append(name)
            continue
        text = (talk['lines'][idx - 1].get('en') or '').strip()
        if not text:
            skipped.append(name)
            continue
        raw = open(path, 'rb').read()
        out['lines/' + name] = {
            'bytes': len(raw),
            'key': clip_key('dialogue', 'sentence', text),
            'sha256': hashlib.sha256(raw).hexdigest(),
            'slot': 'sentence',
            'text': text,
        }
    return (out, skipped), None


RECORD = os.path.join(ROOT, 'audio', 'dialogue-clips.tsv')


def write_record(written):
    """The clip-to-line record, inside the repo.

    The ledger lives in the audio tree, which is outside the repo and does not
    survive a sandbox. A record that only exists there cannot be trusted by anyone
    but the machine that made it, and the exception table in audio/ needs to prove
    each row against a clip's own text: so the mapping is written here, from the
    same data the ledger is built from, and it is generated rather than typed.
    """
    rows = {}
    if os.path.exists(RECORD):
        for line in io.open(RECORD, encoding='utf-8').read().splitlines()[1:]:
            if line.strip():
                unit, clip, text = line.split('\t')
                rows[(unit, clip)] = text
    for unit, ledger in written.items():
        for name, row in ledger.items():
            rows[(unit, name)] = row['text']
    out = ['# unit\tclip\ttext', ]
    for (unit, clip) in sorted(rows):
        out.append('%s\t%s\t%s' % (unit, clip, rows[(unit, clip)]))
    os.makedirs(os.path.dirname(RECORD), exist_ok=True)
    io.open(RECORD, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    print('record: %d clip(s) written to %s' % (len(rows), os.path.relpath(RECORD, ROOT)))


def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    if args == ['--all']:
        units = sorted(os.path.basename(p.rstrip('/')) for p in glob.glob(os.path.join(AUDIO, '*/'))
                       if os.path.isdir(os.path.join(p, 'lines'))
                       and not os.path.exists(os.path.join(p, 'installed-sha256.json')))
    else:
        units = args
    rc = 0
    written = {}
    for unit in units:
        got, err = ledger_for(unit)
        if err:
            print('%s: skipped, %s' % (unit, err))
            rc = 1
            continue
        ledger, skipped = got
        if not ledger:
            print('%s: no clips matched a dialogue line' % unit)
            rc = 1
            continue
        dest = os.path.join(AUDIO, unit, 'installed-sha256.json')
        tmp = dest + '.tmp'
        json.dump(ledger, io.open(tmp, 'w', encoding='utf-8'), indent=1, sort_keys=True)
        os.replace(tmp, dest)
        written[unit] = ledger
        print('%s: %d clip(s) written to installed-sha256.json%s'
              % (unit, len(ledger), ', %d skipped: %s' % (len(skipped), ', '.join(skipped[:3]))
                 if skipped else ''))
    write_record(written)
    return rc


if __name__ == '__main__':
    sys.exit(main())
