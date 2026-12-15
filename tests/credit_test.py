#!/usr/bin/env python3
"""The credit on screen must name what actually made the audio, and the list.

An attribution that names the wrong engine is a false statement about where the
work came from, and the one on screen survived the move from Piper to Kokoro
because nothing re-read it when the engine changed. So the engine name is read
from the same manifests the audio checks read, not from memory.

The CEFR-J acknowledgment is a licence condition: the word levels in every unit
from B2U7 on come from that list, so the line has to be in the app, not only in
the repo.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCREENS = ROOT / 'src/Screens.tsx'

# Names that have appeared on screen or in a script at some point. If one of them
# is in the credit while the manifests say something else, the screen is lying.
OTHER_ENGINES = {'piper', 'elevenlabs', 'espeak', 'xtts', 'tortoise', 'festival'}


def about_block():
    text = SCREENS.read_text(encoding='utf-8')
    start = text.index('fm-about')
    return text[start:start + 1600]


def engines_on_disk():
    found = set()
    for man in sorted(ROOT.glob('audio/*/manifest.json')):
        data = json.loads(man.read_text(encoding='utf-8'))
        engine = (data.get('engine') or '').strip().lower()
        if engine:
            found.add(engine)
    return found


def main():
    engines = engines_on_disk()
    assert engines, 'no manifest names an engine, so the credit cannot be checked'
    block = about_block()
    low = block.lower()

    for engine in sorted(engines):
        assert engine in low, 'the credit does not name the engine the clips were made with: %s' % engine
    for other in sorted(OTHER_ENGINES - engines):
        assert other not in low, 'the credit names %s, which did not make these clips' % other

    # The list the words come from, with the acknowledgment the licence asks for.
    assert 'CEFR-J' in block, 'the CEFR-J acknowledgment is not on screen'
    assert 'cefr-j.org/download.html' in block, 'the CEFR-J acknowledgment carries no source address'
    assert 'Tono' in block, 'the CEFR-J acknowledgment does not name the compiler'
    assert 'جامعة طوكيو' in block, 'the CEFR-J acknowledgment does not name the university in the app\'s language'
    print('credit: names %s (from the manifests), names no other engine, and carries the CEFR-J'
          ' acknowledgment with its source and compiler.' % ', '.join(sorted(engines)))


if __name__ == '__main__':
    main()
