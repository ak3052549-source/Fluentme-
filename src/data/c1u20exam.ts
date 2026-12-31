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
            "residential",
            "inequality"
        ],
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
        "pointId": "C1G36",
        "q": "Which sentence is correct?",
        "options": [
            "The ward needn't have been cleaned twice; nobody used the room.",
            "The ward needn't have being cleaned twice; nobody used the room.",
            "The ward needn't of been cleaned twice; nobody used the room.",
            "The ward needn't been cleaned twice; nobody used the room."
        ],
        "answer": 0,
        "why": "Needn't have + past participle says the work was done and was not needed, and the passive keeps been."
    },
    {
        "kind": "grammar",
        "pointId": "C1G36",
        "q": "Which sentence is correct?",
        "options": [
            "You needn't have came so early; the scan was running late.",
            "You didn't need to came so early; the scan was running late.",
            "You needn't have come so early; the scan was running late.",
            "You needn't come so early; the scan was running late."
        ],
        "answer": 2,
        "why": "Needn't have + past participle marks the thing as done and unnecessary; didn't need to says it was never done."
    },
    {
        "kind": "grammar",
        "pointId": "C1G36",
        "q": "Which sentence is correct?",
        "options": [
            "She didn't need to taking the medication after the first week.",
            "She didn't need to take the medication after the first week.",
            "She needn't have took the medication after the first week.",
            "She needn't took the medication after the first week."
        ],
        "answer": 1,
        "why": "Didn't need to + base verb says there was no need and nothing was done."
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
        "prompt": "In Listening 1, who ends up carrying the cost?",
        "options": [
            "The taxpayer, and no bill in writing.",
            "The two outer districts, in the end.",
            "The drug budget on its own.",
            "The staff who run the ward."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"The taxpayer pays, and nobody sends them the bill in writing.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what did fundraising fail to cover?",
        "options": [
            "Staff pay, which it cannot cover.",
            "The newer building, entirely.",
            "The printed handouts and the posters.",
            "The screening schedule, in full."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"Fundraising covered the second clinic and stopped there, so it cannot pay for staff.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the page say would stop the money?",
        "options": [
            "Another surge of cases.",
            "A number that does not fall.",
            "A change at the front desk.",
            "A shorter waiting list."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"And it carries the condition: a third wave, or the money stops.\""
    }
];
