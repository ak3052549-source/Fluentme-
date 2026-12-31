// C1U19 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U19_EXAM = [
    {
        "kind": "word",
        "prompt": "Two people ___ the rule in an afternoon, and the board approved it a week later.",
        "q": "Two people ___ the rule in an afternoon, and the board approved it a week later.",
        "options": [
            "devised",
            "persisted",
            "ceased",
            "comprised"
        ],
        "answer": 0,
        "why": "To devise is to create something after thinking about it."
    },
    {
        "kind": "word",
        "prompt": "The same error ___ for three months before anyone noticed.",
        "q": "The same error ___ for three months before anyone noticed.",
        "options": [
            "coincided",
            "ensued",
            "persisted",
            "relieved"
        ],
        "answer": 2,
        "why": "To persist is to continue beyond the expected time."
    },
    {
        "kind": "word",
        "prompt": "Until the board changes it, every office is ___ by the rule.",
        "q": "Until the board changes it, every office is ___ by the rule.",
        "options": [
            "terminal",
            "bound",
            "appealing",
            "firm"
        ],
        "answer": 1,
        "why": "To be bound by a rule is to be required to keep it."
    },
    {
        "kind": "word",
        "prompt": "The northern region ___ three depots and a warehouse.",
        "q": "The northern region ___ three depots and a warehouse.",
        "options": [
            "reckons",
            "relieves",
            "dissolves"
        ,
            "comprises"],
        "answer": 3,
        "why": "To comprise is to be made up of."
    },
    {
        "kind": "word",
        "prompt": "Whatever happens, we ___ the published date and change nothing.",
        "q": "Whatever happens, we ___ the published date and change nothing.",
        "options": [
            "weigh against",
            "comprise",
            "stick to",
            "inhibit"
        ],
        "answer": 2,
        "why": "To stick to something is to keep to it and not change it."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Should the board ask for a review, the rule stays in force until it next meets.",
            "If should the board ask for a review, the rule stays in force until it next meets.",
            "Should the board asks for a review, the rule stays in force until it next meets.",
            "Should ask the board for a review, the rule stays in force until it next meets."
        ],
        "answer": 0,
        "why": "Should + subject + infinitive replaces if in a formal condition."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Had the later audit been seen in April, the order would been reversed.",
            "If had the later audit been seen in April, the order would have been reversed.",
            "Had been the later audit seen in April, the order would have been reversed."
        ,
            "Had the later audit been seen in April, the order would have been reversed."],
        "answer": 3,
        "why": "Had + subject + past participle carries the unfulfilled past condition."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "If the office does not ask for a review, does the rule stay in force.",
            "If the office does not ask for a review, the rule stays in force.",
            "Should the office does not ask for a review, the rule stays in force.",
            "If does not the office ask for a review, the rule stays in force."
        ],
        "answer": 1,
        "why": "A full negative keeps if rather than inversion."
    },
    {
        "kind": "pattern",
        "q": "They kept to the published date all year. Which sentence says this?",
        "options": [
            "They stuck to the published date all year.",
            "They stuck the published date to all year.",
            "They stuck to it the published date all year.",
            "They stuck to it all year the published date."
        ],
        "answer": 0,
        "target": "stick to",
        "why": "Stick to keeps to before its object and never separates them."
    },
    {
        "kind": "pattern",
        "q": "The board kept its position on the decision for a year. Which sentence says this?",
        "options": [
            "The board held the decision to for a year.",
            "The board held to it the decision for a year.",
            "The board held to the decision for a year.",
            "The board held to it for a year the decision."
        ],
        "answer": 2,
        "target": "hold to",
        "why": "Hold to keeps to before its object."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, when did the board devise the rule?",
        "options": [
            "Following a second review.",
            "Before any review at all.",
            "During the first audit.",
            "At the March meeting."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"We devised it after the second audit, not before it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what is the only condition that reopens the decision?",
        "options": [
            "A second supplier on the same terms.",
            "A new board and a new chair.",
            "A longer suspension of the rule."
        ,
            "Another audit turning up the same fault."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"The condition is one line: a second audit finding the same fault.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the rule cost?",
        "options": [
            "Four weeks for each case.",
            "A fortnight annually, saved.",
            "Nothing measurable at all.",
            "A month once a year."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The cost is a month on every case, and we do not hide it.\""
    }
];
