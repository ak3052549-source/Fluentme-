// One grammar point for B2U37: quantifier scope.
export const B2U37_GRAMMAR = [
        {
            "id": "B2G37",
            "unit": "B2U37",
            "level": "B2",
            "order": 134,
            "guide_before_practice": true,
            "title_ar": "told + المفعول + not to",
            "title_en": "told + object + not to",
            "rule_ar": "لنقل أمر منفي نستخدم told + الشخص + not to + الفعل: told me not to sign. وtold تأخذ المفعول مباشرة بلا to. ولا نستخدم said + مفعول شخصي: said me خطأ. ونستخدم asked me not to إذا كان الأمر طلبًا لا أمرًا.",
            "pattern": "tell + object + not to + base verb",
            "pattern_ar": "tell + مفعول + not to + المصدر",
            "forms": [
                {
                    "label": "told + الشخص + not to + الفعل",
                    "example": "The broker told me not to sign before the survey."
                },
                {
                    "label": "told + مفعول بلا to",
                    "example": "She told the builder not to touch the chimney."
                },
                {
                    "label": "not to + الفعل بعد مفعول جمع",
                    "example": "He told us not to send the claim without the photographs."
                }
            ],
            "examples": [
                "The broker told me not to sign before the survey.",
                "She told the builder not to touch the chimney.",
                "He told us not to send the claim without the photographs."
            ],
            "example": "The broker told me not to sign before the survey. / She told the builder not to touch the chimney. / He told us not to send the claim without the photographs.",
            "common_mistake_ar": "الخطأ|\nShe told to the builder not to touch the chimney.\nالصواب|\nShe told the builder not to touch the chimney.\n",
            "words_used": [
                "before",
                "broker",
                "builder",
                "chimney",
                "claim",
                "photographs",
                "send",
                "sign",
                "survey",
                "touch",
                "without"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence reports an instruction correctly?",
                    "options": [
                        "She told us not to post the forms until Friday.",
                        "He told to us not to send the claim without the photographs.",
                        "He said us not to send the claim without the photographs.",
                        "He told us to not sending the claim without the photographs."
                    ],
                    "answer": 0,
                    "why": "told takes the person directly, then not to + verb."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence reports what the assessor said about the roof?",
                    "options": [
                        "The assessor told to the owner not to repair the roof.",
                        "The assessor said the owner not to repair the roof.",
                        "The assessor told the owner not to repair the roof.",
                        "The assessor told the owner to not repairing the roof."
                    ],
                    "answer": 2,
                    "why": "told + person + not to + verb."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G46",
            "unit": "B2U37",
            "level": "B2",
            "order": 352,
            "guide_before_practice": true,
            "title_ar": "أفعال النقل وأنماطها: accuse of و deny و admit",
            "title_en": "Reporting verb patterns",
            "rule_ar": "نستعمل accuse somebody of + -ing حين نتهم شخصًا بفعل: The owner accused the builder of fitting a damp course.\nونستعمل deny + -ing بلا of حين ينكر شخص فعلًا: The plumber denied touching the pipe.\nونستعمل admit + -ing حين يعترف شخص بفعل: The electrician admitted running the cable through the damp wall.",
            "pattern": "accuse of + -ing, deny + -ing, admit + -ing",
            "pattern_ar": "accuse of + -ing، و deny + -ing، و admit + -ing",
            "forms": [
                {
                    "label": "accuse of",
                    "example": "The owner accused the builder of fitting a damp course that nobody needed."
                },
                {
                    "label": "deny",
                    "example": "The plumber denied touching the pipe under the landing."
                },
                {
                    "label": "admit",
                    "example": "The electrician admitted running the cable through the damp wall."
                }
            ],
            "examples": [
                "The owner accused the builder of fitting a damp course that nobody needed.",
                "The plumber denied touching the pipe under the landing.",
                "The electrician admitted running the cable through the damp wall."
            ],
            "example": "The owner accused the builder of fitting a damp course that nobody needed. / The plumber denied touching the pipe under the landing. / The electrician admitted running the cable through the damp wall.",
            "common_mistake_ar": "صياغة تضع of بعد deny|\nThe plumber denied of touching the pipe.\nصياغة صحيحة|\nThe plumber denied touching the pipe.\n",
            "words_used": [
                "builder",
                "theft",
                "maintenance",
                "foundation"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "options": [
                        "the builder denied fitting the pipe without a survey.",
                        "the builder denied to fit the pipe without a survey.",
                        "the builder denied of fitting the pipe without a survey.",
                        "the builder denied fit the pipe without a survey."
                    ],
                    "answer": 0,
                    "q": "Which sentence is correct?",
                    "why": "Deny takes -ing with no preposition: denied leaking."
                },
                {
                    "kind": "choice",
                    "options": [
                        "the owner accused the plumber to break the tile in the hall.",
                        "the owner accused that the plumber broke the tile in the hall.",
                        "the owner accused the plumber of breaking the tile in the hall.",
                        "the owner accused of the plumber breaking the tile in the hall."
                    ],
                    "answer": 2,
                    "q": "Which sentence is correct?",
                    "why": "Accuse takes the person, then of + -ing: accused the editor of paying."
                },
                {
                    "kind": "choice",
                    "options": [
                        "the intruder admitted to force the shed door.",
                        "the intruder admitted forcing the shed door.",
                        "the intruder admitted of forcing the shed door.",
                        "the intruder admitted force the shed door."
                    ],
                    "answer": 1,
                    "q": "Which sentence is correct?",
                    "why": "Admit takes -ing, and to + -ing is also right; to with the bare verb is not: admitted reading."
                }
            ]
        },
        {
            "id": "B2G49",
            "unit": "B2U37",
            "level": "B2",
            "order": 361,
            "guide_before_practice": true,
            "title_ar": "الكلام المنقول مع ردّ الأزمنة",
            "title_en": "Reported speech with backshift and deixis",
            "rule_ar": "حين ننقل كلامًا قاله أحدهم في الماضي، نرجع الفعل خطوة إلى الوراء: المضارع يصير ماضيًا، والمستقبل يصير would، والمضارع المستمر يصير ماضيًا مستمرًا. وتتغير كلمات الزمان والمكان معه:\nThe builder said he would check the damp course again.\nوإذا كان الأمر ما زال صحيحًا وقت الكلام يبقى المضارع:\nShe said the foundation is still sound.",
            "pattern": "said (that) + one tense back / time and place words shift (today → that day, here → there)",
            "pattern_ar": "said + فعل مُرجَع خطوة، مع تغيير كلمات الزمان والمكان",
            "forms": [
                {
                    "label": "إرجاع المستقبل",
                    "example": "The builder said he would check the damp course again."
                },
                {
                    "label": "إرجاع المضارع المستمر",
                    "example": "The plumber said he was fitting the new landing pipe."
                },
                {
                    "label": "تغيير الزمان",
                    "example": "They said the maintenance would start the next day."
                },
                {
                    "label": "بلا إرجاع لأن الأمر ما زال صحيحًا",
                    "example": "She said the foundation is still sound."
                }
            ],
            "examples": [
                "The builder said he would check the damp course again.",
                "The plumber said he was fitting the new landing pipe.",
                "They said the maintenance would start the next day.",
                "She said the foundation is still sound."
            ],
            "example": "The builder said he would check the damp course again. / The plumber said he was fitting the new landing pipe. / They said the maintenance would start the next day. / She said the foundation is still sound.",
            "common_mistake_ar": "بلا إرجاع مع said في الماضي|\nThe builder said he will check the damp course again.\nصياغة صحيحة|\nThe builder said he would check the damp course again.\n",
            "words_used": [
                "builder",
                "plumber",
                "maintenance",
                "foundation"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "he said the roof had failed twice that winter.",
                        "he said the roof has failed twice that winter.",
                        "he said the roof failed twice this winter.",
                        "he said the roof had failed twice this winter."
                    ],
                    "answer": 0,
                    "why": "Said in the past takes one tense back, and this winter becomes that winter."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "they said they are sending the tiles the next morning.",
                        "they said they were sending the tiles tomorrow morning.",
                        "they said they were sending the tiles the next morning.",
                        "they said they send the tiles the next morning."
                    ],
                    "answer": 2,
                    "why": "Were sending is one step back, and tomorrow becomes the next day."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "she said the boiler is still working, which it was.",
                        "she said the boiler was still working, which it is.",
                        "she said the boiler has been still working.",
                        "she said the boiler would still working."
                    ],
                    "answer": 1,
                    "why": "A report in the past takes was, and the comment on it stays in the present."
                }
            ]
        }
    ];
