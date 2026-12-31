// The 13-item unit exam for B2U2: 8 vocabulary, 2 pattern, 3 listening. The unit
// teaches no grammar point any more - its reduced passive relative moved to A2U2 -
// so the eight words are the budget the builder would leave with grammar at zero.
// The listening items point at the three scripts and quote the line that answers
// them, so the answer can be checked against the audio rather than trusted.
export const B2U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The brochure says two hours, but the ___ time, door to door, is three.",
        "options": [
            "expected",
            "actual",
            "vacant",
            "long-term"
        ],
        "answer": 1,
        "why": "Actual means measured and real, not what the plan says.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The repairs were ___: every room, the roof and the garden wall.",
        "options": [
            "extensive",
            "actual",
            "superficial",
            "vacant"
        ],
        "answer": 0,
        "why": "Extensive means covering a large area, which fits every room, the roof and the garden wall.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The surveyor ___ a slow leak under the bathroom tiles.",
        "options": [
            "detected",
            "converted",
            "withdrew",
            "submitted"
        ],
        "answer": 0,
        "why": "To detect is to notice something that is not easy to see, and a slow leak under tiles is exactly that.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The tenancy agreement puts a ___ on subletting, so I cannot rent the second room out.",
        "options": [
            "reference",
            "lease",
            "restriction",
            "utility"
        ],
        "answer": 2,
        "why": "A restriction is a rule that limits what you may do.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The old flat is empty and the new keys are ready, so we ___ on Friday morning.",
        "options": [
            "move out",
            "move in",
            "put up",
            "leave behind"
        ],
        "answer": 1,
        "why": "Move in means start living in the new home.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The landlord agreed that we can ___ a mirror in the bathroom.",
        "options": [
            "put up",
            "move in",
            "convert",
            "access"
        ],
        "answer": 0,
        "why": "Put up means fix something to a wall.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The best ___ of the flat is the light: three big windows face south.",
        "options": [
            "scratch",
            "concern",
            "restriction",
            "feature"
        ],
        "answer": 3,
        "why": "A feature is a good thing a place has; the others are faults or limits."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ runs for twelve months, and after that we can renew it.",
        "options": [
            "utility",
            "reference",
            "lease",
            "paperwork"
        ],
        "answer": 2,
        "why": "The lease is the agreement that sets how long you rent the flat."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The keys are handed over on Friday and you start living in the flat on Saturday. Which sentence is correct?",
        "options": [
            "We move into the flat on Saturday.",
            "We move in the flat on Saturday.",
            "We move in at the flat on Saturday.",
            "We move into the flat in Saturday."
        ],
        "answer": 0,
        "why": "Move in takes no object of its own: into before the place, as in move into the flat, and on before the day, as in move in on Saturday.",
        "target": "move in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You like to look at every stall before buying anything. Which sentence says this?",
        "options": [
            "We walk around the market first.",
            "Can we walk the market around?",
            "Can we walk around to the market?",
            "Can we walk around of the market?"
        ],
        "answer": 0,
        "why": "Walk around takes the place directly, with no preposition after around.",
        "target": "walk around"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how long must the tenancy run at least?",
        "options": [
            "A year.",
            "Three months.",
            "As long as the tenant likes.",
            "Six months."
        ],
        "answer": 3,
        "why": "\"No pets, and no tenancies under six months.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the agent say needs the owner's agreement in writing?",
        "options": [
            "Putting up small shelves in the hall.",
            "Drilling into the wall.",
            "Keeping the previous tenant's router.",
            "Signing the paper copy of the lease."
        ],
        "answer": 1,
        "why": "\"Drilling into the wall needs the owner's agreement in writing.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, how much notice must the tenant give before moving out early?",
        "options": [
            "One month.",
            "Six weeks.",
            "Two months.",
            "No notice is needed."
        ],
        "answer": 2,
        "why": "\"If you decide to move out early, tell me two months before.\"",
        "listenIndex": 3
    }
];
