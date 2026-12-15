#!/usr/bin/env python3
"""The notation rules in the audio check, proved with the numbers the level uses.

A comparison that reads a transcript wrongly either fails a good clip or passes a
bad one, and both are silent. So each rule is checked here against the values the
cards actually contain, and the article rule is checked in both directions: a
missing article may be set aside, a different or an extra one may not.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'scripts'))
import verify_unit_audio as V  # noqa: E402


def read(text):
    return V._numbers(V._times(text))


def main():
    # A number reads back as the card says it, in the British form the cards use.
    assert read('200') == 'two hundred', read('200')
    assert read('210') == 'two hundred and ten', read('210')
    assert read('1,200') == 'one thousand two hundred', read('1,200')
    assert read('196') == 'one hundred and ninety-six', read('196')
    assert read('40') == 'forty', read('40')
    assert read('the 1st of April') == 'the first of April', read('the 1st of April')
    assert read('the 22nd') == 'the twenty-second', read('the 22nd')
    assert read('the 3rd') == 'the third', read('the 3rd')

    # A clock notation is a time, not a decimal, and only after "at" is a bare
    # digit run a time rather than a number.
    assert read('9.30') == 'nine thirty', read('9.30')
    assert read('at 715') == 'at seven fifteen', read('at 715')
    assert read('9:05') == 'nine five', read('9:05')
    assert read('3.2') == 'three point two', read('3.2')
    assert read('715') == 'seven hundred and fifteen', read('715')

    # The article rule: a missing article may be set aside ...
    ok, note = V.article_pass('Most of them ask for a shorter interval.',
                              'Most of them ask for shorter interval.')
    assert ok and note and 'article' in note, (ok, note)
    # ... a different article may not ...
    ok, _ = V.article_pass('Ask for a shorter interval.', 'Ask for the shorter interval.')
    assert not ok, 'a different article passed the check'
    # ... and an extra one may not.
    ok, _ = V.article_pass('Ask for shorter interval.', 'Ask for the shorter interval.')
    assert not ok, 'an extra article passed the check'

    # A word that is not an article still cannot go missing.
    ok, _ = V.phon_close('The register shows one hundred and ninety-six people.',
                         'The register shows one hundred and people.')
    assert not ok, 'a missing content word passed the check'

    print('verify rules: 200, 210, 1,200, 196, 40, 9.30, at 715, 9:05 and 3.2 all read'
          ' as the cards say; a missing article passes and a different or extra one fails.')


if __name__ == '__main__':
    main()
