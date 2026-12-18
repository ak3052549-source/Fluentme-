// One grammar point for C1U32: however + adjective + subject + verb.
export const C1U32_GRAMMAR = [
    {
        "id": "C1G32",
        "unit": "C1U32",
        "level": "C1",
        "order": 32,
        "guide_before_practice": true,
        "title_ar": "however + صفة + فاعل + فعل",
        "title_en": "However + adjective + subject + verb",
        "rule_ar": "نستعمل however + صفة + فاعل + فعل للتنازل: However famous the presenter is, the report is still wrong. أي مهما كان المذيع مشهورًا. والصفة تأتي بعد however مباشرة، ثم الفاعل، ثم الفعل، ولا نستعمل however + صفة وحدها. ومع الأسماء المعدودة نستعمل however many + جمع: However many people watched it, nobody checked the date. ومع الظروف نستعمل however + ظرف قبل الفاعل والفعل. والفرق بينها وبين although أن although تفتح جملة كاملة بفاعل وفعل، ولا تقترن بـ but: Although the clip is short, it is the only record we have. ولا نقول Although ... but ...",
        "pattern": "However + adjective / many + plural noun / adverb + subject + verb, main clause",
        "pattern_ar": "However + صفة أو many + جمع أو ظرف + فاعل + فعل، ثم الجملة الرئيسية",
        "forms": [
            {
                "label": "تنازل بالشهرة",
                "example": "However famous the presenter is, the report is still wrong."
            },
            {
                "label": "تنازل بالعدد",
                "example": "However many people watched it, nobody checked the date."
            },
            {
                "label": "تنازل بالصفة",
                "example": "However careful the apology sounds, it names nobody."
            },
            {
                "label": "المقارنة بـ although",
                "example": "Although the clip is short, it is the only record we have."
            }
        ],
        "examples": [
            "However famous the presenter is, the report is still wrong.",
            "However many people watched it, nobody checked the date.",
            "However careful the apology sounds, it names nobody.",
            "Although the clip is short, it is the only record we have."
        ],
        "example": "However famous the presenter is, the report is still wrong. / However many people watched it, nobody checked the date. / However careful the apology sounds, it names nobody. / Although the clip is short, it is the only record we have.",
        "common_mistake_ar": "however + صفة بلا فاعل|\\nHowever famous, the report is still wrong.\\nصياغة صحيحة|\\nHowever famous the presenter is, the report is still wrong.\\n",
        "words_used": [
            "C1U32-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "however long the interview was, the answer took four words.",
                    "however long was the interview, the answer took four words.",
                    "however the interview was long, the answer took four words.",
                    "however long the interview, the answer took four words."
                ],
                "answer": 0,
                "why": "However takes the adjective, then the subject, then the verb."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "however many people complain, the clip stays online.",
                    "however people complain, the clip stays online.",
                    "however many people complain it, the clip stays online.",
                    "however the people complain, the clip stays online."
                ],
                "answer": 0,
                "why": "However many plus a plural noun and a verb is the concessive form."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "although the fee was small, the interview was worth taking.",
                    "although the fee small, the interview was worth taking.",
                    "although small the fee, the interview was worth taking.",
                    "although the fee was small, but the interview was worth taking."
                ],
                "answer": 0,
                "why": "Although takes a full clause and never pairs with but."
            }
        ]
    }
];
