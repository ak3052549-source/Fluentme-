// One grammar point for B2U24: was/were going to for a past plan that changed.
export const B2U24_GRAMMAR = [
    {
        "id": "B2G24",
        "unit": "B2U24",
        "level": "B2",
        "order": 121,
        "guide_before_practice": true,
        "title_ar": "جملة الوصل غير المحدِّدة",
        "title_en": "non-defining relative clauses",
        "rule_ar": "جملة الوصل غير المحدِّدة تضيف معلومة عن شيء معروف أصلًا، وتوضع بين فاصلتين، ولا نستخدم فيها that. ومعناها أن المعلومة إضافية: لو حذفناها بقي المعنى قائمًا.",
        "forms": [
            {
                "label": "which بين فاصلتين",
                "example": "The side door, which is locked after eight, is the only entrance for a chair."
            },
            {
                "label": "who بين فاصلتين",
                "example": "The manager, who had not measured the doorway, promised a ramp."
            },
            {
                "label": "الجملة كاملة بين فاصلتين",
                "example": "The letter, which two hundred people signed, asked for one thing."
            }
        ],
        "examples": [
            "The side door, which is locked after eight, is the only entrance for a chair.",
            "The manager, who had not measured the doorway, promised a ramp.",
            "The letter, which two hundred people signed, asked for one thing."
        ],
        "example": "The side door, which is locked after eight, is the only entrance for a chair. / The manager, who had not measured the doorway, promised a ramp. / The letter, which two hundred people signed, asked for one thing.",
        "common_mistake_ar": "الخطأ|\nThe side door, that is locked after eight, is the only entrance.\nالصواب|\nThe side door, which is locked after eight, is the only entrance.\n",
        "words_used": [
            "B2U24-2",
            "B2U24-3"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence uses a non-defining relative clause correctly?",
                "options": [
                    "The side door, which is locked after eight, is the only entrance for a chair.",
                    "The side door, which is locked after eight, are the only entrance for a chair.",
                    "The side door, that is locked after eight, is the only entrance for a chair.",
                    "The side door, which is locked after eight, it is the only entrance for a chair."
                ],
                "answer": 0,
                "why": "Two commas and no that: the clause is extra information."
            },
            {
                "kind": "choice",
                "q": "\"The manager, who had not measured the doorway, promised a ramp.\" What does the clause tell us?",
                "options": [
                    "Extra information about a manager already identified.",
                    "Which of several managers promised the ramp.",
                    "That the manager measured the doorway.",
                    "That the ramp was promised by somebody else."
                ],
                "answer": 0,
                "why": "A non-defining clause adds information; it does not identify."
            }
        ],
        "quiz_ids": []
    }
];
