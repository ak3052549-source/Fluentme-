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
                "label": "المضارع",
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
        "rule_ar": "must و have to\nيقولان إن شيئًا لازم، ولا فرق بينهما في المعنى هنا. الفرق الحقيقي في النفي: mustn't تعني أن الشيء ممنوع، و don't have to\nتعني أنه غير لازم، أي مسموح لكن غير مطلوب.\nYou mustn't pay\nتعني لا تدفع أبدًا، و\nYou don't have to pay\nتعني الدفع ممكن لكنه ليس لازمًا.",
        "forms": [
            {
                "label": "لازم",
                "example": "Everyone has to wear glasses here."
            },
            {
                "label": "ممنوع",
                "example": "You mustn't touch the machines."
            },
            {
                "label": "غير لازم",
                "example": "You don't have to wear them outside."
            }
        ],
        "common_mistake_ar": "الخطأ|\nYou don't have to touch the hot plate. It is dangerous.\nالصواب|\nYou mustn't touch the hot plate. It is dangerous.\n",
        "example": "You mustn't touch the machines. / You don't have to wear them outside. / Everyone has to wear glasses here.",
        "examples": [
            "You mustn't touch the machines.",
            "You don't have to wear them outside.",
            "Everyone has to wear glasses here."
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
        ]
    },
// B1G21 is an extension beyond the named B1 inventory. The Cambridge B1
// Preliminary inventory lists "Passive forms: present and past simple" and
// "Modal passive", not the passive present perfect. It is here because Ahmed
// decided on 14 December 2026 that the inventory is a floor and not a ceiling,
// and no citation claims otherwise. docs/b1-present-perfect.md holds the ruling.
{
        "id": "B1G21",
        "order": 98,
        "level": "B1",
        "unit": "B1U7",
        "block": "H",
        "family": "A2-60",
        "title_ar": "المبني للمجهول: has been و have been",
        "title_en": "the present perfect passive",
        "book_ref": "book B1 unit 1, p30-31",
        "rule_ar": "هذا هو المبني للمجهول في المضارع التام. نبدأ بـ have أو has، ثم been، ثم التصريف الثالث للفعل:\nThe window has been broken.\nنستخدمه حين يكون المهم ما حدث لا من فعله، ويأتي الفاعل بعد by إن احتجناه:\nThe road has been closed by the council.\nوالنفي:\nDinner has not been served yet.\nوالسؤال:\nHas the room been cleaned yet?",
        "forms": [
            {
                "label": "مثبت",
                "example": "The window has been broken. / The road has been closed."
            },
            {
                "label": "نفي",
                "example": "Dinner has not been served yet."
            },
            {
                "label": "سؤال",
                "example": "Has the room been cleaned yet?"
            },
            {
                "label": "مع by",
                "example": "The road has been closed by the council."
            }
        ],
        "common_mistake_ar": "الخطأ|\nThe room has cleaned.\nالصواب|\nThe room has been cleaned.\n",
        "example": "The window has been broken. / Dinner has not been served yet. / Has the room been cleaned yet?",
        "examples": [
            "The window has been broken.",
            "Dinner has not been served yet.",
            "Has the room been cleaned yet?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "The window ___ broken.",
                "options": [
                    "has been",
                    "has",
                    "is been",
                    "have been"
                ],
                "answer": 0,
                "why": "المجهول في المضارع التام: has been ثم التصريف الثالث."
            },
            {
                "kind": "choice",
                "q": "Dinner has not ___ served yet.",
                "options": [
                    "been",
                    "be",
                    "being",
                    "was"
                ],
                "answer": 0,
                "why": "بعد has not يأتي been."
            },
            {
                "kind": "fix",
                "wrong": "The room has cleaned.",
                "accept": [
                    "The room has been cleaned."
                ],
                "why": "الغرفة لا تنظف، بل تُنظف، فنحتاج been."
            },
            {
                "kind": "order",
                "tokens": [
                    "been",
                    "The",
                    "has",
                    "cleaned",
                    "room"
                ],
                "answer": "The room has been cleaned.",
                "why": "has ثم been ثم التصريف الثالث."
            },
            {
                "kind": "choice",
                "q": "___ the room been cleaned yet?",
                "options": [
                    "Has",
                    "Have",
                    "Is",
                    "Was"
                ],
                "answer": 0,
                "why": "مع room المفردة نستخدم Has."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن غرفتك نُظّفت للتو.",
                "accept": [
                    "My room has been cleaned."
                ],
                "why": "My room has been cleaned."
            }
        ],
        "quiz_ids": []
    }
];
