// One grammar point for C1U34: future forms for plans.
export const C1U34_GRAMMAR = [
    {
        "id": "C1G34",
        "unit": "C1U34",
        "level": "C1",
        "order": 34,
        "guide_before_practice": true,
        "title_ar": "صيغ المستقبل للخطط",
        "title_en": "Future forms for plans",
        "rule_ar": "للخطة التي رتبناها قبل الكلام نستعمل المضارع المستمر مع وقت: I am meeting the board on Monday. وللنيّة التي لم تُرتَّب بعد نستعمل going to: I am going to ask for the budget. وللقرار في لحظة الكلام نستعمل will: I will take the smaller office. وللشيء الذي على وشك الحدوث نستعمل be about to: The deadline is about to pass. ولا نستعمل will للخطة المرتّبة.",
        "pattern": "present continuous for a fixed plan; going to for an intention; will for a decision now; be about to for the immediate future",
        "pattern_ar": "المضارع المستمر للخطة المرتّبة، وgoing to للنية، وwill للقرار الآن، وbe about to لما على وشك الحدوث",
        "forms": [
            {
                "label": "خطة مرتّبة",
                "example": "I am meeting the board on Monday."
            },
            {
                "label": "نية",
                "example": "I am going to ask for the budget."
            },
            {
                "label": "قرار في اللحظة",
                "example": "I will take the smaller office."
            },
            {
                "label": "على وشك الحدوث",
                "example": "The deadline is about to pass."
            }
        ],
        "examples": [
            "I am meeting the board on Monday.",
            "I am going to ask for the budget.",
            "I will take the smaller office.",
            "The deadline is about to pass."
        ],
        "example": "I am meeting the board on Monday. / I am going to ask for the budget. / I will take the smaller office. / The deadline is about to pass.",
        "common_mistake_ar": "will للخطة المرتّبة|\\nThe room is booked, so I will meet the board on Monday.\\nصياغة صحيحة|\\nThe room is booked, so I am meeting the board on Monday.\\n",
        "words_used": [
            "C1U34-29"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "we are presenting the portfolio to them on Thursday, and the room is booked.",
                    "we will presenting the portfolio to them on Thursday, and the room is booked.",
                    "we present the portfolio to them on Thursday, and the room is booked.",
                    "we are about to present the portfolio to them on Thursday, and the room is booked."
                ],
                "answer": 0,
                "why": "A plan already arranged takes the present continuous."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "I think I will ask for the transfer after all.",
                    "I think I am asking for the transfer after all.",
                    "I think I ask for the transfer after all.",
                    "I think I am about asking for the transfer after all."
                ],
                "answer": 0,
                "why": "A decision made as you speak takes will."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she is going to hand in her notice in the spring.",
                    "she will handing in her notice in the spring, she has decided.",
                    "she hands in her notice in the spring, she has decided.",
                    "she is handing in her notice in the spring, she has decided to."
                ],
                "answer": 0,
                "why": "An intention already decided but not arranged takes going to."
            }
        ]
    }
];
