// One grammar point for C1U30: purpose clauses.
export const C1U30_GRAMMAR = [
    {
        "id": "C1G30",
        "unit": "C1U30",
        "level": "C1",
        "order": 30,
        "guide_before_practice": true,
        "title_ar": "جمل الغرض",
        "title_en": "Purpose clauses",
        "rule_ar": "نستعمل so that أو in order that + فاعل + فعل لنقول لماذا نفعل شيئًا: They buy in bulk so that the unit price stays low. والفاعل في جملة الغرض قد يختلف عن فاعل الجملة الأولى، ولهذا نستعملها حين يختلف الفاعلان. وحين يتحد الفاعل نستعمل to أو so as to + مصدر، ولا نستعمل for + مصدر: for to keep خطأ. ومع النفي: so as not to أو in order not to.",
        "pattern": "so that / in order that + subject + verb / to / so as to + infinitive",
        "pattern_ar": "so that + فاعل + فعل، أو to / so as to + مصدر",
        "forms": [
            {
                "label": "فاعلان مختلفان",
                "example": "They buy in bulk so that the unit price stays low."
            },
            {
                "label": "فاعل واحد",
                "example": "They buy in bulk to keep the unit price low."
            },
            {
                "label": "غرض منفي",
                "example": "We check the invoice twice so as not to pay twice."
            },
            {
                "label": "غرض في الماضي",
                "example": "They opened a warehouse in order that delivery could take a day."
            }
        ],
        "examples": [
            "They buy in bulk so that the unit price stays low.",
            "They buy in bulk to keep the unit price low.",
            "We check the invoice twice so as not to pay twice.",
            "They opened a warehouse in order that delivery could take a day."
        ],
        "example": "They buy in bulk so that the unit price stays low. / They buy in bulk to keep the unit price low. / The invoice is checked twice so as not to pay twice. / They opened a warehouse in order that delivery took a day.",
        "common_mistake_ar": "for قبل المصدر|\\nThey buy in bulk for to keep the price low.\\nصياغة صحيحة|\\nThey buy in bulk to keep the price low.\\n",
        "words_used": [
            "C1U30-23"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the firm opened a second office so that buyers could reach it.",
                    "the firm opened a second office so that buyers can reached it.",
                    "the firm opened a second office for to reach buyers.",
                    "the firm opened a second office so that to reach buyers."
                ],
                "answer": 0,
                "why": "So that takes a subject and a full verb, and for to is never correct."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she checked the contract twice to avoid a second payment.",
                    "she checked the contract twice for to avoid a second payment.",
                    "she checked the contract twice so that avoid a second payment.",
                    "she checked the contract twice so as avoid a second payment."
                ],
                "answer": 0,
                "why": "One subject takes to and the infinitive; so as needs to before the verb."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "we moved the warehouse so as not to lose the cargo.",
                    "we moved the warehouse so as not lose the cargo.",
                    "we moved the warehouse for not to lose the cargo.",
                    "we moved the warehouse so that not lose the cargo."
                ],
                "answer": 0,
                "why": "The negative purpose is so as not to with the infinitive."
            }
        ]
    }
];
