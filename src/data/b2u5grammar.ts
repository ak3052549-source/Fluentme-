// One grammar point for B2U5: the mandative that-clause after require. No
// A1-B1 card presents it; B1's that-clauses are reported speech.
export const B2U5_GRAMMAR = [
    {
        "id": "B2G5",
        "unit": "B2U5",
        "level": "B2",
        "order": 102,
        "guide_before_practice": true,
        "title_ar": "بعد require نستخدم that والفعل المجرّد",
        "title_en": "require that + base verb",
        "rule_ar": "بعد require أو request أو insist نستخدم that ثم الفاعل ثم الفعل في صورته المجرّدة، من دون s ومن دون to، حتى لو كان الفاعل مفردًا، والنفي يكون بـ not + الفعل المجرّد.",
        "forms": [
            {
                "label": "فاعل مفرد والفعل مجرّد",
                "example": "The regulations require that every applicant attend the induction."
            },
            {
                "label": "be تبقى مجرّدة",
                "example": "They require that the fee be paid before the first session."
            },
            {
                "label": "النفي",
                "example": "The faculty requires that a student not miss more than two sessions."
            }
        ],
        "examples": [
            "The regulations require that every applicant attend the induction.",
            "They require that the fee be paid before the first session.",
            "The faculty requires that a student not miss more than two sessions."
        ],
        "example": "The regulations require that every applicant attend the induction. / They require that the fee be paid before the first session. / The faculty requires that a student not miss more than two sessions.",
        "common_mistake_ar": "الخطأ|\nThe regulations require that every applicant attends the induction.\nالصواب|\nThe regulations require that every applicant attend the induction.\n",
        "words_used": [
            "B2U5-21"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct after require?",
                "options": [
                    "The regulations require that every applicant attends the induction.",
                    "The regulations require that every applicant attend the induction.",
                    "The regulations require that every applicant to attend the induction.",
                    "The regulations require that every applicant attending the induction."
                ],
                "answer": 1,
                "why": "After require that, the verb stays bare whatever the subject."
            },
            {
                "kind": "choice",
                "q": "“The faculty requires that a student not miss more than two sessions.” What does this mean?",
                "options": [
                    "A student must not miss more than two sessions.",
                    "A student may miss any number of sessions.",
                    "The faculty will not miss two sessions.",
                    "A student did not miss two sessions."
                ],
                "answer": 0,
                "why": "The negative is not + bare verb, and it states a rule."
            }
        ],
        "quiz_ids": []
    }
];
