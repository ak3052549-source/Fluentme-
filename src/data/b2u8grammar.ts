// One grammar point for B2U8: be due to + infinitive for scheduled events.
export const B2U8_GRAMMAR = [
    {
        "id": "B2G8",
        "unit": "B2U8",
        "level": "B2",
        "order": 105,
        "guide_before_practice": true,
        "title_ar": "be due to + المصدر",
        "title_en": "be due to + infinitive",
        "rule_ar": "نستخدم be due to + المصدر للحديث عن شيء مقرّر أن يحدث في وقت معيّن، غالبًا وفق جدول أو موعد رسمي.",
        "forms": [
            {
                "label": "الجمع",
                "example": "The doors are due to open at six thirty."
            },
            {
                "label": "المفرد",
                "example": "The film is due to start at half past seven."
            },
            {
                "label": "الماضي",
                "example": "The catering was due to arrive at five, and it did."
            }
        ],
        "examples": [
            "The doors are due to open at six thirty.",
            "The film is due to start at half past seven.",
            "The catering was due to arrive at five, and it did."
        ],
        "example": "The doors are due to open at six thirty. / The film is due to start at half past seven. / The catering was due to arrive at five, and it did.",
        "common_mistake_ar": "الخطأ|\nThe doors are due open at six thirty.\nالصواب|\nThe doors are due to open at six thirty.\n",
        "words_used": [
            "B2U8-5"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence says that something is scheduled to happen?",
                "options": [
                    "The doors are due to open at six thirty.",
                    "The doors are due open at six thirty.",
                    "The doors are due to opening at six thirty.",
                    "The doors due to open at six thirty."
                ],
                "answer": 0,
                "why": "Due takes to + the bare infinitive, and the event is fixed by the timetable."
            },
            {
                "kind": "choice",
                "q": "“The catering was due to arrive at five, and it did.” What does this mean?",
                "options": [
                    "It arrived at five, as planned.",
                    "It did not arrive at all.",
                    "It arrived earlier than planned.",
                    "It is arriving now."
                ],
                "answer": 0,
                "why": "Be due to states the expected time, and the second clause says it happened."
            }
        ],
        "quiz_ids": []
    }
];
