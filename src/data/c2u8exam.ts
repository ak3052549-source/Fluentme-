// C2U8 exam: thirteen items in the 5/3/2/3 shape.
export const C2U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Nothing in the schedule limits the ___ the buyer took on in March.",
        "options": [
            "commitment",
            "processing",
            "transit",
            "ease"
        ],
        "answer": 0,
        "why": "A commitment is a thing said to be done, which the other side can hold you to."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The licence does not ___ until the fee has been unpaid for two seasons.",
        "options": [
            "expire",
            "revive",
            "regain",
            "enrich"
        ],
        "answer": 0,
        "why": "To expire is to reach the end of its term; nothing renews it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is the only number in the document, and it protects the seller.",
        "options": [
            "cap",
            "escape",
            "handful",
            "control"
        ],
        "answer": 0,
        "why": "The cap is the highest sum the other side can be made to pay."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Every ___ in the wording was put there by the side that wrote it.",
        "options": [
            "escape",
            "transit",
            "ease",
            "request"
        ],
        "answer": 0,
        "why": "An escape is a way out the wording allows without anyone breaking it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The whole argument rests on a ___ of sentences nobody read twice.",
        "options": [
            "handful",
            "cap",
            "processing",
            "control"
        ],
        "answer": 0,
        "why": "A handful names a small number in order to show how small it is."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the tenant may keep the keys provided that the rent is paid weekly.",
            "the tenant may keep the keys provided that the rent will be paid weekly.",
            "the tenant may keep the keys provided that is paid the rent weekly.",
            "the tenant may keep the keys provided that the rent paying weekly."
        ],
        "answer": 0,
        "why": "Provided that takes a full clause in the present, never will."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the gate stays locked unless a guard opens it from inside.",
            "the gate stays locked unless a guard does not open it from inside.",
            "the gate stays locked unless a guard will open it from inside.",
            "the gate stays locked unless a guard opening it from inside."
        ],
        "answer": 0,
        "why": "Unless already carries the negative, so the clause after it stays positive."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the deposit is held unless and until the final invoice is settled.",
            "the deposit is held unless and until the final invoice will be settled.",
            "the deposit is held unless and until the final invoice settling.",
            "the deposit is held unless and until of the final invoice is settled."
        ],
        "answer": 0,
        "why": "Unless and until holds the state until the clause is met, and takes a present-tense clause."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses failing that correctly?",
        "options": [
            "send the file by courier, or failing that, bring it yourself.",
            "failing that, send the file by courier.",
            "send the file by courier, or failing that of, bring it yourself.",
            "send the file by courier, or failing that, yourself bring it."
        ],
        "answer": 0,
        "why": "Failing that follows a first alternative and names the fallback.",
        "target": "failing that"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses barring that correctly?",
        "options": [
            "barring that, the deposit is returned in full.",
            "barring that of, the deposit is returned in full.",
            "barring that the deposit, is returned in full.",
            "barring of that, the deposit is returned in full."
        ],
        "answer": 0,
        "why": "Barring that stands alone at the front of the sentence and excepts the case just named.",
        "target": "barring that"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the director say the commitment covers?",
        "options": [
            "Two deliveries.",
            "One delivery.",
            "The annex only.",
            "The price of the goods."
        ],
        "answer": 0,
        "why": "\"Nobody wrote which delivery, and the commitment covers two of them.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, why does the renewal fall through?",
        "options": [
            "Two dates are missing.",
            "The price is too high.",
            "The buyer has not paid.",
            "The supplier has withdrawn."
        ],
        "answer": 0,
        "why": "\"Two dates missing, and the whole renewal falls through in June.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, where were the strings on the promise?",
        "options": [
            "In the room, unwritten.",
            "In the annex, in writing.",
            "In the minutes, recorded.",
            "In the board's approval."
        ],
        "answer": 0,
        "why": "\"The strings were in the room. Nobody wrote them and nobody recorded them.\""
    }
];
