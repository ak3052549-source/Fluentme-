// One grammar point for C2U3: nominalisation across a sentence.
export const C2U3_GRAMMAR = [
{
        "id": "C2G3",
        "unit": "C2U3",
        "level": "C2",
        "order": 303,
        "guide_before_practice": true,
        "title_ar": "الجملة تصير اسمًا: its never having been reviewed",
        "title_en": "Nominalisation across a sentence rather than a clause",
        "rule_ar": "حين يريد الكاتب أن يجعل من حدثٍ ما فاعلًا أو خبرًا، يحوّل الجملة كلها إلى عبارة اسمية. والفارق أنه لا يترك الجملة كما هي بعد حرف جر أو بعد فعل: يقول its never having been reviewed، لا it was never reviewed؛ ويقول the absence of any review، لا there was no review. وثلاث صيغ تحمل هذا: مصدر ملكية مع having been (its never having been reviewed)، واسم مجرّد مشتق من الفعل مع ما يكمّله (the absence of any review)، ومصدر مع to (their refusal to publish). والصيغة الاسمية تُسمّي الحدث ولا تحكيه، فتصير جزءًا من جملة أطول ويُبنى عليها حكم جديد؛ ولهذا تُستعمل حين يريد الكاتب أن يذكر الفعل بلا أن يتحمّل مسؤولية قائله.",
        "pattern": "possessive + having been + past participle / abstract noun + of-phrase / noun + to-infinitive / noun + that-clause",
        "pattern_ar": "مصدر ملكية + having been + اسم مفعول، أو اسم مجرّد + عبارة جر، أو اسم + to + فعل، أو اسم + جملة that",
        "forms":     [
        {
            "label": "مصدر ملكية + having been + اسم مفعول",
            "example": "Its never having been reviewed is the reason the rule still stands."
        },
        {
            "label": "اسم مجرّد + عبارة جر (absence of any review)",
            "example": "The absence of any review explains why nobody could say who approved it."
        },
        {
            "label": "مصدر + to + فعل",
            "example": "Their refusal to publish the figure ended the argument."
        },
        {
            "label": "اسم + جملة that",
            "example": "The discovery that the number had been changed came a year later."
        }
    ],
        "examples":     [
        "Its never having been reviewed is the reason the rule still stands.",
        "The absence of any review explains why nobody could say who approved it.",
        "Their refusal to publish the figure ended the argument.",
        "The discovery that the number had been changed came a year later."
    ],
        "example": "Its never having been reviewed is the reason the rule still stands. / The absence of any review explains why nobody could say who approved it. / Their refusal to publish the figure ended the argument. / The discovery that the number had been changed came a year later.",
        "common_mistake_ar": "ترك الجملة كاملة بعد حرف جر|because of it was never reviewed|because of its never having been reviewed\nبناء اسم من الفعل بصيغة غير موجودة|the not review of the rule|the absence of any review of the rule\n",
        "words_used":     [
        "C2U3-4",
        "C2U3-9",
        "C2U3-14"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "its never having been reviewed is the reason the rule still stands.",
                "its never been reviewed is the reason the rule still stands.",
                "it never having reviewed is the reason the rule still stands.",
                "its never having been review is the reason the rule still stands."
            ],
            "answer": 0,
            "why": "The possessive takes having been and the past participle, and the whole phrase is the subject."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the absence of any review explains why nobody could say who approved it.",
                "the absence of any reviewed explains why nobody could say who approved it.",
                "the absent of any review explains why nobody could say who approved it.",
                "the absence of any review explain why nobody could say who approved it."
            ],
            "answer": 0,
            "why": "An abstract noun carries the clause's meaning, and the verb after it agrees with that noun."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "their refusal to publish the figure ended the argument.",
                "their refusal of publish the figure ended the argument.",
                "their refusing to published the figure ended the argument.",
                "their refusal to publishing the figure ended the argument."
            ],
            "answer": 0,
            "why": "A noun made from refuse takes to and the bare infinitive."
        }
    ],
        "quiz_ids":     []
    }
];
