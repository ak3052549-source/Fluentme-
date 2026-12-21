// One grammar point for C1U7: concession with albeit and however much.
export const C1U7_GRAMMAR = [
    {
        "id": "C1G7",
        "unit": "C1U7",
        "level": "C1",
        "order": 7,
        "guide_before_practice": true,
        "title_ar": "التنازل في الحكم: albeit و however much",
        "title_en": "Concession with albeit and however much",
        "rule_ar": "نستخدم albeit + صفة أو ظرف أو اسم أو جار ومجرور بلا فعل حين نُضعّف الحكم بشيء صحيح: The decision was right, albeit unpopular. ونستخدم however much + الفاعل + الفعل حين لا يتغيّر الحكم مهما زاد ما يقابله: However much the savings grow, the cost falls on the same people. ولا نضع جملة كاملة بعد albeit.",
        "pattern": "albeit + adjective, adverb, noun or prepositional phrase; however much + subject + verb",
        "pattern_ar": "albeit + صفة أو ظرف أو اسم أو جار ومجرور بلا فعل، و however much + فاعل وفعل",
        "forms": [
            {
                "label": "albeit + صفة",
                "example": "The decision was right, albeit unpopular."
            },
            {
                "label": "however much + جملة",
                "example": "However much the savings grow, the cost falls on the same people."
            },
            {
                "label": "albeit في أول الجملة",
                "example": "Albeit slowly, the branch accepted the change."
            }
        ],
        "examples": [
            "The decision was right, albeit unpopular.",
            "However much the savings grow, the cost falls on the same people.",
            "Albeit slowly, the branch accepted the change."
        ],
        "example": "The decision was right, albeit unpopular. / However much the savings grow, the cost falls on the same people. / Albeit slowly, the branch accepted the change.",
        "common_mistake_ar": "الخطأ|\nThe decision was right, albeit it was unpopular.\nالصواب|\nThe decision was right, albeit unpopular.\n",
        "words_used": [
            "C1U7-13",
            "C1U7-4"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the change was necessary, albeit expensive.",
                    "the change was necessary, albeit expensive it was.",
                    "the change was necessary, albeit expense.",
                    "the change was necessary, albeit it was expensive."
                ],
                "answer": 0,
                "why": "Albeit takes a bare adjective, adverb or phrase, never a clause: albeit expensive."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "however much the board argues, the date does not moves.",
                    "however the board argues much, the date does not move.",
                    "however much the board argues, the date does not move.",
                    "however much does the board argue, the date does not move."
                ],
                "answer": 2,
                "why": "However much + subject + verb, with no inversion and no change to the main clause."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "albeit reluctant the panel accepted, the second option.",
                    "albeit reluctantly, the panel accepted the second option.",
                    "albeit reluctantly, the panel did accepted the second option.",
                    "albeit reluctantness, the panel accepted the second option."
                ],
                "answer": 1,
                "why": "The adverb is what albeit carries here: albeit reluctantly."
            }
        ]
    }
];
