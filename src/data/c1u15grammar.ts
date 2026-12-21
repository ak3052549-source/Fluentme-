// One grammar point for C1U15: distancing with seem and appear.
export const C1U15_GRAMMAR = [
    {
        "id": "C1G15",
        "unit": "C1U15",
        "level": "C1",
        "order": 15,
        "guide_before_practice": true,
        "title_ar": "نقل الكلام بلا تبنٍّ: seem/appear + المصدر التام",
        "title_en": "Distancing with seem and appear",
        "rule_ar": "نستخدم seem أو appear + المصدر التام (to have + التصريف الثالث) حين ننقل ما يبدو أنه حدث دون أن نتبنّاه: The deadline seems to have been agreed in June. وبهذا نذكر ما يظنّه الناس ولا نقول إنه صحيح. وإذا كان الحدث جاريًا الآن استعملنا to be + -ing: The teams appear to be waiting for the same answer. ونقل الكلام بلا تبنٍّ هو المقصود: الوسيط ينقل ما يبدو ولا يحكم.",
        "pattern": "seem/appear + to have + past participle",
        "pattern_ar": "seem/appear + to have + التصريف الثالث",
        "forms": [
            {
                "label": "حدث ماضٍ",
                "example": "The deadline seems to have been agreed in June."
            },
            {
                "label": "حدث جارٍ",
                "example": "The teams appear to be waiting for the same answer."
            },
            {
                "label": "نقل بلا تبنٍّ",
                "example": "One manager appears to have heard a different sentence."
            }
        ],
        "examples": [
            "The deadline seems to have been agreed in June.",
            "The teams appear to be waiting for the same answer.",
            "One manager appears to have heard a different sentence."
        ],
        "example": "The deadline seems to have been agreed in June. / The teams appear to be waiting for the same answer. / One manager appears to have heard a different sentence.",
        "common_mistake_ar": "المصدر البسيط مع زمن ماضٍ (in June) بدل المصدر التام|\\nThe deadline seems agreed in June by both teams.\\nصياغة صحيحة|\\nThe deadline seems to have been agreed in June.\\n",
        "words_used": [
            "C1U15-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the second file seems to have been lost before the meeting.",
                    "the second file seems to lose before the meeting.",
                    "the second file seems have been lost before the meeting.",
                    "the second file seems to having been lost before the meeting."
                ],
                "answer": 0,
                "why": "A past event that is not asserted takes seem + to have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the two sides appear waiting for the same list.",
                    "the two sides appear to waiting for the same list.",
                    "the two sides appear to be waiting for the same list.",
                    "the two sides appear be waiting for the same list."
                ],
                "answer": 2,
                "why": "An event still going on takes appear + to be + -ing."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the second manager appears to heard a shorter version.",
                    "the second manager appears to have heard a shorter version.",
                    "the second manager appears have heard a shorter version.",
                    "the second manager appears to hearing a shorter version."
                ],
                "answer": 1,
                "why": "The perfect infinitive carries the past event without asserting it."
            }
        ]
    }
];
