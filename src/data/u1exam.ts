// The 12-item unit exam for A1 U1 (التحيات والتعريف بالنفس): 6 vocabulary, 2
// pattern, 3 listening, 1 grammar. A1's authored shape at its own size - B2 is
// 13 at 6.5 word / 3 listen / 2 pattern / 1.5 grammar - and no new audio: every
// listening item points at a dialogue the unit already has, by its place in
// UNIT_TEXTS.U1, which is the same order the unit's step list numbers as
// استماع ١ to ٥ (App.tsx draws that number from the same array).
// Every vocabulary item asks a sense one of the unit's own cards teaches, and
// every prompt is a new sentence rather than a copy of a card, a drill or a
// dialogue line.
export const U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "U1-9 excuse me",
        "prompt": "____, is this seat free?",
        "options": [
            "Goodbye",
            "Excuse me",
            "Thank you",
            "Welcome"
        ],
        "answer": 1,
        "why": "Excuse me is what you say to get a stranger's attention before a question. The others end or answer a conversation."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "U1-18 work (verb, against U1-17 live and U1-12 meet)",
        "prompt": "I ___ in a bank in the centre of town, from nine to five.",
        "options": [
            "work",
            "live",
            "meet",
            "thank"
        ],
        "answer": 0,
        "why": "Work is what you do at a job. Live would take a home, and the hours nine to five are the job."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "U1-17 live",
        "prompt": "We ___ near the park, so the children walk to school.",
        "options": [
            "work",
            "welcome",
            "live",
            "excuse"
        ],
        "answer": 2,
        "why": "Live is where your home is, and near the park is a home, not a job."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "U1-16 from",
        "prompt": "My friend is ___ Italy, but she lives in Cairo now.",
        "options": [
            "at",
            "from",
            "on",
            "of"
        ],
        "answer": 1,
        "why": "From names the country a person comes from. At and on would name a place or a time, not an origin."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "U1-7 thank you",
        "prompt": "___ for the help. That was kind of you.",
        "options": [
            "Please",
            "Sorry",
            "Thank you",
            "Welcome"
        ],
        "answer": 2,
        "why": "Thank you answers a kindness. Please asks for something, Sorry apologises, and Welcome greets someone arriving."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "U1-10 welcome",
        "prompt": "___ to our school. Come in and sit down.",
        "options": [
            "Sorry",
            "Goodbye",
            "Welcome",
            "Excuse"
        ],
        "answer": 2,
        "why": "Welcome greets someone arriving. Sorry apologises and Goodbye is for leaving."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "G13 be: yes/no questions (with G11 affirmative as the contrast)",
        "prompt": "Which question is correct?",
        "options": [
            "Does your friend is from Italy?",
            "Your friend is from Italy.",
            "Are your friend from Italy?",
            "Is your friend from Italy?"
        ],
        "answer": 3,
        "why": "A be-question puts is before the subject: Is your friend from Italy? The first breaks G13's rule that be takes no do-support, the second is a statement and not a question at all, and the third uses are with one friend, which breaks G11's table."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "U1-12 meet, phrases: Nice to meet you",
        "prompt": "You meet someone for the first time, and they say hello. Which reply fits?",
        "options": [
            "I'm fine, thanks.",
            "Nice to meet you too.",
            "See you later.",
            "I'm sorry, I don't understand."
        ],
        "answer": 1,
        "target": "nice to meet you",
        "why": "The reply repeats the meeting phrase and adds too. The others answer how are you, say goodbye, and say you did not understand."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "U1-8 sorry, phrases: I'm sorry, I don't understand",
        "prompt": "Someone says a word you did not catch, and you want it said again politely. Which sentence do you use?",
        "options": [
            "My brother lives near the market.",
            "The lesson starts at eight.",
            "I'm sorry, I don't understand.",
            "She works in a hospital."
        ],
        "answer": 2,
        "target": "sorry",
        "why": "I'm sorry, I don't understand is the polite way to say you missed the words. The other three are statements about a brother, a time and a job."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D1, line 3 (\"I'm from Italy\")",
        "prompt": "In Listening 1, where is Marco from?",
        "options": [
            "Italy",
            "Egypt",
            "England",
            "Milan"
        ],
        "answer": 0,
        "why": "\"I'm from Italy. My name is Marco.\" Milan is the city he lives in, not the country he is from."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D16, last line (the bakery at the corner, opens at six)",
        "prompt": "In Listening 2, what is the new neighbour told about buying bread?",
        "options": [
            "The supermarket, which closes at six.",
            "The bakery at the corner, which opens at six.",
            "There is nowhere to buy bread nearby.",
            "He can buy bread from Samir in the morning."
        ],
        "answer": 1,
        "why": "\"The bakery at the corner, it opens at six.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 5,
        "covers": "D43, lines 3-10 (sign for the parcel, it is paid)",
        "prompt": "In Listening 5, what does the man at the door ask the neighbour to do?",
        "options": [
            "Pay for the parcel.",
            "Carry the parcel upstairs.",
            "Sign for the parcel.",
            "Open the parcel for him."
        ],
        "answer": 2,
        "why": "\"Can you sign here?\" and then \"No, it's paid\" - so nothing to pay, and the parcel is light, so nothing to carry."
    }
];
