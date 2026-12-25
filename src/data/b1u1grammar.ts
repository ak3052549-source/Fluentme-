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
        }
    ];
