// One grammar point for B2U19: was/were going to for a past plan that changed.
export const B2U19_GRAMMAR = [
    {
        "id": "B2G19",
        "unit": "B2U19",
        "level": "B2",
        "order": 116,
        "guide_before_practice": true,
        "title_ar": "تقديم حرف الجرّ في جملة الوصل",
        "title_en": "preposition fronting in relative clauses",
        "rule_ar": "في الأسلوب الرسمي نقدّم حرف الجرّ على أداة الوصل: on which و to whom و in which، بدل which … on أو who … to. وهذا هو الشكل المطلوب في الكتابة الأكاديمية والإسناد، ولا نستخدمه في الكلام العادي.",
        "forms": [
            {
                "label": "on which",
                "example": "The journal on which the study appeared is not indexed."
            },
            {
                "label": "to whom",
                "example": "The colleague to whom I sent the draft has not replied."
            },
            {
                "label": "in which",
                "example": "The archive in which the letters are kept opens twice a week."
            }
        ],
        "examples": [
            "The journal on which the study appeared is not indexed.",
            "The colleague to whom I sent the draft has not replied.",
            "The archive in which the letters are kept opens twice a week."
        ],
        "example": "The journal on which the study appeared is not indexed. / The colleague to whom I sent the draft has not replied. / The archive in which the letters are kept opens twice a week.",
        "common_mistake_ar": "الخطأ|\nThe journal which the study appeared on it is not indexed.\nالصواب|\nThe journal on which the study appeared is not indexed.\n",
        "words_used": [
            "B2U19-11",
            "B2U19-21"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence fronts the preposition correctly?",
                "options": [
                    "The journal on which the study appeared is not indexed.",
                    "The journal which the study appeared on it is not indexed.",
                    "The journal on which the study appeared on is not indexed.",
                    "The journal which on the study appeared is not indexed."
                ],
                "answer": 0,
                "why": "The preposition moves to the front and the pronoun is not repeated."
            },
            {
                "kind": "choice",
                "q": "\"The colleague to whom I sent the draft has not replied.\" Who has not replied?",
                "options": [
                    "The colleague.",
                    "The draft.",
                    "The sender.",
                    "Nobody."
                ],
                "answer": 0,
                "why": "The relative clause describes the colleague, who is the subject of the main clause."
            }
        ],
        "quiz_ids": []
    }
];
