// One grammar point for B2U28: as if / as though + past form.
export const B2U28_GRAMMAR = [
    {
        "id": "B2G28",
        "unit": "B2U28",
        "level": "B2",
        "order": 125,
        "guide_before_practice": true,
        "title_ar": "as if / as though + الماضي",
        "title_en": "as if / as though + past form",
        "rule_ar": "نستخدم as if / as though + الماضي البسيط حين يكون المظهر غير حقيقي في الحاضر: The guide talks as if the wall were still standing. ونستخدم as if + الماضي التام حين يشير المظهر إلى ما قبل: He described the market as though he had been there. ولا نستخدم المضارع بعد as if في هذا المعنى.",
        "pattern": "as if / as though + past form",
        "pattern_ar": "as if / as though + صيغة الماضي",
        "forms": [
            {
                "label": "as if + الماضي البسيط",
                "example": "The guide talks as if the wall were still standing."
            },
            {
                "label": "as if + الماضي التام",
                "example": "He described the market as though he had been there."
            },
            {
                "label": "as if + الماضي البسيط بعد it looks",
                "example": "It looks as if the frame were made for another picture."
            }
        ],
        "examples": [
            "The guide talks as if the wall were still standing.",
            "He described the market as though he had been there.",
            "It looks as if the frame were made for another picture."
        ],
        "example": "The guide talks as if the wall were still standing. / He described the market as though he had been there. / It looks as if the frame were made for another picture.",
        "common_mistake_ar": "الخطأ|\nHe talks as if he own the bridge.\nالصواب|\nHe talks as if he owned the bridge.",
        "words_used": [
            "B2U28-7"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence describes an appearance about the present that is not true?",
                "options": [
                    "The visitor speaks as though he had built the wall himself.",
                    "The visitor speaks as though he built the wall.",
                    "The visitor speaks as though he builds the wall.",
                    "The visitor speaks as though he will build the wall."
                ],
                "answer": 1,
                "why": "as though + past simple marks an appearance that is not literally true now."
            },
            {
                "kind": "choice",
                "q": "Which sentence looks back before the moment of speaking?",
                "options": [
                    "The restorer behaved as if he had seen the fire.",
                    "The restorer behaved as if he saw the fire.",
                    "The restorer behaved as if he sees the fire.",
                    "The restorer behaved as if he would see the fire."
                ],
                "answer": 0,
                "why": "as if + past perfect points to something earlier than the moment described."
            }
        ],
        "quiz_ids": []
    }
];
