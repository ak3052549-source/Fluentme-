// The 13-item unit exam for B2U20: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U20_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The council ___ the new speed limit on its website this morning.",
        "options": [
            "announced",
            "manipulated",
            "suppressed",
            "discredited"
        ],
        "answer": 0,
        "why": "To announce is to say something officially and in public, and a council doing it on its website is that."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ to the police was read out in court.",
        "options": [
            "clip",
            "witness",
            "statement",
            "outbreak"
        ],
        "answer": 2,
        "why": "A statement is what a person or an office says on the record."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The chart is ___: the line starts at ninety, not at zero.",
        "options": [
            "temporary",
            "misleading",
            "doubtful",
            "immediate"
        ],
        "answer": 1,
        "why": "Misleading means the claim makes you believe something untrue, even when every word is true."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The paper tried to ___ the researcher rather than answer her data.",
        "options": [
            "announced",
            "published",
            "lit up"
        ,
            "discredited"],
        "answer": 3,
        "why": "To discredit is to make people stop believing a person or a claim; the paper went after the researcher instead of the data."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The photograph ___ to have been taken years before the flood.",
        "options": [
            "came out",
            "popped up",
            "turned out",
            "lit up"
        ],
        "answer": 2,
        "why": "To turn out is to be discovered to be, in the end, and the photograph was older than anyone thought."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The paper had to print a ___ the next day, and it undid the front page.",
        "options": [
            "correction",
            "statement",
            "allegation",
            "breakthrough"
        ],
        "answer": 0,
        "why": "A correction is the note that says what was got wrong."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence reports what people say without naming who said it?",
        "options": [
            "It reports that the figure came from a single survey.",
            "It is reporting that the figure came from a single survey.",
            "It reported that the figure is coming from a single survey."
        ,
            "It is reported that the figure came from a single survey."],
        "answer": 3,
        "why": "The impersonal passive is it is + past participle + that."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“It is believed that the video shows this street.” Who believes it?",
        "options": [
            "The video, named in the report.",
            "People in general, unnamed.",
            "The street, named by the speaker.",
            "The speaker only, and nobody else."
        ],
        "answer": 1,
        "why": "The construction leaves the believer unnamed on purpose."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The error became known when the second edition appeared. Which sentence says this?",
        "options": [
            "The error came out in the second edition.",
            "They came out the truth three weeks later.",
            "The truth came out of three weeks later.",
            "The truth came out to three weeks later."
        ],
        "answer": 0,
        "why": "Come out takes no object when a fact becomes known: the fact is the subject.",
        "target": "come out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The photograph proved to be older than the caption claimed. Which sentence says this?",
        "options": [
            "The video turned out be from another city.",
            "The video turned out being from another city.",
            "The photograph turned out to be from last year.",
            "The video turned out from another city to be."
        ],
        "answer": 2,
        "why": "Turn out takes to and the infinitive: turn out to be.",
        "target": "turn out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the woman refuse the word thousands?",
        "options": [
            "The ministry refuses to comment on any number at all today.",
            "The reporter counted four hundred at the gate and she trusts him.",
            "The crowd was smaller than forty when she arrived at the gate.",
            "The editor has banned the word from the paper for a month now."
        ],
        "answer": 1,
        "why": "The headline says thousands, and the story says four hundred. Then she says four hundred and says who counted.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, how does the woman who checked the footage know it is not from here?",
        "options": [
            "The account has no name on it and was created only this week.",
            "The caption under the video says it was filmed in another city.",
            "A witness recognised the street and the shop behind the crowd."
        ,
            "The shadows are two hours out and the ground is dry after rain."],
        "answer": 3,
        "why": "\"The shadow is wrong by two hours, which means another city.\" and \"It rained here that day. In the clip the ground is dry.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why does the woman say \"officially\" is not a correction?",
        "options": [
            "The ministry never used the word in any statement it made that day.",
            "The paper never printed the figure at all, in the first edition or later.",
            "It passed on a figure without checking it, and left the error standing.",
            "The correction was written too late to print in the same edition."
        ],
        "answer": 2,
        "why": "\"We ran it with the word 'officially' in front of it.\" then \"'Officially' is not a correction.\"",
        "listenIndex": 3
    }
];
