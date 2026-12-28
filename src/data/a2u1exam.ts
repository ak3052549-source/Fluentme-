// The 13-item unit exam for A2 U1 (أول لقاء في العمل): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size - thirteen items, five
// word - and no new audio: every listening item points at one of the unit's
// three texts by its place in UNIT_TEXTS.A2U1, which is the same order the unit
// numbers as استماع ١ to ٣. Every vocabulary item asks a sense one of the unit's
// own cards teaches, and every prompt is a new sentence rather than a copy of a
// card, a drill or a dialogue line.
export const A2U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U1-4 team",
        "prompt": "Our ___ has five people, and we all sit in the same room.",
        "options": [
            "customer",
            "meeting",
            "team",
            "signature"
        ],
        "answer": 2,
        "why": "A team is the group of people you work with. A customer is the person you serve, a meeting is what the group sits in, and a signature is what one person writes."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U1-15 form",
        "prompt": "This ___ asks for my name and my date of birth. Where do I write them?",
        "options": [
            "form",
            "document",
            "photocopy",
            "signature"
        ],
        "answer": 0,
        "why": "The form is the paper with the spaces you fill in, which is why you ask where your name goes. A document is any paper, a photocopy is a copy of one, and a signature goes on a form rather than being one."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U1-23 borrow (against A2U1-24 lend)",
        "prompt": "My pen is at home. Could I ___ yours until lunchtime?",
        "options": [
            "lend",
            "explain",
            "notice",
            "borrow"
        ],
        "answer": 3,
        "why": "You borrow what you take and will give back; you lend what you hand over. The speaker wants the pen for himself, so he borrows it."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U1-43 notice",
        "prompt": "He did not ___ that the meeting had moved to ten, so he arrived late.",
        "options": [
            "spell",
            "notice",
            "explain",
            "worry"
        ],
        "answer": 1,
        "why": "Notice is to see something that is there, like a change to a time. Repeat and spell are about words, and worry is what you do about a problem, not how you find one."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U1-34 mistake",
        "prompt": "Sorry, that was my ___. I wrote the wrong date on the form.",
        "options": [
            "signature",
            "document",
            "mistake",
            "favour"
        ],
        "answer": 2,
        "why": "A mistake is the thing you did wrong. A signature and a document are things on the paper, and a favour is a kindness you do for someone."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G1 could for polite requests",
        "prompt": "Which question asks for something politely?",
        "options": [
            "Could you opened the window, please?",
            "You open the window, please.",
            "Could you open the window, please?",
            "Could you opening the window, please?"
        ],
        "answer": 2,
        "why": "Could takes the bare verb: Could you open. The first puts a past form after could, the second is a command with a please on it, and the third puts the -ing form where the bare verb belongs."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G2 reflexive pronouns",
        "prompt": "Which sentence is correct?",
        "options": [
            "I introduced me to the team.",
            "I introduced myself to the team.",
            "I introduced myself to me.",
            "I introduced myself to the team myself."
        ],
        "answer": 1,
        "why": "When the person doing and receiving the action is the same, the object is the reflexive: myself, once. The first uses me, the third puts the reflexive after the place instead of after the verb, and the fourth says myself twice for one action."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G31 subject, object and possessive pronouns",
        "prompt": "Which sentence is correct?",
        "options": [
            "My manager called I, so I called she back.",
            "My manager called me, so I called her back.",
            "My manager called mine, so I called hers back.",
            "My manager called me, and then I called she."
        ],
        "answer": 1,
        "why": "After the verb the pronoun is the object form: me, her. The first uses subject forms after the verb, the third uses possessive forms, and the fourth mixes a correct me with a wrong she."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U1-23 borrow, phrases: Could I borrow your pen?",
        "prompt": "You have nothing to write with and your colleague has a pen. What do you say?",
        "options": [
            "Could I borrow your pen, please?",
            "Could you borrow your pen, please?",
            "I borrowed your pen yesterday.",
            "I do not borrow your pen."
        ],
        "answer": 0,
        "target": "borrow",
        "why": "The polite request for something for yourself is Could I borrow. The second asks the other person to borrow his own pen, and the last two are statements about the past and about a habit."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U1-21 repeat, phrases: Sorry, could you say that again?",
        "prompt": "You did not hear the manager's question. What do you say?",
        "options": [
            "Could you repeat the question, please?",
            "Could I repeat the question, please?",
            "I repeated the question yesterday.",
            "You could repeat me the question, please."
        ],
        "answer": 0,
        "target": "repeat",
        "why": "You ask the other person to say it again: Could you repeat the question. The second offers to repeat it yourself, the third is a statement about yesterday, and the fourth asks to be repeated."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D45, line 5 (in a meeting until eleven)",
        "prompt": "In Listening 1, where is the manager?",
        "options": [
            "In a meeting until eleven.",
            "At reception on the first floor.",
            "In the office behind the entrance.",
            "At the door, waiting for a visitor."
        ],
        "answer": 0,
        "why": "\"He is in a meeting until eleven.\" Reception and the entrance are places Omar names, not places the manager is."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D46, line 5 (the form for your first day, sign here)",
        "prompt": "In Listening 2, what is the first thing the new colleague is given?",
        "options": [
            "An email to send to the customer.",
            "A form for his first day.",
            "A photocopy for the visitor at reception.",
            "A badge to show at the entrance."
        ],
        "answer": 1,
        "why": "\"Please sign here\" - the form for his first day comes first. The email and the photocopy come later in the same conversation."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D47, line 5 (I sent it yesterday)",
        "prompt": "In Listening 3, who was the email sent to?",
        "options": [
            "The customer.",
            "The boss.",
            "The staff at reception.",
            "The visitor from yesterday."
        ],
        "answer": 0,
        "why": "\"Could you send the email to the customer\" and the answer is that it went yesterday. The boss wants the form, and the visitor wants a photocopy."
    }
];
