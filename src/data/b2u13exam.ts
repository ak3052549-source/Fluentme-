// The 13-item unit exam for B2U13: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U13_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "___ for the course was so high that they opened a second class.",
        "options": [
            "loss",
            "Demand",
            "stock",
            "flow"
        ],
        "answer": 1,
        "why": "Demand is how much people want to buy."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Our ___ cuts prices on Fridays, so we lose the lunch trade.",
        "options": [
            "slogan",
            "outlet",
            "landlord",
            "rival"
        ],
        "answer": 3,
        "why": "A rival is a competitor you watch closely."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "After the rent and the wages, the ___ was three hundred pounds.",
        "options": [
            "profit",
            "growth",
            "donation",
            "venture"
        ],
        "answer": 0,
        "why": "Profit is what is left after costs, and the rent and the wages are the costs."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ put in forty thousand and now wants a seat on the board.",
        "options": [
            "landlord",
            "competitor",
            "investor",
            "customer"
        ],
        "answer": 2,
        "why": "An investor puts money into the business."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ closed the kitchen for a week because of the drains.",
        "options": [
            "loyalty",
            "inspection",
            "marketing",
            "promotion"
        ],
        "answer": 1,
        "why": "The inspection is the official check of the place."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The orders are full and the wages still bounce, because the cash ___ is the problem.",
        "options": [
            "flow",
            "stock",
            "loss",
            "board"
        ],
        "answer": 0,
        "why": "Cash flow is the movement of money, and a busy shop can still run out."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence describes a past plan that did not happen?",
        "options": [
            "We were going to open in April, but the licence came late.",
            "We were going to opened in April, but the licence came late.",
            "We was going to open in April, but the licence came late.",
            "We are going to open in April, but the licence came late."
        ],
        "answer": 0,
        "why": "Was/were going to marks a plan that was changed or never carried out."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I was going to print the price list, and then the printer stopped.” What does this mean?",
        "options": [
            "The price list is printed.",
            "The printer is working now.",
            "The plan to print was interrupted.",
            "The price list was never planned."
        ],
        "answer": 2,
        "why": "The second clause interrupts the plan to print."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You prepare the tables on Friday and open on Saturday. Which sentence puts the pronoun in the right place?",
        "options": [
            "We set them up on Friday and opened.",
            "We set up them on Friday and opened.",
            "We set up to them on Friday and opened.",
            "We set them on Friday up and opened."
        ],
        "answer": 0,
        "why": "Set up is separable: a pronoun goes between set and up.",
        "target": "set up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The business began with two hundred pounds and one recipe. Which sentence says this?",
        "options": [
            "They started up with two hundred pounds.",
            "They started up two hundred pounds.",
            "They started up on two hundred pounds.",
            "They started up to two hundred pounds."
        ],
        "answer": 0,
        "why": "Start up takes with before what you begin with, and no object for the money.",
        "target": "start up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the man want this location?",
        "options": [
            "Because the bus stops there.",
            "Because the rent is four thousand.",
            "Because it has parking.",
            "Because it is the largest place they saw."
        ],
        "answer": 0,
        "why": "\"They walk in because the bus stops there, not because of the shop.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the inspector say must happen before opening?",
        "options": [
            "The sign can wait until after the launch has happened.",
            "The marketing plan must be ready before the doors open.",
            "The second sink and the licence must come first.",
            "The landlord must pay for the sink before the opening."
        ],
        "answer": 2,
        "why": "\"The licence comes before opening. That is the order.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the man say about the promotion?",
        "options": [
            "It brought eleven people in and paid for itself.",
            "The free coffee earns less than the sandwich it comes with.",
            "It should run for another month before it is judged.",
            "The customers ask for it by name and come back for it in the end."
        ],
        "answer": 1,
        "why": "\"The free coffee costs more than the sandwich.\"",
        "listenIndex": 3
    }
];
