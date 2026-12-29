#!/usr/bin/env python3
"""One exception per clip line, at most three lines per word, and every row carries evidence.

The exceptions file exists for a word the recogniser cannot hear, not for a clip
that is hard to verify. Its own header states the limit; this holds it, so the
file cannot grow into the place where difficult clips are quietly parked.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXC = ROOT / 'audio/dialogue-asr-exceptions.tsv'


def main():
    text = EXC.read_text(encoding='utf-8')
    assert 'one exception per clip line' in text, 'the file must state its own limit'
    rows = [l for l in text.splitlines() if l.strip() and not l.startswith(('clip\t', '#'))]
    clips, words = set(), {}
    for row in rows:
        parts = row.split('\t')
        assert len(parts) >= 3 and all(p.strip() for p in parts[:3]), row
        clip, reason = parts[0].strip(), parts[1]
        assert clip not in clips, 'two exceptions for the same clip: %s' % clip
        clips.add(clip)
        quoted = re.findall(r'"([^"]+)"', reason)
        assert quoted, 'the reason names no word, so the limit cannot be checked: %s' % clip
        word = quoted[0].lower()
        words[word] = words.get(word, 0) + 1
        assert words[word] <= 3, ('a fourth line excepted for %r: past three the word gets re-recorded, '
                                  'not excepted again' % word)
        assert 'evidence' in parts[2].lower() or '/' in parts[2], 'the row carries no evidence: %s' % clip
    print('asr exceptions: %d row(s), one clip each, %d word(s) named, at most three lines per word, '
          'each with evidence.' % (len(rows), len(words)))


if __name__ == '__main__':
    main()
