// B1 U7's two grammar points: the passive, which the unit's texts are built on,
// and the two kinds of obligation.
//
// The obligation point is built on the one contrast that has a wrong answer:
// mustn't against don't have to. must and have to are taught as the same thing
// and are never put against each other in an exercise.
export const B1U7_GRAMMAR: any[] = [
    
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
                    "don't have to",
                    "must",
                    "have to",
                    "mustn't"
                ],
                "answer": 3,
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
                    "have to",
                    "don't have to",
                    "mustn't",
                    "must"
                ],
                "answer": 1,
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
