// One grammar point for B2U5: the mandative that-clause after require. No
// A1-B1 card presents it; B1's that-clauses are reported speech.
export const B2U5_GRAMMAR = [
  {
    "id": "B2G5",
    "unit": "B2U5",
    "level": "B2",
    "order": 102,
    "guide_before_practice": true,
    "title_ar": "بعد require نستخدم that والفعل المجرّد",
    "title_en": "require that + base verb",
    "rule_ar": "بعد require وأشباهها مثل request وinsist نستخدم that ثم الفاعل ثم الفعل في صورته المجرّدة، من دون s ومن دون to، حتى لو كان الفاعل مفردًا، والنفي يكون بـ not + الفعل المجرّد.",
        "pattern": "require that + subject + base verb",
        "pattern_ar": "require that + فاعل + فعل مجرّد",
    "forms": [
      {
        "label": "فاعل مفرد والفعل مجرّد",
        "example": "The regulations require that every applicant attend the induction."
      },
      {
        "label": "be تبقى مجرّدة",
        "example": "They require that the fee be paid before the first session."
      },
      {
        "label": "النفي",
        "example": "The faculty requires that a student not miss more than two sessions."
      }
    ],
    "examples": [
      "The regulations require that every applicant attend the induction.",
      "They require that the fee be paid before the first session.",
      "The faculty requires that a student not miss more than two sessions."
    ],
    "example": "The regulations require that every applicant attend the induction. / They require that the fee be paid before the first session. / The faculty requires that a student not miss more than two sessions.",
    "common_mistake_ar": "الخطأ|\nThe regulations require that every applicant to attend the induction.\nالصواب|\nThe regulations require that every applicant attend the induction.\n",
    "words_used": [
      "B2U5-21"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "the rules require that each member attend two meetings a year.",
          "the rules require that each member attends two meetings a year.",
          "the rules require that each member attending two meetings a year.",
          "the rules require that each member to attend two meetings a year."
        ],
        "answer": 0,
        "why": "Require that takes the base verb: attend, not attends."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct in the negative?",
        "options": [
          "the faculty requires that a student not submit late work.",
          "the faculty requires that a student doesn't submit late work.",
          "the faculty requires that a student not to submit late work.",
          "the faculty requires that a student not submitting late work."
        ],
        "answer": 0,
        "why": "The subjunctive negative is not + base verb, with no do-support."
      }
    ],
    "quiz_ids": []
  }
];
