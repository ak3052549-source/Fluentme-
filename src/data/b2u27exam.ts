// The 13-item unit exam for B2U27: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U27_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Doing the same thing again until the tenth show is as tight as the first is ___.",
        "options": [
            "Repetition",
            "Tension",
            "Volume",
            "Scenery"
        ],
        "answer": 0,
        "why": "Repetition is doing it again until the tenth time is the same as the first - the sentence now names that sense instead of leaving it to be inferred."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Nobody ___ him, so he stood in silence until the audience laughed.",
        "options": [
            "clapped",
            "prompted",
            "bowed",
            "cheered"
        ],
        "answer": 1,
        "why": "To prompt is to give an actor the words they have lost, and nobody did it for him."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is the small silence that holds the line before the answer.",
        "options": [
            "whistle",
            "mask",
            "beat",
            "nod"
        ],
        "answer": 2,
        "why": "A beat is the pause the actor holds before answering; the answer lands after it, not inside it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ hides the face, so the actor works with the body.",
        "options": [
            "script",
            "mask",
            "costume",
            "drill"
        ],
        "answer": 1,
        "why": "A mask is worn over the face, which is why the body has to carry the expression."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ rewrote the last scene the night before opening.",
        "options": [
            "playwright",
            "scenery",
            "audition",
            "solo"
        ],
        "answer": 0,
        "why": "The playwright is the person who wrote the play."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ turns up on time whether or not the audience is big.",
        "options": [
            "professional",
            "terrified",
            "nervous",
            "amateur"
        ],
        "answer": 0,
        "why": "A professional turns up on time and does the work the same way, whatever the size of the audience."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence reduces “the actor who is standing by the door” correctly?",
        "options": [
            "The actor who standing by the door is the understudy.",
            "The actor stands by the door is the understudy.",
            "The actor standing by the door is the understudy.",
            "The actor stood by the door is the understudy."
        ],
        "answer": 2,
        "why": "Who is standing becomes standing: the relative pronoun and the auxiliary both go."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence cannot be reduced to an -ing clause?",
        "options": [
            "The pages which are lying on the table are the new script.",
            "The woman who is singing the solo was here yesterday.",
            "The play which was written in 1998 is still performed.",
            "The man who is walking to the mark is the director."
        ],
        "answer": 2,
        "why": "A passive relative (which was written) cannot take -ing; it would need being written."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want the last line said loudly enough for the back row. Which sentence puts the pronoun in the right place?",
        "options": [
            "Call it out so the back row hears it.",
            "Call out it so the back row hears it.",
            "Call out to it so the back row hears it.",
            "Call it so the back row hears it out."
        ],
        "answer": 0,
        "why": "Call out is separable: a pronoun goes between call and out.",
        "target": "call out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "One actor in a cast of twelve is the one the room watches. Which sentence says this?",
        "options": [
            "One actor stands out in the cast.",
            "One actor stands out the cast.",
            "One actor stands the cast out in.",
            "One actor stands out to the cast."
        ],
        "answer": 0,
        "why": "Stand out takes no object: the person who is noticed is the subject.",
        "target": "stand out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the director ask the woman to do at the entrance?",
        "options": [
            "Take one step forward and hold it.",
            "Stand still and let the room wait.",
            "Whisper the first line to the room.",
            "Wait for the laugh before moving."
        ],
        "answer": 1,
        "why": "\"Stand still and let the room wait.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the woman say about a guessed cue?",
        "options": [
            "It is better than a late one.",
            "It is worse than a late one.",
            "It is the same as a late one.",
            "It is the only cue in the dark."
        ],
        "answer": 1,
        "why": "\"Never guess a cue; a guessed cue is worse than a late one.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman say about standing out?",
        "options": [
            "It is never the one who decided to.",
            "It is always the loudest actor.",
            "It happens in the rehearsal.",
            "It is decided by the playwright."
        ],
        "answer": 0,
        "why": "\"One of us always stands out, and it is never the one who decided to.\"",
        "listenIndex": 3
    }
];
