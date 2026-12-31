// C1U29 exam: 10 items, 5 word, 2 pattern, 3 listening.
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
        "prompt": "In Listening 2, when did a parliamentary committee ask to see the files?",
        "options": [
            "Early in the spring parliamentary session.",
            "At the very end of that same calendar year.",
            "Shortly after the order had been signed.",
            "Never; nobody ever asked to see them."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"In March a parliamentary committee asked to see the files.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what happened to the judge who signed the order?",
        "options": [
            "He stepped aside while it was examined.",
            "He was promoted shortly afterwards.",
            "He retired at the end of that year.",
            "He was never named in public."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The judge had to stand down while the complaint was examined.\""
    }
];
