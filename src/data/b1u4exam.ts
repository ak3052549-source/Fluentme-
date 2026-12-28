// The 13-item unit exam for B1 U4 (السفر والخدمات): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. The shape the build requires of every unit paper, and
// no new audio: each listening item points at one of the unit's three texts by
// its place in the unit, D78, D79 and D80.
//
// Grammar: B1G7 (present perfect continuous), B1G8 (question tags) and B1G28
// (past perfect continuous). Patterns: B1U4-P1 (have been + -ing + since) and
// B1U4-P2 (how long have you been + -ing?), two different targets.
export const B1U4_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U4-4 delayed",
        "prompt": "The flight was ___ for twenty minutes because of the weather.",
        "options": [
            "cancelled",
            "delayed",
            "arrived",
            "boarded"
        ],
        "answer": 1,
        "why": "Delayed means it left or arrived late, which is why the weather is the reason and twenty minutes is the length. Cancelled means it will not fly at all, and arrived and boarded are the wrong direction."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U4-8 baggage",
        "prompt": "My ___ is heavy, so I cannot carry it up the stairs.",
        "options": [
            "baggage",
            "gate",
            "visa",
            "crew"
        ],
        "answer": 0,
        "why": "Baggage is the bags a traveller carries. A gate is the door to the plane, a visa is the stamp that lets you enter a country, and the crew are the people who work on the plane."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U4-19 souvenir",
        "prompt": "She bought a small ___ for her sister from the shop by the castle.",
        "options": [
            "fee",
            "parcel",
            "souvenir",
            "licence"
        ],
        "answer": 2,
        "why": "A souvenir is a thing you buy to remember a place. A fee is money you pay for a service, a parcel is a package that arrives by post, and a licence is a document that gives permission."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U4-30 parcel",
        "prompt": "He waited all week for the ___ to arrive from the depot.",
        "options": [
            "harbour",
            "mechanic",
            "envelope",
            "parcel"
        ],
        "answer": 3,
        "why": "A parcel is a package sent to you, which is what arrives from a depot. A harbour is where boats tie up, a mechanic repairs cars, and an envelope is the paper cover a letter goes in."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U4-28 mechanic",
        "prompt": "Our car makes a strange noise, so we are taking it to a ___.",
        "options": [
            "hairdresser",
            "mechanic",
            "passenger",
            "crew"
        ],
        "answer": 1,
        "why": "A mechanic repairs cars. A hairdresser cuts hair, a passenger travels in the car rather than mending it, and a crew works on a plane or a ship."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G7 the present perfect continuous",
        "prompt": "Which sentence is correct?",
        "options": [
            "She has been work here for three years.",
            "She is been working here for three years.",
            "She has been working here for three years.",
            "She has being working here for three years."
        ],
        "answer": 2,
        "why": "The present perfect continuous is has been plus the -ing form, and it covers a stretch that runs up to now. The others break that shape: the base verb after been, is for has, and being for been."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G8 the question tag",
        "prompt": "The passengers have their visas, ___?",
        "options": [
            "haven't they",
            "don't they",
            "have they",
            "do they"
        ],
        "answer": 0,
        "why": "The tag repeats the verb of the sentence and turns its sign round: have gives haven't they. Don't they belongs to a sentence with a plain verb, and the two positive tags repeat the sign instead of reversing it."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G28 the past perfect continuous",
        "prompt": "He ___ since morning, so his voice was tired.",
        "options": [
            "sang",
            "had been singing",
            "has been singing",
            "was singing"
        ],
        "answer": 1,
        "why": "A stretch that had already run up to a moment in the past takes had been plus the -ing form. Sang and was singing name the act without the stretch, and has been singing reaches the present instead of that past moment."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U4-P1 I have been + -ing + since",
        "target": "since",
        "prompt": "You started working at nine this morning and you are still working. What do you say?",
        "options": [
            "I have been working since nine.",
            "I am working since nine.",
            "I have been worked since nine.",
            "I have been working for nine."
        ],
        "answer": 0,
        "why": "The stretch that runs up to now is have been plus the -ing form, and since takes the point it started from. The second has no auxiliary, the third puts the passive form where the -ing belongs, and the fourth uses for where the starting point is meant."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U4-P2 How long have you been + -ing?",
        "target": "how long",
        "prompt": "You want to know how much time a colleague has spent working here. What do you ask?",
        "options": [
            "How long she has been working here?",
            "How long is she working here?",
            "How long does she been working here?",
            "How long has she been working here?"
        ],
        "answer": 3,
        "why": "How long asks for the length of a stretch that runs up to now, and the question puts has before the subject. The second keeps the statement order, the third asks about a stretch that is not finished, and the fourth mixes does with been."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D78, line 4 (the weather is bad)",
        "prompt": "In Listening 1, why is the flight late?",
        "options": [
            "Because of the crew.",
            "Because of the weather.",
            "Because of customs.",
            "Because the gate changed."
        ],
        "answer": 1,
        "why": "\"Twenty minutes, the screen says. The weather is bad.\" The crew is mentioned as the condition for taking off, customs is where the visa is shown on arrival, and the gate is given as a number rather than a reason."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D79, line 3 (a room with a view of the harbour)",
        "prompt": "In Listening 2, what did the guest book?",
        "options": [
            "A tent at the campsite.",
            "A room with a harbour view.",
            "A room at the hostel.",
            "A table at the resort."
        ],
        "answer": 1,
        "why": "\"I booked a room with a view of the harbour.\" The campsite, the hostel and the resort are all mentioned as separate places nearby, not as what was booked."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D80, line 10 (the brakes)",
        "prompt": "In Listening 3, what is wrong with the car?",
        "options": [
            "The engine.",
            "The envelope.",
            "The brakes.",
            "The licence."
        ],
        "answer": 2,
        "why": "\"The brakes. We have to replace two parts.\" The envelope is what the parcel came in, and the engine and the licence are not named as the fault."
    }
];
