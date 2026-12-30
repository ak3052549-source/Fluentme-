#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every instrument, one run, with its time and what it cannot see.

Tonight's faults were each found by a different check, and each check was blind to the
fault beside it: the participant scan read the stem and not the options, the address
check read the dialogue and not the imperative, the key checks read the quoted line and
not the clip. A gate made of instruments that are each silent about their own blind spot
reports green and means nothing.

So this runs them all and prints, beside each one, the sentence from its own header
saying what it cannot decide. A row that reads 0 and cannot say what it did not look at
is the row to distrust.

    python3 scripts/instruments.py            # the table
    python3 scripts/instruments.py --strict   # exit 1 if any instrument reports a fault

The blind-spot column is written here, from each instrument's header, and must be kept
true when an instrument changes: a stale blind spot is worse than none, because it says
the check has been thought about when it has not.
"""
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# mode: 'fault' means a non-zero exit is a defect that must stop a commit; 'candidate' means the
# instrument found rows a human has to read, and its exit code says so without failing the gate.
INSTRUMENTS = [
    ('gender_consistency', 'fault', ['python3', 'scripts/gender_consistency.py'],
     'a line with no gender form is unchecked (it prints how many), and an addressee the cast never declares is skipped'),
    ('cast_label_check', 'fault', ['python3', 'scripts/cast_label_check.py'],
     'a label with no gender marker is not decidable, and it prints that count'),
    ('grammar_key_scan', 'fault', ['python3', 'scripts/grammar_key_scan.py'],
     'it cannot judge whether the key is the right answer, only whether it matches the verdict and is a sentence'),
    ('key_grounded_scan', 'candidate', ['python3', 'scripts/key_grounded_scan.py'],
     'the quote test proves the reveal line is in the clip and cannot judge whether it answers the question; the key-word test is a candidate, so a paraphrase is reported until a reader clears it'),
    ('exam_composition_scan', 'candidate', ['python3', 'scripts/exam_composition_scan.py'],
     'it maps a grammar item to a point by the sentences in its options, so an item rewritten away from its exercise is unmapped and reported as unmapped rather than assigned'),
    ('distractor_grounded_scan', 'candidate', ['python3', 'scripts/distractor_grounded_scan.py'],
     'it reports a distractor the answering line names, not one the line supports: a negated mention counts, and a synonym is missed'),
    ('key_reveal_scan', 'candidate', ['node', 'scripts/key_reveal_scan.cjs'],
     'it reads the quoted line only, so an answer carried by the line before it looks unsupported'),
    ('participant_scan', 'candidate', ['node', 'scripts/participant_scan.cjs', '--quiet'],
     'a role the cast holds only as a person name cannot be matched, and it reads stems and options, not the audio'),
    ('row_exam_key_scan', 'candidate', ['python3', 'scripts/row_exam_key_scan.py'],
     'it cannot say which of the two keys is right; it only reports that they differ'),
    ('gender_swap_scan', 'candidate', ['python3', 'scripts/gender_swap_scan.py'],
     'a swap that also changes a noun is not seen, and a pair is a count, not a fault'),
    ('verdict_panel_scan', 'candidate', ['python3', 'scripts/verdict_panel_scan.py'],
     'it reads a fixed term list against an Arabic-first panel, so a verdict naming the same structure in English is reported; it cannot see a verdict that contradicts the panel in the panel\'s own words'),
    ('level_paper_scan', 'fault', ['python3', 'scripts/level_paper_scan.py'],
     'it reads an item\'s unit id, so it cannot judge whether the item is a good question, and it cannot run the papers B2, C1 and C2 build at run time'),
    ('lesson_duplicate', 'fault', ['python3', 'tests/lesson_duplicate_test.py'],
     'it reads the data a lesson draws from; two options made identical by a distractor are a different fault'),
]


def main():
    strict = '--strict' in sys.argv
    rows = []
    bad = 0
    total = 0.0
    for name, mode, cmd, blind in INSTRUMENTS:
        t0 = time.time()
        p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
        dt = time.time() - t0
        total += dt
        out = (p.stdout or '').strip()
        summary = ''
        # Two of the instruments print JSON; their last line is a brace, which says nothing.
        try:
            import json as _json
            j = _json.loads(out)
            if isinstance(j, dict):
                for k in ('flagged', 'count', 'rows', 'flagged_rows'):
                    if k in j:
                        v = j[k]
                        summary = '%d row(s) flagged' % (len(v) if isinstance(v, list) else v)
                        break
                if not summary and 'rows' in j and isinstance(j['rows'], list):
                    summary = '%d row(s) flagged' % len(j['rows'])
        except Exception:
            pass
        if not summary:
            lines = [l for l in out.splitlines() if l.strip()]
            summary = lines[-1] if lines else ((p.stderr or '').strip().splitlines() or [''])[-1]
        rows_found = p.returncode != 0
        failed = rows_found and mode == 'fault'
        if failed:
            bad += 1
        rows.append((name, mode, dt, rows_found, summary))
    print('%-22s %7s  %-7s %s' % ('instrument', 'time', 'status', 'what it cannot see'))
    for (name, mode, dt, found, summary), (_, _, _, blind) in zip(rows, INSTRUMENTS):
        status = 'FAULT' if (found and mode == 'fault') else ('rows' if found else 'clean')
        print('%-22s %6.1fs  %-7s %s' % (name, dt, status, blind))
    print()
    for name, mode, dt, found, summary in rows:
        print('  %s: %s' % (name, summary[:150]))
    print()
    print('instruments: %d run in %.1fs, %d reporting a fault. A row that reads 0 has not '
          'proved the tree clean - read the blind-spot column for what it did not look at.'
          % (len(rows), total, bad))
    return 1 if (strict and bad) else 0


if __name__ == '__main__':
    sys.exit(main())
