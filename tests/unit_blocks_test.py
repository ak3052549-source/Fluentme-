#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Check each unit's metadata and patterns at the source its level uses.

A rebuild of a later-level card array once dropped both declarations in
its module. Those modules must still declare the unit and pattern exports.
A1 is split intentionally: index.ts imports the card arrays from u*.ts and
merges metadata and patterns from CORE.units and CORE.phrases. Check that
A1 source instead of requiring duplicate declarations in its card modules.
"""
from collections import Counter
import json
from pathlib import Path
import re
import sys

import unit_files

CORE = Path(unit_files.DATA) / 'core.ts'
INDEX = Path(unit_files.DATA) / 'index.ts'


def load_object(path, name):
    raw = path.read_text(encoding='utf-8')
    start = re.search(rf'^\s*export\s+const\s+{name}\s*(?::[^=\n]+)?=\s*(?=\{{)', raw, re.M)
    if not start:
        raise ValueError(f'{path}: no exported {name} object')
    return json.JSONDecoder().raw_decode(raw, start.end())[0]


def core_errors(unit, cards, metadata, phrases, aliases):
    rows = [row for row in metadata if row.get('id') == unit]
    if len(rows) != 1:
        return ['%s: expected one unit record in CORE.units, found %d' % (unit, len(rows))]
    row = rows[0]
    sections = row.get('sections') or []
    errors = []
    if row.get('level') != 'A1' or not sections:
        errors.append('%s: CORE unit has no sections or is not marked A1' % unit)
    section_cards = Counter((sid, sec['id']) for sec in sections for sid in sec['vocab_ids'])
    card_sections = Counter((card['id'], card['section']) for card in cards)
    listed = row['vocab_ids']
    actual = {card['id'] for card in cards}
    # A deduplicated word can legitimately be listed via its old ID. The
    # ID test checks those aliases' live targets in the assembled bank.
    if (section_cards != card_sections or len(listed) != len(set(listed))
            or actual - set(listed) or set(listed) - actual - aliases):
        errors.append('%s: CORE unit or section membership does not match its cards or registered aliases' % unit)
    if not any(p.get('unit') == unit and p.get('en') and p.get('ar') for p in phrases):
        errors.append('%s: CORE.phrases has no bilingual pattern for this unit' % unit)
    return errors


def main():
    files = unit_files.paths('card')
    if not files:
        print('FAIL: no card file matched; unit blocks checked nothing')
        return 1
    core = load_object(CORE, 'CORE')
    aliases = set(load_object(INDEX, 'ALIAS'))
    a1 = {key.upper() for key, _ in files if re.fullmatch(r'u\d+', key)}
    meta = {row['id'] for row in core['units'] if row.get('level') == 'A1'}
    bad = ['%s: CORE lists an A1 unit without a card file' % unit for unit in sorted(meta - a1)]
    for key, path in files:
        unit = key.upper()
        if unit in a1:
            bad.extend(core_errors(unit, unit_files.load(path), core['units'], core['phrases'], aliases))
            continue
        raw = Path(path).read_text(encoding='utf-8')
        exports = set(re.findall(r'^\s*export\s+const\s+(\w+)\s*[:=]', raw, re.M))
        for suffix in ('UNIT', 'PATTERNS'):
            name = unit + '_' + suffix
            if name not in exports:
                bad.append('%s: missing export const %s' % (key, name))
    print('unit_blocks_test: %d card files; %d checked against shared A1 data, %d checked for unit and pattern exports'
          % (len(files), len(a1), len(files) - len(a1)))
    for error in bad:
        print('FAIL: ' + error)
    return int(bool(bad))


if __name__ == '__main__':
    sys.exit(main())
