#!/usr/bin/env python3
"""A stored transcript must never be judged against text it was not heard from.

The bug this holds shut: a dialogue line was rewritten, re-recorded and
re-verified, and the verifier reported a mismatch against the old recording's
transcript. The check was wrong in the direction that looks like a defect. The
cache is keyed on the clip name and the text, so a changed line is heard again.

The recogniser is patched here on purpose: the point under test is the cache, not
the model, and a real transcription would make the test slow and flaky.
"""
import os
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import verify_unit_audio as V  # noqa: E402

tmp = tempfile.mkdtemp()
cache_path = os.path.join(tmp, 'cache.json')
clip = os.path.join(tmp, 'D1-01-A.mp3')
open(clip, 'wb').write(b'not real audio, the recogniser is patched')

state = {'clips': [('D1-01-A.mp3', {'slot': 'sentence', 'text': 'The man got away.'})],
         'heard': 'The man got away.'}
# **kw for the same reason as the recogniser below: the verifier grew a slot filter, and a stub
# with a narrower signature fails on a correct change to the thing it stands in for.
V._clips = lambda d, skip=0, limit=0, **kw: state['clips']
V._audio_for = lambda d, name, info: os.path.join(d, name)
# The verifier re-hears a failing clip at a wider beam, so the patched recogniser
# has to take the beam it is asked for; the point under test is the cache either way.
# **kw because the real hear() also takes the model: a stub with a narrower signature fails on a
# correct change to the thing it stands in for, and that is the test's fault, not the change's.
V.hear = lambda path, beam=1, **kw: state['heard']


def run():
    code = V.verify(tmp, cache_path=cache_path, quiet=True)
    return code


first = run()
assert first == 0, 'the unchanged clip should pass'

# The line is rewritten and re-recorded: new text, new audio, new transcript.
state['clips'] = [('D1-01-A.mp3', {'slot': 'sentence',
                                   'text': 'The man tried to run away, and he got away.'})]
state['heard'] = 'The man tried to run away, and he got away.'
second = run()
assert second == 0, 'a re-recorded line must be heard again, not judged against the old transcript'

# And the other direction: a re-record whose sound does not match its text fails.
open(clip, 'wb').write(b'a different recording, so the cache must not be reused')
state['heard'] = 'The man got away.'
third = run()
assert third != 0, 'a clip whose sound does not match its new text must fail'

print('transcript_cache_test: a changed line is re-heard; a stale transcript is never judged; '
      'and a real mismatch still fails')
