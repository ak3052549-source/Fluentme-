// One grammar point for B2U27: reduced active relative clauses with -ing.
export const B2U27_GRAMMAR = [
    {
        "id": "B2G27",
        "unit": "B2U27",
        "level": "B2",
        "order": 124,
        "guide_before_practice": true,
        "title_ar": "الجملة الوصفية المختصرة بـ -ing",
        "title_en": "reduced active relative clauses with -ing",
        "rule_ar": "إذا كانت الجملة الوصفية فاعلة، نحذف who/which/that + الفعل المساعد ونحوّل الفعل إلى -ing: the actor who is standing تصبح the actor standing. وإذا كانت الجملة مبنية للمجهول نحذف who/which/that + الفعل المساعد ونترك التصريف الثالث: the hall which was built in 1930 تصبح the hall built in 1930. ولا نحذف إذا كان الفعل في المضارع التام: the hall which has been sold لا تصبح the hall sold.",
        "pattern": "noun + -ing phrase",
        "pattern_ar": "اسم + عبارة -ing",
        "forms": [
            {
                "label": "حذف who is",
                "example": "The actor standing by the door is the understudy."
            },
            {
                "label": "حذف which are",
                "example": "The pages lying on the table are the new script."
            },
            {
                "label": "حذف who was",
                "example": "The woman singing the solo was in the rehearsal yesterday."
            }
        ],
        "examples": [
            "The actor standing by the door is the understudy.",
            "The pages lying on the table are the new script.",
            "The woman singing the solo was in the rehearsal yesterday."
        ],
        "example": "The actor standing by the door is the understudy. / The pages lying on the table are the new script. / The woman singing the solo was in the rehearsal yesterday.",
        "common_mistake_ar": "الخطأ|\nThe actor who standing by the door is the understudy.\nالصواب|\nThe actor standing by the door is the understudy.\n",
        "words_used": [
            "B2U27-8",
            "B2U27-28"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence reduces the relative clause correctly?",
                "options": [
                    "The man holding the ladder is the stage manager.",
                    "The woman who singing the solo is my sister.",
                    "The woman sings the solo is my sister.",
                    "The woman sung the solo is my sister."
                ],
                "answer": 0,
                "why": "who is singing becomes singing, and nothing else changes."
            },
            {
                "kind": "choice",
                "q": "Which sentence cannot be reduced to an -ing clause?",
                "options": [
                    "The hall which has been sold is still open.",
                    "The actor who is waiting in the wings is nervous.",
                    "The pages which are lying on the desk are mine.",
                    "The man who is walking to the mark is the director."
                ],
                "answer": 0,
                "why": "A passive relative (which was built) cannot take -ing; it would need being built, which is a different structure."
            }
        ],
        "quiz_ids": []
    }
];
