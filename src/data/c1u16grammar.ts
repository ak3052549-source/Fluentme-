// One grammar point for C1U16: adjective + that-clause, and it + adjective + to.
export const C1U16_GRAMMAR = [
    {
        "id": "C1G16",
        "unit": "C1U16",
        "level": "C1",
        "order": 16,
        "guide_before_practice": true,
        "title_ar": "صفة + that + جملة، و it + صفة + to + مصدر",
        "title_en": "Adjective + that-clause, and it + adjective + to",
        "rule_ar": "نستعمل صفة + that + جملة حين نصف حكمًا ثم نقول ما هو: We are confident that the second case will close this week. ونستعمل it + صفة + to + مصدر حين يكون الحكم على الفعل لا على شخص: It is fair to ask for one example before the review. ونستعمل it + صفة + that + جملة حين يكون الحكم على حدث: It is striking that nobody flagged the delay up. وإذا كان المنفّذ شخصًا آخر جاء for قبل to لا that: it is fair for him to ask. وفي التقييم المكتوب هذه الصيغ هي التي تفصل الحكم عن الشخص.",
        "pattern": "adjective + that + clause / it + adjective + to + infinitive",
        "pattern_ar": "صفة + that + جملة، أو it + صفة + to + مصدر",
        "forms": [
            {
                "label": "صفة + that + جملة",
                "example": "We are confident that the second case will close this week."
            },
            {
                "label": "it + صفة + to + مصدر",
                "example": "It is fair to ask for one example before the review."
            },
            {
                "label": "it + صفة + that + جملة",
                "example": "It is striking that nobody flagged the delay up."
            }
        ],
        "examples": [
            "We are confident that the second case will close this week.",
            "It is fair to ask for one example before the review.",
            "It is striking that nobody flagged the delay up."
        ],
        "example": "We are confident that the second case will close this week. / It is fair to ask for one example before the review. / It is striking that nobody flagged the delay up.",
        "common_mistake_ar": "صفة + to + مصدر بدل that + جملة|\\nI am confident to close the case by Monday.\\nصياغة صحيحة|\\nI am confident that I will close the case by Monday.\\n",
        "words_used": [
            "C1U16-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "we are sure that the review will be ready on Monday.",
                    "we are sure to the review will be ready on Monday.",
                    "we are sure that the review be ready on Monday.",
                    "we are sure the review will be ready on Monday it."
                ],
                "answer": 0,
                "why": "An adjective of judgement takes that and then a full clause."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is useful that write the example beside the expectation.",
                    "it is useful for write the example beside the expectation.",
                    "it is useful to write the example beside the expectation.",
                    "it is useful to writing the example beside the expectation."
                ],
                "answer": 2,
                "why": "it + adjective + to takes the bare infinitive."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is odd the same hour was recorded twice that.",
                    "it is odd that the same hour was recorded twice.",
                    "it is odd to the same hour was recorded twice.",
                    "it is odd that the same hour be recording twice."
                ],
                "answer": 1,
                "why": "it + adjective + that carries a clause about an event."
            }
        ]
    }
];
