// One grammar point for B2U22: was/were going to for a past plan that changed.
export const B2U22_GRAMMAR = [
  {
    "id": "B2G22",
    "unit": "B2U22",
    "level": "B2",
    "order": 119,
    "guide_before_practice": true,
    "title_ar": "الشرط الثالث",
    "title_en": "the third conditional",
    "rule_ar": "الشرط الثالث يتحدّث عن الماضي الذي لم يحدث: if + had + التصريف الثالث، ثم would have + التصريف الثالث. ونستخدمه للندم أو للاحتجاج: «لو أنهم فعلوا كذا لكان كذا»، وهو صيغة الشكوى في الجلسة.",
        "pattern": "if + had + past participle, would have + past participle",
        "pattern_ar": "if + had + التصريف الثالث، would have + التصريف الثالث",
    "forms": [
      {
        "label": "if + had + التصريف الثالث",
        "example": "If they had told the members, the dismissal would have been legal."
      },
      {
        "label": "would have + التصريف الثالث",
        "example": "If she had seen the list, she would have walked out sooner."
      },
      {
        "label": "if + had been + التصريف الثالث (مبني للمجهول)",
        "example": "If the union had been told, the hearing would not have been needed."
      }
    ],
    "examples": [
      "If they had told the members, the dismissal would have been legal.",
      "If she had seen the list, she would have walked out sooner.",
      "If the union had been told, the hearing would not have been needed."
    ],
    "example": "If they had told the members, the dismissal would have been legal. / If she had seen the list, she would have walked out sooner. / If the union had been told, the hearing would not have been needed.",
    "common_mistake_ar": "الخطأ|\nIf they would have told the members, the dismissal would have been legal.\nالصواب|\nIf they had told the members, the dismissal would have been legal.\n",
    "words_used": [
      "B2U22-8",
      "B2U22-15",
      "B2U22-22"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is a third conditional?",
        "options": [
          "if the part had arrived, the machine would have run on Monday.",
          "if the part arrived, the machine would run on Monday.",
          "if the part arrives, the machine will run on Monday.",
          "if the part had arrived, the machine would run on Monday."
        ],
        "answer": 0,
        "why": "Both halves are past: had + past participle, would have + past participle."
      },
      {
        "kind": "choice",
        "q": "“If they had answered the letter, we would have stayed.” Did they answer?",
        "options": [
          "yes, and we stayed.",
          "the sentence does not say.",
          "no, and we left.",
          "they answered but we left anyway."
        ],
        "answer": 2,
        "why": "The third conditional describes a past that did not happen."
      }
    ],
    "quiz_ids": []
  }
];
