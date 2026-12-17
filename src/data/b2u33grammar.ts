// One grammar point for B2U33: even if + clause.
export const B2U33_GRAMMAR = [
    {
        "id": "B2G33",
        "unit": "B2U33",
        "level": "B2",
        "order": 130,
        "guide_before_practice": true,
        "title_ar": "even if + جملة",
        "title_en": "even if + clause",
        "rule_ar": "نستخدم even if للتنازل عن شرط لا يغيّر النتيجة. وif تترك النتيجة مفتوحة. وeven though تعطي حقيقة واقعة لا احتمالًا.",
        "pattern": "even if + clause, main clause",
        "pattern_ar": "even if + جملة، ثم الجملة الرئيسية",
        "forms": [
            {
                "label": "تنازل عن احتمال",
                "example": "Even if every volunteer comes, we cannot take forty tonight."
            },
            {
                "label": "شرط يترك النتيجة مفتوحة",
                "example": "If the translator comes, the forms will take an hour."
            },
            {
                "label": "حقيقة واقعة",
                "example": "Even though the translator came, the forms took two hours."
            }
        ],
        "examples": [
            "Even if every volunteer comes, we cannot take forty tonight.",
            "If the translator comes, the forms will take an hour.",
            "Even though the translator came, the forms took two hours."
        ],
        "example": "Even if every volunteer comes, we cannot take forty tonight. / If the translator comes, the forms will take an hour. / Even though the translator came, the forms took two hours.",
        "common_mistake_ar": "الخطأ|\nEven the hall opens tonight, we have no beds.\nالصواب|\nEven if every volunteer comes, we cannot take forty tonight.",
        "words_used": [
            "B2U33-6",
            "B2U33-32"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence concedes something that has not happened?",
                "options": [
                    "Even if the second hall opens, we have no blankets for it.",
                    "Even though the second hall opened, we had no blankets for it.",
                    "If the second hall opens, we will need blankets.",
                    "Because the second hall opened, we needed blankets."
                ],
                "answer": 0,
                "why": "even if + present supposes a case; the outcome stays the same."
            },
            {
                "kind": "choice",
                "q": "Which sentence states a fact rather than a possibility?",
                "options": [
                    "Even though the queue reached forty, nobody was turned away.",
                    "Even if the queue reaches forty, nobody will be turned away.",
                    "If the queue reaches forty, we will open the second hall.",
                    "Unless the queue reaches forty, we will wait."
                ],
                "answer": 0,
                "why": "even though marks a fact that is already true."
            }
        ],
        "quiz_ids": []
    }
];
