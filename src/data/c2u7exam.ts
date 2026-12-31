// C2U7 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The auditors could not ___ what the second payment was for.",
        "options": ["ascertain", "allocate", "construe", "impugn"],
        "answer": 0,
        "why": "To ascertain is to establish a fact by checking, so that it is no longer open; the inquiry could not do that and could only show that the file moved."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The gap is four days wide and nobody has explained the ___.",
        "options": [
            "paucity",
            "artifice",
            "discrepancy",
            "subterfuge"
        ],
        "answer": 2,
        "why": "A discrepancy is the gap between two accounts that cannot both be right, which is what four days between a stamp and a log is."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The signature is ___: two experts have dated it to the same week.",
        "options": [
            "spurious",
            "incontrovertible",
            "tenuous",
            "provisional"
        ],
        "answer": 1,
        "why": "Incontrovertible is a property of the evidence: it is not open to being argued against on what there is."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is the finding: what the report leaves out is the evidence.",
        "options": [
            "discrepancy",
            "presumption",
            "artifice",
            "omission"
        ],
        "answer": 3,
        "why": "An omission is something left out that the record does not mark."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The defence's reasoning is ___: both numbers are right and they measure different years.",
        "options": [
            "incontrovertible",
            "verisimilar",
            "specious",
            "cogent"
        ],
        "answer": 2,
        "why": "Specious reasoning looks valid and is not, which is what two right numbers from different years make."
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence keeps by his own account in the right place?",
        "options": [
            "By his own account the minute was written after the meeting.",
            "By his own account of the minute was written after the meeting.",
            "By his account own the minute was written after the meeting.",
            "By his own account the minute did written after the meeting."
        ],
        "answer": 0,
        "why": "By his own account takes a noun phrase and a full clause; the preposition is part of the frame.",
        "target": "by his own account the minute was written after the meeting"
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence uses from where to open the clause?",
        "options": [
            "From where the clerk sat the second page it was out of sight.",
            "From where of the clerk sat the second page was out of sight.",
            "From where the clerk sat the second page was out of sight.",
            "From where the clerk sitting the second page was out of sight."
        ],
        "answer": 2,
        "why": "From where takes a subject and a verb, then the main clause; no resumptive pronoun.",
        "target": "from where"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the file establish?",
        "options": [
            "Who read the letter.",
            "That a letter arrived.",
            "Who wrote the minute.",
            "When the meeting ended."
        ],
        "answer": 1,
        "why": "The clerk says the file establishes that the letter arrived and does not establish who read it.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the minute permit but not say?",
        "options": [
            "That the file is complete in every part and every month.",
            "That the clerk wrote the minute himself.",
            "That the figures were wrong on the page.",
            "That a decision was taken that morning."
        ],
        "answer": 3,
        "why": "The investigator separates what the record permits from what it says, and the inference about the morning is the one it permits.",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the second file do?",
        "options": [
            "It hides the payment.",
            "It renumbers the index.",
            "It vindicates the officer.",
            "It dates the minute."
        ],
        "answer": 2,
        "why": "The secretary says the second file vindicates the officer and that nobody has read it.",
        "listenIndex": 3
    }
];
