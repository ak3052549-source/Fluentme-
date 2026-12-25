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
                        "the fail of the second site to report was recorded twice.",
                        "the failure of the second site to reporting was recorded twice.",
                        "the failure of the second site to report was recorded twice.",
                        "the second site failed to report was recorded twice."
                    ],
                    "answer": 2,
                    "why": "Failure is the noun, and the doer can follow in of: the failure of the second site to report."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "their decide to withdraw came after two complaints.",
                        "their decision to withdraw came after two complaints.",
                        "their decision to withdrawing came after two complaints.",
                        "they decided to withdraw came after two complaints."
                    ],
                    "answer": 1,
                    "why": "Decide becomes decision, and the clause it replaces cannot stay in the sentence: their decision to withdraw."
                }
            ]
        },
        {
            "id": "C1G37",
            "unit": "C1U12",
            "level": "C1",
            "order": 365,
            "guide_before_practice": true,
            "title_ar": "الجملة تصير اسمًا: its never having been reviewed",
            "title_en": "Nominalisation across a sentence rather than a clause",
            "rule_ar": "حين يريد الكاتب أن يجعل من حدثٍ ما فاعلًا أو خبرًا، يحوّل الجملة كلها إلى عبارة اسمية. والفارق أنه لا يترك الجملة كما هي بعد حرف جر أو بعد فعل:\nIts never having been documented is the reason the trial was stopped.\nويستعمل اسمًا مجرّدًا مع عبارة جر: The absence of any documentation explains why nobody could name the analyst.\nأو اسمًا مع to: Their failure to adhere to the protocol was recorded.",
            "pattern": "possessive + having been + past participle / abstract noun + of-phrase / noun + to-infinitive / noun + that-clause",
            "pattern_ar": "مصدر ملكية + having been + اسم مفعول، أو اسم مجرّد + عبارة جر، أو اسم + to + فعل، أو اسم + جملة that",
            "forms": [
                {
                    "label": "مصدر ملكية + having been + اسم مفعول",
                    "example": "Its never having been documented is the reason the trial was stopped."
                },
                {
                    "label": "اسم مجرّد + عبارة جر",
                    "example": "The absence of any documentation explains why nobody could name the analyst."
                },
                {
                    "label": "مصدر + to + فعل",
                    "example": "Their failure to adhere to the protocol was recorded."
                },
                {
                    "label": "اسم + جملة that",
                    "example": "The discovery that the clinical notes were changed came a year later."
                }
            ],
            "examples": [
                "Its never having been documented is the reason the trial was stopped.",
                "The absence of any documentation explains why nobody could name the analyst.",
                "Their failure to adhere to the protocol was recorded.",
                "The discovery that the clinical notes were changed came a year later."
            ],
            "example": "Its never having been documented is the reason the trial was stopped. / The absence of any documentation explains why nobody could name the analyst. / Their failure to adhere to the protocol was recorded. / The discovery that the clinical notes were changed came a year later.",
            "common_mistake_ar": "ترك الجملة كاملة بعد حرف جر|\nbecause of it was never documented\nصياغة صحيحة|\nbecause of its never having been documented\n",
            "words_used": [
                "documentation",
                "analyst",
                "adhere",
                "clinical"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the panel's never having been told is the reason the appeal stands.",
                        "the panel's never been told is the reason the appeal stands.",
                        "the panel never having told is the reason the appeal stands.",
                        "the panel's never having been tell is the reason the appeal stands."
                    ],
                    "answer": 0,
                    "why": "The possessive takes having been and the past participle, and the whole phrase is the subject."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the absence of any documented explains the missing signature.",
                        "the absent of any documentation explains the missing signature.",
                        "the absence of any documentation explains the missing signature.",
                        "the absence of any documentation explain the missing signature."
                    ],
                    "answer": 2,
                    "why": "An abstract noun carries the clause's meaning, and the verb after it agrees with that noun."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the laboratory's failure of adhering cost it the grant.",
                        "the laboratory's failure to adhere cost it the grant.",
                        "the laboratory's failing to adhered cost it the grant.",
                        "the laboratory's failure to adhering cost it the grant."
                    ],
                    "answer": 1,
                    "why": "A noun made from fail takes to and the bare infinitive."
                }
            ],
            "quiz_ids": []
        }
    ];
