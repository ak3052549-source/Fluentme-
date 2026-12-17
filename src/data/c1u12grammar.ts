// One grammar point for C1U12: nominalisation of clauses.
export const C1U12_GRAMMAR = [
    {
        "id": "C1G12",
        "unit": "C1U12",
        "level": "C1",
        "order": 12,
        "guide_before_practice": true,
        "title_ar": "تحويل الجملة إلى اسم: التسمية بدل الشرح",
        "title_en": "Nominalisation of clauses",
        "rule_ar": "نستخدم الاسم بدل الجملة حين نريد أن نسمّي الحدث لا أن نرويه: The committee refused to release the data تصبح The committee's refusal to release the data delayed the review. والفعل يتحوّل إلى اسم (refuse → refusal، fail → failure، decide → decision)، ويأتي الفاعل قبل الاسم في الإضافة (the committee's refusal) أو بعده في of (the refusal of the committee)، والوجهان صحيحان. والاسم يجعل النص أكثف، لكن كثرة الأسماء تُخفي من فعل ماذا، فيُذكر الفاعل في الجملة نفسها.",
        "pattern": "verb + -al / -ure / -ion to name the act",
        "pattern_ar": "تحويل الفعل إلى اسم بـ -al أو -ure أو -ion لتسمية الحدث",
        "forms": [
            {
                "label": "من الفعل إلى الاسم",
                "example": "The committee's refusal to release the data delayed the review."
            },
            {
                "label": "الفاعل في الإضافة قبل الاسم",
                "example": "The second site's failure to follow the protocol was recorded."
            },
            {
                "label": "الفاعل في of بعد الاسم",
                "example": "The refusal of the committee to release the data delayed the review."
            }
        ],
        "examples": [
            "The committee's refusal to release the data delayed the review.",
            "The second site's failure to follow the protocol was recorded.",
            "The refusal of the committee to release the data delayed the review."
        ],
        "example": "The committee's refusal to release the data delayed the review. / The second site's failure to follow the protocol was recorded. / The refusal of the committee to release the data delayed the review.",
        "common_mistake_ar": "جملة تروي الحدث حيث يلزم اسم|\\nThe committee refused to release the data delayed the review.\\nاسم يسمّي الحدث|\\nThe committee's refusal to release the data delayed the review.\\n",
        "words_used": [
            "C1U12-17",
            "C1U12-20"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the analyst's refusal to share the rows delayed the audit.",
                    "the analyst's refuse to share the rows delayed the audit.",
                    "the analyst's refusal to sharing the rows delayed the audit.",
                    "the analyst refused to share the rows delayed the audit."
                ],
                "answer": 0,
                "why": "The verb becomes a noun, and the doer goes into the possessive: the analyst's refusal to share."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the failure of the second site to report was recorded twice.",
                    "the fail of the second site to report was recorded twice.",
                    "the failure of the second site to reporting was recorded twice.",
                    "the second site failed to report was recorded twice."
                ],
                "answer": 0,
                "why": "Failure is the noun, and the doer can follow in of: the failure of the second site to report."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "their decision to withdraw came after two complaints.",
                    "their decide to withdraw came after two complaints.",
                    "their decision to withdrawing came after two complaints.",
                    "they decided to withdraw came after two complaints."
                ],
                "answer": 0,
                "why": "Decide becomes decision, and the clause it replaces cannot stay in the sentence: their decision to withdraw."
            }
        ]
    }
];
