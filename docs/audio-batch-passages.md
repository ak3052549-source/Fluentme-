# Listening passages for the level exams

Purpose-written passages, 3-4 sentences each, two questions per passage, as
Ahmed specified. The text lives in the level's exam data file
(`src/data/a1levelexam.ts` for A1). This file is what the audio batch reads.

Each clip goes into `src/assets/listen/<id>.mp3` with its timing JSON beside it,
through the same Kokoro pipeline as the dialogues (English, en-us, voices from
the cast). Generated once, here, never twice.

## A1 (5 passages)

The Arabic beside A1P1 to A1P4 says المتحدثة and uses مريضة / متعبة, so those four
need a woman's voice. A1P5 is Tom, so it needs a man's. The voice must agree with
the Arabic the learner is reading next to the clip.

| id | voice | text |
| --- | --- | --- |
| A1P1 | woman | Hello. My name is Hana. I am from Egypt, and I live in a small flat with my sister. She is a teacher. |
| A1P2 | woman | Every morning I eat bread and cheese, and I drink tea. I do not drink coffee. My brother drinks coffee, but he does not eat breakfast. |
| A1P3 | woman | I want a blue shirt. The shop has red and white shirts, but no blue ones. The red shirt is small, so I buy the white shirt. |
| A1P4 | woman | Yesterday I was sick. My head hurt and I was very tired. I went to the doctor and he gave me medicine. |
| A1P5 | man | Tom goes to work by bus. The bus takes thirty minutes. Today the bus was late, so he took a taxi. |

## A2 (5 passages)

Not written yet. Same shape and the same rule about the voice matching the Arabic.

## B1 (5 passages)

Not written yet.
