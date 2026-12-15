# B2 audio: the phoneme table

Twenty words, seven of them heteronyms whose noun and verb are different words to
a learner. Voice `af_heart`, Kokoro 82M, transcribed back with faster-whisper `small.en`.

| word | pos | CMUdict entry | phonemes used | transcript of the carrier | s | stress |
|---|---|---|---|---|---|---|
| record | noun | `R EH1 K ER0 D` | `ɹˈɛkɚd` | The word is record. | 0.77 | ok |
| record | verb | `R AH0 K AO1 R D` | `ɹᵻkˈɔːɹd` | The word is record. | 0.87 | ok |
| present | noun | `P R EH1 Z AH0 N T` | `pɹˈɛzənt` | The word is present. | 0.79 | ok |
| present | verb | `P R IY0 Z EH1 N T` | `pɹɪzˈɛnt` | The word is present. | 0.83 | ok |
| conduct | noun | `K AA1 N D AH0 K T` | `kˈɑːndʌkt` | The word is conduct. | 0.81 | ok |
| conduct | verb | `K AA0 N D AH1 K T` | `kəndˈʌkt` | The word is conduct. | 0.77 | ok |
| object | noun | `AA1 B JH EH0 K T` | `ˈɑːbdʒɛkt` | The word is object. | 0.87 | ok |
| object | verb | `AH0 B JH EH1 K T` | `ɑːbdʒˈɛkt` | The word is object. | 0.85 | ok |
| project | noun | `P R AA1 JH EH0 K T` | `pɹˈɑːdʒɛkt` | The word is project. | 0.85 | ok |
| project | verb | `P R AH0 JH EH1 K T` | `pɹədʒˈɛkt` | The word is project. | 0.85 | ok |
| permit | noun | `P ER1 M IH2 T` | `pˈɜːmɪt` | The word is permit. | 0.77 | ok |
| permit | verb | `P ER0 M IH1 T` | `pɚmˈɪt` | The word is permit. | 0.75 | ok |
| contract | noun | `K AA1 N T R AE2 K T` | `kˈɑːntɹækt` | The word is contract. | 0.83 | ok |
| contract | verb | `K AH0 N T R AE1 K T` | `kəntɹˈækt` | The word is contract. | 0.81 | ok |
| clarify | verb | `K L EH1 R AH0 F AY2` | `klˈæɹᵻfˌaɪ` | The word is clarify. | 0.92 | ok |
| thorough | adjective | `TH ER1 OW0` | `θˈʌɹoʊ` | The word is thorough. | 0.81 | ok |
| subtle | adjective | `S AH1 T AH0 L` | `sˈʌɾəl` | The word is subtle. | 0.79 | ok |
| accurate | adjective | `AE1 K Y ER0 AH0 T` | `ˈækjʊɹət` | The word is accurate. | 0.90 | ok |
| stubborn | adjective | `S T AH1 B ER0 N` | `stˈʌbɚn` | The word is stubborn. | 0.87 | ok |
| ordinary | adjective | `AO1 R D AH0 N EH2 R IY0` | `ˈɔːɹdɪnˌɛɹi` | The word is ordinary. | 0.87 | ok |

## How the phonemes are chosen

1. The card carries a part of speech. CMUdict is read for that word, and the entry whose
   primary stress sits on the first syllable is the noun or adjective while the one on the
   second is the verb. A word missing from the dictionary fails the build by name.
2. The phonemes are not converted from ARPAbet by hand. The model's own phonemizer is given
   a phrase that forces the part of speech - "a record" against "to record" - and the word's
   phonemes are taken from that. This matters: espeak writes the stress mark immediately
   before the vowel (`ɹˈɛkɚd`), not before the syllable onset, and uses `ᵻ`, `ɚ` and `ɾ`.
   A hand-made conversion put the mark in the wrong place and four of twenty clips came
   back unintelligible.
3. The stress position the model produced is compared with the dictionary's. Twenty of twenty
   agree.
4. Every clip is generated inside the carrier "The word is X." and transcribed. All twenty
   read back correctly with small.en; base.en heard "clarify" as "clarifying", which is why
   the verifier uses small.en and not the smaller model.

## Phrasal verbs

The carrier cannot force a part of speech for a phrasal verb: "a pull out" is a different
sense. So the phrase "to pull out" is phonemised whole and the leading `to` is dropped, which
leaves the two-stress pattern the model itself gives verb plus particle (`tə pˈʊl ˈaʊt`).
Proven on five: pull out, check in, take off, look after, give up. All five read back
correctly inside the carrier; "check in" comes back hyphenated and the comparison ignores that.
