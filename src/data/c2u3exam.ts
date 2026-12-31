// C2U3 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U3_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The report's ___ of the dispute names only the last week.",
        "options": [
            "representation",
            "selection",
            "content",
            "thread"
        ],
        "answer": 0,
        "why": "A representation is the picture a text gives of something it claims to describe fairly."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The headline carries an ___ to the finding without ever stating it.",
        "options": ["reproduces", "discards", "allusion", "spans"],
        "answer": 2,
        "why": "An allusion points at something without naming it or quoting it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the report is that the decision was already taken.",
        "options": ["reason", "gist", "example", "reader"],
        "answer": 1,
        "why": "The gist is what a text comes to once its detail is set aside."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "His account is ___ true: the dates are right and the amounts are not.",
        "options": [
            "respectively",
            "supposedly",
            "reportedly"
        ,
            "partially"],
        "answer": 3,
        "why": "Partially means true of a part and not of the whole."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the report is in what it leaves out, and the summary hides it.",
        "options": ["passage", "phrase", "tenor", "reader"],
        "answer": 2,
        "why": "The tenor is the drift of a text, which can sit in what it avoids."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses by the same token correctly?",
        "options": [
            "By the same token, a summary is a claim, not a service.",
            "By the same token because the summary leaves the figures out.",
            "By the same token of the summary leaving the figures out.",
            "By the same token that the summary leaves the figures out."
        ],
        "answer": 0,
        "why": "By the same token takes a full clause and applies the same judgement to the other side.",
        "target": "by the same token"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses in so far as correctly?",
        "options": [
            "The account is accurate in so far as quoting the passage in full.",
            "The account is accurate in so far as because it quotes the passage.",
            "The account is accurate in so far as it quotes the passage in full.",
            "The account is accurate in so far as of the passage it quotes."
        ],
        "answer": 2,
        "why": "In so far as takes a full clause and limits how far the judgement goes.",
        "target": "in so far as"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the summary hide?",
        "options": [
            "The absence of any review.",
            "The name of the author.",
            "The date of the report.",
            "The length of the preamble."
        ],
        "answer": 0,
        "why": "\"The absence of any review is the content, and the summary hides it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, where does the speaker say the numbers change?",
        "options": [
            "In the fine print.",
            "In the first sentence.",
            "In the summary.",
            "In the headline."
        ],
        "answer": 0,
        "why": "\"The fine print is where the numbers change, isn't it? It is.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, where does the rationale for the correction belong?",
        "options": [
            "The second paragraph.",
            "The footnote at the end of the page.",
            "The headline above the first column.",
            "The other paper that printed it too."
        ],
        "answer": 0,
        "why": "\"I would have you write the correction where the claim is... the rationale for the correction belongs in the second paragraph, not the footnote.\""
    }
];
