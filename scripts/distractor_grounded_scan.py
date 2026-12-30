#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Is a wrong option also supported by the clip?

The key tests answer half of "exactly one true option". A key whose words are in the clip and
whose quote is a line of it can still sit beside a distractor the clip also supports. Nothing in the
tree tested the wrong options at all.

What reading the rows says, 30 December 2026. This scan was built on the A2 U4 shape, where one
speaker says "I'm from Italy" and "my job is with a company in Milan" and the question asks where he
is from. Reading the tree's own comment beside that item: "Milan stays, because it is the trap - he
works in Milan and is from Italy." The founding example is a designed discrimination, not a defect,
and the asked-overlap gate below drops it anyway, which --plant prints. Of the first 102 rows read by
hand, one led to a real fix (D349, keyed to «The cause column.» while its own explanation says
"Both."), so the precision is around one in forty and every row is a question, never a verdict.
Over 1286 items the scan reports 95 rows and drops 21 more as the other speaker's line.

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
    """Dialogue id -> [(who, line)], every dialogue the tree holds.

    Both spellings of a dialogue array are read (see key_grounded_scan._arrays): the 345
    *dialogues.ts files and src/data/core.ts's 44, which this scan used to skip without saying
    so. The speaker is kept because a distractor carried by the OTHER speaker's line is the
    intended trap of a two-voice item, not a fault - B1 U1 asks what the second speaker's
    result was and its distractor is the first speaker's result.
    """
    out = {}
    for path in sorted(glob.glob(os.path.join(K.DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for arr in K._arrays(text):
            for d in arr:
                if isinstance(d, dict) and d.get('id') and d.get('lines'):
                    out[d['id']] = [(l.get('who') or '', l.get('en') or '') for l in d['lines']]
    return out


def main():
    listing = '--list' in sys.argv
    lines = lines_by_dialogue()
    by_unit = K.unit_dialogues()
    read = 0
    unresolved = 0
    other_voice = 0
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
        # Who says the key, if anyone: a line carrying every word of the key. A distractor said by
        # the other voice is the trap of the item, not a fault, so it is only reported when the
        # line that carries it is the same speaker's line as the key's.
        key_stems = content_stems(options[ans])
        key_speakers = {who for who, line in lines[did] if key_stems and key_stems <= content_stems(line)}
        for i, opt in enumerate(options):
            if i == ans:
                continue
            want = content_stems(opt)
            if not want:
                continue
            asked = content_stems(q)
            for who, line in lines[did]:
                carried = content_stems(line)
                if not (want <= carried):
                    continue
                # The same sentence has to be the one that answers the question: otherwise
                # every noun in the clip is "supported" by some line that mentions it.
                hit = len(asked & carried)
                if asked and hit * 2 < len(asked):
                    continue
                if key_speakers and who not in key_speakers:
                    other_voice += 1
                    break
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
    print('distractor_grounded_scan: %d more were dropped because the line that carries the '
          'distractor is the OTHER speaker\'s - that is the trap of a two-voice item, not a fault. '
          'A distractor whose own line is the same speaker\'s as the key\'s is what is left.' % other_voice)
    if '--plant' in sys.argv:
        plant(lines)
    return 1 if flagged else 0


def plant(lines):
    """Two cases the same-speaker rule must get right, run through the same code as the scan.

    A2 U4's "Where is the man at the conference from?" is the fault this scan exists for: one
    speaker says "I'm from Italy" and, three lines later, "my job is with a company in Milan", so
    the clip names both options in one voice. B1 U1's "What was the second speaker's result?" is
    the opposite case: the key is B's "I failed" and the distractor is A's "I passed", which is the
    trap of the item.

    Printing the gate that decides each one is the point. The same-speaker rule keeps A2 U4 and
    drops B1 U1; the asked-overlap gate then drops A2 U4 anyway, and this says so rather than
    leaving a reader to believe the scan sees the fault it was built for.
    """
    cases = [
        ('A2U4 fault', 'man at the conference from', 'D1'),
        ('B1U1 trap', "second speaker's result", None),
    ]
    for label, needle, did_want in cases:
        found = False
        for where, q, options, ans, did, ref in list(K.rows()) + list(K.exams()):
            if needle not in q:
                continue
            if not did:
                continue
            if did not in lines:
                continue
            found = True
            key = options[ans]
            kst = content_stems(key)
            ks = {w for w, l in lines[did] if kst and kst <= content_stems(l)}
            asked = content_stems(q)
            for i, opt in enumerate(options):
                if i == ans:
                    continue
                want = content_stems(opt)
                if not want:
                    continue
                for who, l in lines[did]:
                    c = content_stems(l)
                    if not (want <= c):
                        continue
                    if ks and who not in ks:
                        print('  plant %s: DROPPED, the carrying line is %s\'s and the key is %s\'s'
                              % (label, who or '?', ','.join(sorted(ks)) or 'not in the clip'))
                        break
                    hit = len(asked & c)
                    if asked and hit * 2 < len(asked):
                        print('  plant %s: DROPPED by the asked-overlap gate, %d of %d question '
                              'words in the carrying line' % (label, hit, len(asked)))
                        break
                    print('  plant %s: REPORTED, «%s» beside «%s» | %s' % (label, key, opt, l[:60]))
                    break
                else:
                    continue
                break
            break
        if not found:
            print('  plant %s: NOT FOUND in the tree' % label)


if __name__ == '__main__':
    sys.exit(main())
