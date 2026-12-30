// The 13-item unit exam for B1 U5 (الدراسة والجامعة): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. The shape the build requires of every unit paper, and
// no new audio: each listening item points at one of the unit's three texts by
// its place in the unit, D81, D82 and D83.
//
// Grammar: B1G10 (first conditional), B1G25 (non-defining relative) and B1G37
// (purpose clauses). Patterns: B1U5-P1 (the person who + verb) and B1U5-P3 (the
// place where + verb), two different targets.
export const B1U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U5-3 essay",
        "prompt": "She wrote a three-page ___ about education for her course.",
        "options": [
            "essay",
            "grade",
            "subject",
            "notebook"
        ],
        "answer": 0,
        "why": "An essay is the piece of writing a course asks for. A grade is the mark it gets, a subject is what the course is about, and a notebook is where you write the notes before the essay."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U5-8 concentrate",
        "prompt": "I cannot ___ in a hot room, so I open the window.",
        "options": [
            "translate",
            "concentrate",
            "correct",
            "spell"
        ],
        "answer": 1,
        "why": "Concentrate is to keep your attention on one thing, which is what a hot room takes away. Revise is to study again, translate is to put words into another language, and correct is to put right what is wrong."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U5-17 lecture",
        "prompt": "The professor gives two ___ a term, and both are in the morning.",
        "options": [
            "folders",
            "lectures",
            "certificates",
            "grades"
        ],
        "answer": 1,
        "why": "A lecture is the class a professor gives. A folder holds papers, a certificate is the document at the end of a course, and a grade is the mark."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U5-31 knowledge",
        "prompt": "The course gave her ___ she uses at work every day.",
        "options": [
            "spelling",
            "progress",
            "revision",
            "knowledge"
        ],
        "answer": 3,
        "why": "Knowledge is what you know, which is what a course can give you and what you then use. Spelling is one narrow skill, progress is movement forward, and revision is the act of studying again."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U5-34 pupil",
        "prompt": "The teacher knows every ___ in the class by name.",
        "options": [
            "lecturer",
            "pupil",
            "professor",
            "classmate"
        ],
        "answer": 1,
        "why": "A pupil is a child at school, which is who a teacher has in a class. A lecturer and a professor teach at a college, and a classmate is a fellow learner rather than one of the teacher's class."
    },
    {
        "kind": "grammar",
        "pointId": "B1G10",
        "en": true,
        "covers": "B1G10 the first conditional",
        "prompt": "Which sentence is correct?",
        "options": [
            "If it will rain tomorrow, we study inside.",
            "If it rains tomorrow, we will study inside.",
            "If it rains tomorrow, we studied inside.",
            "If it rained tomorrow, we will study inside."
        ],
        "answer": 1,
        "why": "The first conditional puts the present in the if-clause and will in the other: if it rains, we will study. Will cannot go after if, and the last two mix the past with the present."
    },
    {
        "kind": "grammar",
        "pointId": "B1G25",
        "en": true,
        "covers": "B1G25 the non-defining relative clause",
        "prompt": "Which sentence is correct?",
        "options": [
            "My brother, that lives in Cairo, is a teacher.",
            "My brother, which lives in Cairo, is a teacher.",
            "My brother, who lives in Cairo, is a teacher.",
            "My brother, who he lives in Cairo, is a teacher."
        ],
        "answer": 2,
        "why": "A clause between commas that adds information about a person takes who, and it replaces the pronoun rather than doubling it. That cannot carry a clause set off by commas, which belongs to things, and the last keeps he as well as who."
    },
    {
        "kind": "grammar",
        "pointId": "B1G27",
        "en": true,
        "covers": "B1G37 the purpose clause",
        "prompt": "Which sentence is correct?",
        "options": [
            "She took notes so that she would not to forget.",
            "She took notes for not forget.",
            "She took notes so as not forgetting.",
            "She took notes so that she would not forget."
        ],
        "answer": 3,
        "why": "So that takes a full clause with would: so that she would not forget. The others put to after would, use for with a bare verb, and put the -ing form after so as not."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U5-P1 The person who + verb",
        "target": "who",
        "prompt": "You are describing a teacher. She works with your class. What do you say?",
        "options": [
            "The teacher which works with us is new.",
            "The teacher where works with us is new.",
            "The teacher who she works with us is new.",
            "The teacher who works with us is new."
        ],
        "answer": 3,
        "why": "Who carries the clause about a person and replaces the pronoun: the teacher who works with us. Which is for things, where is for places, and the third keeps she as well as who."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U5-P3 The place where + verb",
        "target": "where",
        "prompt": "You are describing the room. Your lectures happen there. What do you say?",
        "options": [
            "This is the room which we have lectures.",
            "This is the room where we have lectures.",
            "This is the room who we have lectures.",
            "This is the room where we have lectures in it."
        ],
        "answer": 1,
        "why": "Where carries the clause about a place and replaces the phrase that would follow the verb: the room where we have lectures. Which and who are the wrong kind of word for a place, and the last keeps in it as well as where."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D81, line 7 (I want to teach)",
        "prompt": "In Listening 1, what does the speaker want to do?",
        "options": [
            "Study medicine.",
            "Teach.",
            "Work in a library.",
            "Study physics."
        ],
        "answer": 1,
        "why": "\"I don't want medicine. I want to teach, so education is the course for me.\" Medicine is what the other speaker suggests and then hears refused, and physics is what a classmate chose."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D82, line 3 (the room was too hot)",
        "prompt": "In Listening 2, why could the speaker not concentrate?",
        "options": [
            "The room was hot.",
            "The lecturer spoke quietly.",
            "The seat was far from the front.",
            "The notebook was full."
        ],
        "answer": 0,
        "why": "\"I couldn't concentrate. The room was too hot.\" The lecturer is said to speak fast rather than quietly, the seat is offered as a remedy, and the notebook is where the words go."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D83, line 8 (the pupil who learns two languages)",
        "prompt": "In Listening 3, what did the speaker write the essay about?",
        "options": [
            "A chemistry exam in the first term.",
            "A library and its books.",
            "A pupil with two languages.",
            "A professor and her lectures."
        ],
        "answer": 2,
        "why": "\"I wrote about the pupil who learns two languages at once.\" The library is where the books came from, and the professor and the chemistry exam are not the essay's subject."
    }
];
