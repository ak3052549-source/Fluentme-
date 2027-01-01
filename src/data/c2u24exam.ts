// C2U24 exam: thirteen items in the 5/3/2/3 shape, Reading and Use of English Part 5.
export const C2U24_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the covering letter was wrong for the occasion: it addressed a colleague as Dear Sir.",
        "options": ["formality", "length", "cadence", "brevity"],
        "answer": 0,
        "why": "Formality is the level of speech a situation asks for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Each ___ in the sentence pushes the person who decided out of sight.",
        "options": [
            "periphrasis",
            "tautology",
            "nominalisation",
            "ellipsis"
        ],
        "answer": 2,
        "why": "A nominalisation turns the verb into a noun and turns the actor out with it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ is what makes a two-page memo possible.",
        "options": [
            "Ornament",
            "Concision",
            "Redundancy",
            "Periphrasis"
        ],
        "answer": 1,
        "why": "Concision is the fewest words that still carry the meaning."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the newsroom kept the readers out of the story.",
        "options": ["punctuation", "cadence", "cohesion", "argot"],
        "answer": 3,
        "why": "Argot is the words a group uses to keep others out."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The paper changed its style when it realised its ___ had aged.",
        "options": [
            "vernacular",
            "propriety",
            "readership",
            "decorum"
        ],
        "answer": 2,
        "why": "A readership is the readers a text assumes and writes for."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence carries the action and its actor in one clause?",
        "options": [
            "On finishing the second read, she cut the last page.",
            "On the finishing of the second read, she cut the last page.",
            "With finishing the second read, she cut the last page.",
            "On finish the second read, she cut the last page."
        ],
        "answer": 0,
        "why": "On + -ing carries the action and its actor together, which is the verbal half of the shift."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence puts the action in a noun and names the actor after by?",
        "options": [
            "The cutting of the last page of the editor shortened the piece.",
            "The cut of the last page by the editor shortened the piece.",
            "The cutting the last page by the editor shortened the piece."
        ,
            "The cutting of the last page by the editor shortened the piece."],
        "answer": 3,
        "why": "The action becomes a noun, and the actor follows by rather than of."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence leaves the actor out of the nominal half?",
        "options": [
            "The removing of the third clause made the minute shorter.",
            "The removal of the third clause made the minute shorter.",
            "The removal from the third clause made the minute shorter.",
            "The removal of the third clause by made the minute shorter."
        ],
        "answer": 1,
        "why": "The nominal half names the action and leaves nothing where the actor would stand."
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence opens with on + -ing and keeps its actor?",
        "options": [
            "On reading the draft again, the editor stopped at the second page.",
            "On the reading of the draft again, the editor stopped at the second page.",
            "On read the draft again, the editor stopped at the second page.",
            "On she reading the draft again, the editor stopped at the second page."
        ],
        "answer": 0,
        "why": "On + -ing takes the verb and its subject in one clause and no article before it.",
        "target": "on reading the draft"
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence uses the + noun + of without a second of?",
        "options": [
            "The rejection the proposal came after the second reading.",
            "The rejecting of the proposal came after the second reading.",
            "The rejection of the proposal came after the second reading.",
            "The rejection of the proposal by came after the second reading."
        ],
        "answer": 2,
        "why": "The + noun + of carries the action as a noun, and of is not dropped.",
        "target": "the rejection of the proposal"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the writer say she took out?",
        "options": [
            "The adjectives and half of every pair.",
            "The second clause of every sentence.",
            "The ornament and the middle section.",
            "The claim and the sentence that carries it."
        ],
        "answer": 0,
        "why": "\"I took out the adjectives and the second half of every pair.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the speaker say the jargon does?",
        "options": [
            "It keeps the reader outside.",
            "It makes the argument sound decided.",
            "It teaches the reader the register.",
            "It names the readership the level assumed."
        ],
        "answer": 0,
        "why": "\"The jargon is worse, because it is quick and it keeps the reader outside.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the reader say about the word 'this'?",
        "options": [
            "It points at nothing.",
            "It repeats the claim above it.",
            "It names the list that follows.",
            "It hides the verb in the clause."
        ],
        "answer": 0,
        "why": "\"Here, where the third paragraph starts with 'this' and I cannot find what it points to.\""
    }
];
