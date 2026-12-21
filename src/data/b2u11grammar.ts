// One grammar point for B2U11: be due to + infinitive for scheduled events.
export const B2U11_GRAMMAR = [
  {
    "id": "B2G11",
    "unit": "B2U11",
    "level": "B2",
    "order": 108,
    "guide_before_practice": true,
    "title_ar": "provided that: الشرط المقبول",
    "title_en": "provided that",
    "rule_ar": "نستخدم provided that لبيان الشرط الذي نقبل به شيئًا، بمعنى «بشرط أن»، ويأتي بعدها فاعل وفعل كاملان، ويمكن أن تبدأ الجملة أو تأتي في وسطها.",
        "pattern": "provided that + clause",
        "pattern_ar": "provided that + جملة",
    "forms": [
      {
        "label": "وسط الجملة",
        "example": "We accept the price, provided that delivery stays in June."
      },
      {
        "label": "أول الجملة",
        "example": "Provided that the deposit is paid, the work starts on Monday."
      },
      {
        "label": "شرط في الحاضر بعد فعل ماضٍ",
        "example": "They signed, provided that the warranty covers two years."
      }
    ],
    "examples": [
      "We accept the price, provided that delivery stays in June.",
      "Provided that the deposit is paid, the work starts on Monday.",
      "They signed, provided that the warranty covers two years."
    ],
    "example": "We accept the price, provided that delivery stays in June. / Provided that the deposit is paid, the work starts on Monday. / They signed, provided that the warranty covers two years.",
    "common_mistake_ar": "الخطأ|\nWe accept the price, provided that delivery stay in June.\nالصواب|\nWe accept the price, provided that delivery stays in June.\n",
    "words_used": [
      "B2U11-1"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "we will sign on Friday, provided that the price holds.",
          "we will sign on Friday, provided that the price holding.",
          "we will sign on Friday, provided the price to hold.",
          "we will sign on Friday, provided that holds the price."
        ],
        "answer": 0,
        "why": "Provided that introduces a condition with a full clause after it."
      },
      {
        "kind": "choice",
        "q": "Which sentence keeps the condition?",
        "options": [
          "the order stands provided that the delivery stay in June it does.",
          "the order stands provided the delivery staying in June.",
          "the order stands provided that the delivery stays in June.",
          "the order stands provided that in June the delivery."
        ],
        "answer": 2,
        "why": "Provided that needs a subject and a verb after it, in that order."
      }
    ],
    "quiz_ids": []
  }
];
