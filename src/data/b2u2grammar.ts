// One grammar point for B2U2: the passive reduced relative. The relative
// pronoun and be are both dropped, which is what makes it new against the
// B1 passives and B1 defining relatives. See docs/content-rules.md.
export const B2U2_GRAMMAR = [
    {
        "id": "B2G2",
        "unit": "B2U2",
        "level": "B2",
        "order": 99,
        "guide_before_practice": true,
        "title_ar": "نصف شيئًا بما حدث له",
        "title_en": "Describing something by what happened to it",
        "rule_ar": "لوصف شيء بما جرى له، نضع التصريف الثالث مباشرة بعد الاسم من دون who أو which أو that ومن دون فعل be، ثم نذكر الفاعل بعد by أو المكان أو الزمان.",
        "forms": [
            {
                "label": "الفاعل مذكور",
                "example": "The flat rented by the previous tenant has a new boiler."
            },
            {
                "label": "المكان",
                "example": "We checked every door damaged in the move."
            },
            {
                "label": "من فعلها",
                "example": "The shelves put up by the owner are still in the hall."
            }
        ],
        "examples": [
            "The flat rented by the previous tenant has a new boiler.",
            "We checked every door damaged in the move.",
            "The shelves put up by the owner are still in the hall."
        ],
        "example": "The flat rented by the previous tenant has a new boiler. / We checked every door damaged in the move. / The shelves put up by the owner are still in the hall.",
        "common_mistake_ar": "الخطأ|\nThe flat which rented by the previous tenant has a new boiler.\nالصواب|\nThe flat rented by the previous tenant has a new boiler.\n",
        "words_used": [
            "B2U2-36"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence puts the participle directly after the noun, with no relative pronoun and no be?",
                "options": [
                    "The flat which rented by the previous tenant has a new boiler.",
                    "The flat rented by the previous tenant has a new boiler.",
                    "The flat was rented by the previous tenant has a new boiler.",
                    "The flat renting by the previous tenant has a new boiler."
                ],
                "answer": 1,
                "why": "The participle rented sits straight after the noun flat, with no which and no be."
            },
            {
                "kind": "choice",
                "q": "“We checked every door damaged in the move.” What does this mean?",
                "options": [
                    "We damaged every door during the move.",
                    "We checked the doors before the move started.",
                    "We checked every door that was damaged during the move.",
                    "Every door will be damaged in the move."
                ],
                "answer": 2,
                "why": "The participle damaged describes the doors: the ones that were damaged in the move."
            }
        ],
        "quiz_ids": []
    }
];
