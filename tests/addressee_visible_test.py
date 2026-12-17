#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every character's gender is visible somewhere in the lines addressed to them.

The seventh Arabic reader named what its method cannot see: unvocalized Arabic writes
"you (a man) do" and "she does" identically, so a wrong address can hide behind a form
nobody can adjudicate on the page. It reported only the slips where a neighbouring
word made the gender visible.

This is the shape that matters and it is mechanical: a dialogue where no line
addressed to a character shows that character's gender is a dialogue where neither a
learner nor a reader can tell who is being spoken to. It does not check whether the
gender is right - speaker_gender_test does that. It checks whether it is there.

The check exists to tell a reader where it cannot adjudicate, not to count defects.
A line whose addressee is invisible on the page is not a defect for the learner: they
are hearing a voice, and the recording carries the gender. So the baseline is a
measurement of a reader's blind spot and not a backlog, and main has ruled that the
pass to make gender visible in 109 dialogues is not to be run. What stays a defect is
the case speaker_gender_test owns: a line whose Arabic contradicts the voice.

    python3 tests/addressee_visible_test.py [--list]
"""
import importlib.util
import io
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

spec = importlib.util.spec_from_file_location(
    'g', os.path.join(HERE, 'speaker_gender_test.py'))
G = importlib.util.module_from_spec(spec)
spec.loader.exec_module(G)


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


BASELINE = os.path.join(ROOT, 'docs', 'b2', 'addressee-invisible.tsv')


def baseline():
    out = set()
    if not os.path.exists(BASELINE):
        return out
    for line in io.open(BASELINE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if p[0] != 'dialogue':
            out.add(p[0])
    return out


def main():
    listing = '--list' in sys.argv
    silent = []
    checked = 0
    for n in range(1, 41):
        path = os.path.join(DATA, 'b2u%ddialogues.ts' % n)
        if not os.path.exists(path):
            continue
        for d in payload(path):
            who = [l.get('who') for l in d['lines'] if l.get('who')]
            speakers = sorted(set(who))
            if len(speakers) != 2:
                continue
            checked += 1
            evidence = {s: 0 for s in speakers}
            for line in d['lines']:
                ar, w = line.get('ar') or '', line.get('who')
                if not ar or not w:
                    continue
                other = [s for s in speakers if s != w][0]
                if (G.FEM_ADDRESS.search(ar) or G.MASC_ADDRESS.search(ar)
                        or G.feminine_after_an(ar)):
                    evidence[other] += 1
            for s in speakers:
                if not evidence[s]:
                    silent.append(('B2U%d' % n, d['id'], s))
    if listing:
        for unit, did, who in silent:
            print('invisible %s %s: nothing addressed to %s shows their gender'
                  % (unit, did, who))
    base = baseline()
    new = [s for s in silent if s[1] not in base]
    if new:
        print('addressee_visible_test: %d dialogue(s) are new to the silent list: %s'
              % (len({s[1] for s in new}), ', '.join(sorted({s[1] for s in new})[:8])))
        return 1
    print('addressee_visible_test: %d dialogues, %d still on the silent baseline, no new ones'
          % (checked, len(baseline())))
    return 0


if __name__ == '__main__':
    sys.exit(main())
