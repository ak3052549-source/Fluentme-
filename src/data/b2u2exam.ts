// The 13-item unit exam for B2U2: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// The listening items point at the three scripts and quote the line that answers
// them, so the answer can be checked against the audio rather than trusted.
export const B2U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The plan says the room is 3.2 metres wide, but the ___ width is 2.9 metres.",
        "options": [
            "overall",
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
        "prompt": "The roof needs ___ repairs, not a small patch.",
        "options": [
            "extensive",
            "actual",
            "long-term",
            "vacant"
        ],
        "answer": 0,
        "why": "Extensive covers a large area, which a small patch does not.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The inspector ___ damp behind the paint in the hall.",
        "options": [
            "detected",
            "converted",
            "withdrew",
            "submitted"
        ],
        "answer": 0,
        "why": "Detect means notice something that is not easy to see.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There is a ___ on keeping pets in the building, so I cannot bring my cat.",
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
        "prompt": "We ___ on Saturday, once the keys are handed over.",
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
        "prompt": "The owner is happy for us to ___ shelves in the hall, as long as we send a photo first.",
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
            "We damaged every door during the move.",
            "We checked the doors before the move started.",
            "We checked every door that was damaged during the move.",
            "Every door will be damaged in the move."
        ],
        "answer": 2,
        "why": "The participle damaged names which doors: the ones damaged in the move."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The previous tenant did not want the chairs, so they stayed in the flat for us. Which sentence says this?",
        "options": [
            "They left the chairs behind.",
            "They left the chairs for the move.",
            "They put the chairs up.",
            "They moved the chairs in."
        ],
        "answer": 0,
        "why": "Leave behind means the thing stays in the old place instead of travelling with you."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The last tenant ___ the flat on Sunday, and we move in on Saturday.",
        "options": [
            "moved out of",
            "moved out from",
            "moved in of",
            "moved out to"
        ],
        "answer": 0,
        "why": "Move out takes of before the place you leave."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the agent say about the mark on the ceiling?",
        "options": [
            "It is new and still wet.",
            "It came from an old leak that was repaired.",
            "It was caused by the last tenant's microwave.",
            "It is paint from the workshop years."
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
            "To record the condition so Samir is not charged for damage he did not cause.",
            "To prove that the flat was empty for the whole month before Samir moved in.",
            "To show the landlord that the lease should be cancelled before the move."
        ],
        "answer": 1,
        "why": "\"Include it. Anything damaged before today is on the owner, not on you.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why will the owner replace the microwave instead of repairing it?",
        "options": [
            "The door is loose and he cannot guarantee a repair.",
            "It uses more electricity than the lease allows.",
            "The lease says the tenant pays for every repair.",
            "The plumber has already ordered the wrong part for it."
        ],
        "answer": 0,
        "why": "\"Leave it and I will replace it. I would rather not have a repair I cannot guarantee.\"",
        "listenIndex": 3
    }
];
