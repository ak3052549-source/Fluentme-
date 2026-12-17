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
    "rule_ar": "عندما يفعل شخصان الشيء نفسه لبعضهما نستخدم each other، ومع أكثر من اثنين يكثر one another، وeach other صحيحة مع أي عدد، ولا نستخدم themselves لهذا المعنى لأنها تعني أن كل واحد فعل الشيء لنفسه.",
        "pattern": "each other / one another",
        "pattern_ar": "each other / one another في موضع المفعول بعد الفعل",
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
        "label": "ضمير انعكاسي + النقيض مع each other",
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
        "q": "Which sentence is correct?",
        "options": [
          "the two of them text each other every morning.",
          "the two of them text themselves every morning to each other.",
          "the two of them text each others every morning.",
          "the two of them text one another's every morning."
        ],
        "answer": 0,
        "why": "Each other is the reciprocal pronoun for two, and it does not take an apostrophe."
      },
      {
        "kind": "choice",
        "q": "“They blamed themselves for the mess.” Who did they blame?",
        "options": [
          "each person blamed himself or herself.",
          "each person blamed the other one.",
          "nobody was blamed at all.",
          "somebody outside the group."
        ],
        "answer": 0,
        "why": "Themselves is reflexive: the blame falls on each of them, not across them."
      }
    ],
    "quiz_ids": []
  }
];
