// The 13-item unit exam for B1 U8 (الخطط والاحتمالات): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. No new audio: the listening items point at D90, D91 and
// D92 by their place in the unit.
//
// Grammar: B1G15 (second conditional), B1G16 (past perfect) and B1G21 (was going
// to). Patterns: B1U8-P1 (If + past simple, would + verb) and B1U8-P8 (whether
// ... or not), two different targets.
export const B1U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U8-1 ambition",
        "prompt": "Her ___ is to run her own company before she is thirty.",
        "options": [
            "purpose",
            "ambition",
            "pleasure",
            "choice"
        ],
        "answer": 1,
        "why": "An ambition is something you want to achieve. A purpose is the reason for doing one thing, pleasure is enjoyment, and a choice is what you pick."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U8-5 effort",
        "prompt": "He made a real ___ to finish the report on time.",
        "options": [
            "effort",
            "lack",
            "regret",
            "blame"
        ],
        "answer": 0,
        "why": "To make an effort is to try hard. A lack is something missing, regret is being sorry about the past, and blame is saying who is at fault."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U8-16 remain",
        "prompt": "Only two tickets ___ for Friday, so buy yours today.",
        "options": [
            "attract",
            "suffer",
            "remain",
            "judge"
        ],
        "answer": 2,
        "why": "Remain is to be left over, which is what two tickets are. Attract is to pull people towards something, suffer is to feel pain, and judge is to form an opinion."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U8-19 edge",
        "prompt": "Do not stand too near the ___ of the path; the drop is steep.",
        "options": [
            "sight",
            "truth",
            "talent",
            "edge"
        ],
        "answer": 3,
        "why": "The edge is the outer line of something, which is where a drop begins. Sight is what you can see, truth is what is true, and talent is a natural ability."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U8-33 talent",
        "prompt": "She plays the piano beautifully. She has real ___.",
        "options": [
            "mystery",
            "talent",
            "trick",
            "limit"
        ],
        "answer": 1,
        "why": "Talent is a natural ability, which is what playing beautifully shows. A mystery is something unexplained, a trick is a clever act, and a limit is the point where something stops."
    },
    {
        "kind": "grammar",
        "pointId": "B1G15",
        "en": true,
        "covers": "B1G15 the second conditional",
        "prompt": "Which sentence is correct?",
        "options": [
            "If I would have a bigger flat, I would get a dog.",
            "If I have a bigger flat, I would get a dog.",
            "If I had a bigger flat, I would get a dog.",
            "If I had a bigger flat, I will get a dog."
        ],
        "answer": 2,
        "why": "The second conditional puts the past in the if-clause and would in the other: if I had, I would learn. Would cannot go after if, the present cannot pair with would, and will cannot follow a past if-clause."
    },
    {
        "kind": "grammar",
        "pointId": "B1G16",
        "en": true,
        "covers": "B1G16 the past perfect",
        "prompt": "Which sentence is correct?",
        "options": [
            "The film had started before we found our seats.",
            "The film has started before we found our seats.",
            "The film had leave before we found our seats.",
            "The film had leaving before we found our seats."
        ],
        "answer": 0,
        "why": "The earlier of two past events takes had plus the past participle: had started. Has reaches the present, and the last two use the base verb and the -ing form after had."
    },
    {
        "kind": "grammar",
        "pointId": "B1G21",
        "en": true,
        "covers": "B1G21 was going to",
        "prompt": "Which sentence is correct?",
        "options": [
            "They was going to move house, but the sale fell through.",
            "They were going to moving house, but the sale fell through.",
            "They were going move house, but the sale fell through.",
            "They were going to move house, but the sale fell through."
        ],
        "answer": 3,
        "why": "Was going to is the past plan that did not happen: were for we, then going to, then the base verb. The first uses was for a plural subject, the second puts the -ing form after to, and the third drops the to."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U8-P1 If + past simple, would + verb",
        "target": "would",
        "prompt": "You are imagining a different office. What do you say?",
        "options": [
            "If I had a bigger office, I would be happier.",
            "If I had a bigger office, I will be happier.",
            "If I would have a bigger office, I would be happier.",
            "If I have a bigger office, I would be happier."
        ],
        "answer": 0,
        "why": "The imagined present takes the past in the if-clause and would in the other half. The second uses will, the third puts would after if, and the fourth uses the present with would."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U8-P8 Whether ... or not",
        "target": "whether",
        "prompt": "You do not know if the shop is open, and it does not change your plan. What do you say?",
        "options": [
            "Whether the shop is open or not, I am going.",
            "If the shop is open or not, I am going.",
            "Whether the shop is open, I am going or not.",
            "Whether or the shop is open not, I am going."
        ],
        "answer": 0,
        "why": "Whether introduces the two cases and or not closes them. If cannot carry or not, and the last two break the order of the frame."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D90, line 4 (they wanted more experience)",
        "prompt": "In Listening 1, why did the company not take the speaker?",
        "options": [
            "The pay was too high.",
            "They wanted more experience.",
            "The office moved abroad.",
            "The contract was signed late."
        ],
        "answer": 1,
        "why": "\"The contract had changed. They wanted someone with more experience.\" The contract is what changed, not what was signed late, and nothing is said about pay or the office moving."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D91, line 4 (I lacked the confidence)",
        "prompt": "In Listening 2, why did the speaker not enter the competition?",
        "options": [
            "The date changed.",
            "The teacher refused.",
            "They lacked confidence.",
            "The rules were unfair."
        ],
        "answer": 2,
        "why": "\"I did not. I lacked the confidence.\" The teacher is the one who named the lack of confidence as the only obstacle, so the teacher did not refuse."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D92, line 5 (the path to the door was blocked)",
        "prompt": "In Listening 3, why could customers not reach the shop?",
        "options": [
            "The stock arrived three months late.",
            "The way in was blocked.",
            "The shop had no staff.",
            "The door was locked."
        ],
        "answer": 1,
        "why": "\"They could not. The path to the door was blocked.\" The road closing is when the trouble started, and the stock had been ordered for three months rather than missing."
    }
];
