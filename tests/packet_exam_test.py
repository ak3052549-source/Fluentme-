#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The packet prints every exam item the unit has, each with a stem.

A build that succeeds while printing less is the fault this level kept hitting:
unit 13's exam lost its prompt field twice and the packet still built, because
the builder read prompt alone and the items carried q. Nothing failed; the
packet simply printed fewer words than the unit contained.

So the check is not "the packet builds". It is: the packet's exam section
carries one numbered line per item in the exam data, every line has a stem, and
every line's kind is the item's kind. That catches a dropped field, a swallowed
item and a renumbered list, none of which a successful build would notice.

Run over every unit that has a packet section, by calling the builder's own
unit_lines(), so the test measures the printed text and not a copy of the rule.
"""
import os
import re
import sys

import unit_files

sys.path.insert(0, os.path.join(unit_files.ROOT, 'scripts'))
import build_c1_packet as C1  # noqa: E402
import build_packets as B2  # noqa: E402
import build_a1_packet as A1  # noqa: E402
import build_a2_packet as A2  # noqa: E402
import build_b1_packet as B1  # noqa: E402


def printed_b2(lines, key):
    prompt = re.compile(rf'^{re.escape(key)} exam item (\d+) \(([a-z]+)\) prompt: (.*)$')
    return [(int(m[1]), m[2], m[3].strip()) for line in lines if (m := prompt.match(line))]


def printed(lines):
    """The numbered exam lines the packet prints, as (kind, stem)."""
    out = []
    started = False
    for line in lines:
        if line.startswith('-- exam'):
            started = True
            continue
        if started:
            if line.startswith('-- ') or line == '':
                if out:
                    break
                continue
            m = re.match(r'^    (\d+)\. \[([a-z]+)\] (.*)$', line)
            if m:
                out.append((int(m.group(1)), m.group(2), m.group(3).strip()))
    return out


def self_test():
    """Prove the check red on the fault that produced it: an item with no stem."""
    fake = ['-- exam (2 items)', '    1. [word] ', '       a', '       why: x',
            '    2. [word] a stem', '       a', '       why: x', '']
    got = printed(fake)
    if len(got) != 2 or got[0][2] != '':
        print('FAIL: the detector did not see an item with no stem')
        return False
    if printed_b2(['b2u1 exam item 1 (word) prompt: '], 'b2u1') != [(1, 'word', '')]:
        print('FAIL: the B2 detector did not see an item with no stem')
        return False
    return True


def main():
    if not self_test():
        return 1
    bad = []
    files = unit_files.paths('exam')
    checked = {}
    deferred = []
    item_count = 0
    builders = {'b2': B2.unit_lines, 'c1': C1.unit_lines, 'a1': A1.unit_lines,
                'a2': A2.unit_lines, 'b1': B1.unit_lines}
    if not files:
        print('FAIL: no exam files matched; the packet check asserted nothing')
        return 1
    for key, path in files:
        level, num = key.split('u', 1)
        # A1's unit keys carry no level prefix (u1, not a1u1), so the split leaves
        # an empty level rather than 'a1'.
        if not level:
            level = 'a1'
        if level == 'c2':
            # No C2 formatter yet; its formatted review follows the C2 content fixes.
            deferred.append(key.upper())
            continue
        if level not in builders:
            bad.append('%s: no packet builder registered for this new exam level' % key.upper())
            continue
        exam = unit_files.load(path)
        lines = builders[level](int(num))
        got = printed_b2(lines, key) if level == 'b2' else printed(lines)
        checked[level] = checked.get(level, 0) + 1
        item_count += len(exam)
        if len(got) != len(exam):
            bad.append('%s: packet prints %d item(s) of %d' % (key.upper(), len(got), len(exam)))
            continue
        for index, ((num, kind, stem), e) in enumerate(zip(got, exam), 1):
            if num != index:
                bad.append('%s: item %d printed as %d' % (key.upper(), index, num))
            if not stem:
                bad.append('%s item %d: printed with no stem' % (key.upper(), index))
            if kind != e.get('kind'):
                bad.append('%s item %d: printed as %s, data says %s'
                           % (key.upper(), index, kind, e.get('kind')))
    for level in builders.keys() - checked.keys():
        bad.append('%s: no exam files checked for its packet builder' % level.upper())
    print('packet_exam_test: %d/%d exam files and %d exam items checked against B2 and C1 packet output'
          % (sum(checked.values()), len(files), item_count))
    print('  %d C2 file(s) not packet-checked: no C2 formatter yet; formatted review follows'
          % len(deferred))
    for b in bad:
        print('  ' + b)
    if bad:
        print('FAIL: %d printed item(s) disagree with the exam data' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
