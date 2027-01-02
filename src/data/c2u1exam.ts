// The 13-item unit exam for C2U1: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C2U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the objection is a single sentence nobody has answered.",
        "options": ["kernel", "apparent", "deliberate", "logical"],
        "answer": 0,
        "why": "The kernel is the central part, once everything around it is stripped away."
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
        "prompt": "One sentence in the appendix ___ the whole objection pointless.",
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
        "prompt": "In the end the dispute ___ to who signed the second page.",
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
        "prompt": "The objection rests on a ___: the two figures measure different years.",
        "options": ["insight", "extent", "fallacy", "consideration"],
        "answer": 2,
        "why": "A fallacy is a mistake in reasoning that looks like an argument."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses on the face of it correctly?",
        "options": [
            "On the face of it, the two accounts agree.",
            "On the face of it agreeing, the two accounts.",
            "On the face of it, I checked the file myself and it is right.",
            "On the face of it convincing."
        ],
        "answer": 0,
        "why": "On the face of it introduces a provisional judgement and takes a full clause; it cannot be used for something you have verified.",
        "target": "on the face of it"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses for want of correctly?",
        "options": [
            "The claim failed for want of it could be proved.",
            "The claim failed for wanting a document.",
            "The claim failed for want of a single document.",
            "The claim failed for want of to prove it."
        ],
        "answer": 2,
        "why": "For want of takes a noun and means because that thing was missing.",
        "target": "for want of"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, how does the speaker describe the accumulation of sources?",
        "options": [
            "Ostensible rather than real.",
            "Thorough and checkable.",
            "Balanced across three studies.",
            "Recent and independent."
        ],
        "answer": 0,
        "why": "\"Which means the accumulation of sources is ostensible, rather than real.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the fourth sentence say that the third does not?",
        "options": [
            "Who is responsible.",
            "What happened.",
            "When it happened.",
            "How much it cost."
        ],
        "answer": 0,
        "why": "\"The third says what happened. The fourth says who is responsible.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, which two figures disagree?",
        "options": [
            "Two hundred and two hundred and forty.",
            "Two hundred and two hundred and four.",
            "Two hundred and forty and four hundred.",
            "Two hundred and three hundred."
        ],        "answer": 0,
        "why": "\"The first table gives two hundred, the summary gives two hundred and forty.\""
    }
];
