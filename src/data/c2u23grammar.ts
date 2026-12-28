// One grammar point for C2U23: result and extent clauses (such that / to the extent that).
export const C2U23_GRAMMAR = [
    {
        "id": "C2G23",
        "unit": "C2U23",
        "level": "C2",
        "order": 323,
        "guide_before_practice": true,
        "title_ar": "جمل النتيجة والحدّ: such that و to the extent that",
        "title_en": "Result and extent clauses: such that / to the extent that",
        "rule_ar": "such that يذكر النتيجة التي رُتِّب لها الأمر: الترتيب وقع لأجلها، لا نتيجةً عرَضية له. و to the extent that يرسم حدّ الدعوى: ما تصحّ فيه وما تسقط فيه. ولا يدخل على such that حرف to، ولا يأتي بعد to the extent that اسم مفرد بلا جملة. و such that ليست so that: so that للغرض، و such that للنتيجة المرتَّبة. و to the extent that ليست because: هي حدّ لا سبب.",
        "pattern": "such that + clause / to the extent that + clause",
        "pattern_ar": "such that + جملة كاملة، أو to the extent that + جملة كاملة",
        "forms": [
            {
                "label": "such that + جملة",
                "example": "The axiom is stated such that every later step can be checked."
            },
            {
                "label": "such that مع النفي",
                "example": "The list is kept such that no counterexample is dropped."
            },
            {
                "label": "to the extent that + جملة",
                "example": "The corollary holds to the extent that the antecedent holds."
            },
            {
                "label": "to the extent that في الآخر",
                "example": "The reading is tenable to the extent that the figures are right."
            }
        ],
        "examples": [
            "The axiom is stated such that every later step can be checked.",
            "The list is kept such that no counterexample is dropped.",
            "The corollary holds to the extent that the antecedent holds.",
            "The reading is tenable to the extent that the figures are right."
        ],
        "example": "The axiom is stated such that every later step can be checked. / The list is kept such that no counterexample is dropped. / The corollary holds to the extent that the antecedent holds. / The reading is tenable to the extent that the figures are right.",
        "common_mistake_ar": "to بعد such that|the axiom is stated such to every step can be checked|the axiom is stated such that every step can be checked\nاسم مفرد بعد to the extent that|the argument holds to the extent of the figures|the argument holds to the extent that the figures are right\nsuch that للغرض|the list is kept such that to drop no counterexample|the list is kept so that no counterexample is dropped\nbecause بدل الحدّ|it holds to the extent that because the figures are right|it holds to the extent that the figures are right\n",
        "words_used": [
            "C2U23-1",
            "C2U23-11",
            "C2U23-13",
            "C2U23-15",
            "C2U23-23"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence states the result the arrangement was made for?",
                "options": [
                    "The axiom is stated such that every later step can be checked.",
                    "The axiom is stated such to every later step can be checked.",
                    "The axiom is stated such that to check every later step.",
                    "The axiom is stated such that every later step can be checked to."
                ],
                "answer": 0,
                "why": "Such that takes a full clause and no to: the clause names the result the arrangement was made for."
            },
            {
                "kind": "choice",
                "q": "Which sentence sets the limit of the claim rather than its cause?",
                "options": [
                    "The argument holds to the extent that the figures right are.",
                    "The argument holds to the extent of the figures are right.",
                    "The argument holds to the extent that the figures are right.",
                    "The argument holds to the extent that because the figures are right."
                ],
                "answer": 2,
                "why": "To the extent that takes a full clause, and it draws the limit of the claim, so neither because nor a bare noun belongs after it."
            },
            {
                "kind": "choice",
                "q": "Which sentence keeps such that for a result and so that out of it?",
                "options": [
                    "The list is kept such that to drop no counterexample.",
                    "The list is kept such that no counterexample is dropped.",
                    "The list is kept so that no counterexample is dropped such.",
                    "The list is kept such no counterexample is dropped."
                ],
                "answer": 1,
                "why": "Such that plus a clause states the result of the arrangement; so that would state its purpose, and the clause cannot be cut."
            }
        ],
        "quiz_ids": []
    }
];
