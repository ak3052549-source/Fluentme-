// The 13-item unit exam for B2U33: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U33_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ started in the kitchen and left twelve families outside.",
        "options": [
            "fire",
            "list",
            "refuge",
            "carton"
        ],
        "answer": 0,
        "why": "The fire is the event that empties a building and fills a hall."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Without ___, the desk can only write a street and a name.",
        "options": [
            "Sanitation",
            "Protection",
            "Identity",
            "Distribution"
        ],
        "answer": 2,
        "why": "Identity is the paper that says who someone is, and without it a street and a name are all the desk can record."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was divided by curtains into forty beds.",
        "options": [
            "cupboard",
            "dormitory",
            "translator",
            "minor"
        ],
        "answer": 1,
        "why": "The dormitory is the room with the beds in rows, and it was built for forty."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The inspector failed the hall on ___ before he looked at the beds.",
        "options": [
            "Clothing",
            "Poverty",
            "Search"
        ,
            "Sanitation"],
        "answer": 3,
        "why": "Sanitation is the part of a shelter that fails first, and here it failed before the beds were looked at."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "No ___ can be housed without a signature from a parent.",
        "options": [
            "widow",
            "stranger",
            "minor",
            "volunteer"
        ],
        "answer": 2,
        "why": "A minor is anyone under eighteen, and the form cannot be finished without an adult named beside them."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ decides which of the two it is: the bed or the hospital.",
        "options": [
            "paramedic",
            "carton",
            "relative",
            "list"
        ],
        "answer": 0,
        "why": "The paramedic decides whether it is the bed or the hospital."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence concedes a case that may never happen?",
        "options": [
            "If every volunteer comes, we can take forty tonight as planned.",
            "Even though the volunteers came, we took forty tonight without them.",
            "Because every volunteer came, we took forty tonight and thanked them."
        ,
            "Even if every volunteer comes, we cannot take forty tonight."],
        "answer": 3,
        "why": "even if concedes a case that does not change the outcome."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“Even though the translator came, the forms took two hours.” What does this sentence do?",
        "options": [
            "It supposes something that may not happen at all.",
            "It states a fact and a result that happened anyway.",
            "It gives a condition for the forms taking two hours.",
            "It explains why the forms were quick that morning."
        ],
        "answer": 1,
        "why": "even though states a fact that is already true, and the result happened anyway."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The family gave two neighbours and a dog a room for the night. Which sentence puts the pronoun in the right place?",
        "options": [
            "The family took them in for the night.",
            "The family took in them for the night.",
            "The family took in to them for the night.",
            "The family took them for the night in."
        ],
        "answer": 0,
        "why": "Take in is separable: a pronoun goes between take and in.",
        "target": "take in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You collect the blankets from the warehouse at seven. Which sentence puts the pronoun in the right place?",
        "options": [
            "We pick up them from the warehouse.",
            "We pick up to them from the warehouse.",
            "We pick them up from the warehouse.",
            "We pick them from the warehouse up."
        ],
        "answer": 2,
        "why": "Pick up is separable: a pronoun goes between pick and up.",
        "target": "pick up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the woman write the man's street instead of his identity number?",
        "options": [
            "Because he forgot the number in the rush.",
            "Because the papers burned with the flat.",
            "Because the translator is late again today.",
            "Because he is not on the shelter list yet."
        ],
        "answer": 1,
        "why": "\"I have no identity papers. They are in the flat.\" and the flat burned.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the woman say about the pipes?",
        "options": [
            "They will freeze tonight.",
            "They are already frozen.",
            "They are the real emergency."
        ,
            "They are a Monday problem."],
        "answer": 3,
        "why": "\"The pipes can wait until Monday. Tonight cannot.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why does the woman refuse to break the cupboard open?",
        "options": [
            "The blankets are not in it any more, she says.",
            "The key is with her, in the pocket of her coat.",
            "It takes an hour and it keeps the cupboard.",
            "The caretaker is coming at seven with the key."
        ],
        "answer": 2,
        "why": "\"It takes an hour and it keeps the cupboard.\"",
        "listenIndex": 3
    }
];
