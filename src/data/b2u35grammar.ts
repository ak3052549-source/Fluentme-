// One grammar point for B2U35: quantifier scope.
export const B2U35_GRAMMAR = [
        {
            "id": "B2G35",
            "unit": "B2U35",
            "level": "B2",
            "order": 132,
            "guide_before_practice": true,
            "title_ar": "مدى المحدِّد الكمي",
            "title_en": "quantifier scope: not all + plural, none of",
            "rule_ar": "not all + جمع تعني ليس الجميع: Not all the guests eat meat. وnone of + the تعني لا واحد منهم: None of the guests eats meat. ونضع the أو الضمير بعد none of وnot all of، ونتركهما مع not all + الاسم مباشرة، ونستعمل أيضًا not all + the + الجمع كما في المثال الأول. والفعل بعد none of يأتي مفردًا في هذا المستوى، وهو الشكل الذي يُعلَّم هنا.",
            "pattern": "not all + the + plural / none of + the + plural",
            "pattern_ar": "not all + the + جمع / none of + the + جمع",
            "forms": [
                {
                    "label": "not all + جمع بلا of",
                    "example": "Not all the guests eat meat."
                },
                {
                    "label": "none of + the + جمع + فعل مفرد",
                    "example": "None of the guests eats meat."
                },
                {
                    "label": "not all of + the + غير معدود",
                    "example": "Not all of the rice was finished."
                }
            ],
            "examples": [
                "Not all the guests eat meat.",
                "None of the guests eats meat.",
                "Not all of the rice was finished."
            ],
            "example": "Not all the guests eat meat. / None of the guests eats meat. / Not all of the rice was finished.",
            "common_mistake_ar": "الخطأ|\nNone of guests eat meat.\nالصواب|\nNone of the guests eats meat.\n",
            "words_used": [
                "eat",
                "eats",
                "finished",
                "guests",
                "meat",
                "none",
                "rice"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct about the plates?",
                    "options": [
                        "Not all the plates were used.",
                        "Not all plate were used.",
                        "Not all of plates were used.",
                        "Not all the plate were used."
                    ],
                    "answer": 0,
                    "why": "not all takes a plural noun, and the article stays."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct about the trays?",
                    "options": [
                        "None of trays were washed.",
                        "None the trays were washed.",
                        "None of the trays was washed.",
                        "None trays were washed."
                    ],
                    "answer": 2,
                    "why": "none of takes the before its noun."
                }
            ],
            "quiz_ids": []
        }
    ];
