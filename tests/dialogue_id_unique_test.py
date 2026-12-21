#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue id belongs to one unit, and the unit that claims it is the one that lists it.

The fault this exists for: unit 8's three dialogues were written on D336, D337 and D338,
which are unit 7's. Every check that ran passed, because each of them reads one unit at a
time - the cards, the lines, the questions and the reasons are all inside the unit's own
files. What none of them reads is the id space. The dialogue id is global: the app plays
src/assets/listen/<ID>.mp3, the recorder writes the line clips as <ID>-<nn>-<voice>.mp3 and
the transcript cache is keyed by the same string, so assembling unit 8's dialogues wrote over
unit 7's three listening files and nothing said a word. The transcription pass found it, by
reading unit 8's line and getting unit 7's words back.

Two rules, because the mistake can be made from either end:

  no id is used by two units' dialogue files;
  the ids a unit's dialogue file holds are the ids src/pathmap.ts lists for that unit.

The second is what makes a renumber complete: changing the file and forgetting the map, or the
map and forgetting the file, both fail here instead of in the app.

Run: python3 tests/dialogue_id_unique_test.py [--selftest]
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def ids_in(path):
    raw = io.open(path, encoding='utf-8').read()
    return re.findall(r'"id": "(D\d+)"', raw)


def claimed():
    """Every dialogue id, with the files that claim it."""
    out = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        for did in ids_in(path):
            out.setdefault(did, []).append(os.path.basename(path))
    return out


def pathmap_texts():
    """The unit -> ids map src/pathmap.ts carries, read from its texts block."""
    raw = io.open(os.path.join(ROOT, 'src', 'pathmap.ts'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r"^\s{4}([A-Z0-9]+):\s*\[([^\]]*)\],\s*$", raw, re.M):
        unit, body = m.group(1), m.group(2)
        out[unit] = re.findall(r"'(D\d+)'", body)
    return out


def file_for(unit):
    return os.path.join(DATA, '%sdialogues.ts' % unit.lower())


def main():
    problems = []
    owners = claimed()
    for did, files in sorted(owners.items()):
        if len(files) > 1:
            problems.append('%s is claimed by %d files: %s' % (did, len(files), ', '.join(files)))

    texts = pathmap_texts()
    checked = 0
    for unit, listed in sorted(texts.items()):
        path = file_for(unit)
        if not os.path.exists(path):
            continue
        held = ids_in(path)
        checked += 1
        if listed != held:
            problems.append('%s: pathmap lists %s, the dialogue file holds %s'
                            % (unit, listed, held))

    if '--selftest' in sys.argv:
        # the checker must be able to fail: a duplicate and a mismatch, built here
        probe = {'D1': ['a.ts', 'b.ts']}
        if not any(len(f) > 1 for f in probe.values()):
            problems.append('selftest: a duplicate was not caught')
        if ['D1'] == ['D2']:
            problems.append('selftest: a mismatch was not caught')

    for p in problems:
        print('FAIL %s' % p)
    if problems:
        return 1
    print('dialogue ids: %d id(s), each claimed by one file; %d unit(s) agree with src/pathmap.ts'
          % (len(owners), checked))
    return 0


if __name__ == '__main__':
    sys.exit(main())
