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

A2P1, A2P3 and A2P5 need a woman's voice (the Arabic says المتحدثة); A2P2 and A2P4
a man's.

| id | voice | text |
| --- | --- | --- |
| A2P1 | woman | Good evening. I have a reservation for two nights. My room is on the third floor, and the lift is not working, so I take the stairs. |
| A2P2 | man | I tried the boots in a medium, but they were too tight. The assistant brought a large, and those fit well. I paid at the counter and kept the receipt. |
| A2P3 | woman | I have had a sore throat since Monday and a headache every evening. The nurse took my temperature, and the doctor said I should rest and drink water. |
| A2P4 | man | We ordered a starter and a main dish, but the portions were small, so we asked for the dessert menu. The waiter recommended the chocolate cake. |
| A2P5 | woman | I was walking to work when it started to rain. The traffic was heavy, so I took the bus through the tunnel instead of walking across the bridge. |

## B1 (5 passages)

B1P1, B1P3 and B1P5 need a woman's voice; B1P2 and B1P4 a man's.

| id | voice | text |
| --- | --- | --- |
| B1P1 | woman | My flight was delayed by three hours because of fog. I missed my connection, and the airline put me in a hotel near the airport. I have never been so relieved to see a bed. |
| B1P2 | man | I used to cycle to work every day, but since we moved I take the bus. It is more crowded, though it is quicker in the rain. I still miss the exercise. |
| B1P3 | woman | I have been revising for the exam since Monday. I concentrate better in the morning, so I get up at six. My grade depends on this paper. |
| B1P4 | man | This laptop was made in Taiwan and the battery was replaced last year. The software updates itself, but the keyboard has never worked well. |
| B1P5 | woman | If I had taken the job in Cairo, I would have moved last spring. I regret saying no, but I did not want to leave my family. |
