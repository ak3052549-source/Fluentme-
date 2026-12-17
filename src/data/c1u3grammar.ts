// One grammar point for C1U3: passive with reporting verbs (it is widely held that).
export const C1U3_GRAMMAR = [
  {
    "id": "C1G3",
    "unit": "C1U3",
    "level": "C1",
    "order": 3,
    "guide_before_practice": true,
    "title_ar": "المبني للمجهول مع أفعال القول: it is widely held that",
    "title_en": "Passive with reporting verbs",
    "rule_ar": "نستخدم it is + التصريف الثالث + that حين ننسب حكمًا إلى جماعة لا نسمّيها، أو حين نريد أن يكون الحكم نفسه هو الموضوع: It is widely held that the constraint was the budget. ويمكن أن يبدأ الحكم بالفاعل: The date is widely held to have slipped.",
    "pattern": "it is + past participle + that + clause",
    "pattern_ar": "it is + التصريف الثالث + that + جملة",
    "forms": [
      {
        "label": "حكم منسوب إلى جماعة",
        "example": "It is widely held that the constraint was the budget."
      },
      {
        "label": "مصدر الحكم مذكور",
        "example": "It is generally agreed among the panel that the date slipped."
      },
      {
        "label": "بالفاعل بدل that",
        "example": "The date is widely held to have slipped in March."
      },
      {
        "label": "فعل نقل صريح",
        "example": "It is said that the decision was taken in June."
      }
    ],
    "examples": [
      "It is widely held that the constraint was the budget.",
      "It is generally agreed among the panel that the date slipped.",
      "The date is widely held to have slipped in March.",
      "It is said that the decision was taken in June."
    ],
    "example": "It is widely held that the constraint was the budget. / It is generally agreed among the panel that the date slipped. / The date is widely held to have slipped in March. / It is said that the decision was taken in June.",
    "common_mistake_ar": "الخطأ|\nIt is widely hold that the constraint was the budget.\nالصواب|\nIt is widely held that the constraint was the budget.\n",
    "words_used": [
      "C1U3-11"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "it is widely held that the review caused the delay.",
          "it is widely hold that the review caused the delay.",
          "it is widely held that the review cause the delay.",
          "it is widely held that the review was caused the delay."
        ],
        "answer": 0,
        "why": "The participle is held, and the clause after that keeps its own tense."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "it is generally agreed that the second signature is mandatory.",
          "it is generally agree that the second signature is mandatory.",
          "it is generally agreed that the second signature mandatory.",
          "it is generally agreed that the second signature is mandatory to sign."
        ],
        "answer": 0,
        "why": "Agreed is the participle, mandatory needs is before it, and it cannot take to sign."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "the date is widely held to have slipped in March.",
          "the date is widely held to has slipped in March.",
          "the date is widely hold to have slipped in March.",
          "the date widely held to have slipped in March."
        ],
        "answer": 0,
        "why": "Held takes to + perfect infinitive, and the passive needs is."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "it is said that the decision was taken in June.",
          "it is say that the decision was taken in June.",
          "it is said that the decision taken in June.",
          "it is said that the decision was took in June."
        ],
        "answer": 0,
        "why": "The participle is said, and the clause after that needs its own passive verb."
      }
    ]
  }
];
