// One grammar point for B2U36: quantifier scope.
export const B2U36_GRAMMAR = [
        {
            "id": "B2G36",
            "unit": "B2U36",
            "level": "B2",
            "order": 133,
            "guide_before_practice": true,
            "title_ar": "in case + مضارع",
            "title_en": "in case + present clause",
            "rule_ar": "نستخدم in case + جملة بالمضارع للاحتياط: نفعل شيئًا لأن شيئًا قد يحدث. ولا نستخدم will بعد in case. وتأتي in case بعد الجملة الرئيسية، ويصحّ تقديمها في أول الجملة. وهي ليست if: مع if ننتظر الحدث، ومع in case نستعد له.",
            "pattern": "in case + present clause",
            "pattern_ar": "in case + جملة في المضارع",
            "forms": [
                {
                    "label": "in case + مضارع",
                    "example": "Keep a torch by the door in case the lights go out."
                },
                {
                    "label": "in case + مضارع بعد النهي",
                    "example": "Do not use the lift in case there is a fire."
                },
                {
                    "label": "in case + have to",
                    "example": "Leave the keys by the door in case you have to run."
                }
            ],
            "examples": [
                "Keep a torch by the door in case the lights go out.",
                "Do not use the lift in case there is a fire.",
                "Leave the keys by the door in case you have to run."
            ],
            "example": "Keep a torch by the door in case the lights go out. / Do not use the lift in case there is a fire. / Leave the keys by the door in case you have to run.",
            "common_mistake_ar": "الخطأ|\nKeep a torch by the door in case the lights will go out.\nالصواب|\nKeep a torch by the door in case the lights go out.",
            "words_used": [
                "case",
                "door",
                "fire",
                "keep",
                "keys",
                "leave",
                "lift",
                "lights",
                "run",
                "torch",
                "use"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct about the battery?",
                    "options": [
                        "Take a spare battery in case the radio dies.",
                        "Leave the keys by the door in case you will need them.",
                        "In case you will need them, leave the keys by the door.",
                        "Leave the keys by the door in case you needed them."
                    ],
                    "answer": 0,
                    "why": "in case takes the present, and it follows the instruction."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct about the stairs?",
                    "options": [
                        "Keep the stairs clear in case you will need them.",
                        "Keep the stairs clear in case you needed them.",
                        "In case you will need them, keep the stairs clear.",
                        "Keep the stairs clear in case you need them."
                    ],
                    "answer": 3,
                    "why": "in case + present, and it follows the instruction."
                }
            ],
            "quiz_ids": []
        }
    ];
