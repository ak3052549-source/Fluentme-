#!/usr/bin/env python3
"""An apostrophe before a final s is inside the word, not between two words.

D118's first line says "the speakers' families" and the recogniser wrote
"the speaker's families". Both are the same sound, and the clip was right, but
the verifier failed it: the punctuation strip turned every apostrophe into a
space, so the singular possessive reached the phonemiser as "speaker s" and the
final s was pronounced as a letter, while the plural possessive lost only a
trailing mark. The fix folds an apostrophe before a final s before the strip.

This test pins the rule in both directions, so it cannot drift into accepting a
real difference:
- the two possessive spellings of one word match;
- a line where the word itself differs does not match, and the fold never
  invents an s, so a dropped sound is still a different word;
- the folding does not eat a word boundary elsewhere in the line.

Run: python3 tests/possessive_rule_test.py
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import verify_unit_audio as V  # noqa: E402

LINE = "The first two rows are for the speakers' families, and people are sitting there already."
SINGULAR = "The first two rows are for the speaker's families, and people are sitting there already."
OTHER = "The first two rows are for the audience families, and people are sitting there already."
EXTRA_S = "The first two rows are for the speakerses families, and people are sitting there already."

MUST_MATCH = [
    (LINE, SINGULAR),
    (LINE, LINE),
]
MUST_FAIL = [
    (LINE, OTHER),
    (LINE, EXTRA_S),
]


def main():
    bad = []
    for a, b in MUST_MATCH:
        ok, _ = V.phon_close(a, b)
        if not ok:
            bad.append('two spellings of one possessive did not match: %r vs %r' % (a, b))
    for a, b in MUST_FAIL:
        ok, _ = V.phon_close(a, b)
        if ok:
            bad.append('a line whose s differs was accepted: %r vs %r' % (a, b))
    # The fold must not join words across a real boundary: "speakers'" at the end
    # of a line keeps its own word and the next word keeps its own.
    if V._punct("the speakers' families") != 'the speakers families':
        bad.append('the fold changed more than the apostrophe: %r' % V._punct("the speakers' families"))
    if V._punct("the speaker's families") != 'the speakers families':
        bad.append('the fold did not reach the singular possessive: %r' % V._punct("the speaker's families"))
    # The fold may not invent an s: a word without one stays without one, so a
    # transcript that really dropped the sound is still a different word.
    if V._punct("the speaker families") == 'the speakers families':
        bad.append('the fold invented an s: %r' % V._punct("the speaker families"))
    for row in bad:
        print('FAIL ' + row)
    print('possessive_rule_test: %d must-match and %d must-fail case(s), %d failure(s)'
          % (len(MUST_MATCH), len(MUST_FAIL), len(bad)))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
