// One grammar point for B2U3: reciprocal pronouns. A1-B1 teaches the
// reflexive forms and the object pronouns this builds on, but never each
// other or one another.
export const B2U3_GRAMMAR = [
    {
        "id": "B2G3",
        "unit": "B2U3",
        "level": "B2",
        "order": 100,
        "guide_before_practice": true,
        "title_ar": "كلٌّ يفعل الشيء نفسه للآخر",
        "title_en": "each other and one another",
        "rule_ar": "عندما يفعل شخصان الشيء نفسه لبعضهما نستخدم each other، وعندما يكونون أكثر من اثنين نستخدم one another، ولا نستخدم themselves لهذا المعنى لأنها تعني أن كل واحد فعل الشيء لنفسه.",
        "forms": [
            {
                "label": "شخصان",
                "example": "We text each other before we bring guests."
            },
            {
                "label": "أكثر من اثنين",
                "example": "The three of them borrow one another's things without asking."
            },
            {
                "label": "الفرق عن themselves",
                "example": "They blamed themselves for the mess, not each other."
            }
        ],
        "examples": [
            "We text each other before we bring guests.",
            "The three of them borrow one another's things without asking.",
            "They blamed themselves for the mess, not each other."
        ],
        "example": "We text each other before we bring guests. / The three of them borrow one another's things without asking. / They blamed themselves for the mess, not each other.",
        "common_mistake_ar": "الخطأ|\nWe text themselves before we bring guests.\nالصواب|\nWe text each other before we bring guests.\n",
        "words_used": [
            "B2U3-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct when two people do the same thing to one another?",
                "options": [
                    "We text themselves before we bring guests.",
                    "We text each other before we bring guests.",
                    "We text each other's before we bring guests.",
                    "We text one another's before we bring guests."
                ],
                "answer": 1,
                "why": "Two people, reciprocal action, and the pronoun stands alone: each other."
            },
            {
                "kind": "choice",
                "q": "“The three of them borrow one another's things.” What does this mean?",
                "options": [
                    "Each of the three borrows things from the others.",
                    "They borrow things only from themselves.",
                    "Only two of the three borrow things.",
                    "They never borrow anything from anyone."
                ],
                "answer": 0,
                "why": "One another with three people means each borrows from the others."
            }
        ],
        "quiz_ids": []
    }
];
