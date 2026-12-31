// C1U21 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U21_EXAM = [
    {
        "kind": "word",
        "prompt": "The ___ around the launch died in a fortnight.",
        "q": "The ___ around the launch died in a fortnight.",
        "options": [
            "buzz",
            "slogan",
            "imagery",
            "loyalty"
        ],
        "answer": 0,
        "why": "Buzz is the loud talk that follows something new."
    },
    {
        "kind": "word",
        "prompt": "A ___ buys the space and the paper asks nothing about the claim.",
        "q": "A ___ buys the space and the paper asks nothing about the claim.",
        "options": [
            "regulator",
            "refund",
            "vendor",
            "caption"
        ],
        "answer": 2,
        "why": "A vendor is the seller who buys the space."
    },
    {
        "kind": "word",
        "prompt": "___ is why one slot sells and the next one does not.",
        "q": "___ is why one slot sells and the next one does not.",
        "options": [
            "footprint",
            "placement",
            "consumption",
            "caption"
        ],
        "answer": 1,
        "why": "Placement is where the advertisement is put."
    },
    {
        "kind": "word",
        "prompt": "A ___ page makes a weak claim look considered.",
        "q": "A ___ page makes a weak claim look considered.",
        "options": [
            "dull",
            "elite",
            "colourful"
        ,
            "elegant"],
        "answer": 3,
        "why": "Elegant means attractive and simple in design."
    },
    {
        "kind": "word",
        "prompt": "The ___ count rose in a week and the sales did not.",
        "q": "The ___ count rose in a week and the sales did not.",
        "options": [
            "preview",
            "rating",
            "follower",
            "banner"
        ],
        "answer": 2,
        "why": "A follower is someone who follows an account."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "So common was the claim that nobody questioned it.",
            "So common the claim was that nobody questioned it.",
            "So was common the claim that nobody questioned it.",
            "So common did the claim that nobody questioned it."
        ],
        "answer": 0,
        "why": "So + adjective opens the sentence and the auxiliary follows it."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Such the queue was that the shop opened a second till.",
            "Such was queue the that the shop opened a second till.",
            "Such did the queue was that the shop opened a second till."
        ,
            "Such was the queue that the shop opened a second till."],
        "answer": 3,
        "why": "Such + be + noun phrase, with the subject after the verb."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "So little the brand spent that the film looked homemade.",
            "So little did the brand spend that the film looked homemade.",
            "So did little the brand spend that the film looked homemade.",
            "So little did the brand spent that the film looked homemade."
        ],
        "answer": 1,
        "why": "After so + little the auxiliary comes before the subject, and the main verb stays in its base form."
    },
    {
        "kind": "pattern",
        "q": "Two chains profited from the scare and raised every price by a third. Which sentence says this?",
        "options": [
            "Two chains cashed in on the scare and raised every price by a third.",
            "Two chains cashed it in on and raised every price by a third.",
            "Two chains cashed in it on and raised every price by a third.",
            "Two chains were cashed in on the scare and raised every price by a third."
        ],
        "answer": 0,
        "target": "cash in on",
        "why": "Cash in on keeps its object after on, and the pronoun does not split it."
    },
    {
        "kind": "pattern",
        "q": "Every poster used a fear the town would rather not discuss. Which sentence says this?",
        "options": [
            "Every poster played it on a fear the town would rather not discuss.",
            "Every poster played on it a fear the town would rather not discuss.",
            "Every poster played on a fear the town would rather not discuss.",
            "Every poster was played on a fear the town would rather not discuss."
        ],
        "answer": 2,
        "target": "play on",
        "why": "Play on keeps its object after on, and the pronoun follows the particle."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the leaflet boast?",
        "options": [
            "A single finding, from a tiny trial.",
            "Three findings, from two trials.",
            "No evidence at all.",
            "A regulator's approval."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"Then the leaflet boasts one result, and one small study produced it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the layout induce?",
        "options": [
            "A refund.",
            "A delay.",
            "A visit."
        ,
            "A click."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"The layout induces a click before a single word is read.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what tells you who owns the name?",
        "options": [
            "The registration mark.",
            "The public records office.",
            "The shop's own label.",
            "The printed price."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"And the trademark tells you who owns the name, not who checked the claim.\""
    }
];
