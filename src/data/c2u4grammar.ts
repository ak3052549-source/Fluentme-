// One grammar point for C2U4: gapping and verbless clauses.
export const C2U4_GRAMMAR = [
{
        "id": "C2G4",
        "unit": "C2U4",
        "level": "C2",
        "order": 304,
        "guide_before_practice": true,
        "title_ar": "الفعل الذي لا يُعاد: one side wanted the figure, the other the deadline",
        "title_en": "Gapping and verbless clauses in coordinated structures",
        "rule_ar": "حين يتقابل طرفان في جملة معطوفة، لا يُعاد الفعل إذا كان مفهومًا: one side wanted the figure, the other the deadline. ويُحذف الفعل كله في جملة قصيرة تكمّل أخرى: with the price fixed, the only question the date. والحذف ليس اختصارًا في المعنى بل في الشكل: ما يُحذف يجب أن يكون قد ذُكر بصيغته نفسها، وأن يبقى موضعه فارغًا حيث يستطيع القارئ أن يعيده. وإذا اختلف الفاعل بقي الضمير أو الاسم ليدلّ عليه: they took the cheaper option, and we the shorter term. ولا يُحذف الفعل إذا تغيّر الزمن أو تغيّرت الصيغة، لأن القارئ لا يستطيع أن يعيد ما لم يُقل.",
        "pattern": "clause + and/but + subject (+ object), verb omitted; or with + noun + participle, main clause without a verb",
        "pattern_ar": "جملة + and/but + فاعل (+ مفعول) بلا فعل، أو with + اسم + اسم فاعل ثم جملة بلا فعل",
        "forms":     [
        {
            "label": "حذف الفعل بعد الفاصلة في تركيب معطوف",
            "example": "One side wanted the figure, the other the deadline."
        },
        {
            "label": "جملة بلا فعل بعد with",
            "example": "With the price fixed, the only question the date."
        },
        {
            "label": "عطف بلا فعل مع ضمير مختلف",
            "example": "They took the cheaper option, and we the shorter term."
        },
        {
            "label": "فعل واحد يحمل مفعولين منفيّين",
            "example": "The report names three options and costs none of them."
        }
    ],
        "examples":     [
        "One side wanted the figure, the other the deadline.",
        "With the price fixed, the only question the date.",
        "They took the cheaper option, and we the shorter term.",
        "The report names three options and costs none of them."
    ],
        "example": "One side wanted the figure, the other the deadline. / With the price fixed, the only question the date. / They took the cheaper option, and we the shorter term. / The report names three options and costs none of them.",
        "common_mistake_ar": "حذف فعل تغيّر زمنه|they took the cheaper option, and we the shorter term yesterday|they took the cheaper option, and we took the shorter term yesterday\nحذف الفعل حيث يبقى الفاعل مجهولًا|the price was fixed, and the date|with the price fixed, the only question the date\n",
        "words_used":     [
        "C2U4-2",
        "C2U4-5",
        "C2U4-35"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "one side wanted the figure, the other the deadline.",
                "one side wanted the figure, the other wanted the deadline was.",
                "one side wanted the figure, and the other the deadline wanted.",
                "one side wanted the figure, the other the deadline did wanted."
            ],
            "answer": 0,
            "why": "In a coordinated pair the second verb is left out when it is the same verb, and the object stands in its place."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "with the price fixed, the only question the date.",
                "with the price fixed, the only question was the date was.",
                "with the price fixed, the only question the date was it.",
                "with the price fixed, the only question is being the date."
            ],
            "answer": 0,
            "why": "A verbless clause completes the sentence, and adding a second verb makes the clause ungrammatical."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "they took the cheaper option, and we the shorter term.",
                "they took the cheaper option, and we the shorter term took.",
                "they took the cheaper option, and we took the shorter term did.",
                "they took the cheaper option, and the shorter term we."
            ],
            "answer": 0,
            "why": "The omitted verb follows the subject that replaces it, and the object keeps its place after that subject."
        }
    ],
        "quiz_ids":     []
    }
];
