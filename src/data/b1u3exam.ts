// The 13-item unit exam for B1 U3 (العمل والفلوس): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. The shape the build requires of every unit paper, and
// no new audio: each listening item points at one of the unit's three texts by
// its place in the unit, D75, D76 and D77.
//
// The unit has one grammar row (B1G36, articles and generic plurals), so its
// three grammar items are three different article rules rather than three rows.
// The gerund and infinitive work of the unit is examined through its patterns.
//
// Patterns: B1U3-P1 (I enjoy + -ing) and B1U3-P9 (I cannot afford to + base
// verb). Two different complements, -ing against to, because a unit's two
// pattern items must not test the same thing.
export const B1U3_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U3-10 afford",
        "prompt": "The course costs two thousand pounds, and I cannot ___ it this year.",
        "options": [
            "afford",
            "expect",
            "manage",
            "agree"
        ],
        "answer": 0,
        "why": "You afford what your money can pay for, which is why the price is the reason. Expect is to think it will happen, manage is to succeed at it, and agree is to say yes."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U3-16 skill",
        "prompt": "Writing is her best ___, so she writes every report herself.",
        "options": [
            "training",
            "skill",
            "value",
            "tax"
        ],
        "answer": 1,
        "why": "A skill is something you can do well. Training is what taught it to you, value is what something is worth, and tax is money paid to the state."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U3-29 market",
        "prompt": "The ___ here is good, so the shop sells a lot in summer.",
        "options": [
            "account",
            "rent",
            "market",
            "coin"
        ],
        "answer": 2,
        "why": "The market is the trade in a place or a kind of goods, which is why a good one means selling. An account is where money is kept, rent is what you pay for a place, and a coin is one piece of money."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U3-13 employee",
        "prompt": "The company employs forty people, and she is the newest ___.",
        "options": [
            "engineer",
            "profession",
            "employer",
            "employee"
        ],
        "answer": 3,
        "why": "An employee is one of the people the company employs. An employer is the company itself, a profession is a kind of work, and an engineer is one job rather than the relationship."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U3-32 company",
        "prompt": "She works for a small ___ that builds bridges and roads.",
        "options": [
            "trade",
            "company",
            "account",
            "skill"
        ],
        "answer": 1,
        "why": "A company is the business that employs people and builds things. Trade is the buying and selling, an account is where money is kept, and a skill is something a person can do."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G36 a or an by the sound",
        "prompt": "Which sentence is correct?",
        "options": [
            "She is an experienced designer at the company.",
            "She is a experienced designer at the company.",
            "She is the experienced designer at company.",
            "She is experienced designer at the company."
        ],
        "answer": 0,
        "why": "Experienced begins with a vowel sound, so the article is an. Before a consonant sound the article is a, the points at one already known, and the last drops the article altogether."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G36 a or an before a silent h",
        "prompt": "Which sentence is correct?",
        "options": [
            "It took a hour to reach the market by bus.",
            "It took the hours to reach the market by bus.",
            "It took an hour to reach the market by bus.",
            "It took the hour to reach the market by bus."
        ],
        "answer": 2,
        "why": "Hour begins with a vowel sound because the h is silent, so the article is an and the noun stays singular. Before a consonant sound the article is a, the points at one already known, and the last keeps an but puts a plural noun after it."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G36 the with an ordinal",
        "prompt": "Which sentence is correct?",
        "options": [
            "She was a first journalist to write about the trade.",
            "She was the first journalist to write about the trade.",
            "She was an first journalist to write about the trade.",
            "She was first journalist to write about the trade."
        ],
        "answer": 1,
        "why": "An ordinal picks out one of a series, so it takes the. The articles a and an introduce something new, and the last drops the article altogether."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U3-P1 I enjoy + -ing",
        "target": "enjoy",
        "prompt": "Designing things makes you happy, and you do it in your free time. What do you say?",
        "options": [
            "I enjoy designing.",
            "I enjoy to design.",
            "I enjoy design.",
            "I enjoy to designing."
        ],
        "answer": 0,
        "why": "Enjoy takes the -ing form. The second uses the to form that belongs to want, the third drops the ending altogether, and the fourth mixes the two forms."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U3-P9 I cannot afford to + base verb",
        "target": "afford",
        "prompt": "The flats here cost more than your salary can pay. What do you say?",
        "options": [
            "I cannot afford renting a flat here.",
            "I cannot afford rent a flat here.",
            "I cannot afford to rent a flat here.",
            "I cannot afford to renting a flat here."
        ],
        "answer": 2,
        "why": "Afford takes to plus the base verb. The first uses the -ing form that belongs to enjoy, the second drops the to, and the fourth puts both endings on the verb."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D75, line 2 (I quit my old job)",
        "prompt": "In Listening 1, what did the speaker do about the old job?",
        "options": [
            "Left it because the hours were long.",
            "Kept it and worked longer hours.",
            "Lost it when the company closed.",
            "Moved to a bigger company."
        ],
        "answer": 0,
        "why": "\"I quit my old job. The hours were too long.\" Nothing in the text says the company closed or that the speaker stayed."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D76, line 8 (I keep advertising online)",
        "prompt": "In Listening 2, how does the shopkeeper advertise?",
        "options": [
            "In a newspaper.",
            "Online.",
            "On the radio.",
            "By word of mouth."
        ],
        "answer": 1,
        "why": "\"I keep advertising online. It costs very little.\" The journalist is mentioned separately, as a person who wrote about the shop, and nothing in the text mentions a radio or word of mouth."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D77, line 6 (I disliked working nights)",
        "prompt": "In Listening 3, why did the applicant leave the old paper?",
        "options": [
            "The pay was low.",
            "The paper closed.",
            "Because of the night work.",
            "Because the office moved."
        ],
        "answer": 2,
        "why": "\"I disliked working nights, so I quit.\" Pay is not given as the reason, and nothing in the text says the paper closed or that the office moved."
    }
];
