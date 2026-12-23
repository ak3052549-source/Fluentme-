// The 13-item unit exam for C2U1: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C2U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The objection is ___ of an answer, which is why the silence is telling.",
        "options": [
            "worthy",
            "apparent",
            "deliberate",
            "logical"
        ],
        "answer": 0,
        "why": "Worthy of an answer means it deserves one."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ reason the panel gave was the cost of the roof, and no other reason is minuted.",
        "options": [
            "mere",
            "overly",
            "sole",
            "varied"
        ],
        "answer": 2,
        "why": "Sole means the only one."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The new figure ___ the earlier objection pointless.",
        "options": [
            "manifests",
            "renders",
            "maintains",
            "complements"
        ],
        "answer": 1,
        "why": "To render something pointless is to make it so."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The disagreement ___ to one sentence nobody wants to read aloud.",
        "options": [
            "chips away",
            "shores up",
            "holds up"
        ,
            "comes down"],
        "answer": 3,
        "why": "Comes down to names the real subject once everything else is removed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One ___ cannot carry a rule that is meant to cover a country.",
        "options": [
            "insight",
            "extent",
            "instance",
            "consideration"
        ],
        "answer": 2,
        "why": "An instance is a single case."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "down came the verdict, and nobody moved.",
            "down came it, and nobody moved.",
            "down the verdict came, and nobody moved.",
            "down came verdict, and nobody moved."
        ],
        "answer": 0,
        "why": "A fronted direction takes the verb before a full noun subject; a pronoun stays before it."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "such the weight of the objection was that the section was rewritten.",
            "such was the weight of the objection the section was rewritten.",
            "such was the weight of the objection that the section was rewrite."
        ,
            "such was the weight of the objection that the section was rewritten."],
        "answer": 3,
        "why": "Such, then be, then the noun phrase, then that with the result."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "so thin the evidence was that the claim could not stand.",
            "so thin was the evidence that the claim could not stand.",
            "so was thin the evidence that the claim could not stand.",
            "so thin was the evidence that the claim could not standing."
        ],
        "answer": 1,
        "why": "So + adjective, then be, then the subject, then that and the result."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses on the face of it correctly?",
        "options": [
            "on the face of it, the two accounts agree.",
            "on the face of it agreeing, the two accounts.",
            "on the face of it, I checked the file myself and it is right.",
            "on the face of it convincing."
        ],
        "answer": 0,
        "why": "On the face of it introduces a provisional judgement and takes a full clause; it cannot be used for something you have verified.",
        "target": "on the face of it"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses for want of correctly?",
        "options": [
            "the claim failed for want of it could be proved.",
            "the claim failed for wanting a document.",
            "the claim failed for want of a single document.",
            "the claim failed for want of to prove it."
        ],
        "answer": 2,
        "why": "For want of takes a noun and means because that thing was missing.",
        "target": "for want of"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what is the sole quotation taken from?",
        "options": [
            "The first study.",
            "The third study.",
            "The summary.",
            "A footnote."
        ],
        "answer": 1,
        "why": "\"She cites three studies, and the sole quotation is from the third.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, which sentence carries the claim?",
        "options": [
            "The third.",
            "The first.",
            "The last."
        ,
            "The fourth."],
        "answer": 3,
        "why": "\"No, and we should not ignore it either; the fourth sentence is where the claim actually sits.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what is the nuance that changes everything?",
        "options": [
            "Who wrote the summary.",
            "Which table is longer.",
            "Where the numbers came from.",
            "When the report was printed."
        ],
        "answer": 2,
        "why": "\"That is the nuance that changes everything, and it is in a footnote.\""
    }
];
