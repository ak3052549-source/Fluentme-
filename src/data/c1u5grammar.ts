// One grammar point for C1U5: conditional inversion (Had we known ...).
export const C1U5_GRAMMAR = [
  {
    "id": "C1G5",
    "unit": "C1U5",
    "level": "C1",
    "order": 5,
    "guide_before_practice": true,
    "title_ar": "الشرط بالقلب: Had we known",
    "title_en": "Conditional inversion",
    "rule_ar": "نستخدم Had + التصريف الثالث + الفاعل بدل if + had، بلا if وبلا did: Had we known the payment was late, the order would have been different. والقلب هو ما يجعل الجملة رسمية، وهو شائع في التقارير والاجتماعات. وفي المضارع نستعمل Should + الفاعل + الفعل المجرّد.",
    "pattern": "Had + subject + past participle, subject + would have + past participle",
    "pattern_ar": "Had + الفاعل + التصريف الثالث، ثم would have + التصريف الثالث",
    "forms": [
      {
        "label": "الشرط الثالث المقلوب",
        "example": "Had we known the payment was late, the order would have been different."
      },
      {
        "label": "بالنفي",
        "example": "Had we not signed in June, the surplus would still be ours."
      },
      {
        "label": "في المضارع مع should",
        "example": "Should the payment arrive late, the review starts at once."
      }
    ],
    "examples": [
      "Had we known the payment was late, the order would have been different.",
      "Had we not signed in June, the surplus would still be ours.",
      "Should the payment arrive late, the review starts at once."
    ],
    "example": "Had we known the payment was late, the order would have been different. / Had we not signed in June, the surplus would still be ours. / Should the payment arrive late, the review starts at once.",
    "common_mistake_ar": "الخطأ|\nIf had we known the payment was late, the order would have been different.\nالصواب|\nHad we known the payment was late, the order would have been different.\n",
    "words_used": [
      "C1U5-3"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "had we known the cost, we would have waited.",
          "if had we known the cost, we would have waited.",
          "had we knew the cost, we would have waited.",
          "had we known the cost, we would waited."
        ],
        "answer": 0,
        "why": "Had we known replaces if we had known, and would have takes the participle."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "had we not signed in June, the surplus would still be ours.",
          "had we not sign in June, the surplus would still be ours.",
          "if had we not signed in June, the surplus would still be ours.",
          "had not we signed in June, the surplus would still be ours."
        ],
        "answer": 0,
        "why": "Not follows had and the subject, not the other way round."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "should the payment arrive late, the review starts at once.",
          "should the payment arrives late, the review starts at once.",
          "should the payment arrive late, the review will starts at once.",
          "if should the payment arrive late, the review starts at once."
        ],
        "answer": 0,
        "why": "Should + subject + bare verb replaces if the payment should arrive."
      }
    ]
  }
];
