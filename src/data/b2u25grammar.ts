// One grammar point for B2U25: was/were going to for a past plan that changed.
export const B2U25_GRAMMAR = [
    {
        "id": "B2G25",
        "unit": "B2U25",
        "level": "B2",
        "order": 122,
        "guide_before_practice": true,
        "title_ar": "الشرط المختلط",
        "title_en": "the mixed conditional",
        "rule_ar": "الشرط المختلط يخلط زمنين: سبب في الماضي ونتيجة في الحاضر (if + had + التصريف الثالث، ثم would + المصدر)، أو سبب في الحاضر ونتيجة في الماضي. ونستخدمه حين يكون سبب التعطّل قديمًا وأثره ما زال معنا الآن.",
        "pattern": "if + had + past participle, would + base verb",
        "pattern_ar": "if + had + التصريف الثالث، would + المصدر",
        "forms": [
            {
                "label": "سبب ماضٍ ونتيجة حاضرة",
                "example": "If the line had been repaired, we would not be on this coach."
            },
            {
                "label": "if + had + التصريف الثالث ثم would + المصدر",
                "example": "If they had printed the diversion, I would know where I am."
            },
            {
                "label": "سبب حاضر ونتيجة ماضية",
                "example": "If the pass were open, we would have arrived last night."
            }
        ],
        "examples": [
            "If the line had been repaired, we would not be on this coach.",
            "If they had printed the diversion, I would know where I am.",
            "If the pass were open, we would have arrived last night."
        ],
        "example": "If the line had been repaired, we would not be on this coach. / If they had printed the diversion, I would know where I am. / If the pass were open, we would have arrived last night.",
        "common_mistake_ar": "الخطأ|\nIf the line had been repaired, we will not be on this coach.\nالصواب|\nIf the line had been repaired, we would not be on this coach.\n",
        "words_used": [
            "B2U25-8"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence mixes a past cause with a present result?",
                "options": [
                    "If the bridge had been widened, the coach would take this road.",
                    "If the bridge were widened, the coach would take this road.",
                    "If the bridge is widened, the coach will take this road.",
                    "If the bridge had been widened, the coach would have taken this road."
                ],
                "answer": 0,
                "why": "Past cause, present result: had been widened, would take."
            },
            {
                "kind": "choice",
                "q": "\"If the conductor were here, he would have told us about the coach.\" What does this mean?",
                "options": [
                    "the conductor is not here, and he did not tell us.",
                    "the conductor is here, and he told us.",
                    "the conductor will come and tell us.",
                    "the conductor was here and said nothing."
                ],
                "answer": 0,
                "why": "Present cause, past result: were here, would have told."
            }
        ],
        "quiz_ids": []
    }
];
