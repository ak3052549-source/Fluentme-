// The 13-item unit exam for A2 U8 (المواعيد والخطط): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U8. The unit carries four grammar points; the three items take
// going to (A2G15), the present continuous for arrangements (A2G16) and the verb
// after a verb (A2G39). Nothing here repeats the A2 level paper's own A2U8 items,
// which ask postpone and spare: those two cards are left to the level paper so the
// two papers sample different things. Word items sit 3 from section 1 and 2 from
// section 2, the share this unit's sections allow.
export const A2U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U8-1 arrange",
        "prompt": "She can ___ the tickets for Saturday.",
        "options": [
            "refuse",
            "arrange",
            "delay",
            "attend"
        ],
        "answer": 1,
        "why": "To arrange is to organise something in advance. To refuse is to say no, to delay is to make it later, and to attend is to be there."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U8-10 slot",
        "prompt": "The dentist has one ___ left at six.",
        "options": [
            "row",
            "slot",
            "venue",
            "diary"
        ],
        "answer": 1,
        "why": "A slot is a short period booked for one person. A row is a line of seats, a venue is the place an event happens, and a diary is the book you write in."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U8-7 diary",
        "prompt": "Write it in your ___ so you do not forget.",
        "options": [
            "venue",
            "ceremony",
            "diary",
            "flight"
        ],
        "answer": 2,
        "why": "The diary is where appointments are written. A venue is a place, a ceremony is an event, and a flight is the plane journey."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U8-31 venue",
        "prompt": "We changed the ___ because the hall was too small.",
        "options": [
            "venue",
            "diary",
            "flight",
            "reply"
        ],
        "answer": 0,
        "why": "The venue is the place itself, which is what a hall being too small would change. A row is a line of seats, a booking is the arrangement, and a schedule is the plan of times."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U8-37 row",
        "prompt": "There are twenty seats in each ___.",
        "options": [
            "row",
            "gym",
            "flight",
            "reply"
        ],
        "answer": 0,
        "why": "A row is a line of seats. A gym is a place to exercise, a flight is a journey by plane, and a reply is an answer."
    },
    {
        "kind": "grammar",
        "pointId": "A2G15",
        "en": true,
        "covers": "A2G15 going to",
        "prompt": "Which sentence is correct?",
        "options": [
            "We are going attend the wedding.",
            "We going to attend the wedding.",
            "We are going to attend the wedding.",
            "We are going to attending the wedding."
        ],
        "answer": 2,
        "why": "Going to takes the plain verb: going to attend. The missing to, the missing are, and the -ing after to are all wrong."
    },
    {
        "kind": "grammar",
        "pointId": "A2G15",
        "en": true,
        "covers": "A2G16 present continuous for arrangements",
        "prompt": "Which sentence is correct?",
        "options": [
            "I am meet the dentist at six.",
            "I meeting the dentist at six.",
            "I am meeting to the dentist at six.",
            "I am seeing the dentist at six."
        ],
        "answer": 3,
        "why": "An arrangement already made takes am plus the -ing form: I am meeting. The bare verb, the missing am, and the extra to are all wrong."
    },
    {
        "kind": "grammar",
        "pointId": "A2G39",
        "en": true,
        "covers": "A2G39 the verb after a verb",
        "prompt": "Which sentence is correct?",
        "options": [
            "I want to go on Friday, but I am thinking of staying.",
            "I want going on Friday.",
            "I want go on Friday, but I am thinking to stay.",
            "I want to go on Friday, but I am thinking about to staying there."
        ],
        "answer": 0,
        "why": "Want takes to and think of takes -ing: want to go, thinking of staying. The other three put the wrong form after each verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U8-23 invite",
        "target": "invite",
        "prompt": "You want a friend to come to the wedding with you. What do you say?",
        "options": [
            "Would you like to refuse the wedding?",
            "Would you like to come to the wedding?",
            "Would you like to postpone the wedding?",
            "Would you like to host the wedding?"
        ],
        "answer": 1,
        "why": "To invite is to ask someone to come. Refusing is saying no, postponing is moving it later, and hosting is paying for and holding the event."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U8-39 hold",
        "target": "hold",
        "prompt": "You want a seat kept for you until your friend arrives. What do you say?",
        "options": [
            "Could you refuse this seat for me?",
            "Could you delay this seat for me?",
            "Could you hold this seat for me?",
            "Could you postpone this seat for me?"
        ],
        "answer": 2,
        "why": "To hold a seat is to keep it free. Refusing gives it up, delaying makes something later, and postponing moves an event to another time."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D66, line 4 (at six sharp)",
        "prompt": "In Listening 1, when is the appointment?",
        "options": [
            "Tuesday at six.",
            "Thursday at noon.",
            "Monday at nine.",
            "Friday at four."
        ],
        "answer": 0,
        "why": "\"Yes, at six sharp\" for Tuesday. Thursday at noon is the slot in the second text, and Monday at nine and Friday at four belong to the third."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D67, line 11 (accept the wedding, refuse the concert)",
        "prompt": "In Listening 2, which event does the speaker choose to attend?",
        "options": [
            "The concert.",
            "The wedding.",
            "The match.",
            "The theatre."
        ],
        "answer": 1,
        "why": "\"I will accept the invitation and refuse the concert ticket.\" The concert is the one that clashes with the wedding, and the match and the theatre are later in the same week."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D68, line 10 (offer the ticket to Omar)",
        "prompt": "In Listening 3, who is offered the concert ticket?",
        "options": [
            "The aunt at the wedding.",
            "The dentist at the clinic.",
            "Omar, a friend.",
            "The gym class on Friday."
        ],
        "answer": 2,
        "why": "\"I will leave him a voicemail and offer the ticket to Omar.\" The aunt hosts the wedding, the dentist is the appointment, and the gym is a weekly class."
    }
];
