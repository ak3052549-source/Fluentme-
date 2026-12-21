// One grammar point for C1U3: passive with reporting verbs (it is widely held that).
export const C1U3_GRAMMAR = [
    {
        "id": "C1G3",
        "unit": "C1U3",
        "level": "C1",
        "order": 3,
        "guide_before_practice": true,
        "title_ar": "المبني للمجهول مع أفعال القول: it is widely held that",
        "title_en": "Passive with reporting verbs",
        "rule_ar": "نستخدم it is + التصريف الثالث + that حين ننسب حكمًا إلى جماعة لا نسمّيها، أو حين نريد أن يكون الحكم نفسه هو الموضوع: It is widely held that the constraint was the budget. ويمكن أن يبدأ الحكم بالفاعل: The date is widely held to have slipped.",
        "pattern": "it is + past participle + that + clause",
        "pattern_ar": "it is + التصريف الثالث + that + جملة",
        "forms": [
            {
                "label": "حكم منسوب إلى جماعة",
                "example": "It is widely held that the constraint was the budget."
            },
            {
                "label": "مصدر الحكم مذكور",
                "example": "It is generally agreed among the panel that the date slipped."
            },
            {
                "label": "بالفاعل بدل that",
                "example": "The date is widely held to have slipped in March."
            },
            {
                "label": "فعل نقل صريح",
                "example": "It is said that the decision was taken in June."
            }
        ],
        "examples": [
            "It is widely held that the constraint was the budget.",
            "It is generally agreed among the panel that the date slipped.",
            "The date is widely held to have slipped in March.",
            "It is said that the decision was taken in June."
        ],
        "example": "It is widely held that the constraint was the budget. / It is generally agreed among the panel that the date slipped. / The date is widely held to have slipped in March. / It is said that the decision was taken in June.",
        "common_mistake_ar": "الخطأ|\nIt is widely hold that the constraint was the budget.\nالصواب|\nIt is widely held that the constraint was the budget.\n",
        "words_used": [
            "C1U3-11"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is generally agreed that the second site opened late.",
                    "it is generally agree that the second site opened late.",
                    "it is generally agreed that the second site open late.",
                    "it generally is agreed that the second site opened late it."
                ],
                "answer": 0,
                "why": "The pattern is it is + past participle + that + a full clause: agreed that the site opened."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is widely holding that the fault was in the design.",
                    "it is widely held that the fault were in the design.",
                    "it is widely held that the fault was in the design.",
                    "it widely is held that the fault was in the design."
                ],
                "answer": 2,
                "why": "Held is the participle the pattern uses, and the clause keeps its own verb: was."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the second report is said to have withdrawn.",
                    "the second report is said to have been withdrawn.",
                    "the second report says to have been withdrawn.",
                    "the second report is said to being withdrawn."
                ],
                "answer": 1,
                "why": "The passive reporting pattern takes to have been + participle when the report is what was withdrawn."
            }
        ]
    }
];
