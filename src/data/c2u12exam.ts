// C2U12 exam: thirteen items in the 5/3/2/3 shape.
export const C2U12_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The committee set the policy; the ___ booked the rooms and wrote the minutes.",
        "options": [
            "secretariat",
            "constituency",
            "stewardship",
            "embassy"
        ],
        "answer": 0,
        "why": "A secretariat is the office that turns a decision into work and answers for the doing."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was read out on the radio and nobody had been asked for a view.",
        "options": ["constituency", "ordinance", "edict", "docket"],
        "answer": 2,
        "why": "An edict is announced by whoever holds the power, and consultation is not part of it. A constituency is the area a member answers to, so it is never read out; an ordinance is a rule a local body makes for its own ground; a docket is the list of cases waiting."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Under her ___, the fund grew while the rules stayed exactly as they were.",
        "options": [
            "steward",
            "stewardship",
            "constituency",
            "programming"
        ],
        "answer": 1,
        "why": "Stewardship is the answerability that stays with whoever holds the thing after the decision."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The governor's ___ closed the market with the stroke of a pen.",
        "options": ["ordinance", "sensor", "bulletin", "edict"],
        "answer": 3,
        "why": "An edict is an order issued by a ruler or a governor, without a vote."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ council made a rule for its own streets, and it was published.",
        "options": ["edict", "steering", "parish", "mobilisation"],
        "answer": 2,
        "why": "A parish is the smallest unit of local government, and its council makes rules for its own streets."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "All I did was sign the order, and the office carried it out.",
            "All I did was signed the order, and the office carried it out.",
            "All I did it was sign the order, and the office carried it out.",
            "All I did was sign the order, and the office carried out it."
        ],
        "answer": 0,
        "why": "All I did was takes the bare infinitive, and the particle stays after the object."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "What it was it, was a date nobody had written down.",
            "What was it, was a date nobody had written down.",
            "What it was, was a date nobody had wrote down.",
            "What it was, was a date nobody had written down."
        ],
        "answer": 3,
        "why": "The cleft repeats what it was and then the thing itself, with the past participle after had."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "It was the commissioner which signed, not the council.",
            "It was the commissioner who signed, not the council.",
            "It was the commissioner who signed it was, not the council.",
            "It was the commissioner signed, not the council."
        ],
        "answer": 1,
        "why": "It was ... who takes a full relative clause for a person."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the one who correctly?",
        "options": [
            "The councillor is the one who asked, and nobody is the one who answered.",
            "The councillor is the one who asking, and nobody is the one who answered.",
            "The councillor is the one who that asked, and nobody is the one who answered it.",
            "The councillor is the one asked, and nobody is the one who answered."
        ],
        "answer": 0,
        "why": "The one who takes a finite verb, and the who cannot be doubled with that.",
        "target": "the one who"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses what it comes down to is correctly?",
        "options": [
            "What it comes down to is the date was never written down.",
            "What it comes down to a date nobody wrote down.",
            "What it comes down to is one signature and two offices.",
            "What it comes down is to one signature and two offices."
        ],
        "answer": 2,
        "why": "The frame takes a noun phrase after is, not a clause.",
        "target": "what it comes down to is"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the councillor say the edict is?",
        "options": [
            "A rule for the council's own streets.",
            "An order announced with no one asked.",
            "A ruling pronounced in court.",
            "A vote taken twice."
        ],
        "answer": 1,
        "why": "\"An edict is announced and nobody is asked. A decree is pronounced by a court.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, who sent the order on Monday?",
        "options": [
            "The embassy.",
            "The parish office.",
            "The contractor.",
            "The secretariat."
        ],
        "answer": 3,
        "why": "\"The secretariat sent the order on Monday and nobody has run it by legal.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what shaped the closure?",
        "options": [
            "The safety report.",
            "The press.",
            "The budget.",
            "The therapy service."
        ],
        "answer": 2,
        "why": "\"The closure was shaped by the budget, not by anybody's preference.\""
    }
];
