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
            "little did he know what the question had already decided.",
            "little he knew what the question had already decided.",
            "little he did know what the question had already decided.",
            "little did he knew what the question had already decided."
        ],
        "answer": 0,
        "why": "A fronted negative adverb takes the auxiliary before the subject and the verb stays in its base form."
    },
    {
        "kind": "grammar",
        "q": "Which sentence inverts after nowhere?",
        "options": [
            "nowhere this is clearer than in the second question.",
            "nowhere clearer this is than in the second question.",
            "nowhere does this clearer than in the second question."
        ,
            "nowhere is this clearer than in the second question."],
        "answer": 3,
        "why": "nowhere at the front takes the verb before the subject, and be is the verb here."
    },
    {
        "kind": "grammar",
        "q": "Which sentence inverts after seldom?",
        "options": [
            "seldom I have read a note so carefully written to say nothing.",
            "seldom have I read a note so carefully written to say nothing.",
            "seldom I read a note so carefully written to say nothing.",
            "seldom have I readed a note so carefully written to say nothing."
        ],
        "answer": 1,
        "why": "seldom at the front takes have before I, and the participle stays a participle."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the fronted negative correctly?",
        "options": [
            "rarely does a briefing answer the question it was written for.",
            "rarely a briefing answers the question it was written for.",
            "rarely does a briefing answers the question it was written for.",
            "rarely a briefing does answer the question it was written for."
        ],
        "answer": 0,
        "why": "rarely at the front takes does before the subject, and the verb stays in its base form.",
        "target": "rarely does a briefing"
    },
    {
        "kind": "pattern",
        "q": "Which sentence keeps the inversion after little?",
        "options": [
            "little she suspected that the note was the answer.",
            "little did she suspected that the note was the answer.",
            "little did she suspect that the note was the answer.",
            "little she did suspect that the note was the answer."
        ],
        "answer": 2,
        "why": "little at the front takes did before the subject, and the verb stays in its base form.",
        "target": "little did she suspect"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the adviser say the written answer does?",
        "options": [
            "It names the civil servant who wrote the note in the morning.",
            "It answers a question nobody asked.",
            "It gives the figure the minister used at the second briefing.",
            "It agrees that the first briefing should be discussed in public."
        ],
        "answer": 1,
        "why": "\"Read the answer and you will see it answers a question nobody asked.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the reporter decide the sentence should say?",
        "options": [
            "The minister answered the question and the tape has it.",
            "The second briefing is the story and the note is a red herring.",
            "Nobody in the room asked the minister about anything at all."
        ,
            "The note was not quoted, and the figure was."],
        "answer": 3,
        "why": "\"Then the sentence is: the note was not quoted, and the figure was.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the editor say the piece exposes?",
        "options": [
            "A minister, not a department.",
            "A briefing, not a document.",
            "A note, not a woman.",
            "A lawyer, not an office."
        ],
        "answer": 2,
        "why": "\"It is meant to expose a note, not a woman, and the first line should say so.\""
    }
];
