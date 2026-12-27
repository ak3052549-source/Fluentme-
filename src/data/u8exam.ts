// The 12-item unit exam for A1 U8 (العمل والدراسة والمواصلات): 6 vocabulary, 1 grammar,
// 2 pattern, 3 listening - A1's authored shape, in the order the app reads. Listening items
// point at the unit's own texts by their place in UNIT_TEXTS.U8: place 1 is D12 the bus ticket,
// 2 is D4 asking the way, 3 is D7 the airport check-in. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "She works in a school and teaches children all day, so she is a ___.",
        "options": ["student", "teacher", "driver", "doctor"],
        "answer": 1,
        "why": "The person who teaches in a school is the teacher. A student learns there, a driver drives, and a doctor works in a clinic."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He works at a desk in an ___ from nine to five, with ten people in the same room.",
        "options": ["airport", "street", "school", "office"],
        "answer": 3,
        "why": "A desk and ten colleagues in one room is an office. An airport is for flights, a street is outside, and a school is for teaching children."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "You must buy a ___ before you get on the bus, and it costs one dollar.",
        "options": ["ticket", "book", "pen", "bag"],
        "answer": 0,
        "why": "What you buy to travel on a bus is a ticket. A book and a pen are for study, and a bag is something you carry rather than pay for to travel."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The station is on the ___ of the street, and the school is on the right.",
        "options": ["near", "far", "left", "street"],
        "answer": 2,
        "why": "The opposite side of the street from the right is the left. Near and far are about distance rather than side, and street is the thing itself."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I take the bus to school ___ , from Monday to Friday, every week.",
        "options": ["at the moment", "every day", "next week", "last night"],
        "answer": 1,
        "why": "From Monday to Friday, every week, is every day. At the moment is now, next week has not happened, and last night is one night rather than a habit."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I slept badly ___ , so I am tired this morning.",
        "options": ["every day", "at the moment", "next week", "last night"],
        "answer": 3,
        "why": "The night before this morning is last night. Every day is a habit, at the moment is now, and next week has not happened."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Yesterday I walk to the office.",
            "Yesterday I walked to the office.",
            "Yesterday I was walk to the office.",
            "Yesterday I walking to the office."
        ],
        "answer": 1,
        "why": "Yesterday takes the past simple, and a regular verb takes -ed: I walked. The first uses the present, the third has no ending after was, and the fourth has no be before the -ing form."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to suggest taking a taxi together. Which sentence do you say?",
        "options": [
            "Let's take a taxi.",
            "Let's taking a taxi, please.",
            "Let's to take taxi now.",
            "We let's take a taxi, please."
        ],
        "answer": 0,
        "target": "taxi",
        "why": "A suggestion with let's takes the plain verb: let's take. The second uses the -ing form, the third adds to, and the fourth puts we before let's."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Your friend asks about next month, and you want to say that you will travel then. Which sentence do you say?",
        "options": [
            "I will travelling next month.",
            "I will to travel next month.",
            "I will travel next month.",
            "I travelling will next month."
        ],
        "answer": 2,
        "target": "travel",
        "why": "Will takes the plain verb: I will travel. The first uses the -ing form, the second adds to, and the fourth puts the verb before will."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, how long does the journey take?",
        "options": ["About forty minutes", "About four minutes", "About fourteen minutes", "About an hour"],
        "answer": 0,
        "why": "\"How long does it take?\" and the answer \"About forty minutes.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the speaker ask about first?",
        "options": ["A bank", "A train station", "A car park", "A school"],
        "answer": 0,
        "why": "The first line is \"Is there a bank near here?\" The train station comes later in the same clip, which is why the question asks what comes first."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, what seat does the passenger ask for?",
        "options": ["An aisle seat", "A middle seat", "No preference", "A window seat"],
        "answer": 3,
        "why": "\"I'd like a window seat, please.\""
    }
];
