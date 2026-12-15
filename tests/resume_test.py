#!/usr/bin/env python3
"""A resumed run keeps a clip only when the clip was made from today's inputs.

The generator re-recorded the whole unit per run, so a run that outlasted the
shell limit could only be finished in slices, and slices left the manifest in
slice order instead of card order. Resuming is what fixes that, and the thing
that must not happen is a resumed run keeping a clip whose card, phonemes, voice
or speed has changed since. This checks the decision, not the synthesis.
"""
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'scripts'))
import generate_unit_audio as G  # noqa: E402


def main():
    d = tempfile.mkdtemp()
    name = 'B2U6-1-natural.mp3'
    open(os.path.join(d, name), 'wb').write(b'x')
    key = G.clip_key('af_heart', 'natural', 'wˈɜːk', 'work', 1.0)

    kept = {name: {'key': key, 'sha256': 'abc', 'text': 'work', 'slot': 'natural'}}
    assert G.keep_clip(kept, name, key, d), 'same inputs, same file: the clip should be kept'

    # the four things that make a clip stale
    assert not G.keep_clip(kept, name, G.clip_key('af_heart', 'natural', 'wˈɜːk', 'work', 0.7), d), \
        'a different speed is a different clip'
    assert not G.keep_clip(kept, name, G.clip_key('af_bella', 'natural', 'wˈɜːk', 'work', 1.0), d), \
        'a different voice is a different clip'
    assert not G.keep_clip(kept, name, G.clip_key('af_heart', 'natural', 'wˈɔːk', 'walk', 1.0), d), \
        'changed phonemes are a different clip'
    assert not G.keep_clip({}, name, key, d), 'no row: nothing to trust'
    assert not G.keep_clip({name: {'sha256': 'abc', 'text': 'work'}}, name, key, d), \
        'a row from before the resume record has no key and is re-recorded'

    # a row that names a file which is gone cannot be kept, whatever it says
    os.remove(os.path.join(d, name))
    assert not G.keep_clip(kept, name, key, d), 'a row without its file is not a clip'

    # the key itself is stable across processes and orders its inputs
    assert G.clip_key('a', 'b') == G.clip_key('a', 'b')
    assert G.clip_key('a', 'b') != G.clip_key('b', 'a')
    print('resume: keeps a clip only when card, phonemes, voice, speed and file all still match;'
          ' a keyless row and a missing file both force a re-record.')


if __name__ == '__main__':
    main()
