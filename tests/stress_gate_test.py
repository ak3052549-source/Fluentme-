#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The stress gate has to fail the case it exists for.

The per-clip recogniser check is stress-insensitive on purpose: it answers "are
these the right sounds" and `object` the noun and `object` the verb are the same
sounds. So the gate that does see stress is checked here, on the fault it is for:
the wrong part of speech's phonemes on a card.
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import arpabet  # noqa: E402
import stress_gate  # noqa: E402

D = arpabet.load('/downloads/cmudict.dict')


def phon(word, pos):
    entry, _ = arpabet.by_pos(D, word, pos)
    return arpabet.to_ipa(entry)


CASES = [
    # (word, card pos, phonemes from this pos, should fail, what the failure must name)
    ('object', 'verb', 'verb', False, None),
    ('object', 'verb', 'noun', True, 'object (verb)'),
    ('object', 'noun', 'verb', True, 'object (noun)'),
    ('convert', 'verb', 'noun', True, 'convert (verb)'),
    ('record', 'verb', 'noun', True, 'record (verb)'),
    ('overlook', 'verb', 'verb', False, None),
    ('ceiling', 'noun', 'noun', False, None),
]


def main():
    bad = []
    for word, pos, from_pos, should_fail, names in CASES:
        got = stress_gate.verdict(word, pos, phon(word, from_pos), D)
        failed = got is not None
        if failed != should_fail:
            bad.append('%s as %s with %s phonemes: %s' %
                       (word, pos, from_pos, got or 'passed, but should have failed'))
        elif should_fail and names not in got:
            bad.append('%s: the failure does not name the card: %r' % (word, got))
        else:
            print('  %-9s as %-5s with %-4s phonemes: %s'
                  % (word, pos, from_pos, got or 'ok'))
    if bad:
        for b in bad:
            print('FAIL: ' + b)
        return 1
    print('stress gate: %d cases, every one as expected' % len(CASES))
    return 0


if __name__ == '__main__':
    sys.exit(main())
