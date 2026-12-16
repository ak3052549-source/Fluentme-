// The 13-item unit exam for B2U25: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U25_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A new ___ costs more than the car is worth.",
        "options": [
            "transmission",
            "diversion",
            "conductor",
            "crossroads"
        ],
        "answer": 0,
        "why": "A transmission is the part of a vehicle that carries the power to the wheels."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ sent us through three villages and added an hour.",
        "options": [
            "diversion",
            "connection",
            "fog",
            "panic"
        ],
        "answer": 0,
        "why": "A diversion is the other road, because the first one is closed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The sign ___ the gate number, not the platform.",
        "options": [
            "indicates",
            "anticipates",
            "evacuates",
            "departs"
        ],
        "answer": 0,
        "why": "To indicate is to show, and a sign showing the gate number is that."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ shut the pass for two days and the shops ran out of bread.",
        "options": [
            "snowstorm",
            "annoyance",
            "anger",
            "alternative"
        ],
        "answer": 0,
        "why": "A snowstorm is the storm that closes the pass."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He was ___ for work and took anything offered.",
        "options": [
            "desperate",
            "anxious",
            "missing",
            "stormy"
        ],
        "answer": 0,
        "why": "Desperate means willing to take any way out."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The tickets ___ an hour after the doors opened.",
        "options": [
            "ran out",
            "ended up",
            "ran over",
            "passed through"
        ],
        "answer": 0,
        "why": "To run out is to have none left, and the tickets had none an hour after the doors opened."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is a mixed conditional?",
        "options": [
            "If the line had been repaired, we would not be on this coach.",
            "If the line were repaired, we would not be on this coach.",
            "If the line is repaired, we will not be on this coach.",
            "If the line had been repaired, we would not have been on this coach."
        ],
        "answer": 0,
        "why": "Past cause, present consequence: had been repaired, would not be."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“If the pass were open, we would have arrived last night.” What does this mean?",
        "options": [
            "The pass was open, and we arrived last night as planned.",
            "The pass will open, and we will arrive later tonight.",
            "The pass is closed now, and we did not arrive last night.",
            "The pass is open now, and we arrived last night anyway."
        ],
        "answer": 2,
        "why": "Present cause, past consequence: were open, would have arrived."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "There were no vouchers left before noon. Which sentence says this?",
        "options": [
            "We ran out of vouchers before noon.",
            "We ran out vouchers before noon.",
            "We ran out to vouchers before noon.",
            "We ran vouchers out of before noon."
        ],
        "answer": 0,
        "why": "Run out takes of before the thing you have none of left.",
        "target": "run out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You arrived in a town with one hotel and no timetable, which was not the plan. Which sentence says this?",
        "options": [
            "We ended up walking to the hotel.",
            "We ended up to walk to the hotel.",
            "We ended up walk to the hotel.",
            "We ended up for walking to the hotel."
        ],
        "answer": 0,
        "why": "End up takes the -ing form, or a place with a preposition: end up walking, end up in a town.",
        "target": "end up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why is the connection lost?",
        "options": [
            "The nine o'clock leaves from a platform that is closed.",
            "The train is on time and the connection is running late.",
            "The conductor took the wrong ticket at the barrier.",
            "The coach leaves from the front of the station."
        ],
        "answer": 0,
        "why": "\"The nine o'clock departs from four, and four is closed.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why is the sign stale?",
        "options": [
            "The works ran over by two hours and nobody changed it.",
            "The sign was stolen overnight and nobody put it back.",
            "The diversion was cancelled at the last minute by the council.",
            "The crossroads moved to the other side of the junction."
        ],
        "answer": 0,
        "why": "\"The works ran over by two hours, which is why the sign is stale.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why did the vouchers run out?",
        "options": [
            "The company did not anticipate a storm this size.",
            "The desk gave them to the wrong queue at the port.",
            "The boat took more passengers than usual that morning.",
            "The vouchers expired at noon under the company's rule."
        ],
        "answer": 0,
        "why": "\"The company did not anticipate the storm.\"",
        "listenIndex": 3
    }
];
