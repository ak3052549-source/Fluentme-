// One grammar point for B2U15: was/were going to for a past plan that changed.
export const B2U15_GRAMMAR = [
    {
        "id": "B2G15",
        "unit": "B2U15",
        "level": "B2",
        "order": 112,
        "guide_before_practice": true,
        "title_ar": "have/get + object + past participle",
        "title_en": "have/get + object + past participle",
        "rule_ar": "نستخدم have أو get مع المفعول والتصريف الثالث للفعل حين يقوم شخص آخر بالعمل لنا أو حين نطلب إنجازه. الفاعل هو من يطلب، والعمل يقع على المفعول، ولا نذكر من فعله إلا بـ by.",
        "forms": [
            {
                "label": "have + مفعول + تصريف ثالث",
                "example": "We had the seal replaced before the trial."
            },
            {
                "label": "get + مفعول + تصريف ثالث",
                "example": "I got the bracket tightened at the workshop."
            },
            {
                "label": "مع التجميع كله",
                "example": "They had the whole assembly rebuilt after the flaw."
            }
        ],
        "examples": [
            "We had the seal replaced before the trial.",
            "I got the bracket tightened at the workshop.",
            "They had the whole assembly rebuilt after the flaw."
        ],
        "example": "We had the seal replaced before the trial. / I got the bracket tightened at the workshop. / They had the whole assembly rebuilt after the flaw.",
        "common_mistake_ar": "الخطأ|\nWe had replace the seal.\nالصواب|\nWe had the seal replaced.\n",
        "words_used": [
            "B2U15-1",
            "B2U15-6",
            "B2U15-9",
            "B2U15-13",
            "B2U15-32"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence means that somebody else replaced the seal for us?",
                "options": [
                    "We had the seal replaced before the trial.",
                    "We had replaced the seal before the trial.",
                    "We had the seal replace before the trial.",
                    "We were had the seal replaced before the trial."
                ],
                "answer": 0,
                "why": "Have + object + past participle puts the work on someone else."
            },
            {
                "kind": "choice",
                "q": "I got the bracket tightened at the workshop. What does this mean?",
                "options": [
                    "I tightened the bracket myself.",
                    "Somebody at the workshop tightened the bracket for me.",
                    "The bracket tightened the workshop.",
                    "The bracket was never tightened."
                ],
                "answer": 1,
                "why": "Get + object + past participle, with the doer left unstated."
            }
        ],
        "quiz_ids": []
    }
];
