// C1U22 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C1U22_EXAM = [
    {
        "kind": "word",
        "prompt": "The ___ published nine targets and never repeated them.",
        "q": "The ___ published nine targets and never repeated them.",
        "options": [
            "presidency",
            "jury",
            "tenure",
            "poll"
        ],
        "answer": 0,
        "why": "The presidency is the office and the period spent in it."
    },
    {
        "kind": "word",
        "prompt": "Nobody can repeat the survey, because its ___ is a paragraph long.",
        "q": "Nobody can repeat the survey, because its ___ is a paragraph long.",
        "options": [
            "prosperity",
            "prosecution",
            "methodology",
            "governor"
        ],
        "answer": 2,
        "why": "Methodology is the way a study was done."
    },
    {
        "kind": "word",
        "prompt": "Her health ___ in the winter after the clinic closed.",
        "q": "Her health ___ in the winter after the clinic closed.",
        "options": [
            "thrived",
            "worsened",
            "measured",
            "audited"
        ],
        "answer": 1,
        "why": "Worsen means to become worse."
    },
    {
        "kind": "word",
        "prompt": "One ___ ended without a reason and nobody resigned.",
        "q": "One ___ ended without a reason and nobody resigned.",
        "options": [
            "sovereignty",
            "tenure",
            "infrastructure",
            "prosecution"
        ],
        "answer": 3,
        "why": "A prosecution is the process of charging someone with a crime."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "They had to ___ the grant when the work stopped, and return the money.",
        "options": [
            "deliver on",
            "fall short",
            "claw back",
            "vote through"
        ],
        "answer": 2,
        "why": "Taking money back after the work stopped is clawing it back. Deliver on and vote through both describe giving or approving money rather than recovering it, and fall short takes no object at all."
    },
    {
        "kind": "pattern",
        "q": "The ministry did what it promised itself in March. Which sentence says this?",
        "options": [
            "The ministry delivered on the target it set itself in March.",
            "The ministry delivered it on in March, as it had promised.",
            "The ministry delivered on it the target in March.",
            "The ministry was delivered on the target in March."
        ],
        "answer": 0,
        "target": "deliver on",
        "why": "Deliver on keeps its object after on, and the pronoun does not split it."
    },
    {
        "kind": "pattern",
        "q": "Spending did not reach what the plan had promised. Which sentence says this?",
        "options": [
            "The spending fell short what the plan had promised.",
            "The spending fell short of it what the plan had promised.",
            "The spending fell short of what the plan had promised.",
            "The spending was fallen short of what the plan had promised."
        ],
        "answer": 2,
        "target": "fall short",
        "why": "Fall short takes of before the standard it misses."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, when did the legislation for two targets arrive?",
        "options": [
            "Two years afterwards, not before.",
            "The same month, promptly.",
            "Four years afterwards, at last.",
            "It never arrived at all."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"Nine targets, and the legislation for two of them arrived two years later.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the methodology get?",
        "options": [
            "A brief note at the bottom.",
            "A whole page of detail.",
            "Nothing at all.",
            "A named author."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"Their methodology gets a footnote; the sample gets nothing.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, which figure can be trusted?",
        "options": [
            "The ministry's own table.",
            "The governor's figure.",
            "A figure measured outside.",
            "The one in the title."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The one an outside body measured, and there is exactly one.\""
    }
];
