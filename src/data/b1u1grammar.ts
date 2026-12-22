// B1 U1's two points, in the order the book's pages take: what the tense is and
// when it is used, then the form, then the keywords one at a time.
//
// B1G1 carries the tense itself and the four uses the page numbers. B1G2
// carries the keywords by position - for and since as a pair, then just,
// already and yet. The passive present perfect is on the book's pages and is
// left out here by Ahmed's instruction, recorded in docs/b1-present-perfect.md.
//
// No rewrite exercises: every item is choice, fix, order, say or answer, per
// docs/content-rules.md.
export const B1U1_GRAMMAR: any[] = [
        {
            "id": "B1G1",
            "order": 78,
            "level": "B1",
            "unit": "B1U1",
            "block": "H",
            "family": "A2-59",
            "title_ar": "المضارع التام: ما هو ومتى نستخدمه",
            "title_en": "the present perfect: what it is and when",
            "book_ref": "book B1 unit 1, p29",
            "rule_ar": "المضارع التام يربط الماضي بالآن: عمل حدث في وقت غير محدد، أو بدأ في الماضي وما زال، أو انتهى الآن وأثره أمامنا. يُبنى من have أو has ثم التصريف الثالث للفعل:\nI have discovered the answer.\nوالنفي:\nI have not discovered the answer.\nوالسؤال:\nHave you discovered the answer?\nولا نذكر وقتًا منتهيًا معه: لا نقول yesterday مع المضارع التام.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I have achieved my goal. / She has improved a lot."
                },
                {
                    "label": "نفي",
                    "example": "I have not achieved it yet. / He has not improved."
                },
                {
                    "label": "سؤال",
                    "example": "Have you achieved your goal? / Has she improved?"
                },
                {
                    "label": "التصريف الثالث",
                    "example": "achieved / improved / discovered / been / gone / written"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI have discovered the answer yesterday.\nالصواب|\nI discovered the answer yesterday.\n",
            "example": "I have discovered the answer. / She has improved a lot. / Have you achieved your goal?",
            "examples": [
                "I have discovered the answer.",
                "She has improved a lot.",
                "Have you achieved your goal?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ discovered the answer.",
                    "options": [
                        "have",
                        "has",
                        "am",
                        "do"
                    ],
                    "answer": 0,
                    "why": "مع I نستخدم have ثم التصريف الثالث."
                },
                {
                    "kind": "choice",
                    "q": "She ___ improved a lot.",
                    "options": [
                        "have",
                        "is",
                        "has",
                        "does"
                    ],
                    "answer": 2,
                    "why": "مع she نستخدم has."
                },
                {
                    "kind": "fix",
                    "wrong": "I have discovered the answer yesterday.",
                    "accept": [
                        "I discovered the answer yesterday."
                    ],
                    "why": "مع وقت منتهٍ مثل yesterday نستخدم الماضي البسيط، لا المضارع التام."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "goal",
                        "my",
                        ".",
                        "I",
                        "have",
                        "achieved"
                    ],
                    "answer": "I have achieved my goal.",
                    "why": "الفاعل ثم have ثم التصريف الثالث ثم المفعول."
                },
                {
                    "kind": "answer",
                    "q": "Have you achieved your goal?",
                    "options": [
                        "Yes, I do.",
                        "Yes, I have.",
                        "Yes, I am.",
                        "Yes, I did."
                    ],
                    "answer": 1,
                    "why": "الجواب القصير يعيد have نفسها: Yes, I have."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك اكتشفت الجواب، دون ذكر وقت.",
                    "accept": [
                        "I have discovered the answer."
                    ],
                    "why": "I have discovered the answer."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "achieved",
                "answer",
                "discovered",
                "goal",
                "gone",
                "improved",
                "lot",
                "written",
                "yet"
            ]
        },
        {
            "id": "B1G2",
            "order": 79,
            "level": "B1",
            "unit": "B1U1",
            "block": "H",
            "family": "A2-60",
            "title_ar": "for و since و just و already و yet",
            "title_en": "for, since, just, already and yet",
            "book_ref": "book B1 unit 1, keyword pages",
            "rule_ar": "for تأخذ مدة:\nfor two hours, for ten years.\nوsince تأخذ نقطة بداية:\nsince 2016, since Sunday, since I was five.\nوjust و already يقفان بين have و التصريف الثالث:\nI have just eaten.\nوalready يمكن أن تأتي في آخر الجملة للتأكيد، وفي السؤال للتعبير عن الدهشة:\nHave you finished already?\nوyet تأتي في آخر النفي والسؤال:\nI have not finished yet.\n/\nHas he arrived yet?\nوever تسأل عن تجربة في أي وقت:\nHave you ever eaten sushi?\nوnever تنفي التجربة نفيًا قاطعًا:\nI have never eaten sushi.\nوrecently و lately لوقت قريب من الآن:\nI have recently started a new job.",
            "forms": [
                {
                    "label": "for",
                    "example": "I have known about this opportunity for two weeks."
                },
                {
                    "label": "since",
                    "example": "I have been nervous since the competition started."
                },
                {
                    "label": "just / already",
                    "example": "I have just realised the result. / I have already made my decision."
                },
                {
                    "label": "yet",
                    "example": "I have not decided yet. / Have you made your decision yet?"
                },
                {
                    "label": "ever / never",
                    "example": "Have you ever won a prize? / I have never felt so proud."
                },
                {
                    "label": "recently / lately",
                    "example": "I have discovered a new opportunity recently."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI have been nervous since two weeks.\nالصواب|\nI have been nervous for two weeks.\n",
            "example": "I have known about this opportunity for two weeks. / I have been nervous since the competition started. / Have you ever won a prize?",
            "examples": [
                "I have known about this opportunity for two weeks.",
                "I have been nervous since the competition started.",
                "Have you ever won a prize?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I have been nervous ___ two weeks.",
                    "options": [
                        "since",
                        "from",
                        "during",
                        "for"
                    ],
                    "answer": 3,
                    "why": "two weeks مدة، فتأخذ for."
                },
                {
                    "kind": "choice",
                    "q": "I have been nervous ___ the competition started.",
                    "options": [
                        "for",
                        "in",
                        "since",
                        "at"
                    ],
                    "answer": 2,
                    "why": "the competition started نقطة بداية، فتأخذ since."
                },
                {
                    "kind": "fix",
                    "wrong": "I have been nervous since two weeks.",
                    "accept": [
                        "I have been nervous for two weeks."
                    ],
                    "why": "المدة تأخذ for، والنقطة الزمنية تأخذ since."
                },
                {
                    "kind": "choice",
                    "q": "Have you ___ won a prize?",
                    "options": [
                        "ever",
                        "never",
                        "yet",
                        "already"
                    ],
                    "answer": 0,
                    "why": "السؤال عن تجربة يأخذ ever."
                },
                {
                    "kind": "choice",
                    "q": "He has not made his decision ___.",
                    "options": [
                        "already",
                        "just",
                        "since",
                        "yet"
                    ],
                    "answer": 3,
                    "why": "في النفي تأتي yet في آخر الجملة."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك متوتر منذ بدأت المسابقة.",
                    "accept": [
                        "I have been nervous since the competition started."
                    ],
                    "why": "I have been nervous since the competition started."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "already",
                "competition",
                "decided",
                "decision",
                "discovered",
                "felt",
                "known",
                "nervous",
                "new",
                "opportunity",
                "prize",
                "proud",
                "realised",
                "recently",
                "result",
                "since",
                "started",
                "weeks",
                "won",
                "yet"
            ]
        },
        {
            "id": "B1G19",
            "order": 96,
            "level": "B1",
            "unit": "B1U1",
            "block": "H",
            "family": "A2-60",
            "title_ar": "been و gone",
            "title_en": "been to or gone to",
            "book_ref": "book B1 unit 1, p33",
            "rule_ar": "been to تعني أنه ذهب وعاد، فهو ليس هناك الآن:\nShe has been to the competition. She is back now.\nوgone to تعني أنه ذهب وما زال هناك:\nShe has gone to the competition. She is still there.\nفإذا كان في البيت الآن فقل\nhas been to\nوإذا لم يعد فقل\nhas gone to\nوالسؤال\nWhere has she gone?\nيسأل عن مكان هي فيه الآن.",
            "forms": [
                {
                    "label": "been to",
                    "example": "She has been to the competition. She is back now."
                },
                {
                    "label": "gone to",
                    "example": "She has gone to the competition. She is still there."
                },
                {
                    "label": "سؤال",
                    "example": "Where has she gone?"
                },
                {
                    "label": "خبرة",
                    "example": "I have been to two competitions this year."
                }
            ],
            "common_mistake_ar": "الخطأ|\nHe has been to the competition, and he is still there.\nالصواب|\nHe has gone to the competition, and he is still there.\n",
            "example": "She has been to the competition. / She has gone to the competition. / Where has she gone?",
            "examples": [
                "She has been to the competition. She is back now.",
                "She has gone to the competition. She is still there.",
                "Where has she gone?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She is at home now. She has ___ to the market.",
                    "options": [
                        "gone",
                        "been",
                        "go",
                        "went"
                    ],
                    "answer": 1,
                    "why": "عادت فهي في البيت، فنستخدم been."
                },
                {
                    "kind": "choice",
                    "q": "He is not here. He has ___ to the office.",
                    "options": [
                        "gone",
                        "been",
                        "go",
                        "be"
                    ],
                    "answer": 0,
                    "why": "ما زال في المكتب، فنستخدم gone."
                },
                {
                    "kind": "fix",
                    "wrong": "She has gone to the market and now she is back.",
                    "accept": [
                        "She has been to the market and now she is back."
                    ],
                    "why": "إذا عاد فالفعل been."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "has",
                        "My",
                        "gone",
                        "brother",
                        "to",
                        "Alexandria"
                    ],
                    "answer": "My brother has gone to Alexandria.",
                    "why": "gone مع شخص ما زال هناك."
                },
                {
                    "kind": "choice",
                    "q": "___ you ever been to London?",
                    "options": [
                        "Has",
                        "Are",
                        "Have",
                        "Did"
                    ],
                    "answer": 2,
                    "why": "مع you نستخدم Have."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن أخاك ذهب إلى الإسكندرية وما زال هناك.",
                    "accept": [
                        "My brother has gone to Alexandria."
                    ],
                    "why": "My brother has gone to Alexandria."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "competition",
                "competitions",
                "gone",
                "year"
            ]
        }
    ];
