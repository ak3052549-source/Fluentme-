// C2U19 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U19_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The trial could not start until the ___ released the second instalment.",
        "options": ["funder", "benefactor", "auditor", "reviewer"],
        "answer": 0,
        "why": "The funder is the one whose money the work depends on, and who therefore asks."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ paid for the new wing and his name is on it.",
        "options": ["contractor", "underwriter", "benefactor", "reviewer"],
        "answer": 2,
        "why": "A benefactor gives a gift that carries a name; a backer puts money behind a person."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "An ___ is money held once and for good, so that its income does the paying.",
        "options": [
            "subvention",
            "endowment",
            "patronage",
            "philanthropy"
        ],
        "answer": 1,
        "why": "An endowment is held and its income pays; a subvention keeps something running year by year."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The chair has a ___ interest in the report saying nothing, and he should not have chaired the inquiry.",
        "options": ["beholden", "academic", "impartial", "vested"],
        "answer": 3,
        "why": "A vested interest is one held by someone who gains from the outcome."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A chart that starts its axis at ninety ___ the size of the fall.",
        "options": [
            "papers over",
            "brushes aside",
            "distorts",
            "stipulates"
        ],
        "answer": 2,
        "why": "To distort is to bend a result so it no longer shows what was there."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the get-passive to say somebody let it happen?",
        "options": [
            "the second failure got hushed up for a year.",
            "the second failure was got hushed up for a year.",
            "the second failure got hush up for a year.",
            "the second failure got hushed up by nobody for a year."
        ],
        "answer": 0,
        "why": "get + past participle, with no was and no by-phrase, is the form that hints at the letting.",
        "target": "got hushed up"
    },
    {
        "kind": "pattern",
        "q": "Which sentence says what was arranged rather than what was done?",
        "options": [
            "the editor had the summary rewrite by a colleague.",
            "the editor had rewritten the summary by a colleague.",
            "the editor had the summary rewritten by a colleague.",
            "the editor was had the summary rewritten by a colleague."
        ],
        "answer": 2,
        "why": "have + object + past participle names the arranging, and by names who performed it.",
        "target": "had the summary rewritten"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the funder's letter ask for?",
        "options": [
            "To choose the sample and the survey that goes with it.",
            "To see the draft before it is printed.",
            "To replace the editor and the lawyer on the story.",
            "To publish the numbers without the second paragraph."
        ],
        "answer": 1,
        "why": "\"The funder's letter arrived this morning, and it asks to see the draft before it goes to press.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the officer offer if the sentence comes out?",
        "options": [
            "The report is published with the question and the sentence.",
            "The board is told who wrote the minute and when.",
            "The contract is rewritten by the foundation's lawyer."
        ,
            "The subvention is renewed in March."],
        "answer": 3,
        "why": "\"Take the sentence out and the rest stands, and the subvention is renewed in March.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the reviewer say the chart does?",
        "options": [
            "It hides the missing year behind a footnote and a table.",
            "It shows the second failure as not material to the trial.",
            "It bends the fall by starting the axis late.",
            "It gives the author's second funder the last word."
        ],
        "answer": 2,
        "why": "\"The reason is that the chart distorts the fall, and the distortion is not an accident.\""
    }
];
