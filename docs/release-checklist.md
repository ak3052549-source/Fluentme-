# Release checklist

Things that must be true before the app goes to Ahmed's learners, each one written
so it cannot quietly disappear. Nothing here is a code change; each item is a check
with a named blocker.

## Blockers

1. **The three scanned sources have never been compared against the app's text.**
   The originality rule is enforced by `tests/plagiarism_test.py`, which cuts every
   sentence into seven-word shingles and compares it against every reference
   document that carries a text layer. A scan has no text layer, so it is invisible
   to that check, and three sources are in that state:

   - `English- Pri 5-6bf492a0-cf9bed64.pdf` - present in /downloads, 11.7 MB, made by
     Adobe Acrobat's "Image Conversion Plug-in"; `pdftotext` returns 0 words.
   - the El-Moasser workbook scan, named in the 15 December originality audit as the
     source whose wording verdict was unverified. No copy of it is in /downloads now,
     so it cannot be compared until the file is back in the workspace.
   - the commercial Gem scan, also named in that audit. No copy in the workspace.

   Until these are OCR'd and compared, every originality statement about the app is
   "clean against the sources that carry a text layer". That limit travels with the
   claim; it is not a release note detail.

   Status: waiting on Ahmed's word. OCR is wanted before he publishes, not before
   the placement build.


## What each audio check can and cannot see

Two checks, two questions. Neither one is allowed to pretend to be the other.

**Does the audio say the right sounds?** `scripts/verify_unit_audio.py`, one clip
at a time, transcribed by faster-whisper small.en through the carrier phrase and
compared with the phonemes of the expected text. It is deliberately
stress-insensitive: the recogniser is not reliable about stress, and putting
stress into this comparison fails good clips. It cannot tell `object` the noun
from `object` the verb, because those are the same sounds.

**Is the stress on the right syllable?** `scripts/stress_gate.py`, before a clip
is synthesised, with no recogniser involved. The phonemes handed to the model
must carry the primary stress where CMUdict puts it for the card's part of
speech. It speaks only where the dictionary has rival stress patterns, which is
exactly where the part of speech decides which word this is. Proven red by
`tests/stress_gate_test.py`: the noun phonemes on the verb card fail, naming the
card.

A clip can pass the first and be wrong for the second. That is why both run.

**What the comparison reads as spelling.** A card keeps the spelling English
writes, and a comparison normalises for its own purposes; the card never moves to
suit a tool. A hyphen in a transcript is punctuation: on a two-word card (`sign
in`) it is read as a word boundary, and on a one-word hyphenated card
(`semi-final`) it is dropped, which is what the dictionary lookup already does.
Before that rule, `sign in` was compared as one word and failed on spelling
rather than sound, which is a fault in the check and not in the card. Any future
comparison follows the same rule: normalise the tool, never the content.

**How a cut-short recording run finishes.** `scripts/generate_unit_audio.py
--resume` keeps a clip only when its recorded inputs still hash to the same key
(card text, phonemes, voice, speed and slot), and re-records everything else,
including any row written before the resume record, which carries no key and
cannot be tied to its inputs. A run that is cut short is finished with
`--resume`, never with `--skip` and `--limit`: slicing used to leave the manifest
in slice order rather than card order, which put the drill out of order and
needed a manual sort. `tests/resume_test.py` holds the decision, and a resumed
run reports how many clips it kept.
