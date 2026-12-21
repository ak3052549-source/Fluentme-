// One grammar point for C1U29: articles and generic reference.
export const C1U29_GRAMMAR = [
    {
        "id": "C1G29",
        "unit": "C1U29",
        "level": "C1",
        "order": 29,
        "guide_before_practice": true,
        "title_ar": "أدوات التعريف والعموم",
        "title_en": "Articles and generic reference",
        "rule_ar": "نستعمل the + الصفة لنسمّي جماعة كاملة: the accused, the poor, the guilty. ولا نضيف s إلى الصفة: the poors خطأ، ولا نستعملها لمفرد غير معيّن: a poor خطأ. ونستعمل a أو an للمفرد غير المعيّن، وthe حين يكون معروفًا للسامع. وللعموم نستعمل الجمع بلا أداة: Judges read files. ولا نستعمل المفرد بلا أداة للجنس في الأسماء المعدودة.",
        "pattern": "the + adjective for a group (the accused, the poor) / plural with no article for people in general (judges)",
        "pattern_ar": "the + صفة للجماعة، والجمع بلا أداة للعموم",
        "forms": [
            {
                "label": "the + صفة",
                "example": "The accused has the right to see the file."
            },
            {
                "label": "جمع بلا أداة",
                "example": "Judges read files that nobody else reads."
            },
            {
                "label": "مفرد غير معيّن",
                "example": "A magistrate signed the order at nine."
            },
            {
                "label": "معيّن للسامع",
                "example": "The magistrate who signed it has retired."
            }
        ],
        "examples": [
            "The accused has the right to see the file.",
            "Judges read more files than anyone else in the building.",
            "A magistrate signed the order at nine.",
            "The magistrate who signed it has retired."
        ],
        "example": "The accused has the right to see the file. / Judges read files that nobody else reads. / A magistrate signed the order at nine. / The magistrate who signed it has retired.",
        "common_mistake_ar": "أداة تعريف مع جمع العموم|\\nThe judges read the files that nobody else reads.\\nصياغة صحيحة|\\nJudges read files that nobody else reads.\\n",
        "words_used": [
            "C1U29-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the poor wait longer for the same hearing.",
                    "the poors wait longer for the same hearing.",
                    "the poor waits longer for the same hearing.",
                    "poor wait longer for the same hearing."
                ],
                "answer": 0,
                "why": "The plus an adjective names a whole group, and the adjective never takes a plural."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the prosecutor brought a case and a prosecutor lost it.",
                    "prosecutor brought a case and prosecutor lost it.",
                    "a prosecutor brought a case and the prosecutor lost it.",
                    "a prosecutor brought a case and the prosecutor lost a it."
                ],
                "answer": 2,
                "why": "A introduces the first mention and the the second, when the reader knows which one."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the inmates wait months for a hearing in that province.",
                    "inmates wait months for a hearing in that province.",
                    "an inmates wait months for a hearing in that province.",
                    "inmate wait months for a hearing in that province."
                ],
                "answer": 1,
                "why": "People in general take a plural with no article."
            }
        ]
    }
];
