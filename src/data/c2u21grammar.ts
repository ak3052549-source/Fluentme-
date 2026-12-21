// One grammar point for C2U21: as if / as though with the past subjunctive and perfect forms.
export const C2U21_GRAMMAR = [
    {
        "id": "C2G21",
        "unit": "C2U21",
        "level": "C2",
        "order": 321,
        "guide_before_practice": true,
        "title_ar": "as if و as though مع الماضي والماضي التام",
        "title_en": "as if / as though with the past subjunctive and perfect forms",
        "rule_ar": "as if و as though تفتحان ما ليس واقعًا. فإن كان غير الواقع في الحاضر جاء بعدهما الماضي، ويُستعمل were مع كل الضمائر: He talks about her as if she were still in the next room. وإن كان غير الواقع في وقت ماضٍ جاء had + التصريف الثالث: She spoke as though he had died years before. ولو قلت is أو was لصار الكلام ادّعاءً بأن الأمر واقع. والقاعدة العملية: الماضي هنا ليس زمنًا، بل علامة على أن ما بعد الأداة ليس صحيحًا.",
        "pattern": "as if / as though + past | as if / as though + had + past participle",
        "pattern_ar": "as if أو as though + الماضي (were) | as if أو as though + had + التصريف الثالث",
        "forms": [
            {
                "label": "غير واقع الآن: were",
                "example": "He talks about her as if she were still in the next room."
            },
            {
                "label": "غير واقع الآن، بفعل آخر",
                "example": "She speaks of the ward as though it were a hotel."
            },
            {
                "label": "غير واقع في وقت ماضٍ: had",
                "example": "She spoke as though he had died years before the funeral."
            },
            {
                "label": "غير واقع في وقت ماضٍ، بفعل آخر",
                "example": "He behaved as though the diagnosis had never reached him."
            }
        ],
        "examples": [
            "He talks about her as if she were still in the next room.",
            "She speaks of the ward as though it were a hotel.",
            "She spoke as though he had died years before the funeral.",
            "He behaved as though the diagnosis had never reached him."
        ],
        "example": "He talks about her as if she were still in the next room. / She speaks of the ward as though it were a hotel. / She spoke as though he had died years before the funeral. / He behaved as though the diagnosis had never reached him.",
        "common_mistake_ar": "is بعد as if لما ليس واقعًا|he talks about her as if she is still here|he talks about her as if she were still here\nwas بدل were في غير الواقع|she speaks of the ward as though it was a hotel|she speaks of the ward as though it were a hotel\nالماضي البسيط بدل had|she spoke as though he died years before|she spoke as though he had died years before\nhad بلا تصريف ثالث|he behaved as though the diagnosis had never reach him|he behaved as though the diagnosis had never reached him\n",
        "words_used": [
            "C2U21-1",
            "C2U21-8",
            "C2U21-10"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence marks the thing as untrue now?",
                "options": [
                    "he talks about her as if she were still in the next room.",
                    "he talks about her as if she is still in the next room.",
                    "he talks about her as if she was still in the next room.",
                    "he talks about her as if she be still in the next room."
                ],
                "answer": 0,
                "why": "as if takes the past subjunctive were for something untrue now."
            },
            {
                "kind": "choice",
                "q": "Which sentence marks the thing as untrue in the past?",
                "options": [
                    "she spoke as though he died years before the funeral.",
                    "she spoke as though he has died years before the funeral.",
                    "she spoke as though he had died years before the funeral.",
                    "she spoke as though he had die years before the funeral."
                ],
                "answer": 2,
                "why": "as though with had and the past participle marks it as untrue at that past time."
            },
            {
                "kind": "choice",
                "q": "Which sentence keeps the subjunctive form?",
                "options": [
                    "she speaks of the ward as though it was a hotel.",
                    "she speaks of the ward as though it were a hotel.",
                    "she speaks of the ward as though it is a hotel.",
                    "she speaks of the ward as though it been a hotel."
                ],
                "answer": 1,
                "why": "were is the subjunctive for every person when the thing is not true."
            }
        ],
        "quiz_ids": []
    }
];
