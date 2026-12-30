// The 13-item unit exam for B1 U6 (المشاعر والشخصية): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. The shape the build requires of every unit paper, and
// no new audio: each listening item points at one of the unit's three texts by
// its place in the unit, D84, D85 and D86.
//
// Grammar: B1G22 (as much as / as many as), B1G31 (adjective + that) and B1G34
// (evaluative it). Patterns: B1U6-P1 (I'm confused about + noun) and B1U6-P4
// (It's sensible to + verb), two different targets.
export const B1U6_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U6-8 grateful",
        "prompt": "I am ___ for the help you gave me last week.",
        "options": [
            "lonely",
            "pale",
            "grateful",
            "confused"
        ],
        "answer": 2,
        "why": "Grateful is the feeling you have towards someone who helped you. Lonely is about being alone, pale is about colour, and confused is about not understanding."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U6-10 mood",
        "prompt": "He is in a good ___ today, so ask him now.",
        "options": [
            "mood",
            "attitude",
            "respect",
            "influence"
        ],
        "answer": 0,
        "why": "A mood is how someone feels at a moment, which is what changes from day to day. An attitude is how someone thinks over time, respect is what you give someone, and influence is what changes another person."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U6-16 generous",
        "prompt": "She paid for everyone's dinner. That was very ___ of her.",
        "options": [
            "careless",
            "cruel",
            "shy",
            "generous"
        ],
        "answer": 3,
        "why": "Generous is giving freely, which is what paying for everyone shows. Careless is not paying attention, cruel is hurting people, and shy is being afraid of strangers."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U6-24 admit",
        "prompt": "He will not ___ that he forgot the meeting.",
        "options": [
            "ignore",
            "admit",
            "persuade",
            "warn"
        ],
        "answer": 1,
        "why": "To admit is to say something against yourself is true. To ignore is to pay it no attention, to persuade is to make someone agree, and to warn is to tell someone about danger."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U6-34 reliable",
        "prompt": "She always arrives on time and never forgets. She is very ___.",
        "options": [
            "silly",
            "careless",
            "reliable",
            "lonely"
        ],
        "answer": 2,
        "why": "Reliable is someone you can count on, which is what arriving on time shows. Silly is foolish, careless is not paying attention, and lonely is being alone."
    },
    {
        "kind": "grammar",
        "pointId": "B1G22",
        "en": true,
        "covers": "B1G22 as many as",
        "prompt": "Which sentence is correct?",
        "options": [
            "There are as much seats as there are students.",
            "There are as many seats than there are students.",
            "There are as many seat as there are students.",
            "There are as many seats as there are students."
        ],
        "answer": 3,
        "why": "Seats are countable, so the comparison is as many as, and the noun keeps its plural on both sides. Much belongs to uncountable nouns, than replaces the second as, and the last drops the plural."
    },
    {
        "kind": "grammar",
        "pointId": "B1G31",
        "en": true,
        "covers": "B1G31 adjective + that + clause",
        "prompt": "Which sentence is correct?",
        "options": [
            "She was surprised that the shop was closed.",
            "She was surprised to the shop was closed.",
            "She was surprised that the shop be closed.",
            "She was surprised the shop was closed it."
        ],
        "answer": 0,
        "why": "An adjective of feeling takes that and then a whole clause: surprised that the shop was closed. The second puts to where that belongs, the third uses be for was, and the last keeps it after the clause."
    },
    {
        "kind": "grammar",
        "pointId": "B1G34",
        "en": true,
        "covers": "B1G34 the evaluative it sentence",
        "prompt": "Which sentence is correct?",
        "options": [
            "It is strange the nobody noticed the mistake.",
            "It is strange that nobody noticed the mistake.",
            "It is strange to nobody noticed the mistake.",
            "It is strange that nobody notice the mistake."
        ],
        "answer": 1,
        "why": "The evaluative it takes that and then a full clause: it is strange that nobody noticed. The first drops that, the third puts to in its place, and the fourth uses the base verb where the past belongs."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U6-P1 I'm confused about + noun",
        "target": "confused about",
        "prompt": "You do not understand the instructions the manager left. What do you say?",
        "options": [
            "I'm confusing about the instructions.",
            "I'm confused of the instructions.",
            "I'm confused about the instructions.",
            "I'm confused about to the instructions."
        ],
        "answer": 2,
        "why": "The person who does not understand is confused, and the thing is confusing; about names what the confusion is about. The first uses the -ing form for the person, the second the wrong preposition, and the fourth keeps to after about."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U6-P4 It's sensible to + verb",
        "target": "sensible to",
        "prompt": "You think studying every morning is a good idea. What do you say?",
        "options": [
            "It's sensible study every morning.",
            "It's sensible for study every morning.",
            "It's sensible to studying every morning.",
            "It's sensible to study every morning."
        ],
        "answer": 3,
        "why": "It is sensible to plus the base verb is how a good idea is judged. The first drops the to, the second uses for, and the third puts the -ing form after to."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D84, line 4 (confused about the new job)",
        "prompt": "In Listening 1, what is the speaker confused about?",
        "options": [
            "The new job.",
            "The breakfast.",
            "The weather.",
            "The rent."
        ],
        "answer": 0,
        "why": "\"I'm confused about the new job, and I can't sleep.\" Breakfast is what the other speaker asks about and is told was eaten, and the weather and the rent are not mentioned."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D85, line 9 (careless with keys)",
        "prompt": "In Listening 2, what is the new flatmate careless with?",
        "options": [
            "Money.",
            "Keys.",
            "Rent.",
            "Time."
        ],
        "answer": 1,
        "why": "\"He's careful with money, but he's careless with keys.\" Money is the thing he is careful with, and rent is paid on time."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D86, line 3 (frightened of him)",
        "prompt": "In Listening 3, why does the speaker not want to ask the manager?",
        "options": [
            "The manager is cruel to everyone.",
            "The manager is cheerful with him.",
            "He frightens the speaker.",
            "The speaker was late again."
        ],
        "answer": 2,
        "why": "\"No. I'm frightened of him, honestly.\" The other speaker says he is not frightening and calls him quiet, and neither cruelty nor lateness is mentioned."
    }
];
