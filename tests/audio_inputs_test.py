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


BASELINE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                        'docs', 'b2', 'stale-audio.tsv')


def baseline():
    """Units whose clips are known to predate an Arabic line change.

    The key covers the Arabic now, which is why 40 units went stale at once:
    every Arabic-drift slice changed a line and no clip was re-recorded. A list
    is the only honest way to hold that debt while it is paid, so it is a list
    that may only shrink: a unit that is stale and not listed fails, and a unit
    that is listed and no longer stale also fails, because that means the list
    was not updated when the clips were rebuilt.
    """
    out = {}
    if not os.path.exists(BASELINE):
        return out
    for line in open(BASELINE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out[p[0]] = p[1]
    return out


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

    known = baseline()
    listed = set(known)
    stale_units = {row.split(':')[0] for row in stale}
    unlisted = sorted(stale_units - listed)
    paid = sorted(listed - stale_units)
    for row in drift:
        print('FAIL ' + row)
    for u in unlisted:
        print('FAIL stale audio not in docs/b2/stale-audio.tsv: %s' % u)
    for u in paid:
        print('FAIL %s is listed as stale but its clips are current; remove it from '
              'docs/b2/stale-audio.tsv' % u)
    if missing:
        print('FAIL no key stamped for: %s' % ', '.join(missing))
        print('     run: python3 scripts/unit_audio_key.py')
    if drift or missing or unlisted or paid:
        print('audio_inputs_test: %d unit(s) checked, %d stale, %d of them unlisted, '
              '%d drifted, %d unstamped' % (len(units), len(stale), len(unlisted),
                                            len(drift), len(missing)))
        return 1
    # The baseline is a worklist, not a licence to be quiet: every unit carrying
    # clips made from older inputs is named on every run, passing or failing.
    for row in stale:
        print('  STALE %s' % row)
    if stale:
        print('audio_inputs_test: %d unit(s) of the worklist still carry stale clips'
              % len(stale))
    print('audio_inputs_test: %d unit(s), %d carrying known stale clips, every clip set '
          'accounted for against the cards and scripts it was made from'
          % (len(units), len(stale)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
