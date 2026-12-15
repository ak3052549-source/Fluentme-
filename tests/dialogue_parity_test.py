#!/usr/bin/env python3
"""Every dialogue is cast: one voice per line, no speaker answering herself.

Each line is recorded on its own and the voice comes from the line's speaker, so
what the player needs is not that the speakers alternate A/B. It is that no two
lines in a row belong to the same speaker (that reads as one person answering
herself, with the highlight on the wrong line) and that every speaker who appears
is a declared voice with a label. Three people in a conversation is a normal
conversation, so A, B and C are all legal.

An earlier version of this test required strict A/B alternation, which was true
while the voice was chosen by line position. It stopped being true when the voice
moved onto the line, and it would have quietly forbidden every three-person
dialogue in the level.

The rules:
  every dialogue has at least two lines
  every speaker is one of A, B, C
  no two consecutive lines share a speaker
  every dialogue uses at least two speakers
  every speaker used is declared for that dialogue in LISTEN_ROLES

Run with --selftest to prove the checker can fail.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
VOICES = ('A', 'B', 'C')


def dialogues(path):
    text = open(path, encoding='utf-8').read()
    m = re.search(r'export const \w+ = (\[.*\]);', text, re.S)
    if not m:
        return []
    return json.loads(m.group(1))


def declared_roles():
    """Which voices each dialogue declares, from the label map the player reads."""
    text = open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    block = text.split('LISTEN_ROLES', 1)[1].split('\n};', 1)[0]
    out = {}
    for did, body in re.findall(r'(D\d+): \{([^}]*)\}', block):
        out[did] = {k.upper() for k in re.findall(r'\b([abc])\s*:', body)}
    return out


def check(data, label, roles=None):
    problems = []
    roles = roles or {}
    for d in data:
        lines = d.get('lines') or []
        did = d.get('id', '?')
        if len(lines) < 2:
            problems.append('%s %s: fewer than two lines' % (label, did))
        speakers = [l.get('who') for l in lines]
        for i, who in enumerate(speakers):
            if who not in VOICES:
                problems.append('%s %s line %d: speaker %r is not one of A, B, C' % (label, did, i + 1, who))
            if i and who == speakers[i - 1]:
                problems.append('%s %s line %d: %s speaks twice in a row: %s'
                                % (label, did, i + 1, who, (lines[i].get('en') or '')[:40]))
        used = {s for s in speakers if s}
        if len(used) < 2:
            problems.append('%s %s: only %d speaker(s), a dialogue needs two' % (label, did, len(used)))
        have = roles.get(did)
        if have is None:
            problems.append('%s %s: no speakers declared in LISTEN_ROLES' % (label, did))
        else:
            for s in sorted(used - have):
                problems.append('%s %s: speaker %s is used but not declared (declared: %s)'
                                % (label, did, s, ', '.join(sorted(have)) or 'none'))
    return problems


def selftest():
    two = [{'id': 'T1', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'A', 'en': 'z'}]}]
    three = [{'id': 'T2', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'C', 'en': 'z'},
                                    {'who': 'A', 'en': 'w'}]}]
    doubled = [{'id': 'T3', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'B', 'en': 'z'}]}]
    lone = [{'id': 'T4', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'A', 'en': 'y'}]}]
    undeclared = [{'id': 'T5', 'lines': [{'who': 'A', 'en': 'x'}, {'who': 'B', 'en': 'y'}, {'who': 'C', 'en': 'z'}]}]
    roles = {'T1': {'A', 'B'}, 'T2': {'A', 'B', 'C'}, 'T3': {'A', 'B'}, 'T4': {'A'}, 'T5': {'A', 'B'}}
    assert check(two, 'selftest', roles) == [], check(two, 'selftest', roles)
    assert check(three, 'selftest', roles) == [], check(three, 'selftest', roles)
    assert check(doubled, 'selftest', roles), 'the checker missed a speaker answering herself'
    assert check(lone, 'selftest', roles), 'the checker missed a one-voice dialogue'
    assert check(undeclared, 'selftest', roles), 'the checker missed an undeclared third voice'
    print('selftest: two and three voices pass; a doubled speaker, a one-voice dialogue'
          ' and an undeclared third voice are all caught')


def main():
    selftest()
    roles = declared_roles()
    files = sorted(glob.glob(os.path.join(DATA, '*dialogues.ts')))
    total_lines, total_problems, three_voice = 0, [], []
    for path in files:
        label = os.path.basename(path).replace('dialogues.ts', '')
        data = dialogues(path)
        lines = sum(len(d.get('lines') or []) for d in data)
        total_lines += lines
        for d in data:
            if 'C' in {l.get('who') for l in d.get('lines') or []}:
                three_voice.append(d['id'])
        problems = check(data, label, roles)
        total_problems += problems
        print('%-6s %d dialogues %3d lines %s' % (label, len(data), lines, 'ok' if not problems else 'FAIL'))
        for p in problems[:8]:
            print('   ', p)
    print('total %d lines in %d files; three-voice dialogues: %s'
          % (total_lines, len(files), ', '.join(three_voice) or 'none'))
    if total_problems:
        print('FAILED: %d problems' % len(total_problems))
        return 1
    print('every dialogue is cast: one voice per line, no repeat, every voice declared')
    return 0


if __name__ == '__main__':
    sys.exit(main())
