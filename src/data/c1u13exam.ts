// C1U13 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U13_EXAM = [
    {
        "kind": "word",
        "prompt": "One line tells you where the case starts. That line is a ___.",
        "options": [
            "marker",
            "fraction",
            "graphic",
            "intervention"
        ],
        "answer": 0,
        "why": "A marker is a sign that shows where something starts.",
        "q": "One line tells you where the case starts. That line is a ___."
    },
    {
        "kind": "word",
        "prompt": "Only one line of the report is ___ enough to survive the summary.",
        "options": [
            "partial",
            "intact",
            "memorable",
            "hidden"
        ],
        "answer": 2,
        "why": "Memorable means easy to remember, which is why the summary keeps it.",
        "q": "Only one line of the report is ___ enough to survive the summary."
    },
    {
        "kind": "word",
        "prompt": "Only a ___ of the tables is new, and the rest repeats what came before.",
        "options": [
            "logic",
            "fraction",
            "intent",
            "inclusion"
        ],
        "answer": 1,
        "why": "A fraction is a small part of a whole, which is what repeats here.",
        "q": "Only a ___ of the tables is new, and the rest repeats what came before."
    },
    {
        "kind": "word",
        "prompt": "The second quotation ___ the argument, while the third destroys it.",
        "options": [
            "defies",
            "applauds",
            "surpasses",
            "bolsters"
        ],
        "answer": 3,
        "why": "Bolster means make stronger, which is what the first quotation does.",
        "q": "The second quotation ___ the argument, while the third destroys it."
    },
    {
        "kind": "word",
        "prompt": "Her ___ came in the closing section, where she stopped reporting.",
        "options": [
            "inclusion",
            "logic",
            "intervention",
            "intent"
        ],
        "answer": 2,
        "why": "Here an intervention is the writer stepping in: after that point the piece stops reporting and starts arguing.",
        "q": "Her ___ came in the closing section, where she stopped reporting."
    },
    {
        "kind": "grammar",
        "pointId": "C1G13",
        "q": "Which sentence is correct?",
        "options": [
            "The first report said so and so did the second.",
            "The first report said so and so does the second.",
            "The first report said so and so the second did.",
            "The first report said so and so did the second said."
        ],
        "answer": 0,
        "why": "The auxiliary carries the first verb's tense, so a past verb takes did.",
        "prompt": "Which sentence is correct?"
    },
    {
        "kind": "grammar",
        "pointId": "C1G13",
        "q": "Which sentence is correct?",
        "options": [
            "The third section is dense and the fourth does not.",
            "The third section is dense and the fourth is not dense it.",
            "The third section is dense and the fourth not.",
            "The third section is dense and the fourth is not."
        ],
        "answer": 3,
        "why": "Not stands for the negated adjective after a positive one.",
        "prompt": "Which sentence is correct?"
    },
    {
        "kind": "grammar",
        "pointId": "C1G13",
        "q": "Which sentence is correct?",
        "options": [
            "The table the panel will read is the one with the graphic it.",
            "The table the panel will read is the one with the graphic.",
            "The table the panel will read is one that the graphic one.",
            "The table the panel will read is the one which graphic."
        ],
        "answer": 1,
        "why": "One is the head of its own clause, and the clause takes no second pronoun.",
        "prompt": "Which sentence is correct?"
    },
    {
        "kind": "pattern",
        "q": "The editor put the whole argument into five words. Which sentence says this?",
        "options": [
            "The editor summed it up in five words.",
            "The editor summed up it in five words.",
            "The editor summed up in five words it.",
            "The editor was summed it up in five words."
        ],
        "answer": 0,
        "target": "sum up",
        "why": "Sum up takes the pronoun between the verb and the particle: summed it up.",
        "prompt": "The editor put the whole argument into five words. Which sentence says this?"
    },
    {
        "kind": "pattern",
        "q": "The draft does not include the second reason anywhere. Which sentence says this?",
        "options": [
            "The draft leaves the second reason out of.",
            "The draft leaves out of the second reason.",
            "The draft leaves out the second reason.",
            "The draft is left out the second reason."
        ],
        "answer": 2,
        "target": "leave out",
        "why": "Leave out takes its object directly, and of only comes after the object when a source is named.",
        "prompt": "The draft does not include the second reason anywhere. Which sentence says this?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the writer say about the second table?",
        "options": [
            "It repeats the argument in two lines.",
            "It is irrelevant and runs to a full page.",
            "It names the source of the second table.",
            "It is the only table with a figure."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The second table is irrelevant and it runs to a full page.\"",
        "q": "In Listening 1, what does the writer say about the second table?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the editor call the wrong trade?",
        "options": [
            "Dropping the parallel case for the anecdote.",
            "Cutting the table and keeping the figure.",
            "Naming the source and cutting the line.",
            "Shortening the opening and keeping the list."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"You drop the parallel case and keep the anecdote, which is the wrong trade.\"",
        "q": "In Listening 2, what does the editor call the wrong trade?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the second quotation do to the claim?",
        "options": [
            "It undoes it.",
            "It repeats it.",
            "It dates it.",
            "It shortens it."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The first quotation bolsters the claim, the second undoes it.\"",
        "q": "In Listening 3, what does the second quotation do to the claim?"
    }
];
