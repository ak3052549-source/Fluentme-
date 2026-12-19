// One grammar point for C2U8: conditional alternatives.
export const C2U8_GRAMMAR = [
{
        "id": "C2G8",
        "unit": "C2U8",
        "level": "C2",
        "order": 308,
        "guide_before_practice": true,
        "title_ar": "الشرط الذي لا يُلتفّ عليه: provided that و unless and until",
        "title_en": "Conditional alternatives: provided that, on condition that, unless and until",
        "rule_ar": "أربع صيغ تحمل الشرط في لغة العقود، ولكل واحدة منها موضع. فـprovided that تُدخل شرطًا صريحًا يلزم تحقّقه قبل أن يسري الحكم، وتأتي بعد الجملة الأولى أو قبلها، ويليها فعل في المضارع لا في المستقبل. وon condition that أقرب إلى المقايضة: شيء مقابل شرط، وهي أوضح من provided that في إظهار أن الطرف الآخر دفع ثمنًا. وunless تعني if not، فالفعل بعدها مثبت أبدًا لأن النفي فيها، ولا تُستعمل مع not. وunless and until تعني أن الحال يبقى على ما هو عليه حتى يتحقّق الشرط، فتمنع الفعل قبل ذلك لا بعده فقط. ولا يصحّ أن يلي أيًّا منها اسم مجرّد: on condition that the delivery خطأ لأن ما بعدها جملة، والاسم المجرّد موضعه after subject to.",
        "pattern": "provided that / on condition that / unless / unless and until + clause",
        "pattern_ar": "أيًّا من الأربع يليه فاعل وفعل، لا اسم مجرّد، والفعل مضارع لا مستقبل",
        "forms":     [
        {
            "label": "provided that + جملة: شرط صريح يسبق سريان الحكم",
            "example": "The licence shall renew, provided that the fee is paid by March."
        },
        {
            "label": "on condition that + جملة: شرط مقابل تنازل",
            "example": "The sum stays subject to review, on condition that the review is agreed in advance."
        },
        {
            "label": "unless + جملة مثبتة: الشرط بالنفي",
            "example": "The right does not expire unless the owner is told in writing."
        },
        {
            "label": "unless and until + جملة: بقاء الحال حتى يتحقّق الشرط",
            "example": "The clause stands unless and until a court sets it aside."
        }
    ],
        "examples":     [
        "The licence shall renew, provided that the fee is paid by March.",
        "The sum stays subject to review, on condition that the review is agreed in advance.",
        "The right does not expire unless the owner is told in writing.",
        "The clause stands unless and until a court sets it aside."
    ],
        "example": "The licence shall renew, provided that the fee is paid by March. / The sum stays subject to review, on condition that the review is agreed in advance. / The right does not expire unless the owner is told in writing. / The clause stands unless and until a court sets it aside.",
        "common_mistake_ar": "استعمال will بعد provided that|the licence shall renew provided that the fee will be paid by march|the licence shall renew provided that the fee is paid by march\nوضع اسم مجرّد بعد on condition that|the sum stays subject to review on condition that the review in advance|the sum stays subject to review on condition that the review is agreed in advance\nنفي الفعل بعد unless|the right does not expire unless the owner is not told in writing|the right does not expire unless the owner is told in writing\n",
        "words_used":     [
        "C2U8-5",
        "C2U8-8",
        "C2U8-17"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the licence shall renew provided that the fee is paid by march.",
                "the licence shall renew provided that the fee will be paid by march.",
                "the licence shall renew provided that the fee is paying by march.",
                "the licence shall renew provided that is paid the fee by march."
            ],
            "answer": 0,
            "why": "A condition introduced by provided that takes the present, never will."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the right does not expire unless the owner is told in writing.",
                "the right does not expire unless the owner is not told in writing.",
                "the right does not expire unless the owner will be told in writing.",
                "the right does not expire unless the owner told in writing."
            ],
            "answer": 0,
            "why": "Unless already carries the negative, so the clause after it stays positive."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the clause stands unless and until a court sets it aside.",
                "the clause stands unless and until a court will set it aside.",
                "the clause stands unless and until a court setting it aside.",
                "the clause stands unless and until of a court sets it aside."
            ],
            "answer": 0,
            "why": "Unless and until takes a full clause in the present and holds the state until it is met."
        }
    ],
        "quiz_ids":     []
    }
];
