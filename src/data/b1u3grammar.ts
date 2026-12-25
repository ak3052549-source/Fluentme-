// B1 U3's grammar: the one point the unit's texts carry.
//
// The words of the unit are the level's words; these two points are the shape
// the learner needs to say what he likes doing, what he hopes to do and what he
// cannot afford to do. B1G5 is the form: which verb takes -ing and which takes
// to. B1G6 is the pair where the choice changes the meaning, which is the
// mistake the unit exists to prevent: "I stopped to work at night" for a person
// who no longer works at night.
export const B1U3_GRAMMAR: any[] = [
        {
            "id": "B1G36",
            "unit": "B1U3",
            "level": "B1",
            "order": 359,
            "guide_before_practice": true,
            "title_ar": "أدوات التعريف والعموم",
            "title_en": "Articles and generic reference",
            "rule_ar": "نستعمل the + صفة للجماعة كلها، والصفة لا تُجمع:\nThe experienced are not always the ones who get the job.\nونستعمل الجمع بلا أداة للعموم:\nEngineers read reports that nobody else reads.\nونستعمل a عند أول ذكر، وthe عند الذكر الثاني حين يعرف القارئ أي واحد نقصد.",
            "pattern": "the + adjective for a group (the accused, the poor) / plural with no article for people in general (judges)",
            "pattern_ar": "the + صفة للجماعة، والجمع بلا أداة للعموم",
            "forms": [
                {
                    "label": "the + صفة",
                    "example": "The experienced are not always the ones who get the job."
                },
                {
                    "label": "جمع بلا أداة",
                    "example": "Engineers read reports that nobody else reads."
                },
                {
                    "label": "مفرد غير معيّن",
                    "example": "A lawyer signed the contract at nine."
                },
                {
                    "label": "معيّن للسامع",
                    "example": "The lawyer who signed it has retired."
                }
            ],
            "examples": [
                "The experienced are not always the ones who get the job.",
                "Engineers read reports that nobody else reads.",
                "A lawyer signed the contract at nine.",
                "The lawyer who signed it has retired."
            ],
            "example": "The experienced are not always the ones who get the job. / Engineers read reports that nobody else reads. / A lawyer signed the contract at nine. / The lawyer who signed it has retired.",
            "common_mistake_ar": "أداة تعريف مع جمع العموم|\nThe engineers read the reports that nobody else reads.\nصياغة صحيحة|\nEngineers read reports that nobody else reads.\n",
            "words_used": [
                "experienced",
                "engineer",
                "report",
                "lawyer"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the unemployed wait longer for the same answer.",
                        "the unemployeds wait longer for the same answer.",
                        "the unemployed waits longer for the same answer.",
                        "unemployed wait longer for the same answer."
                    ],
                    "answer": 0,
                    "why": "The plus an adjective names a whole group, and the adjective never takes a plural."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "journalist raised the question and journalist lost the case.",
                        "a journalist raised the question and journalist lost the case.",
                        "a journalist raised the question and the journalist lost the case.",
                        "a journalist raised the question and the journalist lost a it."
                    ],
                    "answer": 2,
                    "why": "A introduces the first mention and the the second, when the reader knows which one."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the employees wait months for an answer in that trade.",
                        "employees wait months for an answer in that trade.",
                        "an employees wait months for an answer in that trade.",
                        "employee wait months for an answer in that trade."
                    ],
                    "answer": 1,
                    "why": "People in general take a plural with no article."
                }
            ]
        }
    ];
