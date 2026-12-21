// One grammar point for C1U33: as if / as though, and the past for an unreal comparison.
export const C1U33_GRAMMAR = [
    {
        "id": "C1G33",
        "unit": "C1U33",
        "level": "C1",
        "order": 33,
        "guide_before_practice": true,
        "title_ar": "as if و as though مع الماضي للمقارنة غير الحقيقية",
        "title_en": "as if and as though, with the past for an unreal comparison",
        "rule_ar": "نستعمل as if أو as though بمعنى كأن. وإن كان التشبيه غير حقيقي، نأتي بعده بالماضي، ماضيًا تامًا إن كان عن الماضي وماضيًا بسيطًا إن كان عن الحاضر. وإن كان التشبيه ممكنًا أو مرجّحًا، نأتي بالمضارع أو بالمضارع التام. ولا نستعمل will بعد as if، ولا نضع as if في آخر الجملة وحدها.",
        "pattern": "as if / as though + past for an unreal comparison; + present when it may be true",
        "pattern_ar": "as if أو as though + الماضي للتشبيه غير الحقيقي، والمضارع إن كان ممكنًا",
        "forms": [
            {
                "label": "غير حقيقي في الماضي",
                "example": "She talks about the village as if she had lived there."
            },
            {
                "label": "غير حقيقي في الحاضر",
                "example": "He walks through the market as though he still owned it."
            },
            {
                "label": "ممكن أو مرجّح",
                "example": "It looks as if the archive has lost the file."
            },
            {
                "label": "مع as though",
                "example": "They behave as though the border were still closed."
            }
        ],
        "examples": [
            "She talks about the village as if she had lived there.",
            "He walks through the market as though he still owned it.",
            "It looks as if the archive has lost the file.",
            "They behave as though the border were still closed."
        ],
        "example": "She talks about the village as if she had lived there. / He walks through the market as though he still owned it. / It looks as if the archive has lost the file. / They behave as though the border were still closed.",
        "common_mistake_ar": "will بعد as if|\\nIt looks as if it will rain.\\nصياغة صحيحة|\\nIt looks as if it is going to rain.\\n",
        "words_used": [
            "C1U33-10"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "he speaks of the crossing as if he had crossed it himself.",
                    "he speaks of the crossing as if he has crossed it himself.",
                    "he speaks of the crossing as if he will cross it himself.",
                    "he speaks of the crossing as if he crosses it himself."
                ],
                "answer": 0,
                "why": "An unreal comparison about the past takes the past perfect."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the room looks as though nobody cleaned it for months.",
                    "the room looks as though nobody will clean it for months.",
                    "the room looks as though nobody has cleaned it for months.",
                    "the room looks as though nobody clean it for months."
                ],
                "answer": 2,
                "why": "The evidence is present, so the present perfect stays."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she keeps the letters as if they are still arrived.",
                    "she keeps the letters as if they were still arriving.",
                    "she keeps the letters as if they will still arrive.",
                    "she keeps the letters as if they still arrive to her."
                ],
                "answer": 1,
                "why": "An unreal comparison about now takes were."
            }
        ]
    }
];
