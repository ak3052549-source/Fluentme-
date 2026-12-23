// C2U21 exam: 13 items in the 5/3/2/3 shape.
export const C2U21_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ were taken to a side room, and the funeral director spoke to them before the service.",
        "options": [
            "bereaved",
            "mourning",
            "condolence",
            "deceased"
        ],
        "answer": 0,
        "why": "The bereaved are the people the death has just happened to."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ will be at the graveside, and the family asks for privacy while the earth is filled in.",
        "options": [
            "cremation",
            "epitaph",
            "interment",
            "obituary"
        ],
        "answer": 2,
        "why": "The interment is the burial itself, the act that ends the arrangements."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The account was closed as soon as the bank learned the account holder was ___.",
        "options": [
            "bereaved",
            "deceased",
            "mourner",
            "coroner"
        ],
        "answer": 1,
        "why": "Deceased is the dead person as the record names them."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ named the two things she was difficult about, and the room laughed once.",
        "options": [
            "epitaph",
            "obituary",
            "condolence"
        ,
            "eulogy"],
        "answer": 3,
        "why": "A eulogy is the speech that says what the person was."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He ___ to the infection ten days after the operation, though the surgeon had expected a recovery.",
        "options": [
            "perished",
            "mourned",
            "succumbed",
            "eulogised"
        ],
        "answer": 2,
        "why": "To succumb is to die of a thing that had been winning."
    },
    {
        "kind": "grammar",
        "q": "Which sentence marks the thing as untrue now?",
        "options": [
            "he talks about her as if she were still in the next room.",
            "he talks about her as if she is still in the next room.",
            "he talks about her as if she was still in the next room.",
            "he talks about her as if she be still in the next room."
        ],
        "answer": 0,
        "why": "as if takes the past subjunctive were for something untrue now."
    },
    {
        "kind": "grammar",
        "q": "Which sentence marks the thing as untrue in the past?",
        "options": [
            "she spoke as though he died years before the funeral.",
            "she spoke as though he has died years before the funeral.",
            "she spoke as though he had die years before the funeral."
        ,
            "she spoke as though he had died years before the funeral."],
        "answer": 3,
        "why": "as though with had and the past participle marks it untrue at that past time."
    },
    {
        "kind": "grammar",
        "q": "Which sentence keeps the subjunctive after as though?",
        "options": [
            "she speaks of the ward as though it was a hotel.",
            "she speaks of the ward as though it were a hotel.",
            "she speaks of the ward as though it is a hotel.",
            "she speaks of the ward as though it been a hotel."
        ],
        "answer": 1,
        "why": "were is the subjunctive for every person when the thing is not true."
    },
    {
        "kind": "pattern",
        "q": "Which sentence says what a death was like without claiming it was so?",
        "options": [
            "she spoke as though he had died years before.",
            "she spoke as though he died years before.",
            "she spoke as though he has died years before.",
            "she spoke as though he had die years before."
        ],
        "answer": 0,
        "why": "as though with had and the past participle marks the thing untrue at that past time.",
        "target": "as though he had died"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the past subjunctive after as if?",
        "options": [
            "he behaves as if the ward was a hotel.",
            "he behaves as if the ward is a hotel.",
            "he behaves as if the ward were a hotel.",
            "he behaves as if the ward been a hotel."
        ],
        "answer": 2,
        "why": "were, not was or is, marks the comparison as untrue.",
        "target": "as if the ward were"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the letter from the funeral director settle?",
        "options": [
            "The obituary has the right year in it.",
            "The interment is at eleven.",
            "The epitaph is agreed and cut into the stone.",
            "The condolence from the ward has been answered."
        ],
        "answer": 1,
        "why": "\"The letter from the funeral director says the interment is at eleven and the cremation was already paid for.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the widower ask of the street?",
        "options": [
            "To bring food and to stay for the whole of the interment.",
            "To read the obituary and correct the year in it.",
            "To leave him alone until the remembrance in March."
        ,
            "To come on Friday and make no speeches."],
        "answer": 3,
        "why": "\"Friday, after eleven, and no speeches, and tell them the interment is family only.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the nurse say the coroner's request means?",
        "options": [
            "That the ward has withheld the notes from the family.",
            "That the death will be treated as one that could have been prevented.",
            "That the cause is not settled, not that anyone is accused.",
            "That the funeral cannot take place until the file is signed."
        ],
        "answer": 2,
        "why": "\"The coroner asks for the notes in every case where the cause is not settled, and not only where people perish in the water.\""
    }
];
