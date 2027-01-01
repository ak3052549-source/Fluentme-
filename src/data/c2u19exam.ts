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
            "The second failure got hushed up for a year.",
            "The second failure was got hushed up for a year.",
            "The second failure got hush up for a year.",
            "The second failure got hushed up by nobody for a year."
        ],
        "answer": 0,
        "why": "Get + past participle, with no was and no by-phrase, is the form that hints at the letting.",
        "target": "got hushed up"
    },
    {
        "kind": "pattern",
        "q": "Which sentence says what was arranged rather than what was done?",
        "options": [
            "The editor had the summary rewrite by a colleague.",
            "The editor had rewritten the summary by a colleague.",
            "The editor had the summary rewritten by a colleague.",
            "The editor was had the summary rewritten by a colleague."
        ],
        "answer": 2,
        "why": "Have + object + past participle names the arranging, and by names who performed it.",
        "target": "had the summary rewritten"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the editor say the endowment pays for?",
        "options": [
            "Two of the paper's colleagues.",
            "The survey and the sample it chose.",
            "The lawyer's fees for the year.",
            "The printing of the second paragraph."
        ],
        "answer": 0,
        "why": "\"An endowment is money held so that its income pays, and his income pays two of your colleagues; that is patronage with a receipt.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the author say she can show about the numbers?",
        "options": [
            "The date on the file.",
            "The minute of the board meeting.",
            "The timetable they used last time.",
            "The contract with the funder."
        ],
        "answer": 0,
        "why": "\"The position is that the numbers were precooked. I can show you the date on the file.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the reviewer say the axis does?",
        "options": [
            "It starts at ninety.",
            "It stops at the second failure.",
            "It hides the missing year entirely.",
            "It follows the funder's own table."
        ],
        "answer": 0,
        "why": "\"Then the finding is that the axis starts at ninety, and the fall looks like a third of what it is.\""
    }
];
