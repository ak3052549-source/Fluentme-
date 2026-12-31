// C1U31 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C1U31_EXAM = [
    {
        "kind": "word",
        "prompt": "The ___ argument was elegant and untested.",
        "q": "The ___ argument was elegant and untested.",
        "options": [
            "theoretical",
            "surgical",
            "magnetic",
            "optical"
        ],
        "answer": 0,
        "why": "Theoretical means based on ideas rather than on testing."
    },
    {
        "kind": "word",
        "prompt": "The ___ had been frozen since Tuesday.",
        "q": "The ___ had been frozen since Tuesday.",
        "options": [
            "console",
            "kit",
            "specimen",
            "lens"
        ],
        "answer": 2,
        "why": "A specimen is a small amount kept for testing."
    },
    {
        "kind": "word",
        "prompt": "The ___ team refused to operate without a second scan.",
        "q": "The ___ team refused to operate without a second scan.",
        "options": [
            "theoretical",
            "surgical",
            "optical",
            "overseas"
        ],
        "answer": 1,
        "why": "Surgical means of surgery."
    },
    {
        "kind": "word",
        "prompt": "A set of steps run by machine found a pattern in nine files. It is an ___.",
        "q": "Which word names that set of steps? ___",
        "options": [
            "processor",
            "console",
            "ink"
        ,
            "algorithm"],
        "answer": 3,
        "why": "An algorithm is a set of steps a computer follows."
    },
    {
        "kind": "word",
        "prompt": "The trial excluded ___ at the outset.",
        "q": "The trial excluded ___ at the outset.",
        "options": [
            "limb",
            "kidney",
            "pregnancy",
            "syndrome"
        ],
        "answer": 2,
        "why": "Pregnancy is the state of carrying a child."
    },
    {
        "kind": "pattern",
        "q": "Two patients offered information after the paper appeared. Which sentence says this?",
        "options": [
            "Two patients came forward.",
            "Two patients came forward it.",
            "Two patients came it forward.",
            "Two patients were come forward."
        ],
        "answer": 0,
        "target": "come forward",
        "why": "Come forward is intransitive and takes no object."
    },
    {
        "kind": "pattern",
        "q": "Three journals asked again and again for the data. Which sentence says this?",
        "options": [
            "They pressed the data for.",
            "They pressed for to the data.",
            "They pressed for the data.",
            "They were pressed the data for."
        ],
        "answer": 2,
        "target": "press for",
        "why": "Press for takes for before the thing asked for."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, how long is the theoretical part?",
        "options": [
            "Only a couple of pages.",
            "A single short paragraph.",
            "Ten pages, with figures.",
            "It is not written down."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"That the force is constant. The theoretical part is three pages.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, how many samples did not arrive?",
        "options": [
            "A pair of them went missing.",
            "None; the batch was complete.",
            "Half the batch was lost.",
            "Three, according to the notes."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"By jet, and two of them did not arrive.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what would make the finding believable?",
        "options": [
            "A longer introduction and a second author.",
            "A different journal and a shorter abstract.",
            "A second site and a number that repeats.",
            "A second author and a corrected appendix."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"A second site, a second machine, and a number that repeats.\""
    }
];
