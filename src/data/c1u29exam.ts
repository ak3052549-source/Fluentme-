// C1U29 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U29_EXAM = [
    {
        "kind": "word",
        "prompt": "She paid ___ and left the same afternoon.",
        "q": "She paid ___ and left the same afternoon.",
        "options": [
            "bail",
            "exile",
            "petition",
            "coup"
        ],
        "answer": 0,
        "why": "Bail is the money that lets an accused person leave until the trial."
    },
    {
        "kind": "word",
        "prompt": "By Friday the sheet of names had reached nine thousand. It was a ___.",
        "q": "Which word names that sheet? ___",
        "options": [
            "inmate",
            "constitution",
            "petition",
            "militia"
        ],
        "answer": 2,
        "why": "A petition is a written request that people sign."
    },
    {
        "kind": "word",
        "prompt": "Only the ___ can change the rule, not the ministry.",
        "q": "Only the ___ can change the rule, not the ministry.",
        "options": [
            "magistrate",
            "legislature",
            "senator",
            "prosecutor"
        ],
        "answer": 1,
        "why": "The legislature is the body that makes laws."
    },
    {
        "kind": "word",
        "prompt": "For eleven days nobody could bring a case at all. It followed a ___.",
        "q": "Which word names what had happened? ___",
        "options": [
            "republic",
            "injustice",
            "curriculum"
        ,
            "coup"],
        "answer": 3,
        "why": "A coup is a sudden seizure of power."
    },
    {
        "kind": "word",
        "prompt": "Armed men who were not soldiers held the road for a week. They were a ___.",
        "q": "Which word names them? ___",
        "options": [
            "senator",
            "bail",
            "militia",
            "gene"
        ],
        "answer": 2,
        "why": "A militia is an armed group outside the army."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the elderly wait longest for a hearing in that region.",
            "the elderlies wait longest for a hearing in that region.",
            "an elderly wait longest for a hearing in that region.",
            "elderly wait longest for a hearing in that region."
        ],
        "answer": 0,
        "why": "The plus an adjective names a group, and the adjective never takes a plural."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the usher showed us in and an usher said nothing.",
            "usher showed us in and usher said nothing.",
            "an usher showed us in and an usher said nothing."
        ,
            "an usher showed us in and the usher said nothing."],
        "answer": 3,
        "why": "A introduces the first mention and the the second, when the reader knows which one."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the witnesses in that province are rarely told the date.",
            "witnesses in that province are rarely told the date.",
            "a witnesses in that province are rarely told the date.",
            "witness in that province are rarely told the date."
        ],
        "answer": 1,
        "why": "People in general take a plural with no article."
    },
    {
        "kind": "pattern",
        "q": "The judge stepped aside for the length of the inquiry. Which sentence says this?",
        "options": [
            "The judge stood down.",
            "The judge stood down it.",
            "The judge stood it down.",
            "The judge was stood down the complaint."
        ],
        "answer": 0,
        "target": "stand down",
        "why": "Stand down is intransitive, so it takes no object."
    },
    {
        "kind": "pattern",
        "q": "The request for an inquiry was made in public by three lawyers. Which sentence says this?",
        "options": [
            "They called an inquiry for.",
            "They called for to an inquiry.",
            "They called for an inquiry.",
            "They were called in for an inquiry."
        ],
        "answer": 2,
        "target": "call for",
        "why": "Call for takes for before the thing asked for."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, when did the prosecutor withdraw the charge?",
        "options": [
            "After the hearing had ended for the day.",
            "Before he answered the question.",
            "On the second day of the hearings.",
            "When the hearing had already ended."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The prosecutor withdrew the charge before he answered.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, who has the rest of the files?",
        "options": [
            "A magistrate.",
            "A committee clerk.",
            "The ministry."
        ,
            "A senator."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Some. The rest are with a senator who has not read them.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what can the state seize?",
        "options": [
            "The records.",
            "The court.",
            "The building.",
            "The files."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The building, yes. The records belong to the court.\""
    }
];
