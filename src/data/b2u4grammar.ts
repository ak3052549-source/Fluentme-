// One grammar point for B2U4: habitual would, limited to repeated actions,
// because B1 already teaches used to for habits and states.
export const B2U4_GRAMMAR = [
    {
        "id": "B2G4",
        "unit": "B2U4",
        "level": "B2",
        "order": 101,
        "guide_before_practice": true,
        "title_ar": "عادة متكرّرة في الماضي",
        "title_en": "would for repeated past actions",
        "rule_ar": "نستخدم would + المصدر المجرّد لفعل كان يتكرّر في الماضي، ولا نستخدمها مع الحالات الثابتة مثل السكن أو المعرفة أو الحب؛ تلك تبقى في الماضي البسيط أو مع used to.",
        "forms": [
            {
                "label": "عادة متكرّرة",
                "example": "Every summer we would walk to the river and stay until dark."
            },
            {
                "label": "تكرار مع شخص",
                "example": "My grandmother would tell the same story on every birthday."
            },
            {
                "label": "حالة ثابتة: الماضي البسيط",
                "example": "We lived in a small flat, not: we would live."
            }
        ],
        "examples": [
            "Every summer we would walk to the river and stay until dark.",
            "My grandmother would tell the same story on every birthday.",
            "We lived in a small flat, not: we would live."
        ],
        "example": "Every summer we would walk to the river and stay until dark. / My grandmother would tell the same story on every birthday. / We lived in a small flat, not: we would live.",
        "common_mistake_ar": "الخطأ|\nWe would live in a small flat near the school.\nالصواب|\nWe lived in a small flat near the school.\n",
        "words_used": [
            "B2U4-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence uses would correctly for a repeated past action?",
                "options": [
                    "We would live in a small flat near the school.",
                    "Every summer we would walk to the river and stay until dark.",
                    "I would know the answer then.",
                    "She would have a bike at nine."
                ],
                "answer": 1,
                "why": "A repeated action takes would; living and knowing are states, which stay in the past simple."
            },
            {
                "kind": "choice",
                "q": "“My grandmother would tell the same story on every birthday.” What does this mean?",
                "options": [
                    "She told the story once.",
                    "She will tell it again next year.",
                    "She told it repeatedly in the past.",
                    "She refused to tell it."
                ],
                "answer": 2,
                "why": "Would here marks a habit repeated many times in the past."
            }
        ],
        "quiz_ids": []
    }
];
