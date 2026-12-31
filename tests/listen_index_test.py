#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A listening item must play the clip its question asks about.

The fault this exists for: C1 unit 16's second and third listening items were
indexed 1 and 2 while their prompts asked about Listening 2 and Listening 3. The
app plays `texts[item.listenIndex - 1]` (src/UnitExam.tsx), so both items played
the wrong clip - the learner heard Listening 1's dialogue and was asked about the
second, then heard the second and was asked about the third. Two of the unit's
three listening items could not be answered from the audio at all.

The fault is invisible to a transcript check, because that check resolves the
clip the same way the app does: it compares each key against the clip the index
points at, which is exactly the wrong clip. It is also invisible to any check
that reads the key and the script, because both are right - the index is the
thing that is wrong. What finds it is reading the prompt against the index.

Two rules, and only these:

  A listen item with no audioId must carry a listenIndex, because without one
  the app has nothing to play and the item is silent.

  A listen item whose prompt names its listening text ("In Listening 2, ...")
  must have that number as its listenIndex.

What this cannot conclude: an item with an audioId is not checked against its
prompt's number, because the app plays the audioId and never reads the index -
that item may still be a question about the wrong clip, and only reading the
clip will show it. And the wider limit, which is the one to remember: this check
resolves the clip the same way the app does, so it proves the data agrees with
the app's lookup rule. It cannot prove the app plays the clip the prompt names.
That needs the request the running page makes, captured from outside the data. An item whose prompt names no listening text is skipped, and
so is the question of whether the clip the index points at is the clip the
question is really about: two items can agree on their number and both be wrong.
A green run says the numbers agree with the app's lookup, nothing more.

    python3 tests/listen_index_test.py
    python3 tests/listen_index_test.py --list
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

NAMED = re.compile(r'Listening\s+(\d+)')


def main():
    listing = '--list' in sys.argv
    fails = []
    checked = 0
    skipped_audio = 0
    skipped_unnamed = 0
    for key, path in U.paths('exam'):
        if 'levelexam' in os.path.basename(path):
            continue
        for n, it in enumerate(U.load(path), 1):
            if not isinstance(it, dict) or it.get('kind') != 'listen':
                continue
            tag = '%s item %d' % (key.upper(), n)
            if it.get('audioId'):
                skipped_audio += 1
                continue
            idx = it.get('listenIndex')
            if idx is None:
                fails.append((tag, 'no audioId and no listenIndex - nothing to play'))
                continue
            m = NAMED.search(it.get('prompt') or '')
            if not m:
                skipped_unnamed += 1
                continue
            want = int(m.group(1))
            checked += 1
            if int(idx) != want:
                fails.append((tag, 'prompt asks about Listening %d, listenIndex %d plays '
                                   'Listening %d' % (want, int(idx), int(idx))))
            if listing:
                print('%s  prompt Listening %d  listenIndex %d  %s'
                      % (tag, want, int(idx), it.get('prompt')))
    if fails:
        print('listen_index_test: %d failure(s) over %d named item(s)' % (len(fails), checked))
        for tag, why in fails:
            print('  %s: %s' % (tag, why))
        return 1
    print('listen_index_test: %d item(s) name their listening text and the index agrees; '
          '%d carry an audioId (index unchecked); %d name no text (skipped)'
          % (checked, skipped_audio, skipped_unnamed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
