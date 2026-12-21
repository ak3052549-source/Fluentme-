// One grammar point for C1U1: inversion after negative adverbials.
export const C1U1_GRAMMAR = [
    {
        "id": "C1G1",
        "unit": "C1U1",
        "level": "C1",
        "order": 201,
        "guide_before_practice": true,
        "title_ar": "القلب بعد الظرف المنفي: Not only … did she …",
        "title_en": "Inversion after a negative adverbial",
        "rule_ar": "إذا بدأت الجملة بظرف منفي مثل Not only أو Rarely أو Hardly أو At no point أو Never، انتقل الفعل المساعد قبل الفاعل: Rarely have two accounts of one meeting differed so completely. وإذا لم يكن في الجملة فعل مساعد أضفنا do أو does أو did: Not only did she dispute the figure. ولا يحدث القلب إذا بقي الظرف في موضعه الطبيعي داخل الجملة.",
        "pattern": "Not only + auxiliary + subject + verb",
        "pattern_ar": "Not only + فعل مساعد + الفاعل + الفعل",
        "forms": [
            {
                "label": "Not only مع الماضي",
                "example": "Not only did she dispute the figure, but she also produced the invoice that contradicted it."
            },
            {
                "label": "Rarely مع المضارع التام",
                "example": "Rarely have two accounts of one meeting differed so completely."
            },
            {
                "label": "At no point مع be",
                "example": "At no point was the source named, and that is the whole problem."
            },
            {
                "label": "Hardly مع الماضي التام",
                "example": "Hardly had the meeting started when the chair asked for the figures."
            }
        ],
        "examples": [
            "Not only did she dispute the figure, but she also produced the invoice that contradicted it.",
            "Rarely have two accounts of one meeting differed so completely.",
            "At no point was the source named, and that is the whole problem.",
            "Hardly had the meeting started when the chair asked for the figures."
        ],
        "example": "Not only did she dispute the figure, but she also produced the invoice that contradicted it. / Rarely have two accounts of one meeting differed so completely. / At no point was the source named, and that is the whole problem. / Hardly had the meeting started when the chair asked for the figures.",
        "common_mistake_ar": "الخطأ|\nNot only she disputed the figure.\nالصواب|\nNot only did she dispute the figure.\n",
        "words_used": [
            "C1U1-8",
            "C1U1-13",
            "C1U1-17"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "not only did the second site refuse the audit, but it also kept the files.",
                    "not only the second site refused the audit, but it also kept the files.",
                    "not only did the second site refused the audit, but it also kept the files.",
                    "not only did the second site refuse the audit, but it kept also the files."
                ],
                "answer": 0,
                "why": "Not only takes the auxiliary before the subject, and the verb stays bare: did the second site refuse."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "rarely a correction changes the first paragraph.",
                    "rarely does a correction changes the first paragraph.",
                    "rarely does a correction change the first paragraph.",
                    "rarely does change a correction the first paragraph."
                ],
                "answer": 2,
                "why": "A fronted negative adverb inverts: rarely does a correction change."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "at no point the editor named the source.",
                    "at no point did the editor name the source.",
                    "at no point did the editor named the source.",
                    "at no point did name the editor the source."
                ],
                "answer": 1,
                "why": "At no point inverts like the others: did the editor name, with the verb bare."
            }
        ],
        "quiz_ids": []
    }
];
