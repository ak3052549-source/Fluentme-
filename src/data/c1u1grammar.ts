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
        },
        {
            "id": "C1G39",
            "unit": "C1U1",
            "level": "C1",
            "order": 369,
            "guide_before_practice": true,
            "title_ar": "القلب بعد ظرف المكان والوصف: Down came the verdict",
            "title_en": "Fronting with inversion beyond the negative adverbials",
            "rule_ar": "الإنجليزية لا تبدأ بالفعل إلا لسبب. حين تُقدَّم للبداية عبارة مكان أو اتجاه، يأتي الفعل قبل فاعل اسمي كامل:\nOut of the hearing came an admission nobody had expected.\nومع such و so يتقدّم الخبر ثم be ثم الفاعل، وتأتي that للنتيجة:\nSo thin was the evidence that the conviction could not stand.\nوالضمير يبقى قبل الفعل ولا يُقلب معه.",
            "pattern": "fronted adverbial or complement + verb + full noun subject (+ that … for such / so)",
            "pattern_ar": "ظرف أو خبر مقدّم + الفعل + فاعل اسمي كامل، ومع such و so تأتي that",
            "forms": [
                {
                    "label": "ظرف مكان أو اتجاه في البداية",
                    "example": "Out of the hearing came an admission nobody had expected."
                },
                {
                    "label": "such + be + الفاعل + that",
                    "example": "Such was the weight of the testimony that the charge collapsed."
                },
                {
                    "label": "so + صفة + be + الفاعل + that",
                    "example": "So thin was the evidence that the conviction could not stand."
                },
                {
                    "label": "خبر مقدّم",
                    "example": "Unconvincing the reasoning was, but it was not dishonest."
                }
            ],
            "examples": [
                "Out of the hearing came an admission nobody had expected.",
                "Such was the weight of the testimony that the charge collapsed.",
                "So thin was the evidence that the conviction could not stand.",
                "Unconvincing the reasoning was, but it was not dishonest."
            ],
            "example": "Out of the hearing came an admission nobody had expected. / Such was the weight of the testimony that the charge collapsed. / So thin was the evidence that the conviction could not stand. / Unconvincing the reasoning was, but it was not dishonest.",
            "common_mistake_ar": "قلب الجملة بضمير بعد الفعل|\nDown came it.\nصياغة صحيحة|\nDown it came.\n",
            "words_used": [
                "admission",
                "testimony",
                "conviction",
                "reasoning"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "up went the objection, and the chair listened.",
                        "up went it, and the chair listened.",
                        "up the objection went, and the chair listened.",
                        "up went the objection, and the chair did listened."
                    ],
                    "answer": 0,
                    "why": "A fronted direction takes the verb before a full noun subject. A pronoun would stay before the verb."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "such the force of the objection was that the panel adjourned.",
                        "such was the force of the objection the panel adjourned.",
                        "such was the force of the objection that the panel adjourned.",
                        "such was the force of the objection that the panel had to adjourned."
                    ],
                    "answer": 2,
                    "why": "Such comes first, then be, then the noun phrase, and that introduces the result."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "so weak the premise was that the argument fell at once.",
                        "so weak was the premise that the argument fell at once.",
                        "so was weak the premise that the argument fell at once.",
                        "so weak was the premise that the argument could not fell."
                    ],
                    "answer": 1,
                    "why": "So + adjective, then be, then the subject, then that and the result."
                }
            ],
            "quiz_ids": []
        }
    ];
