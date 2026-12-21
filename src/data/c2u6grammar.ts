// One grammar point for C2U6: comparative correlatives.
export const C2U6_GRAMMAR = [
    {
        "id": "C2G6",
        "unit": "C2U6",
        "level": "C2",
        "order": 306,
        "guide_before_practice": true,
        "title_ar": "كلما ... كلما: the higher the figure, the weaker the claim",
        "title_en": "Comparative correlatives",
        "rule_ar": "هذا التركيب يربط زيادتين أو نقصين ببعضهما: the higher the figure, the weaker the claim. وكل شقّ يبدأ بـ the ثم صفة مقارنة ثم بقيّة الجملة، ولا تُحذف the من الشقّ الثاني. والشقّان جملتان كاملتان، لكل واحدة فعله إن كان المعنى يحتاجه: the more the sample varies، the less the average tells you. ولا يُستعمل التركيب للسبب المباشر بل للمصاحبة المطّردة، ولهذا يصلح للحجّة التي تعتمد على رقم: كلما كبر الرقم ضعف ما يُبنى عليه، وكلما قلّ ما يُقال عن الطريقة زادت الحاجة إلى حاشية.",
        "pattern": "the + comparative + clause, the + comparative + clause",
        "pattern_ar": "the + صفة مقارنة + جملة، the + صفة مقارنة + جملة",
        "forms": [
            {
                "label": "the + مقارنة + جملة، the + مقارنة + جملة",
                "example": "The higher the figure, the weaker the claim that rests on it."
            },
            {
                "label": "the more ... the less ...",
                "example": "The more the sample varies, the less the average tells you."
            },
            {
                "label": "the + مقارنة زمنية + the + مقارنة",
                "example": "The sooner the number is checked, the cheaper the correction."
            },
            {
                "label": "the less ... the more ...",
                "example": "The less the report says about method, the more it needs a footnote."
            }
        ],
        "examples": [
            "The higher the figure, the weaker the claim that rests on it.",
            "The more the sample varies, the less the average tells you.",
            "The sooner the number is checked, the cheaper the correction.",
            "The less the report says about method, the more it needs a footnote."
        ],
        "example": "The higher the figure, the weaker the claim that rests on it. / The more the sample varies, the less the average tells you. / The sooner the number is checked, the cheaper the correction. / The less the report says about method, the more it needs a footnote.",
        "common_mistake_ar": "حذف the من الشقّ الثاني|the higher the figure, weaker the claim|the higher the figure, the weaker the claim\nاستعمال التركيب للسبب المباشر|the higher the figure, therefore the claim fails|the higher the figure, the weaker the claim\n",
        "words_used": [
            "C2U6-10"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the higher the figure, the weaker the claim that rests on it.",
                    "the higher the figure, weaker the claim that rests on it.",
                    "higher the figure, the weaker the claim that rests on it.",
                    "the higher figure, the weaker the claim that rests on it."
                ],
                "answer": 0,
                "why": "Both halves begin with the comparative, and the second the cannot be dropped."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the more the sample varies, less the average tells you.",
                    "the more the sample varies, the less the average tell you.",
                    "the more the sample varies, the less the average tells you.",
                    "the more the sample vary, the less the average tells you."
                ],
                "answer": 2,
                "why": "Each half is a full clause with its own verb, and both keep their the."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the sooner the number is checked, cheaper the correction.",
                    "the sooner the number is checked, the cheaper the correction.",
                    "the sooner the number checked, the cheaper the correction.",
                    "the sooner is the number checked, the cheaper the correction."
                ],
                "answer": 1,
                "why": "The first half keeps its subject before the verb, and the second half keeps the."
            }
        ],
        "quiz_ids": []
    }
];
