// The 13-item unit exam for B2U17: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U17_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "This is the third ___ in six years, and the second that lasted into winter.",
        "options": [
            "drought",
            "moisture",
            "tank",
            "yield"
        ],
        "answer": 0,
        "why": "A drought is a long period with far too little rain."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ this year is a third of the average.",
        "options": [
            "rainfall",
            "canal",
            "soil",
            "ration"
        ],
        "answer": 0,
        "why": "Rainfall is the amount of rain that falls, and this year it is a third of average."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Household ___ is half the total, and agriculture is the other half.",
        "options": [
            "consumption",
            "regulation",
            "conservation",
            "crisis"
        ],
        "answer": 0,
        "why": "Consumption is the amount used, half of it in households."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "They ___ watering to the hours before eight.",
        "options": [
            "restrict",
            "cultivate",
            "heat",
            "rule"
        ],
        "answer": 0,
        "why": "Restrict means limit what is allowed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ survived on half the water the wheat needed.",
        "options": [
            "barley",
            "moisture",
            "cattle",
            "greenhouse"
        ],
        "answer": 0,
        "why": "Barley needs less water than wheat, and it survived on half."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Water is the ___ this city has least of and spends fastest.",
        "options": [
            "resource",
            "refugee",
            "official",
            "inspector"
        ],
        "answer": 0,
        "why": "A resource is something useful that a place has, and water is the scarcest one."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence gives the reason with an -ing clause?",
        "options": [
            "Facing a second dry winter, the council banned watering in the morning.",
            "Faced a second dry winter, the council banned watering in the morning.",
            "Facing a second dry winter, the council was banned watering.",
            "Because facing a second dry winter, the council banned watering."
        ],
        "answer": 0,
        "why": "The -ing clause carries the reason and shares the subject with the main clause."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“Having lost half the rainfall, the farmers planted barley.” Who planted?",
        "options": [
            "The rainfall.",
            "The farmers.",
            "The barley.",
            "Nobody."
        ],
        "answer": 1,
        "why": "The -ing clause and the main clause share one subject, so the farmers planted."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The tanker deliveries were increased quickly when the pressure dropped. Which sentence puts the pronoun in the right place?",
        "options": [
            "They ramped them up when the pressure dropped.",
            "They ramped up them when the pressure dropped.",
            "They ramped up to them when the pressure dropped.",
            "They ramped them when the pressure dropped up."
        ],
        "answer": 0,
        "why": "Ramp up is separable: a pronoun goes between ramp and up.",
        "target": "ramp up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The council did the inspection in three weeks, not three months. Which sentence says this?",
        "options": [
            "The council carried out the inspection.",
            "The council carried out to the inspection.",
            "The council carried out on the inspection.",
            "The council carried the inspection out to."
        ],
        "answer": 0,
        "why": "Carry out takes the plan or the order directly, with no preposition.",
        "target": "carry out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the ration change today rather than on Sunday?",
        "options": [
            "The reservoir is lower than the model predicted.",
            "The council voted on it overnight and changed it.",
            "The tankers arrived early with the first load.",
            "The farmers asked for it at the meeting on Sunday."
        ],
        "answer": 0,
        "why": "\"The reservoir is at eighteen per cent, and the model said twenty-two.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the inspector write down first?",
        "options": [
            "No access to the meter room.",
            "A tank that is not clean.",
            "A meter missing from the wall.",
            "A reading off the wrong dial."
        ],
        "answer": 0,
        "why": "\"The meter room has been locked since March.\" then \"I write it down as no access\".",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why does the woman put the lining in the same paper as the restriction?",
        "options": [
            "One vote carries both, and the restriction carries the lining through.",
            "The lining is cheaper than the restriction and easier to pass alone.",
            "The council asked for one paper to save a second vote and a delay.",
            "The inspector requires it, and he signs the paper in the same week."
        ],
        "answer": 0,
        "why": "\"One paper, one vote, and the restriction carries the lining through.\"",
        "listenIndex": 3
    }
];
