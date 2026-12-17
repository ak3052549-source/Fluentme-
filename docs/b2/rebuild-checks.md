# What this level would be if it were rebuilt tomorrow

Not a report on B2. A list of what now stands between a sentence and a learner, what
each of those things would have caught in the first build, and which of them came
from a review rather than from the build itself.

The rule this file exists to state: **a finding becomes a check or it becomes a
repeat.** Four reads of this level produced 235 findings in the fourth pass alone,
and the same classes came back in the second, third and fourth reads until each one
had a check. Every check below is the residue of a class that came back twice.

## The rule a suggestion has to satisfy before it is applied

**A reader's objection is about the sentence. A card is about the level. An edit has
to satisfy both, so a card is kept inside the new sentence, never by keeping the bad
sentence.**

The two readings fail in opposite directions. A reader reads for whether the line
says what it claims to say, and its fix is good at the sentence; it is blind to what
the sentence was carrying. A card is not a decoration on a line: it is the reason the
level teaches that word, and a line that drops its card while reading better has
removed a lesson. So when a finding lands on a line that holds a card, the rewrite is
not "the reader's sentence" and it is not "leave the line alone". It is the reader's
sentence with the card rebuilt inside it.

`card_context_test` is what makes this rule enforceable rather than a matter of taste:
it caught six cards orphaned by well-meant fixes in the English sixth read's second
batch alone. Six in one batch means the rule was already true and nobody had stated
it. State it here so the seventh read, and every pass after, reads it before applying
a suggestion rather than after the gate refuses the commit.

The one exception is evidence, not preference: a line whose speaker's register makes
the card wrong for that mouth stays as it is, and the exception is recorded with its
evidence (`docs/b2/voice-exceptions.tsv`, `docs/b2/review-findings.tsv`). u8
`facilitate` is the recorded case.

## The rule a false positive has to satisfy

**A false positive is a fault in the rule, and the repair belongs in the rule, unless
the sentence is better on its own terms, which is a judgement about the sentence and
not about the test.**

The first version of `speaker_gender_test` read "أن + imperfect" as a masculine
address. Unvocalized Arabic writes "you (a man) do" and "she does" identically there,
so eleven correct lines were flagged, and the first repair was to reword all eleven.
That is the card fault in reverse: content bent to fit a check, which teaches the
level to satisfy a test that still cannot read Arabic. The rule was fixed instead,
the eleven lines restored, and one real error fell out of reading for the case the
rule cannot see (D186.11, a man addressed with the feminine تحتاجيه).

The test for which side moves is the same in both rules: ask what the artifact is
for. A card is about what the level teaches, so it stays inside the new sentence. A
sentence is about what the speaker says, so it stays and the rule moves - unless the
sentence is better on its own terms, which is a judgement about the sentence.

## The rule a grammar box has to survive

**A rule is judged as a learner reads it, literally, not as its author meant it.**

A learner has only the words on the page. A rule that says as many as is "not for
ordinary approximation, only for a surprising number" is not narrow, it is false: the
ordinary equality comparison is the base sense, and a learner who believes the rule
will reject correct English. A rule that says "do not put and or because between the
two clauses" does not describe a mistake that puts because before the -ing clause.

So before a rule is accepted as covering its key, it is read once as if the reader had
never seen the box. Five rules failed that reading in one night, each of them defended
by someone who knew what the box meant.

## The rule a line rewrite has to survive

**A reader quotes the sentence it objects to. The line may carry another sentence, and
the dependent hangs off the one nobody mentioned.**

Two listening questions in one night lost their quotes because a rewrite replaced a
two-sentence line with the rewritten sentence alone: D119.3 opened with "The thanks
stay, the questions go down to two" and D166.9 closed with "and the programme does not
mention that they are disabled", and neither sentence was what the reader objected to.
`listen_quote_test` caught both, which is why it exists.

So a line is read whole before it is replaced: every sentence in it, and every quote,
question and reason elsewhere that depends on any of them.

## What a packet cannot carry

A packet is the text of a level, and four things a reader needs are not in it. Three
were added in the seventh pass; the fourth cannot be added at all.

- **Casting.** Every speaker line now carries the sex and the voice, because a stem
  that says "the man" or "the woman" is unverifiable without it, and two exam findings
  came from exactly that gap.
- **The unit's grammar box.** One line per unit, because a grammar item can only be
  judged against the structure its unit teaches, and the packet carried vocabulary
  cards only.
- **The section code on every item.** Derived from the card for a word item and from
  the box for a grammar item, and marked underived where the data records nothing.
- **The audio.** No packet carries it. A clean call on a listening item is a claim
  about the script, not about the recording, and a future pass must not read one as
  the other.

## The rule a fix has to survive in its scene

**A line is not a sentence in isolation. It is a sentence inside a scene that has
already said things.**

The card rule catches a fix that orphans a card; the two-sentence rule catches a fix
that drops a dependent. This is the third: a fix that reads better on its own and
contradicts a fact the dialogue has already established. D149.10 is the worked case -
a rewrite that removed a repeated word and then said the visit came at an
inconvenient time, when D149.5, D149.6 and D149.22 all say nothing was ever scheduled.

So before a rewritten line lands, it is read against what its own dialogue has already
stated: the objects in the room, the times, who was there, what was decided.

## The checks, by what they defend

### The word is taught, not remembered

| check | what it does | what it would have caught in the first build |
|---|---|---|
| `word_item_fresh_test` | a word item may not be its own card's example with the word blanked | 166 of 240 word items, so the exam was testing memory of the sentence. Found in the fourth read, and it is the class the third read's pattern fix predicted. |
| `pattern_target_test` | a pattern item must test a verb its own unit teaches | 80 pattern items testing verbs the unit never taught, six of them in units where the verb appeared nowhere at all |
| `card_context_test` | a card must be met in a script, the pattern box or the grammar, not only its own drill | U34 shipped with 32 of its 33 cards never spoken. In this pass it caught 13 cards about to be orphaned by well-meant sentence fixes. |
| `headword_in_dialogue_test` | a curated list of terms must be spoken in the unit's dialogue | the dialogue paraphrasing away the word the card teaches, which the third Arabic read found 22 times |
| `term_consistency_test` | a unit's technical term is one Arabic word across its cards and dialogues | the same term written two ways in one unit |
| `option_sets_test`, `pattern_pool_test` | a practice item and an exam item may not be the same question; a unit's pattern items come from its own phrases | repetition a reader would find before a learner did |

### The question can be answered only by knowing the word

| check | what it does | what it would have caught |
|---|---|---|
| `two_correct_test` | no question offers two options that are both right | the second-defensible-answer class the fourth exam read found five times |
| `listen_length_test` | a key that is visibly the longest option can be picked without the work | 84 of 120 listening keys were the longest; now 27, which is chance |
| `listening_names_test` | a listening item may only name someone the audio names | 57 items naming a person the recording never mentions |
| `markdown_markup_test` | no content string carries markdown, because nothing renders it | 45 prompts that printed `**` to the learner |
| `reason_matches_item_test`, `listen_quote_test`, `exam_quote_test` | a reason must be about its own item and must quote something its own dialogue says | every quotation left behind when a line moved: five in one batch, five in another, three in u17 |
| `exam_count_test`, `exam_shuffle_test`, `optpos_test` | thirteen items per unit, options shuffled with the key, stored indices honest | the two readers who reported key position as a fault; `optpos_test` killed it with 6,015 option sets |

### The Arabic says the same thing as the English

| check | what it does | what it would have caught |
|---|---|---|
| `example_person_test` | a word's English and Arabic examples must be the same sentence | translation drift |
| `card_line_arabic_test` | a sentence on a card and in a dialogue says one thing in Arabic | two Arabics for one English line |
| `dialogue_arabic_pairing_test` | a dialogue line whose English changed may not keep its old Arabic | the exact drift main asked to make impossible |
| `shadda_test` | a geminate lemma carries its shadda everywhere | 16 lines in the third read, 9 more in the fourth, in one class |
| `colloquial_test` | a written MSA level does not use the dialects' words for the same thing | 15 occurrences across six units, found twice by two readers |
| `speaker_gender_test` | the Arabic must agree with the voice that says the line | 10 lines where a male speaker carried feminine forms. No English reader could see it and no Arabic reader could either: one needed the casting, the other the prompt. |
| `num_test`, `times_rule_test`, `possessive_rule_test` | the numbers, the clock and the apostrophe follow rules, not sentences to avoid | the classes those rules exist for |

### The recording is what the data says it is

| check | what it does | what it would have caught |
|---|---|---|
| `audio_inputs_test` | every unit's audio was made from the cards and scripts it still has | stale audio after a content change, and the sentence-slot run that silently dropped a unit's word clips |
| `dialogue_cache_test`, `transcript_cache_test`, `resume_test`, `ledger_test` | a rewritten line is recorded again, a transcript is judged only against what it heard, a resumed run keeps only clips made from today's inputs | the whole class of audio that sounds right and says the old sentence |
| `dialogue_parity_test`, `audio_voice_test`, `dialogue_cast_test` | one voice per line, no speaker answering herself, every clip on disk | casting faults that only the audio reveals |
| `word_audio_test`, `audio_key_spoken_test`, `stress_gate_test` | every word can be played, the key hears what the voice hears | a word with no clip, a key that disagrees with the recording |

### The level is the level it says it is

| check | what it does | what it would have caught |
|---|---|---|
| `unit_levels_test` | every unit's level accounting, produced from the Oxford lists instead of typed | forty unit reports said "no A2/A1" and 37 were wrong: 128 cards are A1 or A2. A number no check produces is a claim. |
| `unit_identity_test`, `spine_accounting_test`, `appendix_test` | each unit's identity, the spine's accounting, the nine book chapters taught once | units that pass every count and are not the unit they claim to be |
| `plagiarism_test`, `placement_overlap_test`, `placement_key_test` | nothing traceable to one source, nothing studyable from the app, no pattern in the key | the two ways a level can be perfect and still wrong |
| the forty `b2uNN_pilot_test` | each unit's exact content, Arabic layer and checked recording set | any change that moves a line without moving its draft |

## What no check covers, and should not pretend to

- **Whether a sentence is any good.** The 89 sense lines that were witticisms rather
  than definitions were found by reading, and the fix was writing. No check here
  would have caught them, and the one that comes closest (`bank_test`) only catches
  a gloss that is about a different word.
- **Whether a reading of the English is the right one.** Four readers disagreed with
  each other and with me; two of the fourth read's findings were arguable and both
  went the reader's way after I read the sentence myself.
- **Whether a card belongs at this level.** 128 cards are A1 or A2 and 220 are C1.
  Both are decisions about what the level is, not faults, and both are the owner's.

## What a rebuild would do differently, in order

1. Write the list from the sources, and let the list print the level accounting.
   `unit_levels_test` from the first day would have saved forty wrong report lines.
2. Write the checks for the shape of an item before writing 520 items: fresh
   sentences, a key that is not the longest, a reason that quotes its own dialogue,
   no two right answers.
3. Record from data that a check has already read. Every audio fault this pass came
   from a sentence moving after its clip was made.
4. Keep the report sweep. `scripts/sweep_report.py` found six findings nobody had
   applied; it is crude, it is noisy, and it costs a second.

The honest summary: the level is not perfect because it was written carefully. It is
close because it was read four times and every class that came back got a check.
A2 and B1 are cheaper now for exactly that reason, and only for that reason.
