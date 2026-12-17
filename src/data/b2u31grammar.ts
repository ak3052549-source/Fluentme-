// One grammar point for B2U31: so that + modal.
export const B2U31_GRAMMAR = [
    {
        "id": "B2G31",
        "unit": "B2U31",
        "level": "B2",
        "order": 128,
        "guide_before_practice": true,
        "title_ar": "so that + الفعل المساعد",
        "title_en": "so that + modal",
        "rule_ar": "نستخدم so that + الفاعل + can/could/will/would + المصدر للحديث عن غرض مقصود، ويصحّ مع المضارع أن يأتي الفعل في المضارع البسيط: so that the back row sees the movement. وso + صفة + that تعطي نتيجة لا غرضًا. وbecause تعطي سببًا لا غرضًا.",
        "pattern": "so that + subject + can / could + base verb",
        "pattern_ar": "so that + فاعل + can / could + المصدر",
        "forms": [
            {
                "label": "غرض في الحاضر",
                "example": "I demonstrate it slowly so that the newcomers can copy it."
            },
            {
                "label": "غرض في الماضي",
                "example": "He lowered the music so that the room would hear him."
            },
            {
                "label": "نتيجة لا غرض",
                "example": "The room was so quiet that I heard my own counting."
            }
        ],
        "examples": [
            "I demonstrate it slowly so that the newcomers can copy it.",
            "He lowered the music so that the room would hear him.",
            "The room was so quiet that I heard my own counting."
        ],
        "example": "I demonstrate it slowly so that the newcomers can copy it. / He lowered the music so that the room would hear him. / The room was so quiet that I heard my own counting.",
        "common_mistake_ar": "الخطأ|\nI count out loud so that everybody hearing.\nالصواب|\nI demonstrate it slowly so that the newcomers can copy it.",
        "words_used": [
            "B2U31-8"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence gives the intended purpose of the instruction?",
                "options": [
                    "I stand at the front so that the back row can see the movement.",
                    "I stand at the front so that the back row seeing the movement.",
                    "I stood at the front so loudly that the room laughed.",
                    "I stand at the front because the back row sees the movement."
                ],
                "answer": 0,
                "why": "so that takes a modal: can see, not sees."
            },
            {
                "kind": "choice",
                "q": "Which sentence gives a result rather than a purpose?",
                "options": [
                    "The music was so loud that the room could not hear me.",
                    "I turned the music down so that the room could hear me.",
                    "She counts in four so that the room moves together.",
                    "He demonstrated twice so that the newcomers could copy it."
                ],
                "answer": 0,
                "why": "so + adjective + that gives a result; so that + modal gives a purpose."
            }
        ],
        "quiz_ids": []
    }
];
