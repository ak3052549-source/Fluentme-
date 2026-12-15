#!/usr/bin/env python3
"""One exception per word, and every row carries evidence.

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
    assert 'one exception per word per unit' in text, 'the file must state its own limit'
    rows = [l for l in text.splitlines() if l.strip() and not l.startswith(('clip\t', '#'))]
    clips, words = set(), set()
    for row in rows:
        parts = row.split('\t')
        assert len(parts) >= 3 and all(p.strip() for p in parts[:3]), row
        clip, reason = parts[0].strip(), parts[1]
        assert clip not in clips, 'two exceptions for the same clip: %s' % clip
        clips.add(clip)
        quoted = re.findall(r'"([^"]+)"', reason)
        assert quoted, 'the reason names no word, so the limit cannot be checked: %s' % clip
        word = quoted[0].lower()
        assert word not in words, 'a second exception for %r: the word gets re-recorded, not excepted again' % word
        words.add(word)
        assert 'evidence' in parts[2].lower() or '/' in parts[2], 'the row carries no evidence: %s' % clip
    print('asr exceptions: %d row(s), one word each, each with evidence.' % len(rows))


if __name__ == '__main__':
    main()
