// One grammar point for C1U1: inversion after negative adverbials.
export const C1U1_GRAMMAR = [
  {
    "id": "C1G1",
    "unit": "C1U1",
    "level": "C1",
    "order": 201,
    "guide_before_practice": true,
    "title_ar": "القلب بعد الظرف المنفي: Not only … did she …",
    "title_en": "Inversion after a negative adverbial",
    "rule_ar": "إذا بدأت الجملة بظرف منفي مثل Not only أو Rarely أو Hardly أو At no point أو Never، انتقل الفعل المساعد قبل الفاعل: Rarely have two accounts of one meeting differed so completely. وإذا لم يكن في الجملة فعل مساعد أضفنا do أو does أو did: Not only did she dispute the figure. ولا يحدث القلب إذا بقي الظرف في موضعه الطبيعي داخل الجملة.",
    "pattern": "Not only + auxiliary + subject + verb",
    "pattern_ar": "Not only + فعل مساعد + الفاعل + الفعل",
    "forms": [
      {
        "label": "Not only مع الماضي",
        "example": "Not only did she dispute the figure, but she also produced the invoice that contradicted it."
      },
      {
        "label": "Rarely مع المضارع التام",
        "example": "Rarely have two accounts of one meeting differed so completely."
      },
      {
        "label": "At no point مع be",
        "example": "At no point was the source named, and that is the whole problem."
      },
      {
        "label": "Hardly مع الماضي التام",
        "example": "Hardly had the meeting started when the chair asked for the figures."
      }
    ],
    "examples": [
      "Not only did she dispute the figure, but she also produced the invoice that contradicted it.",
      "Rarely have two accounts of one meeting differed so completely.",
      "At no point was the source named, and that is the whole problem.",
      "Hardly had the meeting started when the chair asked for the figures."
    ],
    "example": "Not only did she dispute the figure, but she also produced the invoice that contradicted it. / Rarely have two accounts of one meeting differed so completely. / At no point was the source named, and that is the whole problem. / Hardly had the meeting started when the chair asked for the figures.",
    "common_mistake_ar": "الخطأ|\nNot only she disputed the figure.\nالصواب|\nNot only did she dispute the figure.\n",
    "words_used": [
      "C1U1-8",
      "C1U1-13",
      "C1U1-17"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "rarely have i read a report so carefully checked.",
          "rarely i have read a report so carefully checked.",
          "rarely have i read a report so careful checked.",
          "rarely did i have read a report so carefully checked."
        ],
        "answer": 0,
        "why": "After a negative adverbial the auxiliary comes before the subject: rarely have I read."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "not only did the committee dispute the date, but it also asked for the originals.",
          "not only the committee disputed the date, it asked for the originals.",
          "not only did the committee disputed the date, it asked for the originals.",
          "not only the committee did dispute the date, it asked for the originals."
        ],
        "answer": 0,
        "why": "Not only takes an inverted auxiliary and a bare verb, and the second clause carries but ... also."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "hardly had the meeting started when the chair asked for the figures.",
          "hardly the meeting had started when the chair asked for the figures.",
          "hardly had the meeting start when the chair asked for the figures.",
          "hardly the meeting started when the chair asked for the figures."
        ],
        "answer": 0,
        "why": "Hardly at the start of a sentence takes the inverted auxiliary: hardly had the meeting started."
      }
    ],
    "quiz_ids": []
  }
];
