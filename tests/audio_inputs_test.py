#!/usr/bin/env python3
"""Every unit's audio was made from the cards and scripts the unit still has.

The near miss this guards: after U34's cards were reworked, a rebuild kept a
slice of clips as already made against a stale ledger and left the old carrier
wavs in place, so the verifier compared sixty-seven clips against the wrong word
and passed. A quantity check passed while the unit was wrong, which is the class
of failure worth a structural gate rather than a careful habit.

So each unit's audio directory carries `inputs.sha256`: one hash over the cards
(id, headword, example, in bank order) and every dialogue line in the unit. This
test recomputes it and fails by unit name when the two disagree, and it also
checks the manifest's own texts against the cards, which catches a manifest that
never described these cards at all.

Rebuild the unit's clips and the key is stamped again by
`scripts/generate_unit_audio.py` at the end of a full run.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), 'scripts'))

import unit_audio_key as K  # noqa: E402


def main():
    units = K.units_with_audio()
    missing, stale, drift = [], [], []
    for unit in units:
        dest = os.path.join(K.AUDIO, unit)
        want = K.key_for(unit)
        have = K.stored(dest)
        if have is None:
            missing.append(unit)
        elif have != want:
            stale.append('%s: audio was made from other inputs (%s, now %s)'
                         % (unit, have[:8], want[:8]))
        drift.extend(K.manifest_drift(unit, dest))

    for row in stale + drift:
        print('FAIL ' + row)
    if missing:
        print('FAIL no key stamped for: %s' % ', '.join(missing))
        print('     run: python3 scripts/unit_audio_key.py')
    if stale or drift or missing:
        print('audio_inputs_test: %d unit(s) checked, %d stale, %d drifted, %d unstamped'
              % (len(units), len(stale), len(drift), len(missing)))
        return 1
    print('audio_inputs_test: %d unit(s), every clip set matches the cards and scripts it '
          'was made from' % len(units))
    return 0


if __name__ == '__main__':
    sys.exit(main())
