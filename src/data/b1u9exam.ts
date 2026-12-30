// The 13-item unit exam for B1 U9 (ما قاله لي أحد): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. No new audio: the listening items point at D93, D94
// and D95 by their place in the unit.
//
// Every sentence here is new. exam_reuse compares an exam item against the unit's
// cards, its grammar exercises, its pattern box and its dialogue lines, and a
// first draft of this paper failed on four items because it reused them - the two
// pattern keys were the box's own lines, one grammar option shared a five-word run
// with a box line, and a listening option quoted the clip. So the pattern items
// carry the box's frame over a new situation, the listening options paraphrase
// what the clip says, and the grammar sentences use material the unit does not
// print.
//
// Grammar: B1G17 (reported statements) twice, once for said and once for told,
// and B1G18 (reported questions) once. Patterns: B1U9-P2 (told + that) and
// B1U9-P6 (asked + question word), two different targets.
export const B1U9_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U9-1 declare",
        "prompt": "The company ___ in writing that no jobs would be lost, and then closed two departments.",
        "options": [
            "interrupted",
            "excused",
            "declared",
            "enquired"
        ],
        "answer": 2,
        "why": "To declare is to say something firmly and openly. To interrupt is to cut in, to excuse is to forgive or to give a reason, and to enquire is to ask."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U9-5 apology",
        "prompt": "The letter was an ___ for the delay, and it arrived a week after the parcel.",
        "options": [
            "apology",
            "enquiry",
            "excuse",
            "opinion"
        ],
        "answer": 0,
        "why": "An apology says sorry for something done. An enquiry asks for information, an excuse is a reason given to avoid blame, and an opinion is what you think."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U9-14 conclusion",
        "prompt": "After three meetings they reached the same ___, and nobody argued with it.",
        "options": [
            "connection",
            "conclusion",
            "headline",
            "channel"
        ],
        "answer": 1,
        "why": "A conclusion is what you decide after thinking it through. A connection is a link, a headline is the line above a news story, and a channel is a television station."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U9-28 episode",
        "prompt": "The third ___ of the series ends with the interview nobody wanted to give.",
        "options": [
            "episode",
            "channel",
            "headline",
            "connection"
        ],
        "answer": 0,
        "why": "An episode is one part of a series. A channel is a television station, a headline is the line above a news story, and a connection is a link between things."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U9-27 headline",
        "prompt": "The ___ above the story said the shop was closing, and half the street believed it.",
        "options": [
            "conclusion",
            "channel",
            "headline",
            "episode"
        ],
        "answer": 2,
        "why": "A headline is the line printed above a news story. A conclusion is what you decide at the end, a channel is a station, and an episode is one part of a series."
    },
    {
        "kind": "grammar",
        "pointId": "B1G17",
        "en": true,
        "covers": "B1G17 reported statements: said and told, one step back",
        "prompt": "Which sentence is correct?",
        "options": [
            "He told me that the office has moved to the third floor.",
            "He told me that the office had moved to the third floor.",
            "He told me that the office have moved to the third floor.",
            "He told me that the office had move to the third floor."
        ],
        "answer": 1,
        "why": "Reported speech moves the verb one step back, so the past perfect stands for the earlier event: had moved. Has reaches the present, have does not agree with the office, and had takes the past participle, not the base verb."
    },
    {
        "kind": "grammar",
        "pointId": "B1G17",
        "en": true,
        "covers": "B1G17 reported statements: said and told, one step back",
        "prompt": "Which sentence is correct?",
        "options": [
            "She said she would send the file on Monday.",
            "She said she will send the file on Monday.",
            "She said she would sent the file on Monday.",
            "She said she would sending the file on Monday."
        ],
        "answer": 0,
        "why": "A promise reported later takes would, which is will moved one step back. Will belongs to the original words, and would takes the base verb, so sent and sending are both wrong after it."
    },
    {
        "kind": "grammar",
        "pointId": "B1G18",
        "en": true,
        "covers": "B1G18 reported questions: asked, if and statement order",
        "prompt": "Which sentence is correct?",
        "options": [
            "She asked me when did the next train leave.",
            "She asked me when the next train left.",
            "She asked me when the next train did left.",
            "She asked me when left the next train."
        ],
        "answer": 1,
        "why": "A reported question keeps the question word and then the subject before the verb: when the next train left. Did belongs to the direct question, and the last option inverts the subject and the verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U9-P2 told + that + the person told",
        "target": "told",
        "prompt": "حين تذكر الشخص الذي قيل له الكلام",
        "promptAr": "ماذا تقول؟",
        "options": [
            "He told me that the meeting had moved to Thursday.",
            "He said me that the meeting had moved to Thursday.",
            "He told to me that the meeting had moved to Thursday.",
            "He told that the meeting had moved me to Thursday."
        ],
        "answer": 0,
        "why": "Told takes the person straight after it with no to: told me. Said cannot take a person without to, and the last option puts the person in the wrong place."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U9-P6 asked + question word",
        "target": "asked",
        "prompt": "حين تنقل سؤالًا فيه أداة استفهام",
        "promptAr": "ماذا تقول؟",
        "options": [
            "She asked me where the keys were kept.",
            "She asked me where were the keys kept.",
            "She asked me that where the keys were kept.",
            "She asked to me where the keys were kept."
        ],
        "answer": 0,
        "why": "A reported question with a question word keeps the word and then the subject before the verb: where the keys were kept. The verb is not inverted, that has no place before where, and asked does not take to."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D93, line 11 (he declared that we would close at seven from Sunday)",
        "prompt": "In Listening 1, what did the manager declare?",
        "options": [
            "That closing time would move to seven from Sunday.",
            "That the building had been sold to a new owner.",
            "That the last part of the series was the best.",
            "That the story in the episode was very thin."
        ],
        "answer": 0,
        "why": "\"He declared that we would close at seven from Sunday.\" The building being sold is what the podcast said, not the manager, and the series and its story belong to the other two conversations."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D94, line 4 (he declared that the damp came from our side)",
        "prompt": "In Listening 2, where did the neighbour say the damp came from?",
        "options": [
            "From the roof above the flat.",
            "From the speaker's side of the wall.",
            "From the street outside the building.",
            "From the neighbour's own side of the wall."
        ],
        "answer": 1,
        "why": "He said the damp came from our side, and the speaker then agrees it is their side. His own side is the opposite of what he said, and the roof and the street are not mentioned."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D95, line 7 (two samples, one upstream and one downstream)",
        "prompt": "In Listening 3, how did they show the factory was the cause?",
        "options": [
            "With a photograph of the factory.",
            "With the owner's written statement.",
            "With two samples taken from the river.",
            "With the rainfall figures for June."
        ],
        "answer": 2,
        "why": "Two samples, one upstream and one downstream, were the proof. The owner refused to speak, so there is no statement, and neither a photograph nor rainfall is mentioned."
    }
];
