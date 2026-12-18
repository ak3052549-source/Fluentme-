// One grammar point for C1U21: inversion after so and such.
export const C1U21_GRAMMAR = [
    {
        "id": "C1G21",
        "unit": "C1U21",
        "level": "C1",
        "order": 21,
        "guide_before_practice": true,
        "title_ar": "القلب بعد so و such",
        "title_en": "Inversion after so and such",
        "rule_ar": "نستعمل so + صفة أو حال في أول الجملة للتركيز، فيتقدّم الفعل المساعد على الفاعل: So misleading was the chart that the regulator asked for the data. ونستعمل such + اسم في أول الجملة بالقلب نفسه: Such was the reach of the campaign that the paper ran a second piece. والقلب هو ما يميز هذا التركيب عن الجملة العادية، فبلا قلب يبقى المعنى ويذهب التركيز، ويأتي that بعد الصفة أو الاسم ليحمل النتيجة. ومعه نستعمل so few + جمع بالقلب أيضًا: So few were the complaints that the claim stayed up.",
        "pattern": "So + adjective + auxiliary + subject + that ... / Such + be + noun phrase + that ...",
        "pattern_ar": "So + صفة + فعل مساعد + فاعل + that، وSuch + فعل + اسم + that",
        "forms": [
            {
                "label": "so مع صفة",
                "example": "So misleading was the chart that the regulator asked for the data."
            },
            {
                "label": "such مع اسم",
                "example": "Such was the reach of the campaign that the paper ran a second piece."
            },
            {
                "label": "so مع كمية قليلة",
                "example": "So few were the complaints that the claim stayed up all summer."
            },
            {
                "label": "so مع حال",
                "example": "So loudly did the jingle play that the shop heard it next door."
            }
        ],
        "examples": [
            "So misleading was the chart that the regulator asked for the data.",
            "Such was the reach of the campaign that the paper ran a second piece.",
            "So few were the complaints that the claim stayed up all summer.",
            "So loudly did the jingle play that the shop heard it next door."
        ],
        "example": "So misleading was the chart that the regulator asked for the data. / Such was the reach of the campaign that the paper ran a second piece. / So few were the complaints that the claim stayed up all summer. / So loudly did the jingle play that the shop heard it next door.",
        "common_mistake_ar": "عدم القلب بعد so|\\nSo the chart was misleading that the regulator asked for the data.\\nصياغة صحيحة|\\nSo misleading was the chart that the regulator asked for the data.\\n",
        "words_used": [
            "C1U21-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "so loud was the jingle that people remembered it for years.",
                    "so loud the jingle was that people remembered it for years.",
                    "so was loud the jingle that people remembered it for years.",
                    "so loud did the jingle that people remembered it for years."
                ],
                "answer": 0,
                "why": "So + adjective opens the sentence and the auxiliary follows it."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "such was the demand that the shop ran out before noon.",
                    "such the demand was that the shop ran out before noon.",
                    "such was demand the that the shop ran out before noon.",
                    "such did the demand was that the shop ran out before noon."
                ],
                "answer": 0,
                "why": "Such + be + noun phrase, with the subject after the verb."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "so quickly did the price fall that nobody trusted the label.",
                    "so quickly the price fell that nobody trusted the label.",
                    "so did quickly the price fall that nobody trusted the label.",
                    "so quickly did the price fell that nobody trusted the label."
                ],
                "answer": 0,
                "why": "After so + adverb the auxiliary comes before the subject, and the main verb stays in its base form."
            }
        ]
    }
];
