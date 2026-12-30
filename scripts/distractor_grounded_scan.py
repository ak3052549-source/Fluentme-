#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Is a wrong option also supported by the clip?

The key tests answer half of "exactly one true option". A key whose words are in the clip and
whose quote is a line of it can still sit beside a distractor the clip also supports - the A2U4
shape, where the clip named both Italy and Milan and a question about where he is from had two
defensible answers. Nothing in the tree tested the wrong options at all.

The rule: a distractor is reported when one single line of the clip carries every content word
the distractor is made of. A line, not the whole clip - a whole-clip test flagged 2306 rows,
because any dialogue mentions a dozen nouns somewhere. A line is the unit of a claim.

It was also tried with a rarity filter (only words that appear in few dialogues count) and that
lost the fault it exists for: "The owner of the phone." planted beside D309's key was not
reported, because phone and owner are common words. The line test reports it.

What it cannot conclude: a distractor that is wrong in meaning but worded from the clip's own
nouns is reported even where the clip contradicts it, and a distractor phrased in synonyms of a
line it echoes is missed. A row here is a question for a reader, not a defect.

Run: python3 scripts/distractor_grounded_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import key_grounded_scan as K  # noqa: E402

POINTERS = {
    'none', 'them', 'both', 'all', 'neither', 'first', 'second', 'third', 'fourth', 'last',
    'one', 'two', 'three', 'not', 'given', 'mentioned', 'stated', 'above', 'one',
}


def content_stems(text):
    return {w[:4] for w in re.findall(r"[a-z]{3,}", (text or '').lower())
            if w not in K.STOP and w not in POINTERS}


def lines_by_dialogue():
    out = {}
    for path in glob.glob(os.path.join(K.DATA, '*dialogues.ts')):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for d in arr:
            if d.get('id') and d.get('lines'):
                out[d['id']] = [l.get('en') or '' for l in d['lines']]
    return out


def main():
    listing = '--list' in sys.argv
    lines = lines_by_dialogue()
    by_unit = K.unit_dialogues()
    read = 0
    unresolved = 0
    flagged = []
    for where, q, options, ans, did, ref in list(K.rows()) + list(K.exams()):
        read += 1
        if not did:
            unit, n = ref
            ids = by_unit.get(unit) or []
            did = ids[n - 1] if n and 0 < n <= len(ids) else None
        if not did or did not in lines:
            unresolved += 1
            continue
        for i, opt in enumerate(options):
            if i == ans:
                continue
            want = content_stems(opt)
            if not want:
                continue
            asked = content_stems(q)
            for line in lines[did]:
                carried = content_stems(line)
                if not (want <= carried):
                    continue
                # The same sentence has to be the one that answers the question: otherwise
                # every noun in the clip is "supported" by some line that mentions it.
                hit = len(asked & carried)
                if asked and hit * 2 < len(asked):
                    continue
                flagged.append((where, q, options[ans], opt, line))
                break
    if listing:
        for where, q, key, opt, line in flagged:
            print('  %s: %s' % (where, q[:78]))
            print('      key «%s» beside «%s», which this line carries: %s' % (key[:36], opt[:36], line[:80]))
    print('distractor_grounded_scan: %d listen item(s) read, %d resolved, %d wrong option(s) whose '
          'own words are carried by a single line of the clip. A row here is a question for a '
          'reader: the clip may support the distractor, or the line may merely name the same thing.'
          % (read, read - unresolved, len(flagged)))
    return 1 if flagged else 0


if __name__ == '__main__':
    sys.exit(main())
