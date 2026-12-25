// C1U4's two points: the it-cleft and the what-cleft, the two ways of putting
// one part of a sentence in the light. The what-cleft came up from B2U10, where
// the band judgement says it was taught a level early.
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
                    "it is the second signature that the file lacks it.",
                    "it is the second signature what the file lacks.",
                    "it is the second signature that the file lacks.",
                    "it the second signature is that the file lacks."
                ],
                "answer": 2,
                "why": "It is + the emphasised part + that + the rest, with no pronoun left behind: that the file lacks."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it was in April that the sponsor change the protocol.",
                    "it was in April that the sponsor changed the protocol.",
                    "it were in April that the sponsor changed the protocol.",
                    "it was in April that did the sponsor change the protocol."
                ],
                "answer": 1,
                "why": "The cleft does not add a second auxiliary: that the sponsor changed."
            }
        ]
    }
,
{
        "id": "C1G35",
        "unit": "C1U4",
        "level": "C1",
        "order": 335,
        "guide_before_practice": true,
        "title_ar": "التركيز بـ what",
        "title_en": "the what-cleft",
        "rule_ar": "نستخدم what-cleft لتسليط الضوء على جزء من الجملة: نبدأ بـ What ثم جملة كاملة ثم فعل be ثم الجزء المهم، ويكون be مفردًا مع What حتى لو كان الجزء المهم جمعًا: What we need is four slides؛ ويجوز are إذا كان الجزء المهم جمعًا، لأن What تعني «الشيء الذي».",
        "pattern": "What + clause + be + noun",
        "pattern_ar": "What + جملة + be + الاسم",
        "forms": [
            {
                "label": "What + جملة + is + اسم",
                "example": "What the room remembers is one number."
            },
            {
                "label": "What + جملة ماضية + was",
                "example": "What changed the talk was the story at the start."
            },
            {
                "label": "What + جملة + is + اسم جمع",
                "example": "What we need is four slides, not twenty."
            }
        ],
        "examples": [
            "What the room remembers is one number.",
            "What changed the talk was the story at the start.",
            "What we need is four slides, not twenty."
        ],
        "example": "What the room remembers is one number. / What changed the talk was the story at the start. / What we need is four slides, not twenty.",
        "common_mistake_ar": "الخطأ|\nWhat the room remember is one number.\nالصواب|\nWhat the room remembers is one number.\n",
        "words_used": [
            "C1U4-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is a what-cleft?",
                "options": [
                    "what the last page shows is one date.",
                    "the room remembers what is one number.",
                    "what is the room remembers one number.",
                    "the room what remembers is one number."
                ],
                "answer": 0,
                "why": "A what-cleft starts with the what-clause and puts the focus after is."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "what we need are a second key for the back door.",
                    "what we need it is a second key for the back door.",
                    "what we need is a second key for the back door.",
                    "what do we need is a second key for the back door."
                ],
                "answer": 2,
                "why": "The what-clause takes a singular verb here, and the focus follows is."
            }
        ]
    }];
