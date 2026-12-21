// C2U7 exam: thirteen items in the 5/3/2/3 shape.
export const C2U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The inquiry could not ___ when the file was moved, only that it was.",
        "options": [
            "ascertain",
            "surmise",
            "construe",
            "impugn"
        ],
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
        "prompt": "One fact is ___: the letter was sent before the meeting it announces.",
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
        "why": "The card is C2U3-12, from a rebuilt unit: an omission is a leaving out that the record does not mark."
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
        "why": "The card is C2U1-12, from a rebuilt unit: specious reasoning looks valid and is not, which is what two right numbers from different years make."
    },
    {
        "kind": "grammar",
        "prompt": null,
        "options": [
            "he must have been drafting the minute that the file now obfuscates.",
            "he must have drafted the minute that the file now obfuscates.",
            "he must been drafting the minute that the file now obfuscates entirely.",
            "he must have drafting the minute that the file now obfuscates."
        ],
        "answer": 0,
        "why": "A continuing act in the past takes must have been and the -ing form."
    },
    {
        "kind": "grammar",
        "prompt": null,
        "options": [
            "the clerk could not have knew the figures before the vote.",
            "the clerk could not known the figures before the vote.",
            "the clerk could not have been known the figures before the vote.",
            "the clerk could not have known the figures before the vote."
        ],
        "answer": 3,
        "why": "could not have takes the past participle: could not have known."
    },
    {
        "kind": "grammar",
        "prompt": null,
        "options": [
            "the appendix cannot written after the index it revises.",
            "the appendix cannot have been written after the index it revises.",
            "the appendix cannot have wrote after the index it revises.",
            "the appendix cannot have being written after the index it revises."
        ],
        "answer": 1,
        "why": "cannot have denies the inference and takes the past participle; the passive adds been."
    },
    {
        "kind": "pattern",
        "prompt": null,
        "options": [
            "by his own account the minute was written after the meeting.",
            "by his own account of the minute was written after the meeting.",
            "by his account own the minute was written after the meeting.",
            "by his own account the minute did written after the meeting."
        ],
        "answer": 0,
        "why": "By his own account takes a noun phrase and a full clause; the preposition is part of the frame.",
        "target": "by his own account the minute was written after the meeting"
    },
    {
        "kind": "pattern",
        "prompt": null,
        "options": [
            "from where the clerk sat the second page it was out of sight.",
            "from where of the clerk sat the second page was out of sight.",
            "from where the clerk sat the second page was out of sight.",
            "from where the clerk sitting the second page was out of sight."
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
