// C2U15 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U15_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Under cross-examination the witness ___ the account he had given in writing.",
        "options": [
            "recanted",
            "relented",
            "concurred",
            "acquiesced"
        ],
        "answer": 0,
        "why": "To recant is to withdraw a belief you publicly held."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The journal printed a ___ three months after the article appeared.",
        "options": [
            "misgiving",
            "qualm",
            "retraction",
            "tenacity"
        ],
        "answer": 2,
        "why": "A retraction is the published withdrawal of a statement."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The supplier ___ on the delivery date three days before it was due.",
        "options": [
            "relented",
            "reneged",
            "concurred",
            "capitulated"
        ],
        "answer": 1,
        "why": "To renege is to break a promise or a deal you made."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "It is ___ that makes the earlier decision look obvious, though nobody said so at the time.",
        "options": [
            "retrospect",
            "misgiving",
            "remorse"
        ,
            "hindsight"],
        "answer": 3,
        "why": "In hindsight is seeing what should have been done, after it was done."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The committee ___ without a vote, and the levy took effect in April.",
        "options": [
            "recanted",
            "dissembled",
            "acquiesced",
            "prevaricated"
        ],
        "answer": 2,
        "why": "To acquiesce is to agree by not objecting."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses it turns out that correctly?",
        "options": [
            "It turns out that the quote was never checked.",
            "It turns out the quote was never checked, it.",
            "It turns out that, the quote was never checked by anyone.",
            "It turns that out the quote was never checked."
        ],
        "answer": 0,
        "why": "The frame takes a full clause after that, with subject and verb in order.",
        "target": "it turns out that"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses I was wrong to correctly?",
        "options": [
            "I was wrong to reading the letter as a promise.",
            "I was wrong that I read the letter as a promise.",
            "I was wrong to read the letter as a promise.",
            "I was wrong to read the letter as a promise, it."
        ],
        "answer": 2,
        "why": "I was wrong to takes the bare verb, with no that and no -ing.",
        "target": "I was wrong to"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the editor say the minister actually did?",
        "options": [
            "Read it, then climb down from it.",
            "Wrote the sentence himself and denied it.",
            "Printed a retraction in the paper.",
            "Refused to speak to the paper at all."
        ],
        "answer": 0,
        "why": "\"What he did was read a sentence, climb down from it, and walk it back.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the minister say he will do on Monday?",
        "options": [
            "Say it in the chamber.",
            "Resign from the office before lunch.",
            "Write a statement for the papers.",
            "Ask the chair to withdraw the minutes."
        ],
        "answer": 0,
        "why": "\"I will say it in the chamber on Monday, and the minutes will record it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the member say the clerk got wrong?",
        "options": [
            "The vote was not unanimous.",
            "The meeting was held in the wrong room.",
            "The letters were never sent to the office.",
            "The correction was promised in March."
        ],
        "answer": 0,
        "why": "\"The minutes say the vote was unanimous, it was not.\""
    }
];
