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
                    "the decision was right, albeit unpopular.",
                    "the decision was right, albeit it was unpopular.",
                    "the decision was right, albeit was unpopular.",
                    "the decision was right, albeit unpopular it was."
                ],
                "answer": 0,
                "why": "albeit takes a phrase, not a clause: albeit unpopular."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "however much the savings grow, the cost falls on the same people.",
                    "however much the savings grows, the cost falls on the same people.",
                    "however much do the savings grow, the cost falls on the same people.",
                    "however the savings grow much, the cost falls on the same people."
                ],
                "answer": 0,
                "why": "however much comes before the subject and the verb keeps its normal form: however much the savings grow."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "albeit slowly, the branch accepted the change.",
                    "albeit slow, the branch accepted the change.",
                    "albeit it was slowly, the branch accepted the change.",
                    "albeit slowly was, the branch accepted the change."
                ],
                "answer": 0,
                "why": "slow would describe the branch, not the accepting: albeit slowly."
            }
        ]
    }
];
