#!/usr/bin/env python3
"""Every tolerance the build takes, and what kind it is.

An allowance is a clip the recogniser did not read back exactly. Two very
different things hide under that name, and lumping them together makes the count
useless: `sound` is two spellings of one pronunciation ("pallet" heard as
"palette"), which is a limit of the recogniser and worth counting; `notation` is
the same text written differently ("5%" against "five per cent", or a comma the
transcript inserted), which is a rule that should have handled it.

So this test allows sound rows and forbids notation rows. The normaliser owns
punctuation, digits, times, ordinals, currency and percent, and if any of them
needs a row the rule has a hole. The control at the bottom proves the classifier
still recognises a notation case when it sees one, so a zero cannot come from a
classifier that always says `sound`.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import verify_unit_audio as V  # noqa: E402

HEADER = ['unit', 'clip', 'expected', 'heard', 'phonemes', 'why']
REASONS = {'sound', 'notation'}
# A unit that needs more than this is not the recogniser being unlucky.
SOUND_LIMIT = 15


def clip_word(clip):
    """The card a word clip belongs to. A word row's stored text is normalised
    without spaces, so the card id is the only honest key: B2U11S-14 and
    B2U11-14 are the same word."""
    parts = clip.split('-')
    if len(parts) < 2:
        return clip
    return parts[0].rstrip('S') + '-' + parts[1]


def differing_word(expected, heard):
    """The word the allowance was spent on, from the card's side.

    Six rows for `pallet` heard as `palette` are one word, not six, so the count
    that describes the engine is distinct words and the row count is only how
    many clips were touched.
    """
    a = V._punct(V._numbers(expected)).casefold().split()
    b = set(V._punct(V._numbers(heard)).casefold().split())
    for token in a:
        if token not in b:
            return token
    return a[0] if a else ''


def main():
    problems = []
    total_sound = 0
    all_words = set()
    files = sorted(ROOT.glob('audio/*/asr-allowances.tsv'))
    for path in files:
        unit = path.parent.name
        lines = [l for l in path.read_text(encoding='utf-8').splitlines() if l.strip()]
        if not lines or lines[0].split('\t') != HEADER:
            problems.append('%s: header is %r, expected %r' % (unit, lines[0] if lines else '', HEADER))
            continue
        sound = 0
        words = set()
        for row in lines[1:]:
            cells = row.split('\t')
            if len(cells) != len(HEADER):
                problems.append('%s: %d cells in %r' % (unit, len(cells), cells[0]))
                continue
            _unit, clip, expected, heard, _phon, why = cells
            parts = [x.strip() for x in why.split(';')]
            source, reason = parts[0], (parts[1] if len(parts) > 1 else '')
            if reason not in REASONS:
                problems.append('%s %s: reason %r is neither sound nor notation' % (unit, clip, reason))
            if reason == 'notation':
                problems.append('%s %s: a notation case reached the allowances (%r vs %r);'
                                ' the normaliser should have handled it'
                                % (unit, clip, expected, heard))
            if source not in ('word', 'dialogue'):
                problems.append('%s %s: source %r' % (unit, clip, source))
            if reason == 'sound':
                sound += 1
                words.add(clip_word(clip) if source == 'word' else differing_word(expected, heard))
        if sound > SOUND_LIMIT:
            problems.append('%s: %d sound allowances, over the limit of %d'
                            % (unit, sound, SOUND_LIMIT))
        total_sound += sound
        all_words |= words
        print('%-8s %2d sound row(s), %2d distinct word(s)%s'
              % (unit, sound, len(words), (': ' + ', '.join(sorted(words))[:90]) if words else ''))

    # Control: the classifier must still see notation when it is there, or the
    # zero above proves nothing.
    if V.allowance_reason('Then take five per cent on two pallets.', 'then take 5% on two pallets.') != 'notation':
        problems.append('control: a percent sign was not classified as notation')
    if V.allowance_reason('One pallet, two months.', 'One palette, two months.') != 'sound':
        problems.append('control: pallet/palette was not classified as sound')
    # Control: the normaliser itself must make the notation pair agree.
    if V.phon_words(V._punct('Then take five per cent.')) != V.phon_words(V._punct(V._numbers('then take 5%.'))):
        problems.append('control: the normaliser does not make 5% and five per cent agree')

    if problems:
        for p in problems:
            print(p, file=sys.stderr)
        return 1
    print('allowances: %d file(s), %d sound row(s) covering %d distinct word(s), no notation row'
          % (len(files), total_sound, len(all_words)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
