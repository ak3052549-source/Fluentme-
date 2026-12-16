#!/usr/bin/env python3
"""A rewritten dialogue line must be recorded again, not left on its old clip.

The bug this holds shut: the recorder skipped any line whose clip file already
existed. Rewrite a line, run the recorder, and nothing was recorded; the old
sentence stayed in the dialogue and only the verifier noticed, reporting it as a
mismatch in the new text. Deleting clips by hand, which is what I was doing,
works only while someone remembers to do it.

The rule under test: a clip is reused only when the text being recorded is the
text that produced it, and a clip with no provenance is recorded again.
"""
import json
import os
import shutil
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import generate_dialogue_audio as G  # noqa: E402

tmp = tempfile.mkdtemp()
name = 'D1-01-A.mp3'
clip = os.path.join(tmp, name)
open(clip, 'wb').write(b'not real audio; this test is about the cache, not the voice')

G.save_sources(tmp, {name: 'The man got away.'})
src = G.load_sources(tmp, {})
assert src == {name: 'The man got away.'}, src
assert G.needs_record(tmp, name, 'The man got away.', src) is False, \
    'an unchanged line must not be recorded again'

# The line is rewritten and the clip is still on disk: this is the case that
# used to be skipped silently, and it must record.
assert G.needs_record(tmp, name, 'The man tried to run away, and he got away.', src) is True, \
    'a rewritten line kept its old clip: the recorder would have shipped the old sentence'

# A missing clip is always recorded.
assert G.needs_record(tmp, 'D1-02-A.mp3', 'The man got away.', src) is True

# No provenance at all: unknown is not a reason to trust the file.
shutil.rmtree(tmp)
os.makedirs(tmp)
open(clip, 'wb').write(b'another recording, no provenance')
assert G.needs_record(tmp, name, 'The man got away.', {}) is True, \
    'a clip with no provenance must be recorded again, never assumed correct'

# A build directory that predates sources.json borrows its text from the
# transcript cache only while the cached sha still matches the audio on disk.
cache = {name: {'text': 'The man got away.', 'sha': G.V._sha(clip)}}
assert G.load_sources(tmp, cache) == {name: 'The man got away.'}, 'a matching sha should carry the text over'
open(clip, 'wb').write(b'the audio changed under the cache')
assert G.load_sources(tmp, cache) == {}, 'a stale sha must not carry a text over'

print('dialogue_cache_test: a rewritten line is recorded again; an unchanged one is not; '
      'and a clip without proven provenance is never trusted')
