// A2 U5's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U5_GRAMMAR: any[] = [
    {
        "id": "A2G9",
        "order": 67,
        "level": "A2",
        "unit": "A2U5",
        "block": "A",
        "family": "G42",
        "title_ar": "المعدود وغير المعدود: much و many",
        "title_en": "countable and uncountable in negatives and questions",
        "book_ref": "",
        "rule_ar": "الأسماء غير المعدودة مثل water و bread و rice و sugar لا تُجمع ولا نضع قبلها a، ونسأل عنها بـ How much. والأسماء المعدودة مثل egg و plate لها جمع، ونسأل عنها بـ How many. وفي النفي نقول I don't want much rice و I don't want many eggs. و How much وحدها تسأل عن السعر أيضًا: How much is the soup؟",
        "forms": [
            { "label": "غير معدود", "example": "How much water? / Not much. / I don't want much sugar." },
            { "label": "معدود", "example": "How many eggs? / Not many. / There aren't many plates." },
            { "label": "المثبت", "example": "I want a lot of rice. / There are a lot of eggs." },
            { "label": "السعر", "example": "How much is the soup? / How much are the eggs?" }
        ],
        "common_mistake_ar": "الخطأ|How much eggs do you want?\nالصواب|How many eggs do you want?",
        "example": "How much water do you want? / How many eggs are there? / I don't want much sugar.",
        "examples": [
            "How much water do you want?",
            "How many eggs are there?",
            "I don't want much sugar."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ water do you want?",
                "options": ["How much", "How many", "How long", "How often"],
                "answer": 0,
                "why": "water غير معدود، فنسأل عنه بـ How much."
            },
            {
                "kind": "choice",
                "q": "How ___ eggs are there in the kitchen?",
                "options": ["many", "much", "long", "old"],
                "answer": 0,
                "why": "eggs جمع معدود، فنسأل عنه بـ How many."
            },
            {
                "kind": "fix",
                "wrong": "I don't want many sugar in my tea.",
                "accept": ["I don't want much sugar in my tea."],
                "why": "sugar غير معدود، فنقول much لا many."
            },
            {
                "kind": "order",
                "tokens": ["much", "don't", "rice", "I", "want"],
                "answer": "I don't want much rice.",
                "why": "النفي ثم الفاعل ثم الفعل ثم much ثم الاسم غير المعدود."
            },
            {
                "kind": "choice",
                "q": "How ___ is the soup? — Twelve pounds.",
                "options": ["much", "many", "long", "far"],
                "answer": 0,
                "why": "السعر نسأل عنه بـ How much."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل صديقك عن كمية الماء التي يريدها.",
                "accept": ["How much water do you want?", "How much water would you like?"],
                "why": "How much water do you want?"
            }
        ],
        "quiz_ids": []
    },
    {
        "id": "A2G10",
        "order": 68,
        "level": "A2",
        "unit": "A2U5",
        "block": "A",
        "family": "G30",
        "title_ar": "some و any: العرض والطلب",
        "title_en": "some and any in offers and requests",
        "book_ref": "",
        "rule_ar": "نستخدم some في العرض والطلب حين نتوقع أن الجواب نعم: Would you like some bread؟ و Can I have some water؟ ونستخدم any في النفي والسؤال الذي لا نعرف جوابه: I don't want any sugar. و Is there any ice؟ فالفرق ليس في الجملة بل في نيتك: some حين تريد أن يُقبل الطلب، و any حين تسأل ولا تدري.",
        "forms": [
            { "label": "عرض", "example": "Would you like some coffee? / Would you like some bread?" },
            { "label": "طلب", "example": "Can I have some water, please? / Could I have some sauce?" },
            { "label": "نفي", "example": "I don't want any sugar. / There isn't any ice." },
            { "label": "سؤال", "example": "Is there any milk? / Are there any nuts in this dish?" }
        ],
        "common_mistake_ar": "الخطأ|I don't want some pepper.\nالصواب|I don't want any pepper.",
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
                "options": ["some", "any", "many", "much"],
                "answer": 0,
                "why": "هذا عرض نتوقع له نعم، فنستخدم some."
            },
            {
                "kind": "choice",
                "q": "Is there ___ ice in the water?",
                "options": ["any", "some", "many", "a"],
                "answer": 0,
                "why": "سؤال لا نعرف جوابه، فنستخدم any."
            },
            {
                "kind": "fix",
                "wrong": "I don't want some pepper on the salad.",
                "accept": ["I don't want any pepper on the salad."],
                "why": "في النفي نستخدم any لا some."
            },
            {
                "kind": "order",
                "tokens": ["any", "there", "nuts", "are", "in the sauce"],
                "answer": "Are there any nuts in the sauce?",
                "why": "السؤال يبدأ بـ Are there ثم any ثم الاسم."
            },
            {
                "kind": "choice",
                "q": "Can I have ___ water, please?",
                "options": ["some", "any", "many", "a"],
                "answer": 0,
                "why": "طلب نتوقع له نعم، فنستخدم some."
            },
            {
                "kind": "say",
                "prompt_ar": "تعرض على ضيفك بعض الخبز.",
                "accept": ["Would you like some bread?", "Would you like some bread, please?"],
                "why": "Would you like some bread?"
            }
        ],
        "quiz_ids": []
    }
];
