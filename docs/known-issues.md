# Noticed, not fixed

A running list of what a review pass saw and did not change, with the reason and
the size of the job. Fixed faults are not kept here; git has them.

## Open

1. **`npx tsc --noEmit` reports four errors that predate the B1 work.**
   `src/Learn.tsx:508` reads `.total` on the offline-audio cache object, and
   `src/progress.ts:55,66` assign `Progress | null` to `Progress`. The app still
   builds and ships because vite does not typecheck. Not fixed here because the
   Learn.tsx one needs a decision about what that screen shows while the cache is
   half built, which is a design question rather than a typo.

2. **`tests/check_word_clips.py` does not know the current word list.**
   It takes a CSV manifest and a clip directory, and its manifest predates the
   current data: it reports the 36 B1 clips as "extra" and never click-checks
   them. Those 36 were checked by hand instead (0 clicks, first and last sample
   near zero). Fixing it means pointing it at the app's own bank, the same change
   the returning and listen tests already needed.

3. **`tests/walk_words.py` counts 957 controls on the shelf against 747 rows in
   the data.** Not fixed: it counts the picture shelf differently from the silent
   shelf, and deciding which number is right is a UI question, not a data one.

4. **`tests/manifest_words.py` lists `U2-19 how old` under U2 as a phrase row.**
   Not fixed: it may be a phrase that belongs in the bank or a row that should be
   dropped, and only the A1 U2 content decision settles it.

5. **The grammar order is not yet checked against the Cambridge English Grammar
   Profile.** The ten-unit order stands on the Cambridge B1 syllabus and on the
   photographed present-perfect pages, but the Profile itself is an interactive
   database, and the only ways to read it here are its own interface or a
   third-party mirror. Not done from a secondary source on purpose: a level
   claim taken from a blog is worse than no claim. Its own job.

## Fixed during a review pass, for the record

- **A2 U8 named a returning word its texts never say** (`T22-22 start`, not in
  D66–D68). It shipped in a level that had already been passed. Swapped for a
  word the texts do say, and the returning test now walks every unit instead of
  A2U1–A2U7.
- **The marathon's level tabs named A2 twice**, so B1 was unreachable by name.
- **The returning block's heading said "كلمات من A1"** for every unit, though a
  B1 unit's list draws on A1 and A2. It now names the levels the list uses.
- **`tests/listen_test.py` found dialogue files from a hand-written list**, so it
  had never checked B1's three texts. It now finds them.
- **Fifteen timing sidecars carried three different speaker vocabularies**
  (`01`…, `Charon`/`Leda`, `A`/`D`/`R`). Normalised to the app's own `A`/`B`, and
  the marathon reads speakers from the dialogue data regardless of the sidecar.
