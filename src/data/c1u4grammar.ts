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
          "it was the council that paid for the second survey.",
          "it was the council paid for the second survey.",
          "it was the council that pay for the second survey.",
          "it were the council that paid for the second survey."
        ],
        "answer": 0,
        "why": "The cleft needs that before the clause, and it takes was."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "it is the silence that costs us now.",
          "it is the silence costs us now.",
          "it is the silence that cost us now is.",
          "it are the silence that costs us now."
        ],
        "answer": 0,
        "why": "The cleft needs that, and it takes is with a singular subject."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "it was in march that the payment failed.",
          "it was in march the payment failed.",
          "it was in march that the payment fail.",
          "it was march that the payment failed in."
        ],
        "answer": 0,
        "why": "The time phrase goes straight after was, and that introduces the clause."
      }
    ]
  }
];
