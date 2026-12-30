// The 13-item unit exam for C1U1: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "His ___ that the payment was late came only after the audit.",
        "options": [
            "admission",
            "conviction",
            "allegation",
            "premise"
        ],
        "answer": 0,
        "why": "An admission is saying that something is true, often something you did wrong.",
        "asked": true
    },
    {
        "kind": "word",
        "prompt": "There is no ___ for refusing a claim without reading it.",
        "q": "There is no ___ for refusing a claim without reading it.",
        "options": [
            "admission",
            "testimony",
            "criterion",
            "stance"
        ],
        "answer": 2,
        "why": "A criterion is the standard something is judged by."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The contract collapsed under ___ , and two clauses had never been read.",
        "options": [
            "tendency",
            "scrutiny",
            "consensus",
            "testimony"
        ],
        "answer": 1,
        "why": "Scrutiny is careful examination.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She ___ the numbers until the pattern was impossible to miss.",
        "options": [
            "invoked",
            "grasped",
            "undermined",
            "probed"
        ],
        "answer": 3,
        "why": "To probe something is to investigate it closely.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One invented source cost the paper more ___ than ten corrections.",
        "options": [
            "conviction",
            "motive",
            "credibility",
            "bias"
        ],
        "answer": 2,
        "why": "Credibility is the quality of being believed.",
        "asked": true
    },
    {
        "kind": "grammar",
        "pointId": "C1G1",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Not only did the clerk keep the letter, but she also dated it.",
            "Not only the clerk kept the letter, but she also dated it.",
            "Not only did the clerk kept the letter, but she also dated it.",
            "Not only did the clerk keep the letter, but she dated it also."
        ],
        "answer": 0,
        "why": "Not only takes the auxiliary before the subject and a bare verb, and the second clause takes also after the object.",
        "target": "inversion"
    },
    {
        "kind": "grammar",
        "pointId": "C1G1",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "At no point the figures were checked against the ledger.",
            "At no point were the figures check against the ledger.",
            "At no point did the figures were checked against the ledger.",
            "At no point were the figures checked against the ledger."
        ],
        "answer": 3,
        "why": "After at no point the verb be comes before the subject: were the figures checked.",
        "target": "inversion"
    },
    {
        "kind": "grammar",
        "pointId": "C1G1",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "At no point the report named the officer who signed.",
            "At no point did the report name the officer who signed.",
            "At no point did the report named the officer who signed.",
            "At no point the report did name the officer who signed."
        ],
        "answer": 1,
        "why": "At no point takes an inverted auxiliary and then the bare verb: did the report name.",
        "target": "inversion"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She thought carefully about the pros and cons of the offer before she answered. Which sentence says this?",
        "options": [
            "She weighed up the offer before she answered.",
            "She weighed up it before she answered.",
            "She weighed the offer up on before she answered.",
            "She weighed up to the offer before she answered."
        ],
        "answer": 0,
        "why": "Weigh up takes the thing you are considering directly; a pronoun goes between weigh and up.",
        "target": "weigh up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The missing signature explains the gap in the file. Which sentence says this?",
        "options": [
            "The missing signature accounts the gap in the file for.",
            "The missing signature accounts for to the gap in the file.",
            "The missing signature accounts for the gap in the file.",
            "The missing signature accounts on the gap in the file."
        ],
        "answer": 2,
        "why": "Account for keeps for attached to the verb and takes the object after it.",
        "target": "account for"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why do the two notes disagree about the decision?",
        "options": [
            "One note was written from memory a week after the meeting.",
            "One note recorded what was expected, not what was said.",
            "The two notes were taken at two different meetings.",
            "The chair asked for the notes to be written up again."
        ],
        "answer": 1,
        "why": "\"One of us wrote down what they expected rather than what was said.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the editor want the headline changed?",
        "options": [
            "The auditor would not confirm the figure in writing.",
            "The council asked for the figure to be taken out.",
            "The reporter could not say where the figure came from.",
            "The number takes in far more than the one project."
        ],
        "answer": 3,
        "why": "\"So the figure covers three years and four projects, not the one in the headline.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the lecturer say the finding is worth?",
        "options": [
            "It proves the assumption the study started from.",
            "It should be withdrawn until the sample is larger.",
            "Its reach stops at the period the study looked at.",
            "It settles the question the paper's title raises."
        ],
        "answer": 2,
        "why": "\"It holds for the two years it measured and no further.\"",
        "listenIndex": 3
    }
];
