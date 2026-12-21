// One grammar point for C2U10: ellipsis of the verb phrase.
export const C2U10_GRAMMAR = [
{
        "id": "C2G10",
        "unit": "C2U10",
        "level": "C2",
        "order": 310,
        "guide_before_practice": true,
        "title_ar": "ما يُحذف ويبقى مفهومًا: do so و so doing و such",
        "title_en": "Ellipsis of the verb phrase: do so, so doing, such",
        "rule_ar": "في الملخّص تُكرَّر الفكرة ولا تُكرَّر الجملة. فـdo so تحلّ محلّ الفعل ومفعوله حين يكون الفاعل هو نفسه: The book keeps the limit and the summary does so too. وso doing تحلّ محلّ الجملة كلها في صيغة اسمية: The review states the claim, and in so doing loses the limit. وsuch تحلّ محلّ الاسم الموصوف إذا سبق وصفه: Such a claim cannot be summarised in one line. ولا تُستعمل do so حين يتغيّر الفاعل أو المفعول، لأنها تعيد الفعل نفسه لا فعلًا آخر؛ وموضعها بعد الفعل المساعد أو بعد but وand. وsuch تأخذ a قبل الاسم المفرد المعدود، ولا تأخذها مع الجمع.",
        "pattern": "do so / in so doing / such + (a) + noun",
        "pattern_ar": "do so للفعل نفسه بفاعله، وin so doing للجملة في صيغة اسمية، وsuch للاسم الموصوف سابقًا",
        "forms":     [
        {
            "label": "do so: تكرار الفعل بلا تكرار الجملة",
            "example": "The book keeps the limit and the summary does so too."
        },
        {
            "label": "in so doing: الجملة كلها في صيغة اسمية",
            "example": "The review states the claim, and in so doing loses the limit."
        },
        {
            "label": "such + اسم: إحالة إلى وصف سابق",
            "example": "Such a claim cannot be summarised in one line."
        },
        {
            "label": "so + فعل مساعد: الحذف بعد but",
            "example": "The first chapter argues it and the last does not."
        }
    ],
        "examples":     [
        "The book keeps the limit and the summary does so too.",
        "The review states the claim, and in so doing loses the limit.",
        "Such a claim cannot be summarised in one line.",
        "The first chapter argues it and the last does not."
    ],
        "example": "The book keeps the limit and the summary does so too. / The review states the claim, and in so doing loses the limit. / Such a claim cannot be summarised in one line. / The first chapter argues it and the last does not.",
        "common_mistake_ar": "استعمال do so مع فاعل مختلف|the book keeps the limit and the summary does so the evidence|the book keeps the limit and the summary keeps it too\nsuch بلا a مع المفرد المعدود|such claim cannot be summarised|such a claim cannot be summarised\nin so doing بمعنى السبب|in so doing because the review states the claim|in so doing the review loses the limit\n",
        "words_used":     [
        "C2U10-12",
        "C2U10-18",
        "C2U10-26"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the book keeps the limit and the summary does so too.",
                "the book keeps the limit and the summary does so the evidence.",
                "the book keeps the limit and the summary does so it too.",
                "the book keeps the limit and the summary does so does."
            ],
            "answer": 0,
            "why": "Do so stands for the verb and its object when the subject changes but the act does not."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the review states the claim, and in so doing because it loses the limit.",
                "the review states the claim, and in doing so it the limit is lost.",
                "the review states the claim, and in so doing loses the limit.",
                "the review states the claim, and in so doing of loses the limit."
            ],
            "answer": 2,
            "why": "In so doing turns the whole preceding clause into one phrase, with no because and no extra object."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "such claim cannot be summarised in one line.",
                "such a claim cannot be summarised in one line.",
                "a such claim cannot be summarised in one line.",
                "such a claim cannot summarise in one line."
            ],
            "answer": 1,
            "why": "Such takes a before a singular countable noun, and the claim is summarised rather than summarising."
        }
    ],
        "quiz_ids":     []
    }
];
