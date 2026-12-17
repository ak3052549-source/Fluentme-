// One grammar point for C1U4: the it-cleft for emphasis.
export const C1U4_GRAMMAR = [
    {
        "id": "C1G4",
        "unit": "C1U4",
        "level": "C1",
        "order": 4,
        "guide_before_practice": true,
        "title_ar": "It-cleft للتركيز: It was the officer who signed",
        "title_en": "It-cleft for emphasis",
        "rule_ar": "نستخدم It is/was + الجزء الذي نريد التركيز عليه + that أو who + بقية الجملة. التركيز يقع على ما يأتي بعد is/was، لا على ما يأتي بعد that. ونستعمل who حين يكون الجزء المركَّز عليه شخصًا، وthat في غيره.",
        "pattern": "It is/was + emphasised part + that/who + rest",
        "pattern_ar": "It is/was + الجزء المركّز عليه + that/who + بقية الجملة",
        "forms": [
            {
                "label": "التركيز على الفاعل",
                "example": "It was the officer who signed, not the department."
            },
            {
                "label": "التركيز على الوقت",
                "example": "It was in March that the second payment failed."
            },
            {
                "label": "التركيز على السبب",
                "example": "It is the silence that costs us now."
            }
        ],
        "examples": [
            "It was the officer who signed, not the department.",
            "It was in March that the second payment failed.",
            "It is the silence that costs us now."
        ],
        "example": "It was the officer who signed, not the department. / It was in March that the second payment failed. / It is the silence that costs us now.",
        "common_mistake_ar": "الخطأ|\nIt was the officer signed, not the department.\nالصواب|\nIt was the officer who signed, not the department.\n",
        "words_used": [
            "C1U4-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it was the analyst who removed the two rows.",
                    "it was the analyst which removed the two rows.",
                    "it was removed the analyst the two rows.",
                    "it were the analyst who removed the two rows."
                ],
                "answer": 0,
                "why": "A person takes who, and the cleft keeps one verb each side: was ... removed."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is the second signature that the file lacks.",
                    "it is the second signature that the file lacks it.",
                    "it is the second signature what the file lacks.",
                    "it the second signature is that the file lacks."
                ],
                "answer": 0,
                "why": "It is + the emphasised part + that + the rest, with no pronoun left behind: that the file lacks."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it was in April that the sponsor changed the protocol.",
                    "it was in April that the sponsor change the protocol.",
                    "it were in April that the sponsor changed the protocol.",
                    "it was in April that did the sponsor change the protocol."
                ],
                "answer": 0,
                "why": "The cleft does not add a second auxiliary: that the sponsor changed."
            }
        ]
    }
];
