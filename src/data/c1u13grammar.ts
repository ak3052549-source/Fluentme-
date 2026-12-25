// One grammar point for C1U13: ellipsis and substitution.
export const C1U13_GRAMMAR = [
        {
            "id": "C1G13",
            "unit": "C1U13",
            "level": "C1",
            "order": 13,
            "guide_before_practice": true,
            "title_ar": "الحذف والنيابة: so do I، و not، و one",
            "title_en": "Ellipsis and substitution",
            "rule_ar": "نحذف ما تكرّر بدل أن نعيده: The first section is long and the second is not (أي not long). ونستخدم so + الفعل المساعد + الفاعل للاتفاق، والفعل المساعد يأخذ زمن الفعل الأول نفسه: The second report says so, and so does the first (مضارع)، و The first report said so, and so did the second (ماضٍ). ونستخدم one بدل الاسم المكرّر حين يأتي الاسم برابطه: The long summary is the one the panel will read، فـ one اسم قائم بذاته يأخذ جملته الصلة. والحذف لا يغيّر المعنى، وإنما يمنع التكرار.",
            "pattern": "so + auxiliary + subject; not for a negative clause; one for a repeated noun",
            "pattern_ar": "so + الفعل المساعد + الفاعل، و not للنفي، و one بدل الاسم المكرّر",
            "forms": [
                {
                    "label": "الاتفاق بـ so",
                    "example": "The second report says so, and so does the first."
                },
                {
                    "label": "الحذف بـ not",
                    "example": "The first section is long and the second is not."
                },
                {
                    "label": "النيابة بـ one",
                    "example": "The long summary is the one I would keep."
                }
            ],
            "examples": [
                "The second report says so, and so does the first.",
                "The first section is long and the second is not.",
                "The long summary is the one I would keep."
            ],
            "example": "The second report says so, and so does the first. / The first section is long and the second is not. / The long summary is the one I would keep.",
            "common_mistake_ar": "إعادة الفعل كاملًا بعد so|\\nThe second report says so, and so says the first.\\nصياغة صحيحة|\\nThe second report says so, and so does the first.\\n",
            "words_used": [
                "C1U13-1"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the first draft is clear and the second is not.",
                        "the first draft is clear and the second is not clear it.",
                        "the first draft is clear and the second does not.",
                        "the first draft is clear and the second not is."
                    ],
                    "answer": 0,
                    "why": "Not stands for the whole adjective: the second is not."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the editor keeps one page and so keeps the analyst.",
                        "the editor keeps one page and so the analyst does keeps.",
                        "the editor keeps one page and so does the analyst.",
                        "the editor keeps one page and so does the analyst keeps."
                    ],
                    "answer": 2,
                    "why": "So takes the auxiliary before the subject, and the auxiliary carries the first verb's tense: keeps is present, so does the analyst."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the short version is the one that the panel will read it.",
                        "the short version is the one the panel will read.",
                        "the short version is one the panel will read the one.",
                        "the short version is the one which panel will read."
                    ],
                    "answer": 1,
                    "why": "One is not a substitute for a noun here; it is the head of its own relative clause, so the clause follows it without a second pronoun: the one the panel will read."
                }
            ]
        },
        {
            "id": "C1G41",
            "unit": "C1U13",
            "level": "C1",
            "order": 371,
            "guide_before_practice": true,
            "title_ar": "الوصلة المختصرة والبدل التوضيحي في الكتابة",
            "title_en": "Reduced relatives and appositives in writing",
            "rule_ar": "الوصلة المختصرة تحذف who أو which و was إذا كان فاعل الوصلة هو الاسم الذي قبلها:\nThe mechanism holding that line left no marker.\nوالمبني للمجهول يُختصر إلى اسم المفعول وحده بلا was وبلا which: The fragment built in 1704 has no ending.\nوالبدل التوضيحي يأتي بين فاصلتين ويعيد تسمية الاسم بلا وصلة: The analyst, a man of eighty, keeps the record.",
            "pattern": "noun + -ing / -ed phrase | noun, + renaming phrase, + rest",
            "pattern_ar": "اسم + عبارة -ing أو -ed | اسم، ثم عبارة تعيد تسميته بين فاصلتين، ثم بقية الجملة",
            "forms": [
                {
                    "label": "اسم + -ing: وصلة مبنية للمعلوم",
                    "example": "The mechanism holding that line left no marker."
                },
                {
                    "label": "اسم + -ed: وصلة مبنية للمجهول",
                    "example": "The fragment built in 1704 has no ending."
                },
                {
                    "label": "بدل توضيحي بين فاصلتين",
                    "example": "The analyst, a man of eighty, keeps the record."
                },
                {
                    "label": "بدل يشرح الحق لا الشخص",
                    "example": "A vestige of the old rule, a line in the charter, is all that remains."
                }
            ],
            "examples": [
                "The mechanism holding that line left no marker.",
                "The fragment built in 1704 has no ending.",
                "The analyst, a man of eighty, keeps the record.",
                "A vestige of the old rule, a line in the charter, is all that remains."
            ],
            "example": "The mechanism holding that line left no marker. / The fragment built in 1704 has no ending. / The analyst, a man of eighty, keeps the record. / A vestige of the old rule, a line in the charter, is all that remains.",
            "common_mistake_ar": "بقاء who بعد الاختصار|\nthe men who farming that land left\nصياغة صحيحة|\nthe men farming that land left\n",
            "words_used": [
                "mechanism",
                "fragment",
                "intact",
                "marker"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the families farming that land left in the 1960s.",
                        "the families who farming that land left in the 1960s.",
                        "the families farmed that land left in the 1960s.",
                        "the families which farming that land left in the 1960s."
                    ],
                    "answer": 0,
                    "why": "The clause loses who and was and keeps the -ing form, because its subject is the noun in front of it."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the house was built in 1870 has no roof.",
                        "the house building in 1870 has no roof.",
                        "the house built in 1870 has no roof.",
                        "the house which built in 1870 has no roof."
                    ],
                    "answer": 2,
                    "why": "A passive clause reduces to the past participle alone, with no was and no which."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the manor, which a stone house of forty rooms, is empty.",
                        "the manor, a stone house of forty rooms, is empty.",
                        "the manor, a stone house of forty rooms, are empty.",
                        "the manor, a stone house of forty rooms, were empty by 1900."
                    ],
                    "answer": 1,
                    "why": "An appositive takes a comma on both sides and no relative pronoun."
                }
            ],
            "quiz_ids": []
        }
    ];
