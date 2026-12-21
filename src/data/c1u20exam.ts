// C1U20 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U20_EXAM = [
    {
        "kind": "word",
        "prompt": "A worker who comes in ill can ___ three colleagues before anyone notices.",
        "q": "A worker who comes in ill can ___ three colleagues before anyone notices.",
        "options": [
            "infect",
            "reside",
            "cooperate",
            "retreat"
        ],
        "answer": 0,
        "why": "To infect is to pass a disease to someone."
    },
    {
        "kind": "word",
        "prompt": "The ___ has forty beds and one nurse at night.",
        "q": "The ___ has forty beds and one nurse at night.",
        "options": [
            "pill",
            "taxpayer",
            "ward",
            "nursing"
        ],
        "answer": 2,
        "why": "A ward is a unit of a hospital."
    },
    {
        "kind": "word",
        "prompt": "After the ___ the clinic worked from two rooms instead of five.",
        "q": "After the ___ the clinic worked from two rooms instead of five.",
        "options": [
            "fundraising",
            "retreat",
            "literacy",
            "immunity"
        ],
        "answer": 1,
        "why": "A retreat is a move back from a position."
    },
    {
        "kind": "word",
        "prompt": "The ___ shows in how long people wait, not in what they are given.",
        "q": "The ___ shows in how long people wait, not in what they are given.",
        "options": [
            "immunity",
            "protective",
            "residential"
        ,
            "inequality"],
        "answer": 3,
        "why": "Inequality is an unfair difference between groups."
    },
    {
        "kind": "word",
        "prompt": "Without ___ the count is only the cases that reach a doctor.",
        "q": "Without ___ the count is only the cases that reach a doctor.",
        "options": [
            "fundraising",
            "obesity",
            "testing",
            "depression"
        ],
        "answer": 2,
        "why": "Testing examines people for a disease."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the second district should have been tested in March.",
            "the second district should have being tested in March.",
            "the second district should of been tested in March.",
            "the second district should been tested in March."
        ],
        "answer": 0,
        "why": "Regret takes should have + past participle, and the passive keeps been."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the two clinics was to have opened together in May.",
            "the two clinics were to have open together in May.",
            "the two clinics were to opened together in May."
        ,
            "the two clinics were to have opened together in May."],
        "answer": 3,
        "why": "A plan that did not happen takes were to have + past participle."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "we should not of published the date before the trial closed.",
            "we should not have published the date before the trial closed.",
            "we should not have publish the date before the trial closed.",
            "we should not have been publish the date before the trial closed."
        ],
        "answer": 1,
        "why": "The negative of regret keeps not have + past participle."
    },
    {
        "kind": "pattern",
        "q": "They enlarged the testing programme in June. Which sentence says this?",
        "options": [
            "They scaled up the testing programme in June.",
            "They scaled up it in June.",
            "They scaled it up the testing programme in June.",
            "They were scaled up the testing programme in June."
        ],
        "answer": 0,
        "target": "scale up",
        "why": "Scale up is separable: the object follows the particle or sits between them."
    },
    {
        "kind": "pattern",
        "q": "One patient gave the infection to two nurses. Which sentence says this?",
        "options": [
            "One patient passed on it to two nurses.",
            "One patient passed it on the infection to two nurses.",
            "One patient passed on the infection to two nurses.",
            "One patient was passed on the infection to two nurses."
        ],
        "answer": 2,
        "target": "pass on",
        "why": "Pass on is separable: the object follows the particle or sits between them."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the policy protect first?",
        "options": [
            "The clinic.",
            "The ward.",
            "The district.",
            "The pharmacy."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"It protects the ward first, and the ward is where the epidemic landed.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what was possible in March?",
        "options": [
            "The second clinic.",
            "A second wave of funding.",
            "A new ward."
        ,
            "Testing and nothing more."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"So what was possible in March was testing and nothing more, and we did not do it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, which number does nobody measure?",
        "options": [
            "Obesity.",
            "Diabetes.",
            "Health literacy.",
            "Occupancy."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"Health literacy is the third, and it is the one nobody measures.\""
    }
];
