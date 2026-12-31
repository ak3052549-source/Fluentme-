// C1U14 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U14_EXAM = [
    {
        "kind": "word",
        "prompt": "The ___ of nurses to patients is worse in the north than anywhere else.",
        "q": "The ___ of nurses to patients is worse in the north than anywhere else.",
        "options": [
            "ratio",
            "median",
            "cluster",
            "sample"
        ],
        "answer": 0,
        "why": "A ratio is the relation in size between two amounts."
    },
    {
        "kind": "word",
        "prompt": "The monthly figure ___ from month to month, and an average flattens the swing.",
        "q": "The monthly figure ___ from month to month, and an average flattens the swing.",
        "options": [
            "accelerates",
            "accumulates",
            "fluctuates",
            "tallies"
        ],
        "answer": 2,
        "why": "Fluctuate means rise and fall repeatedly."
    },
    {
        "kind": "word",
        "prompt": "The ___ of arrivals from departures is what makes the second figure readable.",
        "q": "The ___ of arrivals from departures is what makes the second figure readable.",
        "options": [
            "precision",
            "separation",
            "classification",
            "collaboration"
        ],
        "answer": 1,
        "why": "Separation is the act of keeping two things apart, which is what makes the trend show."
    },
    {
        "kind": "word",
        "prompt": "The ___ filed its accounts and supplied the figures it is judged by.",
        "q": "The ___ filed its accounts and supplied the figures it is judged by.",
        "options": [
            "collaboration",
            "configuration",
            "charter"
        ,
            "corporation"],
        "answer": 3,
        "why": "A corporation is a large company, and it supplied the figures."
    },
    {
        "kind": "word",
        "prompt": "Before you show the total, ___ on the method in a sentence or two.",
        "q": "Before you show the total, ___ on the method in a sentence or two.",
        "options": [
            "accumulate",
            "circulate",
            "elaborate",
            "incorporate"
        ],
        "answer": 2,
        "why": "Elaborate means explain in more detail."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "The second estimate came in the order of forty thousand.",
            "The second estimate came in the order of forty thousands.",
            "The second estimate came in order of forty thousand.",
            "The second estimate came in the order forty thousand."
        ],
        "answer": 0,
        "why": "The phrase is in the order of + number, with the article."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Roughly of half the second group answered.",
            "Roughly half of second group answered the.",
            "Half roughly of the second group answered."
        ,
            "Roughly half of the second group answered."],
        "answer": 3,
        "why": "Roughly stands before the quantity and takes no of of its own."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Some of thirty delegates stayed for the second day.",
            "Some thirty delegates stayed for the second day.",
            "Some thirty of delegates stayed for the second day.",
            "Thirty some delegates stayed for the second day."
        ],
        "answer": 1,
        "why": "Some comes before the number and takes no of."
    },
    {
        "kind": "pattern",
        "q": "The two sets of figures agree after the correction. Which sentence says this?",
        "options": [
            "The two sets of figures add up after the correction.",
            "The two sets of figures add up them after the correction.",
            "The two sets of figures add up of after the correction.",
            "The two sets of figures are added up them by the correction."
        ],
        "answer": 0,
        "target": "add up",
        "why": "Add up takes no object in this sense: the two sets of figures add up."
    },
    {
        "kind": "pattern",
        "q": "Rents stopped rising after the first year. Which sentence says this?",
        "options": [
            "Rents levelled off it after the first year.",
            "Rents levelled off of after the first year.",
            "Rents levelled off after the first year.",
            "Rents levelled off them after the first year."
        ],
        "answer": 2,
        "target": "level off",
        "why": "Level off is intransitive here: the subject is the thing that stops moving."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the editor say a ratio beside a total does?",
        "options": [
            "It makes a big gap look small.",
            "It makes a small gap look big.",
            "It hides the sample size.",
            "It doubles the total."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"A ratio beside a total makes a small difference look large.\""
    },
    {
        "kind": "listen",
        "prompt": "In which month does the speaker say the table begins?",
        "options": [
            "December.",
            "January.",
            "June."
        ,
            "February."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Payments accelerate in December, stop in January, and the table starts in February.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the demonstration actually cover?",
        "options": [
            "One month, though shown as a year.",
            "A full twelve months of figures.",
            "Two quarters of the year.",
            "A single week in the spring."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The demonstration covers a single month, March, and is presented as a year.\""
    }
];
