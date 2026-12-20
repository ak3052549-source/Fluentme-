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
   - the commercial Gem scan, also named in that audit, could not be obtained. This is a
     stated limit rather than an open item: the comparison covers the sources that carry a
     text layer, and this image-only source was not compared. Ahmed decided on 20 December
     2026 that it does not matter which of the two Egyptian commercial books it was, so no
     further copy is being sought.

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

## CEFR-J re-base: the cards that will sit above their unit

Ruled on 19 December: every card stays. The re-base is a licence fix, not a pedagogy fix,
and a card outside its unit band is stretch, the same call Ahmed made on 16 December when he
kept 220 C1 cards in B2 units. What changes is that each affected unit reports its own count
and names the cards, and nothing claims zero.

Counted against the official CEFR-J Wordlist Ver 1.6: **141 card(s) in 24 unit(s)**.

| unit | cards above the unit level | which |
|---|---|---|
| A2U4 | 16 | reservation (B1), passport (B1), available (B1), confirm (B1), lift (B1), luggage (B1), pillow (B1), sheet (B1), password (B1), laundry (B2), iron (B1), corridor (B2), heater (B1), curtain (B1), cancel (B1), charge (B1) |
| A2U2 | 14 | medium (B1), label (B2), tag (B2), counter (B2), queue (B1), total (B1), discount (B1), trolley (B2), refund (B1), warranty (B1), service (B1), pick (B1), quality (B1), cotton (B1) |
| A2U8 | 13 | arrange (B1), spare (B2), fortnight (B1), slot (B1), advance (B2), postpone (B2), refuse (B1), ceremony (B1), venue (B2), attend (B1), booking (B1), sharp (B1), gym (B1) |
| A2U3 | 12 | patient (B1), insurance (B1), symptom (B1), hurt (B1), throat (B2), cough (B2), examine (B1), prescription (B1), tablet (B1), dose (B2), rest (B1), clinic (B1) |
| A2U6 | 12 | crossing (B1), tunnel (B2), exit (B1), through (B1), pavement (B2), distance (B1), platform (B1), route (B2), port (B1), ferry (B1), hire (B1), guide (B1) |
| A2U5 | 11 | main (B1), recommend (B1), portion (B2), taste (B1), sparkling (B2), rare (B1), spicy (B1), vegetarian (B1), allergic (B1), takeaway (B1), reserve (B1) |
| A2U7 | 9 | suddenly (B1), leak (B2), switch (B1), electricity (B1), cut (B1), torch (B2), candle (B1), laugh (B1), fall (B1) |
| A2U1 | 7 | colleague (B2), badge (B2), document (B1), signature (B1), loud (B1), photocopy (B1), reception (B1) |
| B1U7 | 6 | update (B2), version (B2), explode (B2), hang (B2), pin (B2), mix (B2) |
| U7 | 6 | stomach (A2), back (A2), pain (B1), pharmacy (B1), help (A2), feel (A2) |
| B1U3 | 5 | quit (B2), employee (B2), employ (B2), project (B2), designer (B2) |
| U8 | 5 | study (A2), near (B1), far (B2), go (B1), travel (A2) |
| B1U4 | 4 | crew (B2), accommodation (B2), transfer (B2), contract (B2) |
| B1U5 | 3 | qualification (B2), certificate (B2), lecturer (B2) |
| U4 | 3 | menu (A2), bill (A2), hate (B1) |
| B1U1 | 2 | relieved (B2), impressed (B2) |
| B1U6 | 2 | sensible (B2), keen (B2) |
| U1 | 2 | welcome (B1), live (B1) |
| U5 | 2 | inside (B2), outside (B2) |
| U6 | 2 | cheap (A2), cost (A2) |
| U9 | 2 | nobody (A2), somebody (A2) |
| B1U2 | 1 | salary (B2) |
| B1U8 | 1 | regret (B2) |
| B1U9 | 1 | plot (B2) |

## The three image-only sources: two of them are one document

OCR'd on 19 December 2026 at 150 dpi with tesseract, 70 pages, 17,463 words. The file named
`English- Pri 5-6bf492a0-cf9bed64.pdf` is not a fifth-grade book: its first page reads "CIEL
MOASSER / FINAL / REVISION" and its contents page reads "General Revision on Units" and "15
Sample Tests collected from SB, AB & previous Exams". It is the El-Moasser workbook, so the
three sources are really two: this one, and the commercial Gem scan, which could not be obtained.

Compared field by field at seven-word shingles, the method `tests/plagiarism_test.py` uses:
**0 shared runs**, 65,576 app shingles against 14,292 source shingles. A first pass that joined
whole files before cutting shingles showed three shared runs and all three were an artifact of
that join, which is why the method is named here.

The limit, stated rather than left open: the originality comparison covers every source that
carries a text layer, and the one image-only source that could not be obtained was not compared.
Ahmed decided on 20 December 2026 that the edition does not matter, and no copy is being sought.

## Audio

There is no voice service. Every clip is generated locally by kokoro-onnx against the
Kokoro-82M open-weight model (kokoro-v1.0.onnx with voices-v1.0.bin). Its model card at
huggingface.co/hexgrad/Kokoro-82M states "This is an Apache-licensed model", and Apache 2.0
permits commercial use of the weights and of what they generate, with the licence and notice
kept. Nothing to buy and no third-party terms.

## Words the CEFR-J list does not carry

418 of 3,956 cards have neither a CEFR-J entry nor an Oxford band. Of those, 348 are multiword
items the list does not carry as headwords: **266 phrasal verbs**, 60 fixed expressions, and a
small tail of time adverbials and phrases. The other 70 are single words CEFR-J never included
(cashier, stairs, doorbell, wifi, adaptor, boots, socks). Multiword items are recorded as
multiword rather than treated as unknown, and the phrasal verbs already have their own basis in
the course. The rest need a band from the level's judgement with a reason, as the C2 words do.

## The tree's honest state, 20 December 2026

Three numbers, side by side, so the state is readable in one place rather than
reconstructed from commits. All three can only go down.

| number | what it counts | where it is checked |
|---|---|---|
| **81** | dialogue lines that contain a sentence their own unit already prints, which is the fault the reuse rule was written for: the learner meets the same sentence twice and the second time teaches nothing | `tests/dialogue_reuse_test.py`, against `docs/dialogue-reuse-backlog.tsv`, which may only shrink; a row whose line stops copying fails as stale. 68 of the 81 are B2 and 13 are C2. Fixing a line means re-recording its dialogue |
| **175** | dialogue lines that share a six-word run with a unit sentence without containing it: the scene continuing the card's image rather than copying the sentence | counted and printed per unit by the same check, and not failed |
| **4** | of the 45 level-scoped checks are closed after 20 December 2026: `unit_files.py`, `plagiarism_test.py`, `grammar_shape_test.py`, and the new `baseline_coverage_test.py`, which guards the baseline files themselves | `docs/check-scope-audit.md` |
| **45** | checks that read a subset of the levels rather than all of them, as audited in `docs/check-scope-audit.md`; **2 are closed** (`unit_files.py`, `plagiarism_test.py`) and **43 remain** | the audit table names each check, the pattern it uses and what it therefore misses |

The audit exists because `grammar_shape_test` read `b2u*grammar.ts` and therefore
never opened a C2 box, and 33 of the 72 C2 grammar items had a key that was their
box's own example. A check scoped to a level is a green line that has been telling
us the tree was fine.
