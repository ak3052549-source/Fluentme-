// C1U22 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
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
            "infrastructure"
        ,
            "prosecution"],
        "answer": 3,
        "why": "A prosecution is the process of charging someone with a crime."
    },
    {
        "kind": "word",
        "prompt": "They had to ___ the grant back when the work stopped.",
        "q": "They had to ___ the grant back when the work stopped.",
        "options": [
            "measure",
            "fall",
            "claw",
            "vote"
        ],
        "answer": 2,
        "why": "Claw back means to take back money already given."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the district whose clinic closed kept its staff on payroll.",
            "the district whose its clinic closed kept its staff on payroll.",
            "the district who's clinic closed kept its staff on payroll.",
            "the district which clinic closed kept its staff on payroll."
        ],
        "answer": 0,
        "why": "Whose replaces the possessive, so no second possessive follows it."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the scheme had four offices, of which one of them was ever inspected.",
            "the scheme had four offices, which of one was ever inspected.",
            "the scheme had four offices, of that one was ever inspected."
        ,
            "the scheme had four offices, of which one was ever inspected."],
        "answer": 3,
        "why": "Of which already means of them, so them cannot be added."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the accounts, of which two of them were never published, told the same story.",
            "the accounts, of which two were never published, told the same story.",
            "the accounts, which of two were never published, told the same story.",
            "the accounts, of whose two were never published, told the same story."
        ],
        "answer": 1,
        "why": "Of which carries of them already, so them cannot follow it."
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
        "prompt": "In Listening 1, how many targets did the presidency publish?",
        "options": [
            "Two.",
            "Nine.",
            "Three.",
            "Five."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The presidency published nine targets in its first month.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, where was the poll taken?",
        "options": [
            "In every district.",
            "At the ministry.",
            "In the provincial hospital."
        ,
            "In the two wealthiest streets."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"In the two wealthiest streets, and the annex does not say which they were.\""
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
