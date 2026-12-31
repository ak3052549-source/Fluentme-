// C1U24 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U24_EXAM = [
    {
        "kind": "word",
        "prompt": "He could not ___ of a business that runs on trust alone.",
        "q": "He could not ___ of a business that runs on trust alone.",
        "options": [
            "conceive",
            "correlate",
            "evoke",
            "intervene"
        ],
        "answer": 0,
        "why": "To conceive of something is to form the idea of it."
    },
    {
        "kind": "word",
        "prompt": "The two series ___ so closely that nobody can tell them apart.",
        "q": "The two series ___ so closely that nobody can tell them apart.",
        "options": [
            "intensify",
            "conceive",
            "correlate",
            "dare"
        ],
        "answer": 2,
        "why": "Two things that correlate change together, which is not the same as one causing the other."
    },
    {
        "kind": "word",
        "prompt": "The report leaves a ___ where the missing month should be.",
        "q": "The report leaves a ___ where the missing month should be.",
        "options": [
            "genius",
            "puzzle",
            "intensity",
            "seminar"
        ],
        "answer": 1,
        "why": "A puzzle is something you cannot make sense of."
    },
    {
        "kind": "word",
        "prompt": "The old song ___ a summer that nobody talks about now.",
        "q": "The old song ___ a summer that nobody talks about now.",
        "options": [
            "intervenes",
            "correlates",
            "intensifies"
        ,
            "evokes"],
        "answer": 3,
        "why": "To evoke is to bring a picture or a feeling to mind."
    },
    {
        "kind": "word",
        "prompt": "He wanted the ruling to be ___, fair rather than popular.",
        "q": "He wanted the ruling to be ___, fair rather than popular.",
        "options": [
            "intimate",
            "creative",
            "just",
            "intellectual"
        ],
        "answer": 2,
        "why": "Just means fair, which is not the same as popular."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "If you look at the raw file, the figure means far less.",
            "If you will read the sample, the figure means far less.",
            "If you would read the sample, the figure means far less.",
            "If you are reading the sample, the figure meant far less."
        ],
        "answer": 0,
        "why": "A premise the listener accepts takes if + present, with no would in the if-clause."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "If the ministry would publish that table, it also published the month.",
            "If the ministry will publish that table, it also published the month.",
            "If the ministry published that table, it also would published the month."
        ,
            "If the ministry published that table, it also published the month."],
        "answer": 3,
        "why": "Two past forms carry a premise and its result, and would does not go in the if-clause."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "If I would be the auditor, I would ask for the raw file.",
            "If I were in her chair, I would demand the raw file.",
            "If I were in her chair, I will ask for the raw file.",
            "If I am in her chair, I would ask for the raw file."
        ],
        "answer": 1,
        "why": "A distant premise takes if + past and would in the main clause."
    },
    {
        "kind": "pattern",
        "q": "The same label carries two different meanings here. Which sentence says this?",
        "options": [
            "Fair stands for one thing here and another there.",
            "Fair stands to one thing here and another there.",
            "Fair stands for to one thing here.",
            "Fair is stood for one thing here."
        ],
        "answer": 0,
        "target": "stand for",
        "why": "Stand for takes for, not to."
    },
    {
        "kind": "pattern",
        "q": "The whole argument comes back to who chose the sample. Which sentence says this?",
        "options": [
            "The argument boils down who chose the sample.",
            "The argument boils down for who chose the sample.",
            "Everything boils down to how the sample was picked.",
            "The argument is boiled down to the question of the sample."
        ],
        "answer": 2,
        "target": "boil down to",
        "why": "Boil down to takes to before the point it comes back to."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what do they decide to leave untouched?",
        "options": [
            "The starting point they already share.",
            "His settled view of trade.",
            "The numbers his own staff supplied.",
            "The limit set on the argument."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"Good. That is our first premise, and we do not touch it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, who raised the issue in his own department?",
        "options": [
            "The doubter himself.",
            "A junior colleague.",
            "The person chairing the meeting.",
            "Nobody on his own team."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"He also raised consciousness of the issue in his own department.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what did the story about the family do?",
        "options": [
            "Stirred feeling, settled nothing.",
            "Answered every objection.",
            "Made the report shorter.",
            "Named the source of the data."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"It was moving and it proved nothing.\""
    }
];
