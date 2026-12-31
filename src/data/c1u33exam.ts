// C1U33 exam: 10 items, 5 word, 2 pattern, 3 listening. The unit teaches no grammar
// point any more - as if moved down to B2 - so the exam asks none, and its words stay
// one per section.
export const C1U33_EXAM = [
    {
        "kind": "word",
        "prompt": "Her ___ took place in a village none of them had visited.",
        "q": "Her ___ took place in a village none of them had visited.",
        "options": ["burial", "blessing", "hug", "firework"],
        "answer": 0,
        "why": "A burial is the act of putting a body in the ground."
    },
    {
        "kind": "word",
        "prompt": "Every relative who could come came; the ___ arrived from four countries.",
        "q": "Every relative who could come came; the ___ arrived from four countries.",
        "options": ["dialect", "homeland", "kin", "citizenship"],
        "answer": 2,
        "why": "Kin are your relatives, and the sentence is about relatives arriving. A dialect is a form of a language, a homeland is a country, and citizenship is a legal state: none of them arrives anywhere."
    },
    {
        "kind": "word",
        "prompt": "The ___ arrived with one bag and three words of the language.",
        "q": "The ___ arrived with one bag and three words of the language.",
        "options": [ "nomad","migrant", "descendant", "keeper"],
        "answer": 1,
        "why": "A migrant is a person who moves to another country."
    },
    {
        "kind": "word",
        "prompt": "Behind the locked door of the ___, a keeper remembered the name.",
        "q": "Behind the locked door of the ___, a keeper remembered the name.",
        "options": [ "cabin", "homeland", "grave","sanctuary"],
        "answer": 3,
        "why": "A sanctuary is a protected place."
    },
    {
        "kind": "word",
        "prompt": "The ___ began in the north and reached them within a week.",
        "q": "The ___ began in the north and reached them within a week.",
        "options": [ "independence", "immigration","invasion", "exile"],
        "answer": 2,
        "why": "An invasion is entering a country with an army."
    },
    {
        "kind": "pattern",
        "q": "They stopped moving and live in one place now. Which sentence says this?",
        "options": [
            "They settled down in 1994.",
            "They settled down it in 1994.",
            "They settled in down 1994.",
            "They were settled down by 1994."
        ],
        "answer": 0,
        "target": "settle down",
        "why": "Settle down is intransitive and takes no object."
    },
    {
        "kind": "pattern",
        "q": "The office stopped replying in 1996 and she was still writing in 2001. Which sentence says this?",
        "options": [
            "She followed it through on the end.",
            "She followed it to through the end.",
            "She followed it through to the end.",
            "She was followed through by the end."
        ],
        "answer": 2,
        "target": "follow through",
        "why": "Follow through takes on before the thing completed."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, who wrote to the archive?",
        "options": [ "A neighbour, in 2001.","A descendant, in 1994.", "The keeper of the sanctuary.", "A cousin from the city."],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"A descendant, in 1994, and one page came back.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, where did the family end up?",
        "options": [ "In the old village.", "In a cabin outside town.", "Near the sanctuary.","Downtown, above a shop."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Downtown, above a shop, and they missed the quiet more than the space.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, who finished the archive request?",
        "options": [ "Her cousin.", "The keeper.","Her mother.", "The archive clerk."],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"My mother made one promise, to follow through, and kept it for six years.\""
    }
];
