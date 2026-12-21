// One grammar point for C1U9: the mandative subjunctive.
export const C1U9_GRAMMAR = [
    {
        "id": "C1G9",
        "unit": "C1U9",
        "level": "C1",
        "order": 9,
        "guide_before_practice": true,
        "title_ar": "صيغة الوجوب بعد insist و suggest و recommend",
        "title_en": "The mandative subjunctive after insist, suggest and recommend",
        "rule_ar": "نستخدم بعد insist و suggest و recommend و propose أن + الفعل في صورته المجرّدة، بلا to وبلا s: The board recommends that the pilot commence in September. ونستعمل الصيغة نفسها في النفي بلا do: I suggest that he not present the second option first. والبديل الشائع في البريطانية هو should + الفعل، وكلاهما صحيح.",
        "pattern": "insist / suggest / recommend + that + subject + base verb",
        "pattern_ar": "insist و suggest و recommend + that + الفاعل + الفعل المجرّد",
        "forms": [
            {
                "label": "بعد recommend",
                "example": "The board recommends that the pilot commence in September."
            },
            {
                "label": "بعد suggest",
                "example": "I suggest that he present the second option first."
            },
            {
                "label": "بعد insist",
                "example": "She insisted that the condition be written into the text."
            },
            {
                "label": "في النفي",
                "example": "I suggest that he not present the second option first."
            }
        ],
        "examples": [
            "The board recommends that the pilot commence in September.",
            "I suggest that he present the second option first.",
            "She insisted that the condition be written into the text.",
            "I suggest that he not present the second option first."
        ],
        "example": "The board recommends that the pilot commence in September. / I suggest that he present the second option first. / She insisted that the condition be written into the text. / I suggest that he not present the second option first.",
        "common_mistake_ar": "صيغة خبرية|\nThe board recommends that the pilot commences in September.\nصيغة الوجوب بالفعل المجرّد|\nThe board recommends that the pilot commence in September.\n",
        "words_used": [
            "C1U9-8",
            "C1U9-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the panel recommends that the site be inspected in May.",
                    "the panel recommends that the site be inspect in May.",
                    "the panel recommends that the site to be inspected in May.",
                    "the panel recommends that be the site inspected in May."
                ],
                "answer": 0,
                "why": "Recommend takes that + subject + the base verb, and a passive subjunctive is be + participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she insisted that the second copy remains to be in the file.",
                    "she insisted that the second copy be remained in the file.",
                    "she insisted that the second copy remain in the file.",
                    "she insisted that be the second copy in the file."
                ],
                "answer": 2,
                "why": "Insist takes the base form: that the second copy remain."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "i suggest that he does not signs the second letter.",
                    "i suggest that he not sign the second letter.",
                    "i suggest that he not to sign the second letter.",
                    "i suggest that not he sign the second letter."
                ],
                "answer": 1,
                "why": "The negative subjunctive is not + base verb, with no do: that he not sign."
            }
        ]
    }
];
