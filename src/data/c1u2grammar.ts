// One grammar point for C1U2: hedging with modal + adverb (might well, could arguably).
export const C1U2_GRAMMAR = [
  {
    "id": "C1G2",
    "unit": "C1U2",
    "level": "C1",
    "order": 2,
    "guide_before_practice": true,
    "title_ar": "might well و could arguably: التحفّظ",
    "title_en": "might well / could arguably",
    "rule_ar": "نستخدم might well حين يكون الاحتمال قويًا لكنه ليس يقينًا، وcould arguably حين نقدّم حكمًا يمكن الدفاع عنه. كلاهما يخفّف الحكم حتى لا يبدو ادّعاءً، وهذا هو التحفّظ المهني: تقول ما تعتقده وتترك للطرف الآخر مساحة.",
    "pattern": "modal + adverb + verb",
    "pattern_ar": "فعل مساعد + ظرف + فعل",
    "forms": [
      {
        "label": "احتمال قوي",
        "example": "The delay might well cost us the March launch."
      },
      {
        "label": "حكم يمكن الدفاع عنه",
        "example": "That is arguably the strongest objection in the file."
      },
      {
        "label": "التحفّظ مع could",
        "example": "A smaller launch could arguably save the date."
      }
    ],
    "examples": [
      "The delay might well cost us the March launch.",
      "That is arguably the strongest objection in the file.",
      "A smaller launch could arguably save the date."
    ],
    "example": "The delay might well cost us the March launch. / That is arguably the strongest objection in the file. / A smaller launch could arguably save the date.",
    "common_mistake_ar": "الخطأ|\nThe delay might costs us the March launch.\nالصواب|\nThe delay might well cost us the March launch.\n",
    "words_used": [
      "C1U2-15"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "the second review might well delay the launch.",
          "the second review might well delays the launch.",
          "the second review might delays the launch well.",
          "the second review might well to delay the launch."
        ],
        "answer": 0,
        "why": "After might the verb takes no -s and no to."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "the panel might well reject the second review.",
          "the panel might well rejects the second review.",
          "the panel might rejects the second review well.",
          "the panel might well to reject the second review."
        ],
        "answer": 0,
        "why": "After might the verb stays bare, and the adverb sits between the modal and the verb."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "we could arguably hold the old price for two weeks.",
          "we could arguably holding the old price for two weeks.",
          "we could arguably held the old price for two weeks.",
          "we could arguably to hold the old price for two weeks."
        ],
        "answer": 0,
        "why": "After could the verb stays in its base form."
      }
    ]
  }
];
