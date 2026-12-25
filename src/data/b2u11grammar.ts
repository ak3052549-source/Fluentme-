// One grammar point for B2U11: be due to + infinitive for scheduled events.
export const B2U11_GRAMMAR = [
        {
            "id": "B2G11",
            "unit": "B2U11",
            "level": "B2",
            "order": 108,
            "guide_before_practice": true,
            "title_ar": "provided that: الشرط المقبول",
            "title_en": "provided that",
            "rule_ar": "نستخدم provided that لبيان الشرط الذي نقبل به شيئًا، بمعنى «بشرط أن»، ويأتي بعدها فاعل وفعل كاملان، ويمكن أن تبدأ الجملة أو تأتي في وسطها.",
            "pattern": "provided that + clause",
            "pattern_ar": "provided that + جملة",
            "forms": [
                {
                    "label": "وسط الجملة",
                    "example": "We accept the price, provided that delivery stays in June."
                },
                {
                    "label": "أول الجملة",
                    "example": "Provided that the deposit is paid, the work starts on Monday."
                },
                {
                    "label": "شرط في الحاضر بعد فعل ماضٍ",
                    "example": "They signed, provided that the warranty covers two years."
                }
            ],
            "examples": [
                "We accept the price, provided that delivery stays in June.",
                "Provided that the deposit is paid, the work starts on Monday.",
                "They signed, provided that the warranty covers two years."
            ],
            "example": "We accept the price, provided that delivery stays in June. / Provided that the deposit is paid, the work starts on Monday. / They signed, provided that the warranty covers two years.",
            "common_mistake_ar": "الخطأ|\nWe accept the price, provided that delivery stay in June.\nالصواب|\nWe accept the price, provided that delivery stays in June.\n",
            "words_used": [
                "B2U11-1"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "we will sign on Friday, provided that the price holds.",
                        "we will sign on Friday, provided that the price holding.",
                        "we will sign on Friday, provided the price to hold.",
                        "we will sign on Friday, provided that holds the price."
                    ],
                    "answer": 0,
                    "why": "Provided that introduces a condition with a full clause after it."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence keeps the condition?",
                    "options": [
                        "the order stands provided that the delivery stay in June it does.",
                        "the order stands provided the delivery staying in June.",
                        "the order stands provided that the delivery stays in June.",
                        "the order stands provided that in June the delivery."
                    ],
                    "answer": 2,
                    "why": "Provided that needs a subject and a verb after it, in that order."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G50",
            "unit": "B2U11",
            "level": "B2",
            "order": 364,
            "guide_before_practice": true,
            "title_ar": "الشرط الذي لا يُلتفّ عليه: provided that و unless and until",
            "title_en": "Conditional alternatives: provided that, on condition that, unless and until",
            "rule_ar": "أيًّا من الأربع يليه فاعل وفعل، لا اسم مجرّد، والفعل مضارع لا مستقبل:\nThe contract renews, provided that the deposit is paid by March.\nوunless تحمل النفي، فالجملة بعدها مثبتة:\nThe penalty does not fall away unless the buyer objects in writing.\nوunless and until تمسك الحال حتى يتحقّق الشرط: The agreement stands unless and until both sides sign a new one.",
            "pattern": "provided that / on condition that / unless / unless and until + clause",
            "pattern_ar": "أيًّا من الأربع يليه فاعل وفعل، لا اسم مجرّد، والفعل مضارع لا مستقبل",
            "forms": [
                {
                    "label": "provided that + جملة: شرط صريح يسبق سريان الحكم",
                    "example": "The contract renews, provided that the deposit is paid by March."
                },
                {
                    "label": "on condition that + جملة: شرط مقابل تنازل",
                    "example": "The price stays open to review, on condition that both sides agree the term in advance."
                },
                {
                    "label": "unless + جملة مثبتة: الشرط بالنفي",
                    "example": "The penalty does not fall away unless the buyer objects in writing."
                },
                {
                    "label": "unless and until + جملة: بقاء الحال حتى يتحقّق الشرط",
                    "example": "The agreement stands unless and until both sides sign a new one."
                }
            ],
            "examples": [
                "The contract renews, provided that the deposit is paid by March.",
                "The price stays open to review, on condition that both sides agree the term in advance.",
                "The penalty does not fall away unless the buyer objects in writing.",
                "The agreement stands unless and until both sides sign a new one."
            ],
            "example": "The contract renews, provided that the deposit is paid by March. / The price stays open to review, on condition that both sides agree the term in advance. / The penalty does not fall away unless the buyer objects in writing. / The agreement stands unless and until both sides sign a new one.",
            "common_mistake_ar": "استعمال will بعد provided that|\nthe contract renews provided that the deposit will be paid by March\nصياغة صحيحة|\nthe contract renews provided that the deposit is paid by March\n",
            "words_used": [
                "renew",
                "deposit",
                "penalty",
                "agreement"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the contract renews provided that the deposit is paid before April.",
                        "the contract renews provided that the deposit will be paid before April.",
                        "the contract renews provided that the deposit is paying before April.",
                        "the contract renews provided that is paid the deposit before April."
                    ],
                    "answer": 0,
                    "why": "A condition introduced by provided that takes the present, never will."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the penalty does not fall away unless the buyer is not told in writing.",
                        "the penalty does not fall away unless the buyer will be told in writing.",
                        "the penalty does not fall away unless the buyer is told in writing.",
                        "the penalty does not fall away unless the buyer told in writing."
                    ],
                    "answer": 2,
                    "why": "Unless already carries the negative, so the clause after it stays positive."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the agreement stands unless and until the court will set it aside.",
                        "the agreement stands unless and until the court sets it aside.",
                        "the agreement stands unless and until the court setting it aside.",
                        "the agreement stands unless and until of the court sets it aside."
                    ],
                    "answer": 1,
                    "why": "Unless and until takes a full clause in the present and holds the state until it is met."
                }
            ],
            "quiz_ids": []
        }
    ];
