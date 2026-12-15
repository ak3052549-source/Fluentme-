// One grammar point for B2U14: was/were going to for a past plan that changed.
export const B2U14_GRAMMAR = [
    {
        "id": "B2G14",
        "unit": "B2U14",
        "level": "B2",
        "order": 111,
        "guide_before_practice": true,
        "title_ar": "as much as / as many as",
        "title_en": "as much as / as many as",
        "rule_ar": "نستخدم as much as مع غير المعدود و as many as مع المعدود لنقول إن الكمية أكبر مما يتوقّعه السامع، بمعنى «بقدر …» أو «حتى». ولا تُستخدم للتقريب العادي، بل للرقم المفاجئ.",
        "forms": [
            {
                "label": "مع غير المعدود",
                "example": "The price went up as much as forty pounds in one week."
            },
            {
                "label": "مع المعدود",
                "example": "As many as three pallets arrived on the same day."
            },
            {
                "label": "مع كمية المخزون",
                "example": "The decrease was as much as half the stock."
            }
        ],
        "examples": [
            "The price went up as much as forty pounds in one week.",
            "As many as three pallets arrived on the same day.",
            "The decrease was as much as half the stock."
        ],
        "example": "The price went up as much as forty pounds in one week. / As many as three pallets arrived on the same day. / The decrease was as much as half the stock.",
        "common_mistake_ar": "الخطأ|\nThe price went up as many as forty pounds.\nالصواب|\nThe price went up as much as forty pounds.\n",
        "words_used": [
            "B2U14-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence uses as much as to mark a surprisingly high amount?",
                "options": [
                    "The price went up as much as forty pounds in one week.",
                    "The price went up as many as forty pounds in one week.",
                    "The price went up as much forty pounds in one week.",
                    "The price went up so much as forty pounds in one week."
                ],
                "answer": 0,
                "why": "Money is uncountable, so the form is as much as."
            },
            {
                "kind": "choice",
                "q": "As many as three pallets arrived on the same day. What does this tell you?",
                "options": [
                    "Three pallets is the usual number.",
                    "Three pallets is more than expected.",
                    "The pallets arrived late.",
                    "Only one pallet arrived."
                ],
                "answer": 1,
                "why": "As many as marks the number as surprisingly high."
            }
        ],
        "quiz_ids": []
    }
];
