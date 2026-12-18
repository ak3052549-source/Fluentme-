// One grammar point for C1U23: be used to + -ing against used to + infinitive.
export const C1U23_GRAMMAR = [
    {
        "id": "C1G23",
        "unit": "C1U23",
        "level": "C1",
        "order": 23,
        "guide_before_practice": true,
        "title_ar": "be used to + -ing مقابل used to + المصدر",
        "title_en": "Be used to + -ing against used to + infinitive",
        "rule_ar": "نستعمل used to + المصدر للحديث عن عادة كانت ثم توقفت: People used to marry inside the village. ونستعمل be used to + الاسم أو الفعل بـ ing للحديث عن شيء صار مألوفًا: They are used to marrying outside it now. والفرق في المعنى لا في الشكل فقط: used to يصف الماضي، وbe used to يصف ما اعتاده المرء الآن. ولذلك يأتي بعد be used to ضمير أو اسم أو ing، ولا يأتي بعده مصدر. وفي النفي والسؤال يتغير be وحده: She was not used to the noise. Was she used to it? وفي used to للعادة الماضية يكون النفي والسؤال بـ did، فتسقط الدال من used: She did not use to drive. Did they use to marry inside the village?",
        "pattern": "used to + infinitive (a past habit) against be used to + noun / -ing (what is familiar now)",
        "pattern_ar": "used to + المصدر للعادة الماضية، وbe used to + اسم أو ing لما صار مألوفًا",
        "forms": [
            {
                "label": "عادة كانت",
                "example": "People used to marry inside the village."
            },
            {
                "label": "ما صار مألوفًا",
                "example": "They are used to marrying outside it now."
            },
            {
                "label": "النفي",
                "example": "She was not used to the noise of the new road."
            },
            {
                "label": "السؤال",
                "example": "Are the children used to the school being mixed?"
            },
            {
                "label": "نفي العادة الماضية",
                "example": "She did not use to drive before 1979."
            },
            {
                "label": "سؤال العادة الماضية",
                "example": "Did they use to marry inside the village?"
            }
        ],
        "examples": [
            "People used to marry inside the village.",
            "They are used to marrying outside it now.",
            "She was not used to the noise of the new road.",
            "Are the children used to the school being mixed?",
            "She did not use to drive before 1979.",
            "Did they use to marry inside the village?"
        ],
        "example": "People used to marry inside the village. / They are used to marrying outside it now. / She was not used to the noise of the new road. / Are the children used to the school being mixed? / She did not use to drive before 1979. / Did they use to marry inside the village?",
        "common_mistake_ar": "ing بعد used to للعادة الماضية|\\nPeople used to marrying inside the village.\\nصياغة صحيحة|\\nPeople used to marry inside the village.\\n",
        "words_used": [
            "C1U23-29"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the family used to keep the key in the door.",
                    "the family used to keeping the key in the door.",
                    "the family is used to keep the key in the door.",
                    "the family used keep the key in the door."
                ],
                "answer": 0,
                "why": "A past habit takes used to + infinitive, and nothing goes between used and to."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the neighbours are used to hearing the call to prayer at five.",
                    "the neighbours are used to hear the call to prayer at five.",
                    "the neighbours used to hearing the call to prayer at five.",
                    "the neighbours are used hearing the call to prayer at five."
                ],
                "answer": 0,
                "why": "What is familiar now takes be used to + -ing."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "was the grandmother used to working with her hands?",
                    "did the grandmother used to working with her hands?",
                    "was the grandmother use to working with her hands?",
                    "the grandmother was used to worked with her hands?"
                ],
                "answer": 0,
                "why": "The question moves be, and the -ing form stays after to."
            }
        ]
    }
];
