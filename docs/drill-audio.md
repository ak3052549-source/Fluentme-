# Drill audio

One track per A1 unit, `public/drill/U1.mp3` … `U9.mp3`, played straight through.

## What plays, in order, per entry

| step | sound | gap after |
| --- | --- | --- |
| 1 | the word, from the existing word clip (`public/wordaudio/<id>-natural.mp3`) | 0.35 s |
| 2 | the Arabic gloss (`<unit>-<n>-gloss.mp3`) | 0.35 s |
| 3 | the example sentence (`<unit>-<n>-sentence.mp3`) | 2 s |
| 4 | the same sentence again | 2 s |

The track ends on the repeated sentence, with no trailing gap.

## Voices

| part | voice | why |
| --- | --- | --- |
| English word | Charon | the same voice as all 731 word clips, so a word tapped on the word screen and the same word in the drill are one person |
| English sentence | Charon | stays with the word: the entry is one voice speaking English |
| Arabic gloss | Orus | a voice used nowhere else in the app, so the ear separates the two languages instantly |

This map was set on 14 Dec 2026, when the drills were recorded. Before that no drill
audio existed, and nothing in the repo recorded a voice choice; the scripts said only
"the English voice" and "the second voice". It is written down here so the next person
reads it instead of asking.

## How the clips were made, and what that costs us

- Sentences were recorded as nine takes, one per unit, and split on silence. The takes
  produced exactly the number of segments each script has, so the split was unambiguous.
- Glosses were first split the same way and it failed: Arabic glosses are one or two
  words, so the pause between items is no longer than the pauses inside them and three
  clips came out carrying the previous item as well. Counts still matched, which is how
  that fault hides. All 186 glosses were re-recorded one at a time.
- Nobody has transcribed all 372 clips. The glosses are individually recorded, so there
  is no boundary to get wrong; the sentences were split from takes whose gap structure
  was unambiguous and whose counts were exact.

## Assembly

Built by trimming leading and trailing silence from every clip (0.05 s pad kept), then
concatenating with silence files at the two gap lengths. Word clips carry up to 0.64 s of
leading silence (U1-4) and the gloss and sentence clips about 0.03 s, so without trimming
the rhythm was uneven. Arithmetic is checked: computed length against the measured mp3
must close within 10 ms, and it closes to under 2 ms on all nine tracks.

Per-entry start times live in `public/drill/manifest.json` and `src/data/drill.ts`; a test
keeps the two in step.
