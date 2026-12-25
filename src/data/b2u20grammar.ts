// One grammar point for B2U20: was/were going to for a past plan that changed.
export const B2U20_GRAMMAR = [
        {
            "id": "B2G20",
            "unit": "B2U20",
            "level": "B2",
            "order": 117,
            "guide_before_practice": true,
            "title_ar": "الإبلاغ المبني للمجهول غير الشخصي",
            "title_en": "impersonal passive reporting",
            "rule_ar": "في لغة الأخبار نُبلغ عن كلام الآخرين بتركيب مبني للمجهول غير شخصي: It is reported that … و It is said that … و It is believed that …، فلا نذكر من قال. ونستخدمه حين يكون القائل غير معروف أو غير مهم أو حين لا نريد تحمّل مسؤولية الكلام.",
            "pattern": "It is + past participle + that + clause",
            "pattern_ar": "It is + التصريف الثالث + that + جملة",
            "forms": [
                {
                    "label": "It is reported that …",
                    "example": "It is reported that the figure came from a single survey."
                },
                {
                    "label": "It is said that …",
                    "example": "It is said that the video was filmed in another city."
                },
                {
                    "label": "It is believed that …",
                    "example": "It is believed that the correction was ready on Friday."
                }
            ],
            "examples": [
                "It is reported that the figure came from a single survey.",
                "It is said that the video was filmed in another city.",
                "It is believed that the correction was ready on Friday."
            ],
            "example": "It is reported that the figure came from a single survey. / It is said that the video was filmed in another city. / It is believed that the correction was ready on Friday.",
            "common_mistake_ar": "الخطأ|\nIt reports that the figure came from a single survey.\nالصواب|\nIt is reported that the figure came from a single survey.\n",
            "words_used": [
                "B2U20-29"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence reports the claim in the impersonal passive?",
                    "options": [
                        "it is said that the lift fails twice a year.",
                        "it says that the lift fails twice a year.",
                        "it is saying that the lift fails twice a year.",
                        "it said that the lift is failing twice a year."
                    ],
                    "answer": 0,
                    "why": "It is said that is the impersonal passive, with the past participle."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it believes that the repairs will take a week.",
                        "it is believing that the repairs will take a week.",
                        "it is believed that the repairs will take a week.",
                        "it is believed the repairs taking a week."
                    ],
                    "answer": 2,
                    "why": "It is believed that + full clause; the verb stays passive and impersonal."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G51",
            "unit": "B2U20",
            "level": "B2",
            "order": 368,
            "guide_before_practice": true,
            "title_ar": "النقل بلا رجوع: حين تبقى الحقيقة صحيحة",
            "title_en": "Reported speech without backshift for standing truths",
            "rule_ar": "إذا كان الكلام ما زال صحيحًا وقت النقل، يبقى المضارع ولا يرجع خطوة:\nHe said the broadcast is delayed, and it still is.\nوإذا كان صحيحًا وقتها فقط رجع إلى الماضي: She said the witness was interviewed, and she was, in March.\nوالمضارع التام يبقى إذا بقي أثره: He said he has not seen the clip, and that is still true.",
            "pattern": "said + clause with the tense kept, when the truth still stands",
            "pattern_ar": "فعل النقل + جملة يبقى زمنها إن كانت الحقيقة قائمة",
            "forms": [
                {
                    "label": "حقيقة ثابتة: المضارع يبقى",
                    "example": "He said the broadcast is delayed, and it still is."
                },
                {
                    "label": "قانون أو موعد: لا رجوع",
                    "example": "She said the statement comes out at nine on Monday."
                },
                {
                    "label": "مضارع تام بقي أثره",
                    "example": "He said he has not seen the clip, and that is still true."
                },
                {
                    "label": "كلام كان صحيحًا وقتها فقط: يرجع إلى الماضي",
                    "example": "She said the witness was interviewed, and she was, in March."
                }
            ],
            "examples": [
                "He said the broadcast is delayed, and it still is.",
                "She said the statement comes out at nine on Monday.",
                "He said he has not seen the clip, and that is still true.",
                "She said the witness was interviewed, and she was, in March."
            ],
            "example": "He said the broadcast is delayed, and it still is. / She said the statement comes out at nine on Monday. / He said he has not seen the clip, and that is still true. / She said the witness was interviewed, and she was, in March.",
            "common_mistake_ar": "ردّ فعل ما زال صحيحًا|\nHe said the broadcast was delayed, and it still is.\nصياغة صحيحة|\nHe said the broadcast is delayed, and it still is.\n",
            "words_used": [
                "broadcast",
                "statement",
                "clip",
                "witness"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "he said the road is closed, and it still is.",
                        "he said the road was closed, and it still is.",
                        "he said the road is closed, and it still was.",
                        "he said the road will be closed, and it still is."
                    ],
                    "answer": 0,
                    "why": "A report that is still true keeps its present tense."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "she said the broadcast start at nine on Monday.",
                        "she said the broadcast started at nine on Monday.",
                        "she said the broadcast starts at nine on Monday.",
                        "she said the broadcast will start at nine on Monday."
                    ],
                    "answer": 2,
                    "why": "A timetable that still stands is reported in the present."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "he said he did not see the clip, and he still has not.",
                        "he said he has not seen the clip, and he still has not.",
                        "he said he has not see the clip, and he still has not.",
                        "he said he had not seen the clip, and he still has not."
                    ],
                    "answer": 1,
                    "why": "The present perfect stays when its result is still true."
                }
            ],
            "quiz_ids": []
        }
    ];
