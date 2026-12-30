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
                    "why": "Told takes the person directly, then not to + verb."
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
                    "why": "Told + person + not to + verb."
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
                        "The builder denied fitting the pipe without a survey.",
                        "The builder denied to fit the pipe without a survey.",
                        "The builder denied of fitting the pipe without a survey.",
                        "The builder denied fit the pipe without a survey."
                    ],
                    "answer": 0,
                    "q": "Which sentence is correct?",
                    "why": "Deny takes -ing with no preposition: denied leaking."
                },
                {
                    "kind": "choice",
                    "options": [
                        "The owner accused the plumber to break the tile in the hall.",
                        "The owner accused that the plumber broke the tile in the hall.",
                        "The owner accused the plumber of breaking the tile in the hall.",
                        "The owner accused of the plumber breaking the tile in the hall."
                    ],
                    "answer": 2,
                    "q": "Which sentence is correct?",
                    "why": "Accuse takes the person, then of + -ing: accused the editor of paying."
                },
                {
                    "kind": "choice",
                    "options": [
                        "The intruder admitted to force the shed door.",
                        "The intruder admitted forcing the shed door.",
                        "The intruder admitted of forcing the shed door.",
                        "The intruder admitted force the shed door."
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
                        "He said the roof had failed twice that winter.",
                        "He said the roof has failed twice that winter.",
                        "He said the roof failed twice this winter.",
                        "He said the roof had failed twice this winter."
                    ],
                    "answer": 0,
                    "why": "Said in the past takes one tense back, and this winter becomes that winter."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "They said they are sending the tiles the next morning.",
                        "They said they were sending the tiles tomorrow morning.",
                        "They said they were sending the tiles the next morning.",
                        "They said they send the tiles the next morning."
                    ],
                    "answer": 2,
                    "why": "Were sending is one step back, and tomorrow becomes the next day."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "She said the boiler is still working, which it was.",
                        "She said the boiler was still working, which it is.",
                        "She said the boiler has been still working.",
                        "She said the boiler would still working."
                    ],
                    "answer": 1,
                    "why": "A report in the past takes was, and the comment on it stays in the present."
                }
            ]
        },
        {
            "id": "B2G51",
            "unit": "B2U37",
            "level": "B2",
            "order": 374,
            "guide_before_practice": true,
            "title_ar": "النقل بلا رجوع: حين تبقى الحقيقة صحيحة",
            "title_en": "Reported speech without backshift for standing truths",
            "rule_ar": "إذا كان الكلام ما زال صحيحًا وقت النقل، يبقى المضارع ولا يرجع خطوة:\nHe said the shed is locked, and it still is.\nوإذا كان صحيحًا وقتها فقط رجع إلى الماضي: She said the hedge was cut, and it was, in March.\nوالمضارع التام يبقى إذا بقي أثره: He said he has not signed the deed, and that is still true.",
            "pattern": "said + clause with the tense kept, when the truth still stands",
            "pattern_ar": "فعل النقل + جملة يبقى زمنها إن كانت الحقيقة قائمة",
            "forms": [
                {
                    "label": "حقيقة ثابتة: المضارع يبقى",
                    "example": "He said the shed is locked, and it still is."
                },
                {
                    "label": "قانون أو موعد: لا رجوع",
                    "example": "She said the maintenance starts at nine on Monday."
                },
                {
                    "label": "مضارع تام بقي أثره",
                    "example": "He said he has not signed the deed, and that is still true."
                },
                {
                    "label": "كلام كان صحيحًا وقتها فقط: يرجع إلى الماضي",
                    "example": "She said the hedge was cut, and it was, in March."
                }
            ],
            "examples": [
                "He said the shed is locked, and it still is.",
                "She said the maintenance starts at nine on Monday.",
                "He said he has not signed the deed, and that is still true.",
                "She said the hedge was cut, and it was, in March."
            ],
            "example": "He said the shed is locked, and it still is. / She said the maintenance starts at nine on Monday. / He said he has not signed the deed, and that is still true. / She said the hedge was cut, and it was, in March.",
            "common_mistake_ar": "ردّ فعل ما زال صحيحًا|\nHe said the shed was locked, and it still is.\nصياغة صحيحة|\nHe said the shed is locked, and it still is.\n",
            "words_used": [
                "shed",
                "maintenance",
                "deed",
                "hedge"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "He said the path is closed, and it still is.",
                        "He said the path closed was, and it still is.",
                        "He said the path is closed, and it still was.",
                        "He said the path will be closed, and it still is."
                    ],
                    "answer": 0,
                    "why": "A report that is still true keeps its present tense."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "She said the inspection starts at eight on Thursday.",
                        "She said the inspection started at eight on Thursday.",
                        "She said the inspection start at eight on Thursday.",
                        "She said the inspection will start at eight on Thursday."
                    ],
                    "answer": 0,
                    "why": "A timetable that still stands is reported in the present."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "He said he did not signed the deed, and he still has not.",
                        "He said he has not signed the deed, and he still has not.",
                        "He said he has not sign the deed, and he still has not.",
                        "He said he not had signed the deed, and he still has not."
                    ],
                    "answer": 1,
                    "why": "The present perfect stays when its result is still true."
                }
            ],
            "quiz_ids": []
        }
    ];
