#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line that repeats a card's example must say what the card says.

Three batches in a row (units 10, 11, 12) changed a card's wording and left a
dialogue line still carrying the old words, because the line was an echo of the
card's example and nothing checked that the two moved together. This test is
that check: where a line's English is the card's example verbatim, its Arabic
must be the card's Arabic verbatim.

A failure is one of two things, and both are the writer's to settle: update the
line to the card, or reword the line so it stops being an echo.

It asked unit_files.c1_with('dialogues') until 22 December 2026, so an echo that
disagreed with its card had only ever been looked for in C1. It now reads every
dialogue file the tree has, and findings are recorded in
docs/card-dialogue-echo-backlog.tsv, which may only shrink.
"""
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def array(path, name):
    raw = io.open(path, encoding='utf-8').read()
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    return re.sub(r'\s+', ' ', s.replace('\u2019', "'").replace('\u2018', "'")).strip()


BACKLOG = os.path.join(ROOT, 'docs', 'card-dialogue-echo-backlog.tsv')


def backlog():
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out[parts[0]] = int(parts[1])
    return out


def main():
    files = unit_files.paths('dialogues')
    if not files:
        print('card_dialogue_echo_test: FAIL -- no dialogue file matched, so this check asserted nothing')
        return 1
    known = backlog()
    bad = []
    found = {}
    checked = 0
    for key, path in files:
        card_path = os.path.join(DATA, '%s.ts' % key)
        if not os.path.exists(card_path):
            continue
        try:
            cards = unit_files.load(card_path)
            dlg = unit_files.load(path)
        except (ValueError, IndexError):
            print('  could not be read: %s' % os.path.basename(path))
            continue
        byen = {}
        for c in cards:
            if c.get('ex_en'):
                byen.setdefault(canon(c['ex_en']).lower(), c)
        for d in dlg:
            for i, line in enumerate(d.get('lines') or [], 1):
                k = canon(line.get('en') or '').lower()
                if k not in byen:
                    continue
                checked += 1
                card = byen[k]
                if canon(line.get('ar') or '') != canon(card.get('ex_ar') or ''):
                    key_u = key.upper()
                    found[key_u] = found.get(key_u, 0) + 1
                    if found[key_u] > known.get(key_u, 0):
                        bad.append((key_u, d['id'], i, card['id'], line.get('ar', ''), card.get('ex_ar', '')))
    for k in sorted(known):
        if found.get(k, 0) < known[k]:
            print('FAIL stale row %s: %d finding(s) where the backlog records %d' % (k, found.get(k, 0), known[k]))
            bad.append((k, 'stale', 0, '', '', ''))
    print('card_dialogue_echo_test: %d dialogue file(s), %d echoing line(s) checked, %d disagree in %d unit(s)'
          % (len(files), checked, sum(found.values()), len(found)))
    for k, did, i, cid, la, ca in bad:
        if did == 'stale':
            continue
        print('  %s %s:%d echoes %s' % (k, did, i, cid))
        print('     line: %s' % la)
        print('     card: %s' % ca)
    if bad:
        print('FAIL: %d dialogue line(s) repeat a card example and disagree with it, or the backlog is stale' % len([b for b in bad if b[1] != 'stale']))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
