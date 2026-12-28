// A2 U5's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U5_GRAMMAR: any[] = [
        {
            "id": "A2G9",
            "order": 70,
            "level": "A2",
            "unit": "A2U5",
            "block": "A",
            "family": "G42",
            "title_ar": "المعدود وغير المعدود: much و many",
            "title_en": "countable and uncountable in negatives and questions",
            "book_ref": "",
            "rule_ar": "الأسماء غير المعدودة مثل sauce و pasta و pepper لا تُجمع ولا نضع قبلها a، ونسأل عنها بـ How much.\nوالأسماء المعدودة مثل plate و fork لها جمع، ونسأل عنها بـ\nHow many.\nوفي النفي نقول\nI don't want much pepper\nو\nI don't want many plates.\nو\nHow much\nوحدها تسأل عن السعر أيضًا:\nHow much is the salad\n؟",
            "forms": [
                {
                    "label": "غير معدود",
                    "example": "How much sauce? / Not much. / I don't want much pepper."
                },
                {
                    "label": "معدود",
                    "example": "How many plates? / Not many. / There aren't many forks."
                },
                {
                    "label": "المثبت",
                    "example": "I want a lot of pasta. / There are a lot of nuts."
                },
                {
                    "label": "السعر",
                    "example": "How much is the salad? / How much are the starters?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nHow much plates do you want?\nالصواب|\nHow many plates do you want?\n",
            "example": "How much sauce do you want? / How many plates are there? / I don't want much pepper.",
            "examples": [
                "How much sauce do you want?",
                "How many plates are there?",
                "I don't want much pepper."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ water do you want?",
                    "options": [
                        "How much",
                        "How many",
                        "How long",
                        "How often"
                    ],
                    "answer": 0,
                    "why": "water غير معدود، فنسأل عنه بـ How much."
                },
                {
                    "kind": "choice",
                    "q": "How ___ eggs are there in the kitchen?",
                    "options": [
                        "much",
                        "long",
                        "many",
                        "old"
                    ],
                    "answer": 2,
                    "why": "eggs جمع معدود، فنسأل عنه بـ How many."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't want many sugar in my tea.",
                    "accept": [
                        "I don't want much sugar in my tea."
                    ],
                    "why": "sugar غير معدود، فنقول much لا many."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "much",
                        "don't",
                        "rice",
                        "I",
                        "want"
                    ],
                    "answer": "I don't want much rice.",
                    "sentenceAr": "لا أريد الكثير من الأرز.",
                    "why": "النفي ثم الفاعل ثم الفعل ثم much ثم الاسم غير المعدود."
                },
                {
                    "kind": "choice",
                    "q": "How ___ is the soup? Twelve pounds.",
                    "options": [
                        "many",
                        "much",
                        "long",
                        "far"
                    ],
                    "answer": 1,
                    "why": "السعر نسأل عنه بـ How much."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك عن كمية الماء التي يريدها.",
                    "accept": [
                        "How much water do you want?",
                        "How much water would you like?"
                    ],
                    "why": "How much water do you want?"
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "aren't",
                "don't",
                "forks",
                "lot",
                "nuts",
                "pasta",
                "pepper",
                "plates",
                "salad",
                "sauce",
                "starters"
            ]
        },
        {
            "id": "A2G10",
            "order": 71,
            "level": "A2",
            "unit": "A2U5",
            "block": "A",
            "family": "G30",
            "title_ar": "some و any: العرض والطلب",
            "title_en": "some and any in offers and requests",
            "book_ref": "",
            "rule_ar": "نستخدم some في العرض والطلب حين نتوقع أن الجواب نعم:\nWould you like some bread\n؟ و Can I have some water\n؟ ونستخدم any في النفي والسؤال الذي لا نعرف جوابه:\nI don't want any sugar.\nو\nIs there any ice\n؟ فالفرق ليس في الجملة بل في نيتك: some حين تريد أن يُقبل الطلب، و any حين تسأل ولا تدري.",
            "forms": [
                {
                    "label": "عرض",
                    "example": "Would you like some coffee? / Would you like some bread?"
                },
                {
                    "label": "طلب",
                    "example": "Can I have some water, please? / Could I have some sauce?"
                },
                {
                    "label": "نفي",
                    "example": "I don't want any sugar. / There isn't any ice."
                },
                {
                    "label": "سؤال",
                    "example": "Is there any milk? / Are there any nuts in this dish?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI don't want some pepper.\nالصواب|\nI don't want any pepper.\n",
            "example": "Would you like some bread? / Can I have some water, please? / I don't want any sugar.",
            "examples": [
                "Would you like some bread?",
                "Can I have some water, please?",
                "I don't want any sugar."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Would you like ___ bread?",
                    "options": [
                        "any",
                        "many",
                        "much",
                        "some"
                    ],
                    "answer": 3,
                    "why": "هذا عرض نتوقع له نعم، فنستخدم some."
                },
                {
                    "kind": "choice",
                    "q": "Is there ___ ice in the water?",
                    "options": [
                        "many",
                        "an",
                        "any",
                        "a"
                    ],
                    "answer": 2,
                    "why": "سؤال لا نعرف جوابه، فنستخدم any."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't want some pepper on the salad.",
                    "accept": [
                        "I don't want any pepper on the salad."
                    ],
                    "why": "في النفي نستخدم any لا some."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "any",
                        "nuts",
                        "there",
                        "the",
                        "Are",
                        "sauce",
                        "?",
                        "in"
                    ],
                    "answer": "Are there any nuts in the sauce?",
                    "sentenceAr": "هل في الصلصة أي مكسرات؟",
                    "why": "السؤال يبدأ بـ Are there ثم any ثم الاسم."
                },
                {
                    "kind": "choice",
                    "q": "Can I have ___ water, please?",
                    "options": [
                        "some",
                        "any",
                        "many",
                        "a"
                    ],
                    "answer": 0,
                    "why": "طلب نتوقع له نعم، فنستخدم some."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تعرض على ضيفك بعض الخبز.",
                    "accept": [
                        "Would you like some bread?",
                        "Would you like some bread, please?"
                    ],
                    "why": "Would you like some bread?"
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "bread",
                "coffee",
                "dish",
                "don't",
                "ice",
                "isn't",
                "milk",
                "nuts",
                "please",
                "sauce",
                "sugar",
                "water"
            ]
        }
    ];

// The unit's texts live in a2u5dialogues.ts, next to the unit they belong to.
export { A2U5_DIALOGUES } from './a2u5dialogues';
