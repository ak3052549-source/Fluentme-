// The 13-item unit exam for B2U2: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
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
        "prompt": "The keys are ready and the van is loaded, so we ___ on Friday morning.",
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
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence puts the participle directly after the noun, with no relative pronoun and no be?",
        "options": [
            "The flat which rented by the previous tenant has a new boiler.",
            "The flat rented by the previous tenant has a new boiler.",
            "The flat was rented by the previous tenant has a new boiler.",
            "The flat renting by the previous tenant has a new boiler."
        ],
        "answer": 1,
        "why": "The participle rented follows the noun flat with no which and no be."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“We checked every door damaged in the move.” What does this mean?",
        "options": [
            "We damaged every door during the move, and then we checked them.",
            "We checked the doors before the move started, and none was damaged.",
            "We checked every door that was damaged during the move.",
            "Every door will be damaged in the move, and we will check it then."
        ],
        "answer": 2,
        "why": "The participle damaged names which doors: the ones damaged in the move."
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
            "We walk around the market before we choose anything.",
            "Can we walk the flat around?",
            "Can we walk around to the flat? in the end for the whole week",
            "Can we walk around of the flat?"
        ],
        "answer": 0,
        "why": "Walk around takes the place directly, with no preposition after around.",
        "target": "walk around"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the agent say about the mark on the ceiling?",
        "options": [
            "It is new and still wet.",
            "It came from an old leak that was repaired.",
            "It was caused by the last tenant's microwave.",
            "It is paint left from when the building was a workshop."
        ],
        "answer": 1,
        "why": "\"That is from an old leak in the flat above. It was repaired and the ceiling was repainted.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the agent want photos of the crack and the scratch?",
        "options": [
            "To send them to the owner with a complaint about the state of the flat.",
            "To record the condition so the tenant is not charged for damage he did not cause.",
            "To prove that the flat was empty for the whole month before the tenant moved in.",
            "To show the landlord that the lease should be cancelled before the move."
        ],
        "answer": 1,
        "why": "\"Include it. Anything damaged before today is on the owner, not on you.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why will the agent replace the microwave instead of repairing it?",
        "options": [
            "The door is loose and a repair cannot be guaranteed.",
            "It uses more electricity than the lease allows.",
            "The lease says the tenant pays for every repair.",
            "The plumber has already ordered the wrong part for it."
        ],
        "answer": 0,
        "why": "\"Leave it and I will replace it. I would rather not have a repair I cannot guarantee.\"",
        "listenIndex": 3
    }
];
