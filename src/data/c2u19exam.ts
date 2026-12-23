// C2U19 exam: 13 items in the 5/3/2/3 shape.
export const C2U19_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the trial insisted on approving the protocol before it was sent out.",
        "options": [
            "funder",
            "benefactor",
            "backer",
            "reviewer"
        ],
        "answer": 0,
        "why": "The funder is the one whose money the work depends on, and who therefore asks."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ paid for the new wing and his name is on it.",
        "options": [
            "backer",
            "underwriter",
            "benefactor",
            "reviewer"
        ],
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
        "prompt": "The chair has a ___ interest in the report saying nothing.",
        "options": [
            "beholden",
            "undisclosed",
            "impartial"
        ,
            "vested"],
        "answer": 3,
        "why": "A vested interest is one held by someone who gains from the outcome."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The chart ___ the fall by starting the axis at ninety.",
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
        "kind": "grammar",
        "q": "Which sentence uses have + object + past participle correctly?",
        "options": [
            "the funder had the report rewritten before publication.",
            "the funder had the report rewrite before publication.",
            "the funder had rewritten the report before publication.",
            "the funder was had the report rewritten before publication."
        ],
        "answer": 0,
        "why": "have takes the object and then the past participle, and the doer may stay unnamed."
    },
    {
        "kind": "grammar",
        "q": "Which sentence uses the get-passive correctly?",
        "options": [
            "the finding was got buried in an appendix and nobody asked.",
            "the finding got bury in an appendix and nobody asked.",
            "the finding got buried by nobody in an appendix asked."
        ,
            "the finding got buried in an appendix and nobody asked."],
        "answer": 3,
        "why": "get takes the past participle and no was, and it carries that somebody let it happen."
    },
    {
        "kind": "grammar",
        "q": "Which sentence puts the two steps of the chain in the right order?",
        "options": [
            "the draft got leaked, and the funder had rewritten the file.",
            "the draft got leaked, and the funder had the file rewritten.",
            "the draft was got leaked, and the funder had the file rewrite.",
            "the draft got leak, and the funder had the file rewritten."
        ],
        "answer": 1,
        "why": "The first step is what happened to the draft; the second is what was arranged for the file."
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
