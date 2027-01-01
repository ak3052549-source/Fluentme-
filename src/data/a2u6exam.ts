// The 13-item unit exam for A2 U6 (في المدينة): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U6. The unit carries five grammar points; the three items take the
// three its own texts use - A2G11 (through, across, along), A2G12 (when, before,
// after) and A2G37 (must, mustn't, have to) - and leave the other two to the
// practice, rather than asking every point once and testing none of them well.
// Every vocabulary prompt is a new sentence, and every grammar option is a whole
// sentence, so no item can be answered by recognising a bare option it has seen.
export const A2U6_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U6-27 platform",
        "prompt": "The train leaves from ___ three.",
        "options": [
            "pavement",
            "platform",
            "junction",
            "corner"
        ],
        "answer": 1,
        "why": "A platform is the part of the station where the train stops. The pavement is for walking, a junction is where roads meet, and a corner is the bend of a street."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U6-12 tunnel",
        "prompt": "The road goes under the river through a ___.",
        "options": [
            "bridge",
            "tunnel",
            "crossing",
            "square"
        ],
        "answer": 1,
        "why": "A tunnel is the road under the ground or under water. A bridge goes over the river instead, a crossing is where you walk over a street, and a square is an open place in a town."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U6-18 pavement",
        "prompt": "Walk on the ___, not in the road.",
        "options": [
            "pavement",
            "lane",
            "square",
            "platform"
        ],
        "answer": 0,
        "why": "The pavement is the path beside the road, for people walking. A lane is where the cars drive, a square is an open place in a town, and a platform is where you wait for a train."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U6-29 route",
        "prompt": "The driver told us the ___ and the number of the stop.",
        "options": [
            "fare",
            "route",
            "lane",
            "exit"
        ],
        "answer": 1,
        "why": "A route is the line a bus follows. The fare is its price, a lane is one line of traffic, and an exit is the way out."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U6-23 metre",
        "prompt": "The room is four ___ wide.",
        "options": [
            "blocks",
            "kilometres",
            "platforms",
            "metres"
        ],
        "answer": 3,
        "why": "A room is measured in metres. A block and a kilometre are both far longer than a room, and a platform is part of a station."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G11 through, across, along",
        "prompt": "Which sentence is correct?",
        "options": [
            "We walked through the bridge to the other side.",
            "We walked across the bridge to the other side.",
            "We walked along the bridge to the other side.",
            "We walked over across the bridge to the other side."
        ],
        "answer": 1,
        "why": "Across goes from one side to the other. Through would mean inside the bridge, along means beside it, and over across uses two prepositions where one is needed."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G12 when, before, after",
        "prompt": "Which sentence is correct?",
        "options": [
            "When you will reach the light, do not cross.",
            "When you reaching the light, do not cross.",
            "When the light is red, do not cross.",
            "When the light red, do not cross."
        ],
        "answer": 2,
        "why": "A when-clause about the future takes the plain present: when the light is red. Will, the -ing form, and a missing verb are all wrong after when."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G37 must, mustn't, have to",
        "prompt": "Which sentence is correct?",
        "options": [
            "You must to take the bus, but you do not have to change.",
            "You must taking the bus.",
            "You must not to change.",
            "You must take the bus, but you do not have to change."
        ],
        "answer": 3,
        "why": "Must takes the plain verb with no to, and no have to is needed after it for something that is not necessary. The other three put to or -ing after must."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U6-7 crossing",
        "target": "crossing",
        "prompt": "You want to get to the other side of the road. What do you ask?",
        "options": [
            "Where is the corner?",
            "Where is the crossing?",
            "Where is the lane?",
            "Where is the pavement?"
        ],
        "answer": 1,
        "why": "A crossing is the marked place to walk over the road. The corner is the bend, the lane is where the cars drive, and the pavement is the path beside the road."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U6-38 hire",
        "target": "hire",
        "prompt": "You need a car for one day and you do not want to own one. What do you say?",
        "options": [
            "Can I buy a car for the day?",
            "Can I park a car for the day?",
            "Can I hire a car for the day?",
            "Can I wash a car for the day?"
        ],
        "answer": 2,
        "why": "To hire is to pay to use something for a time. To buy is to own it, to park is to leave it somewhere, and to wash is to clean it."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D60, line 4 (three blocks, five hundred metres)",
        "prompt": "In Listening 1, where does the man say to cross the road?",
        "options": [
            "After the bridge, not at the corner.",
            "At the corner, before the bridge.",
            "At the traffic lights, in the lane.",
            "Under the bridge, at the tunnel."
        ],
        "answer": 0,
        "why": "\"Yes, after the bridge. Cross there, not at the corner, and never in the lane.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D61, line 10 (the route number is twelve)",
        "prompt": "In Listening 2, where can he hire a bicycle?",
        "options": [
            "Next to the petrol station.",
            "At the port, near the motorway.",
            "In the square, opposite the station.",
            "On the metro platform."
        ],
        "answer": 0,
        "why": "\"There is a shop next to the petrol station.\" The port is where the guide gives a tour, and the square is where the station faces."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D62, line 4 (twenty dollars for one person)",
        "prompt": "In Listening 3, how much is the fare for one person?",
        "options": [
            "Five dollars.",
            "Twenty dollars.",
            "Twenty-five dollars.",
            "Forty dollars."
        ],
        "answer": 1,
        "why": "\"Twenty dollars for one person, and a bicycle is five more.\" Five is the bicycle, twenty-five is the two together, and forty is the minutes the trip takes."
    }
];
