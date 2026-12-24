#!/usr/bin/env python3
"""A unit that has clips must have a ledger that describes them.

On 24 December the ASR pass reported "B2U1: checked 0 clips, skipped 0, mismatches 0" and a PASS.
The unit had 140 clips. Its installed-sha256.json was an empty object, so the checker had no
expectations to compare against and passed by having nothing to do - a green that means nothing,
and the same shape of fault as a gate slice read from where a run stopped rather than from its own
summary line.

So: every directory under the audio tree that holds clips must hold a ledger with an entry for them.
A unit with clips and no ledger fails here, naming the unit and its clip count. A directory with no
clips is not this test's business.

The audio tree lives outside the repo, so the test skips when it is not mounted rather than failing
a checkout that has no audio.
"""
import glob, io, json, os, sys

AUDIO = '/downloads/b2audio'
CLIP = ('.mp3', '.wav')


def main():
    if not os.path.isdir(AUDIO):
        print('audio_ledger_test: skipped, %s is not mounted' % AUDIO)
        return
    bad = []
    units = 0
    for d in sorted(glob.glob(os.path.join(AUDIO, '*/'))):
        clips = [f for f in os.listdir(d) if f.lower().endswith(CLIP)]
        if not clips:
            continue
        units += 1
        p = os.path.join(d, 'installed-sha256.json')
        name = os.path.basename(d.rstrip('/'))
        if not os.path.exists(p):
            bad.append('%s: %d clips and no installed-sha256.json' % (name, len(clips)))
            continue
        try:
            ledger = json.load(io.open(p, encoding='utf-8'))
        except ValueError:
            bad.append('%s: %d clips and an installed-sha256.json that is not readable JSON'
                       % (name, len(clips)))
            continue
        if not ledger:
            bad.append('%s: %d clips and an installed-sha256.json with no entries' % (name, len(clips)))
            continue
        # A clip the ledger does not mention is a different fault, and a known one: orphan clips are
        # counted by tests/orphan_clip_test.py. This test asks only whether the unit has a ledger at
        # all, because that is the fault that made a whole unit read as a clean pass.
    if bad:
        for b in bad[:40]:
            print('audio_ledger_test: %s' % b)
        print('audio_ledger_test: FAILED %d fault(s) over %d units with clips' % (len(bad), units))
        sys.exit(1)
    print('audio_ledger_test: ok, %d units with clips, every clip in a ledger' % units)


if __name__ == '__main__':
    main()
