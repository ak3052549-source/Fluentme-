// One grammar point for B2U4: habitual would, limited to repeated actions,
// because B1 already teaches used to for habits and states.
export const B2U4_GRAMMAR = [
  {
    "id": "B2G4",
    "unit": "B2U4",
    "level": "B2",
    "order": 101,
    "guide_before_practice": true,
    "title_ar": "عادة متكرّرة في الماضي",
    "title_en": "would for repeated past actions",
    "rule_ar": "نستخدم would + المصدر المجرّد لفعل كان يتكرّر في الماضي، ولا نستخدمها مع الحالات الثابتة مثل السكن أو المعرفة أو الحب؛ تلك تبقى في الماضي البسيط أو مع used to.",
        "pattern": "would + base verb",
        "pattern_ar": "would + المصدر المجرّد",
    "forms": [
      {
        "label": "عادة متكرّرة",
        "example": "Every summer we would walk to the river and stay until dark."
      },
      {
        "label": "تكرار مع شخص",
        "example": "My grandmother would tell the same story on every birthday."
      },
      {
        "label": "حالة ثابتة: الماضي البسيط",
        "example": "We lived in a small flat for ten years."
      }
    ],
    "examples": [
      "Every summer we would walk to the river and stay until dark.",
      "My grandmother would tell the same story on every birthday.",
      "We lived in a small flat for ten years."
    ],
    "example": "Every summer we would walk to the river and stay until dark. / My grandmother would tell the same story on every birthday. / We lived in a small flat for ten years.",
    "common_mistake_ar": "الخطأ|\nWe would live in a small flat near the school.\nالصواب|\nWe lived in a small flat near the school.\n",
    "words_used": [
      "B2U4-1"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "my father would walk to work when the car was broken.",
          "my father would walked to work when the car was broken.",
          "my father would walking to work when the car was broken.",
          "my father would to walk to work when the car was broken."
        ],
        "answer": 0,
        "why": "Would for a repeated past action takes the bare infinitive."
      },
      {
        "kind": "choice",
        "q": "Which sentence uses would correctly for the past?",
        "options": [
          "every winter we would skate on the canal behind the mill.",
          "we would live in a small flat near the mill.",
          "we would have a small flat near the mill for six years.",
          "we would be born in a small flat near the mill."
        ],
        "answer": 0,
        "why": "Would describes repeated actions, not states: living somewhere is a state, so it takes the past simple."
      }
    ],
    "quiz_ids": []
  }
];
