// C2U4 exam: thirteen items in the 5/3/2/3 shape.
export const C2U4_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The builder gave a written ___ to finish the roof by October.",
        "options": [
            "undertaking",
            "tactic",
            "terrain",
            "swing"
        ],
        "answer": 0,
        "why": "An undertaking is a promise one side takes on, which binds it whatever the outcome; the landlord is held to it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A missed payment means ___ of the deposit, as the contract says twice.",
        "options": [
            "restitution",
            "rectification",
            "forfeiture",
            "acquiescence"
        ],
        "answer": 2,
        "why": "Forfeiture is the loss of a right because a condition attached to it was not met."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is on the tenant to prove the damage was already there.",
        "options": [
            "proviso",
            "onus",
            "recourse",
            "termination"
        ],
        "answer": 1,
        "why": "The onus is the burden of showing something, and it falls on one side rather than the other."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ purpose of the clause is to bind them and to keep the price out of sight.",
        "options": [
            "wholly",
            "dilatory",
            "prospective"
        ,
            "dual"],
        "answer": 3,
        "why": "Dual means having two purposes at once."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Their ___ of the lease left the landlord with an empty flat and no notice.",
        "options": [
            "restitution",
            "undertaking",
            "repudiation",
            "proviso"
        ],
        "answer": 2,
        "why": "A repudiation is a refusal to be bound, which the other side may treat as ending the agreement."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence leaves the second verb out and keeps its object?",
        "options": [
            "One side wanted the figure, the other the deadline.",
            "One side wanted the figure, the other wanted the deadline was.",
            "One side wanted the figure, and the other the deadline wanted.",
            "One side wanted the figure, the other the deadline did wanted."
        ],
        "answer": 0,
        "why": "A gapped clause leaves out the repeated verb and keeps its object."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence ends without a verb and still reads?",
        "options": [
            "With the price fixed, the only question was the date was.",
            "With the price fixed, the only question the date was it.",
            "With the price fixed, the only question is being the date."
        ,
            "With the price fixed, the only question the date."],
        "answer": 3,
        "why": "The verbless clause takes the subject and complement and no verb."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence leaves out the second verb after a new subject?",
        "options": [
            "They took the cheaper option, and we the shorter term took.",
            "They took the cheaper option, and we the shorter term.",
            "They took the cheaper option, and we took the shorter term did.",
            "They took the cheaper option, and the shorter term we."
        ],
        "answer": 1,
        "why": "The second clause gaps the verb and keeps the object."
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence keeps at the expense of intact?",
        "options": [
            "They kept the date at the expense of the price.",
            "They kept the date at the expense of they lost the price.",
            "They kept the date at the expense because the price changed.",
            "They kept the date at expense of the price."
        ],
        "answer": 0,
        "why": "At the expense of takes a noun phrase, never a clause.",
        "target": "they kept the date at the expense of the price"
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence keeps in return for intact?",
        "options": [
            "They accepted the condition in return for they got a week.",
            "They accepted the condition in return of a week.",
            "They accepted the condition in return for a week.",
            "They accepted the condition in return to a week."
        ],
        "answer": 2,
        "why": "In return for takes a noun phrase naming what was given.",
        "target": "in return for"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the landlord want before the work starts?",
        "options": [
            "The rent.",
            "The deposit.",
            "A signature.",
            "A receipt."
        ],
        "answer": 1,
        "why": "The landlord wants the deposit before the work starts, which is not what was agreed.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the agreement say about ending it?",
        "options": [
            "No notice at all.",
            "A year's notice.",
            "Only the builder may end it."
        ,
            "Thirty days' notice."],
        "answer": 3,
        "why": "The termination clause gives either side thirty days and needs no reason.",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the subscriber ask for in the letter?",
        "options": [
            "A new router.",
            "A discount.",
            "The call record.",
            "A written apology."
        ],
        "answer": 2,
        "why": "The subscriber asks for the call record in the same letter, with no strings attached.",
        "listenIndex": 3
    }
];
