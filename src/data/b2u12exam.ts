// The 13-item unit exam for B2U12: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U12_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Rent and food take half our ___ every month.",
        "options": [
            "debit",
            "income",
            "deficit",
            "loan"
        ],
        "answer": 1,
        "why": "Income is the money that comes in each month, and rent and food come out of it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Two months of savings acted as a ___ when the car broke down.",
        "options": [
            "pot",
            "wage",
            "cushion",
            "rise"
        ],
        "answer": 2,
        "why": "A cushion is money kept so that a shock does not hurt."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We ___ the heating bill by wearing more indoors.",
        "options": [
            "reduce",
            "repay",
            "owe",
            "invest"
        ],
        "answer": 0,
        "why": "Reduce means make something smaller."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Check each ___ on the statement: three of them are not yours.",
        "options": [
            "allowance",
            "pension",
            "fund",
            "debit"
        ],
        "answer": 3,
        "why": "A debit is money taken out of an account."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Running the oven for one potato is ___.",
        "options": [
            "economical",
            "wasteful",
            "monthly",
            "annual"
        ],
        "answer": 1,
        "why": "Wasteful means using more than is needed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Within a year he had ___ a debt he could not put a number on.",
        "options": [
            "run up",
            "set aside",
            "factored in",
            "went down"
        ],
        "answer": 0,
        "why": "To run up a debt is to let it grow without noticing, which is what a year of small charges did."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "More we cook at home, less the food bill is.",
            "The more we cook at home, the food bill is less.",
            "The more we cook at home, the less the food bill is.",
            "The more we cook at home, the less is the food bill cost."
        ],
        "answer": 2,
        "why": "Both halves start with the: the more we cook at home, the less the food bill is."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The less time you take, the less interest you pay.” What does this mean?",
        "options": [
            "You pay less interest if you take more time.",
            "Time and interest are not connected.",
            "You pay no interest at all.",
            "Taking less time means paying less interest."
        ],
        "answer": 3,
        "why": "Taking less time means paying less interest, because the first half is the condition."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The school fees have to be part of your plan before you decide on the flat. Which sentence says this?",
        "options": [
            "Factor in the school fees before you decide.",
            "Factor in to the school fees before you decide.",
            "Factor in on the school fees before you decide.",
            "Factor the school fees in to before you decide."
        ],
        "answer": 0,
        "why": "Factor in takes the thing you include directly, with no preposition.",
        "target": "factor in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The phone bill grew because nobody watched it, and it was paid in three parts. Which sentence says this?",
        "options": [
            "They ran up a bill on the phone.",
            "They ran up to a bill on the phone.",
            "They ran up on a bill on the phone.",
            "They ran a bill up to on the phone."
        ],
        "answer": 0,
        "why": "Run up takes the debt you let grow directly, with no preposition.",
        "target": "run up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why is the amount left smaller than last month?",
        "options": [
            "They spent more on food this month.",
            "The salary came late in the month.",
            "The electricity bill went up.",
            "The rent was raised in April."
        ],
        "answer": 2,
        "why": "\"Less because the electricity went up, not because we spent more.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the man owe six hundred on the card?",
        "options": [
            "Two charges came after he paid the amount he saw.",
            "He forgot to pay the card at all this month.",
            "The bank charged him twice for the washing machine loan.",
            "He used the card abroad and the rate changed."
        ],
        "answer": 0,
        "why": "\"You paid the amount you saw, and two charges came after it.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the adviser ask the customer to do first?",
        "options": [
            "Open the account and pay five hundred.",
            "Close the pot at home.",
            "Bring her sister to the bank.",
            "Keep every receipt for one month."
        ],
        "answer": 3,
        "why": "\"Then the first step is not saving, it is seeing. Keep every receipt for one month.\"",
        "listenIndex": 3
    }
];
