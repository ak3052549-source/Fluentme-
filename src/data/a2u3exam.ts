// The 13-item unit exam for A2 U3 (عند الطبيب): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U3. The unit teaches two grammar points, A2G5 (should, for
// advice) and A2G6 (to, because and so), so the three grammar items ask A2G5
// twice in different frames and A2G6 once. Every vocabulary prompt is a new
// sentence rather than a copy of a card, a drill or a dialogue line.
export const A2U3_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U3-11 headache",
        "prompt": "The light hurts my eyes and I have a bad ___.",
        "options": [
            "fever",
            "dose",
            "headache",
            "temperature"
        ],
        "answer": 2,
        "why": "A headache is the pain in your head, and bright light makes it worse. A fever and a temperature are the body's heat, and a dose is how much medicine you take."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U3-10 hurt",
        "prompt": "My knee ___ after the long walk.",
        "options": [
            "hurts",
            "examines",
            "breathes",
            "rests"
        ],
        "answer": 0,
        "why": "Hurt is the pain itself, so the knee hurts. To examine is what the doctor does, to breathe is air in and out, and to rest is to stop and be still."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U3-29 dose",
        "prompt": "The label on the box tells you the ___ for each day.",
        "options": [
            "rest",
            "dose",
            "advice",
            "exercise"
        ],
        "answer": 1,
        "why": "The dose is how much medicine to take and how often, and the label carries it. Rest, advice and exercise are not measured on the box."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U3-17 fever",
        "prompt": "Her forehead is hot, so she has a ___.",
        "options": [
            "dose",
            "tablet",
            "rest",
            "fever"
        ],
        "answer": 3,
        "why": "A fever is a body that is too hot. A dose is an amount of medicine, a tablet is the pill itself, and rest is what she needs after."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U3-37 avoid",
        "prompt": "The doctor told me to ___ sweet drinks and late nights.",
        "options": [
            "examine",
            "breathe",
            "avoid",
            "hurt"
        ],
        "answer": 2,
        "why": "To avoid is to keep away from something, which is what the doctor wants for sweet drinks and late nights. To examine is a doctor's check, and to breathe and to hurt do not fit the sentence."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G5 should (advice)",
        "prompt": "Your friend has a fever. Which sentence tells him what to do?",
        "options": [
            "He should to stay in bed.",
            "He should stays in bed.",
            "He should staying in bed.",
            "He should stay in bed."
        ],
        "answer": 3,
        "why": "Should takes the plain verb with no to and no ending: he should stay. The other three add to, an -s or an -ing after should, which it never takes."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G5 should (advice)",
        "prompt": "Which sentence is correct?",
        "options": [
            "She should drinks more water.",
            "She should drinking more water.",
            "She should drink more water.",
            "She should to drink more water."
        ],
        "answer": 2,
        "why": "After should the verb stays plain, so she should drink. The -s, the -ing and the to are all the mistakes should does not allow."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G6 to, because and so",
        "prompt": "Which sentence is correct?",
        "options": [
            "I went to the clinic because I had a fever.",
            "I went to the clinic so I had a fever.",
            "I went to the clinic to I had a fever.",
            "Because I had a fever so I went to the clinic."
        ],
        "answer": 0,
        "why": "Because gives the reason for the visit, so the fever clause follows it. So would put the reason the wrong way round, to needs a plain verb after it, and because with so in one sentence is not English."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U3-1 appointment",
        "target": "appointment",
        "prompt": "You want to see the doctor this afternoon. What do you say on the phone?",
        "options": [
            "Could I make an appointment for this afternoon?",
            "Could I make an appointment for the insurance?",
            "Could I make a prescription for this afternoon?",
            "Could I make a symptom for this afternoon?"
        ],
        "answer": 0,
        "why": "An appointment is the time you book with the doctor. The insurance is the paper you show at the desk, and a prescription and a symptom are not things you book."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U3-27 prescription",
        "target": "prescription",
        "prompt": "You are at the pharmacy and the pharmacist asks what you need. What do you say?",
        "options": [
            "I have a prescription from the doctor.",
            "I have a receipt from the doctor.",
            "I have an appointment from the doctor.",
            "I have a symptom from the doctor."
        ],
        "answer": 0,
        "why": "The prescription is the paper the doctor writes for the pharmacy. A receipt comes from a shop after you pay, an appointment is a booked time, and a symptom is what you feel."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D51, line 3 (wait in reception)",
        "prompt": "In Listening 1, where does the nurse tell the patient to wait?",
        "options": [
            "In the doctor's room.",
            "In reception.",
            "At the pharmacy.",
            "Outside the clinic."
        ],
        "answer": 1,
        "why": "\"Please wait in reception. The nurse will call you.\" The pharmacy is mentioned in the second text, not here, and the patient does not go straight into the doctor's room."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D52, line 7 (blood pressure is fine)",
        "prompt": "In Listening 2, what does the doctor say about the patient's blood pressure?",
        "options": [
            "It is high.",
            "It is low.",
            "It is fine.",
            "It is not checked."
        ],
        "answer": 2,
        "why": "\"Your temperature is high, but your blood pressure is fine.\" It is the temperature that is high, and the pressure was checked."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D53, line 8 (keep the rest one more week)",
        "prompt": "In Listening 3, how long must the patient keep resting?",
        "options": [
            "Two more days.",
            "One more week.",
            "One more month.",
            "Until Friday next week."
        ],
        "answer": 1,
        "why": "\"Keep the rest for one more week, and sleep eight hours.\" Two days was the first visit's advice, and nothing is said about a month."
    }
];
