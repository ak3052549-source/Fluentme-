// One grammar point for C1U25: evaluative it-clauses.
export const C1U25_GRAMMAR = [
    {
        "id": "C1G25",
        "unit": "C1U25",
        "level": "C1",
        "order": 25,
        "guide_before_practice": true,
        "title_ar": "جمل it التقييمية",
        "title_en": "Evaluative it-clauses",
        "rule_ar": "نستعمل it + صفة أو اسم + جملة لنقيّم دون أن ننسب التقييم إلى أنفسنا: It is worth asking whether the sample was big enough. وIt is fair to say the book does what it promises. والضمير it هنا لا يعود على شيء، بل هو موضع فارغ يحمل التقييم، والجملة بعده هي الشيء المقيَّم. ويمكن أن يأتي بعدها مصدر بـ to أو جملة كاملة بـ that أو whether: It is tempting to call the ending brave. والفرق أن التقييم يبدو حكمًا عامًّا لا رأيًا شخصيًّا، ولهذا يستعمله النقاد.",
        "pattern": "It is + adjective + to + infinitive / It is + adjective + whether or that clause",
        "pattern_ar": "It is + صفة + to + مصدر، أو It is + صفة + جملة بـ whether أو that",
        "forms": [
            {
                "label": "تقييم بسؤال",
                "example": "It is worth asking whether the sample was big enough."
            },
            {
                "label": "تقييم بإنصاف",
                "example": "It is fair to say the book does what it promises."
            },
            {
                "label": "تقييم حذر",
                "example": "It is tempting to call the ending brave."
            },
            {
                "label": "تقييم بجملة كاملة",
                "example": "It is clear that the second half was written in a hurry."
            },
            {
                "label": "تقييم بـ worth",
                "example": "It is worth reading the last chapter twice."
            },
            {
                "label": "تقييم باسم",
                "example": "It is a pity that the index was never tested."
            }
        ],
        "examples": [
            "It is worth asking whether the sample was big enough.",
            "It is fair to say the book does what it promises.",
            "It is tempting to call the ending brave.",
            "It is clear that the second half was written in a hurry.",
            "It is worth reading the last chapter twice.",
            "It is a pity that the index was never tested."
        ],
        "example": "It is worth asking whether the sample was big enough. / It is fair to say the book does what it promises. / It is tempting to call the ending brave. / It is clear that the second half was written in a hurry. / It is worth reading the last chapter twice. / It is a pity that the index was never tested.",
        "common_mistake_ar": "مصدر بعد worth|\\nIt is worth to ask whether the sample was big enough.\\nصياغة صحيحة|\\nIt is worth asking whether the sample was big enough.\\n",
        "words_used": [
            "C1U25-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is worth checking the appendix first.",
                    "it is worth to check the appendix first.",
                    "it is worth check the appendix first.",
                    "it is worth for checking the appendix first."
                ],
                "answer": 0,
                "why": "Worth takes -ing, not to and not the bare infinitive."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is fair to blame the index on the printer.",
                    "it is fair blaming the index on the printer.",
                    "it is fair that to blame the index on the printer.",
                    "it is fair for blame the index on the printer."
                ],
                "answer": 0,
                "why": "An evaluative it takes a to-infinitive after the adjective."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is not clear whether the printer ever saw the proof.",
                    "it is not clear that whether the printer ever saw the proof.",
                    "it is not clear if that the printer ever saw the proof.",
                    "it is not clear whether did the printer ever see the proof."
                ],
                "answer": 0,
                "why": "Whether introduces the clause with normal word order, and no second conjunction."
            }
        ]
    }
];
