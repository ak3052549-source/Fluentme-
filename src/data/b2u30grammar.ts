// One grammar point for B2U30: whereas + clause.
export const B2U30_GRAMMAR = [
    {
        "id": "B2G30",
        "unit": "B2U30",
        "level": "B2",
        "order": 127,
        "guide_before_practice": true,
        "title_ar": "whereas + جملة",
        "title_en": "whereas + clause",
        "rule_ar": "نستخدم whereas لربط موقفين متضادين في جملة واحدة: One side wants X, whereas the other wants Y. وهي أداة ربط لا ظرف، فلا تبدأ جملة وحدها بمعنى تام، وتحتاج فاصلًا قبلها.",
        "pattern": "clause + whereas + clause",
        "pattern_ar": "جملة + whereas + جملة",
        "forms": [
            {
                "label": "موقفان في جملة",
                "example": "The council wants the car park, whereas the residents want the trees."
            },
            {
                "label": "مقابل بين رقمين",
                "example": "The scheme costs forty thousand, whereas the alternative costs nine."
            },
            {
                "label": "مقابل بين حيّين",
                "example": "The district gets a pool, whereas the next district gets a room with a roof."
            }
        ],
        "examples": [
            "The council wants the car park, whereas the residents want the trees.",
            "The scheme costs forty thousand, whereas the alternative costs nine.",
            "The district gets a pool, whereas the next district gets a room with a roof."
        ],
        "example": "The council wants the car park, whereas the residents want the trees. / The scheme costs forty thousand, whereas the alternative costs nine. / The district gets a pool, whereas the next district gets a room with a roof.",
        "common_mistake_ar": "الخطأ|\nWhereas the residents want the trees.\nالصواب|\nThe council wants the car park, whereas the residents want the trees.\n",
        "words_used": [
            "B2U30-4",
            "B2U30-21",
            "B2U30-27"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence contrasts two positions in one sentence?",
                "options": [
                    "The shopkeepers want the road open, whereas the council wants it closed.",
                    "Whereas the shopkeepers want the road open.",
                    "The shopkeepers want the road open whereas wants it closed.",
                    "The shopkeepers want the road open, whereas the road closed."
                ],
                "answer": 0,
                "why": "whereas joins two full clauses, with a comma before it."
            },
            {
                "kind": "choice",
                "q": "Which sentence uses whereas correctly?",
                "options": [
                    "The scheme costs thirty thousand, whereas the alternative costs seven.",
                    "The scheme costs forty thousand whereas.",
                    "Whereas costs nine.",
                    "The scheme costs forty thousand, whereas costs nine."
                ],
                "answer": 0,
                "why": "both halves are complete clauses, and the contrast is between two numbers."
            }
        ],
        "quiz_ids": []
    }
];
