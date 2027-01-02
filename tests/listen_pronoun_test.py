#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A lesson-row stem may not name a person by a pronoun the clip's cast says they are not.

The rule, and why it is this rule: a row's why quotes one line of its clip. When that line is
first person - the speaker talking about themselves - the stem is naming that speaker, so a
third-person pronoun in the stem must agree with the gender the role label and the cast give
that speaker. This is the shape of every pronoun fault found so far: D93's «Where did she hear
the news first?» quoting A's «I heard it on the podcast.», and a2u7 item 11's «what did she put
under the leak» quoting A's own line.

Why this check exists at all: the pronoun class was closed twice by hand reads - once over the
exam stems, once over the 84 lesson stems that name their person only by pronoun - and reopened
both times, because a hand read is a measurement of that day's data and nothing re-ran it. No
gate read the English of a lesson-row stem for agreement with the cast. This one does, and it
re-reads every row every run.

What it cannot see, and does not pretend to: a stem naming a person its quote does not identify,
a row whose why carries no quote, a quoted line that is not first person, a pronoun whose
referent is a third party the clip mentions, and a speaker whose gender neither label nor cast
settles. Every one of those is printed with its count as unread. Unread is not clean.

The rows that fail today are listed in docs/listen-pronoun-backlog.tsv, which may only shrink: a
row on the list that now passes fails as stale, so the list cannot hide a new fault and cannot
outlive its reason.

Run: python3 tests/listen_pronoun_test.py [--list]
"""
import glob
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import speaker_gender_test as S  # noqa: E402

BACKLOG = os.path.join(ROOT, 'docs', 'listen-pronoun-backlog.tsv')
EXPECTED_ROWS = 738
FEM = {'she', 'her', 'hers'}
MASC = {'he', 'him', 'his'}


def objects(text):
    """Every brace-balanced object in a block, strings respected.

    The first version of this parser matched a row with one regex that required options, then
    answer, then why, in that order and with no bracket inside the options. It read 602 of the
    738 rows in the file and the check then asserted 602 as if that were the tree - a
    denominator that excluded 136 rows while calling itself complete. That is the exact fault
    this project keeps meeting, so the parser is now structural: a row is any object starting
    with q, whatever order its keys come in and whatever its strings contain.
    """
    out, i, n = [], 0, len(text)
    while i < n:
        if text[i] == '{':
            depth, j, instr = 0, i, False
            while j < n:
                c = text[j]
                if instr:
                    if c == '\\':
                        j += 2
                        continue
                    if c == '"':
                        instr = False
                else:
                    if c == '"':
                        instr = True
                    elif c == '{':
                        depth += 1
                    elif c == '}':
                        depth -= 1
                        if depth == 0:
                            break
                j += 1
            out.append(text[i:j + 1])
            i = j + 1
        else:
            i += 1
    return out


def listen_rows():
    s = io.open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r"(D\d+): \[\n([\s\S]*?)\n    \],", s):
        rows = []
        for o in objects(m.group(2)):
            if not o.strip().startswith('{ q:'):
                continue
            q = re.search(r'\{ q: "((?:[^"\\]|\\.)*)"', o)
            w = re.search(r'why: "((?:[^"\\]|\\.)*)"', o)
            if q:
                rows.append({'q': q.group(1), 'why': w.group(1) if w else ''})
        if rows:
            out[m.group(1)] = rows
    return out


def lines_by_dialogue():
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'src', 'data', '*dialogues.ts')):
        s = io.open(f, encoding='utf-8').read()
        for m in re.finditer(r'"id": "(D\d+)"([\s\S]*?)(?="id": "D|\Z)', s):
            ls = [{'who': a, 'en': b} for a, b in re.findall(r'"who": "(\w)",\s*"en": "([^"]*)"', m.group(2))]
            if ls:
                out[m.group(1)] = ls
    return out


def norm(t):
    return re.sub(r"[^a-z0-9' ]+", ' ', t.lower()).split()


def gender_of(did, who, cast, roles, exc):
    key = (did, who)
    if key in exc:
        return exc[key]
    if key in cast:
        return cast[key]
    lab = (roles.get(did) or {}).get(who)
    g = S.label_gender(lab) if lab else None
    return g or S.VOICE_GENDER.get(who)


def backlog():
    if not os.path.exists(BACKLOG):
        return set()
    out = set()
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out.add((p[0], p[1]))
    return out


def main():
    rows = listen_rows()
    lines = lines_by_dialogue()
    cast, roles, exc = S.cast_gender(), S.roles(), S.exceptions()
    read = decided = 0
    faults, unread = [], []
    for did, rs in sorted(rows.items()):
        ls = lines.get(did) or []
        for r in rs:
            read += 1
            q = r['q']
            hit = {w.lower().strip(".,'") for w in q.split()} & (FEM | MASC)
            if not hit:
                continue
            mq = re.search(r'"([^"]+)"', r['why'])
            if not mq:
                unread.append((did, q, 'no quote in why'))
                continue
            quote = ' '.join(norm(mq.group(1)))
            src = next((l for l in ls if quote and quote in ' '.join(norm(l['en']))), None)
            if src is None:
                unread.append((did, q, 'quote not matched to a line'))
                continue
            words = norm(src['en'])
            if not (('i' in words) or ('my' in words) or ("i'm" in words)):
                unread.append((did, q, 'quoted line is not first person'))
                continue
            decided += 1
            g = gender_of(did, src['who'], cast, roles, exc)
            if g == 'm' and hit & FEM:
                faults.append((did, q, 'm'))
            elif g == 'f' and hit & MASC:
                faults.append((did, q, 'f'))
            elif g is None:
                unread.append((did, q, 'speaker gender unsettled'))

    # The denominator rule: a check that can pass on an empty set must assert its own count.
    if read != EXPECTED_ROWS:
        print('listen_pronoun_test: read %d rows, expected %d - the parser or the file moved; nothing judged'
              % (read, EXPECTED_ROWS))
        return 1
    if decided == 0:
        print('listen_pronoun_test: read %d rows and decided none of them - the rule matched nothing' % read)
        return 1

    known = backlog()
    new = [f for f in faults if (f[0], f[1]) not in known]
    stale = [k for k in known if k not in {(f[0], f[1]) for f in faults}]
    print('listen_pronoun_test: %d row(s) read, %d decided by the rule, %d fault(s), %d in the backlog'
          % (read, decided, len(faults), len(known)))
    reasons = {}
    for u in unread:
        reasons[u[2]] = reasons.get(u[2], 0) + 1
    print('  unread by construction: %s' % ', '.join('%s %d' % kv for kv in sorted(reasons.items())))
    for f in new:
        print('  FAIL %s: %s (speaker is %s)' % (f[0], f[1], f[2]))
    for s in stale:
        print('  STALE %s: %s is in the backlog and no longer fails' % (s[0], s[1]))
    if new or stale:
        return 1
    print('PASS: no lesson row names a person by a pronoun its clip contradicts')
    return 0


if __name__ == '__main__':
    sys.exit(main())
