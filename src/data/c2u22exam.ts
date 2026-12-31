// C2U22 exam: 13 items in the 5/3/2/3 shape.
export const C2U22_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Was that a real question or a ___ one? Nobody in the room was expected to answer it.",
        "options": [
            "rhetorical",
            "loaded",
            "moot",
            "pertinent"
        ],
        "answer": 0,
        "why": "A rhetorical question is asked to make a point, not to get an answer."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ behind 'why did you stop paying' is that you were paying.",
        "options": [
            "deflection",
            "rebuttal",
            "presupposition",
            "riposte"
        ],
        "answer": 2,
        "why": "A presupposition is what the question has already decided before it is asked."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "That is ___ to the point in dispute, and the committee should hear it.",
        "options": [
            "evasive",
            "pertinent",
            "tacit",
            "pedantic"
        ],
        "answer": 1,
        "why": "Pertinent means bearing on the case being made, which is exactly what the sentence grants."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The missing signature is a ___: it has nothing to do with the date, and it is what the meeting spent an hour on.",
        "options": [
            "counter-question",
            "pivot",
            "quibble"
        ,
            "red herring"],
        "answer": 3,
        "why": "A red herring is dragged across the argument to pull it away from the point."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "His reply was ___, and it took the panel a while to see that the figures did not support it.",
        "options": [
            "rebuttal",
            "retort",
            "sophistry",
            "deference"
        ],
        "answer": 2,
        "why": "Sophistry is argument that is careful and wrong."
    },
    {
        "kind": "grammar",
        "q": "Which sentence puts little first and keeps the auxiliary?",
        "options": [
            "Little did he know what the question had already decided.",
            "Little he knew what the question had already decided.",
            "Little he did know what the question had already decided.",
            "Little did he knew what the question had already decided."
        ],
        "answer": 0,
        "why": "A fronted negative adverb takes the auxiliary before the subject and the verb stays in its base form."
    },
    {
        "kind": "grammar",
        "q": "Which sentence inverts after nowhere?",
        "options": [
            "Nowhere this is clearer than in the second question.",
            "Nowhere clearer this is than in the second question.",
            "Nowhere does this clearer than in the second question."
        ,
            "Nowhere is this clearer than in the second question."],
        "answer": 3,
        "why": "Nowhere at the front takes the verb before the subject, and be is the verb here."
    },
    {
        "kind": "grammar",
        "q": "Which sentence inverts after seldom?",
        "options": [
            "Seldom I have read a note so carefully written to say nothing.",
            "Seldom have I read a note so carefully written to say nothing.",
            "Seldom I read a note so carefully written to say nothing.",
            "Seldom have I readed a note so carefully written to say nothing."
        ],
        "answer": 1,
        "why": "Seldom at the front takes have before I, and the participle stays a participle."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the fronted negative correctly?",
        "options": [
            "Rarely does a briefing answer the question it was written for.",
            "Rarely a briefing answers the question it was written for.",
            "Rarely does a briefing answers the question it was written for.",
            "Rarely a briefing does answer the question it was written for."
        ],
        "answer": 0,
        "why": "Rarely at the front takes does before the subject, and the verb stays in its base form.",
        "target": "rarely does a briefing"
    },
    {
        "kind": "pattern",
        "q": "Which sentence keeps the inversion after little?",
        "options": [
            "Little she suspected that the note was the answer.",
            "Little did she suspected that the note was the answer.",
            "Little did she suspect that the note was the answer.",
            "Little she did suspect that the note was the answer."
        ],
        "answer": 2,
        "why": "Little at the front takes did before the subject, and the verb stays in its base form.",
        "target": "little did she suspect"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the adviser say the tacit arrangement is?",
        "options": [
            "Nobody discusses the first briefing.",
            "The note is never quoted in the paper.",
            "The figure is released on the same day.",
            "The minister answers in writing only."
        ],
        "answer": 0,
        "why": "\"The tacit arrangement with the department is that the first briefing is not discussed.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the reporter say she can check?",
        "options": [
            "The time on the note and the minute.",
            "The figure the minister used at the briefing.",
            "The date the editor ran the first story.",
            "The name of the civil servant who wrote it."
        ],
        "answer": 0,
        "why": "\"I can check it. The note has a time on it and the move has a minute.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, where does the editor want the two undercutting sentences?",
        "options": [
            "In the third paragraph.",
            "In the first line of the piece.",
            "In the letter to the office.",
            "In the reply they never got."
        ],
        "answer": 0,
        "why": "\"Then quote it, and put the two sentences that undercut the minister's account in the third paragraph.\""
    }
];
