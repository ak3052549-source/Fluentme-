// B1 U7's two grammar points: the passive, which the unit's texts are built on,
// and the two kinds of obligation.
//
// The obligation point is built on the one contrast that has a wrong answer:
// mustn't against don't have to. must and have to are taught as the same thing
// and are never put against each other in an exercise.
export const B1U7_GRAMMAR: any[] = [
        {
            "id": "B1G13",
            "order": 90,
            "level": "B1",
            "unit": "B1U7",
            "block": "H",
            "family": "",
            "title_ar": "المبني للمجهول: is made و was built",
            "title_en": "the passive: is made and was built",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نستخدم المبني للمجهول حين يكون الشيء أهم من الفاعل، أو حين لا نعرف الفاعل. يُبنى من فعل be في الزمن نفسه ثم التصريف الثالث للفعل:\nThe parts are made here.\nوفي الماضي:\nThe hall was built in\n1962. ولا نقول\nThe parts are make\n، ولا نسقط be:\nThe parts made here\nتعني أن الأجزاء صنعت شيئًا آخر.",
            "forms": [
                {
                    "label": "المضارع\nملاحظة: هذا المبني للمجهول في المضارع التام. نبدأ بـ have أو has، ثم been، ثم التصريف الثالث للفعل:\nThe window has been broken.\nوالنفي:\nDinner has not been served yet.\nوالسؤال:\nHas the room been cleaned yet?",
                    "example": "The parts are made in this room."
                },
                {
                    "label": "الماضي",
                    "example": "The first hall was built in 1962."
                },
                {
                    "label": "مع by",
                    "example": "The software was written by the team."
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe boxes are fold by hand.\nالصواب|\nThe boxes are folded by hand.\n",
            "example": "The parts are made in this room. / The first hall was built in 1962. / The software was written by the team.",
            "examples": [
                "The parts are made in this room.",
                "The first hall was built in 1962.",
                "The software was written by the team."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "This photo ___ last summer.",
                    "options": [
                        "was taken",
                        "took",
                        "is taken",
                        "takes"
                    ],
                    "answer": 0,
                    "why": "الصورة أُخذت في الماضي، فنستخدم was ثم التصريف الثالث taken."
                },
                {
                    "kind": "choice",
                    "q": "Arabic ___ in Egypt.",
                    "options": [
                        "is spoken",
                        "speaks",
                        "is speaking",
                        "spoke"
                    ],
                    "answer": 0,
                    "why": "اللغة لا تتكلم، بل تُتكلم، فالحاضر للمجهول is spoken."
                },
                {
                    "kind": "fix",
                    "wrong": "The letters are send every morning.",
                    "accept": [
                        "The letters are sent every morning."
                    ],
                    "why": "بعد are يأتي التصريف الثالث sent، لا send."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "is",
                        "The",
                        "locked",
                        "door",
                        "at",
                        "ten"
                    ],
                    "answer": "The door is locked at ten.",
                    "why": "المبني للمجهول: is ثم التصريف الثالث locked."
                },
                {
                    "kind": "choice",
                    "q": "The cake ___ by my sister yesterday.",
                    "options": [
                        "was made",
                        "made",
                        "is made",
                        "makes"
                    ],
                    "answer": 0,
                    "why": "yesterday ماضٍ، والفاعل مذكور بعد by، فنستخدم was made."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إن القهوة تُزرع في البرازيل، وإن هذا الهاتف صُنع في الصين.",
                    "accept": [
                        "Coffee is grown in Brazil. This phone was made in China.",
                        "Coffee is grown in Brazil. The phone was made in China."
                    ],
                    "why": "حاضر للمجهول في الأولى، وماضٍ للمجهول في الثانية."
                }
            ],
            "words_used": [
                "built",
                "hall",
                "parts",
                "room",
                "software",
                "team",
                "written"
            ]
        },
        {
            "id": "B1G14",
            "order": 91,
            "level": "B1",
            "unit": "B1U7",
            "block": "H",
            "family": "",
            "title_ar": "must و mustn't و have to و don't have to",
            "title_en": "must, mustn't, have to and don't have to",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "must و have to\nيقولان إن شيئًا لازم، ولا فرق بينهما في المعنى هنا. الفرق الحقيقي في النفي: mustn't تعني أن الشيء ممنوع، و don't have to\nتعني أنه غير لازم، أي مسموح لكن غير مطلوب.\nYou mustn't press it\nتعني لا تضغطه أبدًا، و\nYou don't have to press it\nتعني الضغط ممكن لكنه ليس لازمًا.",
            "forms": [
                {
                    "label": "لازم",
                    "example": "The robot has to measure the width."
                },
                {
                    "label": "ممنوع",
                    "example": "You mustn't press this button."
                },
                {
                    "label": "غير لازم",
                    "example": "You don't have to update the software every day."
                }
            ],
            "common_mistake_ar": "الخطأ|\nYou don't have to press this button. It is dangerous.\nالصواب|\nYou mustn't press this button. It is dangerous.\n",
            "example": "You mustn't press this button. / You don't have to update the software every day. / The robot has to measure the width.",
            "examples": [
                "You mustn't press this button.",
                "You don't have to update the software every day.",
                "The robot has to measure the width."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "You ___ leave your bag here. Someone will take it.",
                    "options": [
                        "mustn't",
                        "don't have to",
                        "must",
                        "have to"
                    ],
                    "answer": 0,
                    "why": "الجملة الثانية تحذّر من السرقة، فالمعنى منع لا مجرد عدم إلزام."
                },
                {
                    "kind": "choice",
                    "q": "It is Sunday, so you ___ get up early.",
                    "options": [
                        "don't have to",
                        "mustn't",
                        "must",
                        "have to"
                    ],
                    "answer": 0,
                    "why": "يوم الأحد يرفع اللزوم ولا يمنع الاستيقاظ، فالمعنى غير لازم."
                },
                {
                    "kind": "fix",
                    "wrong": "You don't have to touch the hot plate. It is dangerous.",
                    "accept": [
                        "You mustn't touch the hot plate. It is dangerous."
                    ],
                    "why": "الخطر يعني منعًا، والمنع mustn't لا don't have to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "mustn't",
                        "You",
                        "the",
                        "open",
                        "back",
                        "of",
                        "the",
                        "machine"
                    ],
                    "answer": "You mustn't open the back of the machine.",
                    "why": "تحذير من فتح الظهر، فالمعنى منع."
                },
                {
                    "kind": "choice",
                    "q": "You ___ pay for the tour. It is free.",
                    "options": [
                        "don't have to",
                        "mustn't",
                        "must",
                        "have to"
                    ],
                    "answer": 0,
                    "why": "الجولة مجانية، فالدفع ممكن لكنه غير لازم."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إنه لا حاجة إلى الانتظار، وإن لمس الجهاز ممنوع.",
                    "accept": [
                        "You don't have to wait. You mustn't touch the machine."
                    ],
                    "why": "don't have to لغير اللازم، و mustn't للممنوع."
                }
            ],
            "words_used": [
                "button",
                "day",
                "don't",
                "every",
                "measure",
                "mustn't",
                "press",
                "robot",
                "software",
                "update",
                "width"
            ]
        }
    ];
