// One grammar point for B2U16: was/were going to for a past plan that changed.
export const B2U16_GRAMMAR = [
  {
    "id": "B2G16",
    "unit": "B2U16",
    "level": "B2",
    "order": 113,
    "guide_before_practice": true,
    "title_ar": "the future continuous",
    "title_en": "the future continuous",
    "rule_ar": "نستخدم will be + الفعل + ing للحديث عن عمل سيكون جاريًا في وقت معيّن في المستقبل، بمعنى «سيكون يفعل». ولا نستخدمها لحدث ينتهي في لحظة، بل لعمل مستمر حول ذلك الوقت.",
        "pattern": "will be + -ing",
        "pattern_ar": "will be + الفعل + ing",
    "forms": [
      {
        "label": "وقت محدّد",
        "example": "At nine on Thursday we will be rolling out the patch to the first group."
      },
      {
        "label": "مع while",
        "example": "While you are at lunch, the server will be running the migration."
      },
      {
        "label": "مع this time tomorrow",
        "example": "This time tomorrow the team will be monitoring the crash reports."
      }
    ],
    "examples": [
      "At nine on Thursday we will be rolling out the patch to the first group.",
      "While you are at lunch, the server will be running the migration.",
      "This time tomorrow the team will be monitoring the crash reports."
    ],
    "example": "At nine on Thursday we will be rolling out the patch to the first group. / While you are at lunch, the server will be running the migration. / This time tomorrow the team will be monitoring the crash reports.",
    "common_mistake_ar": "الخطأ|\nAt nine we will rolling out the patch.\nالصواب|\nAt nine on Thursday we will be rolling out the patch to the first group.",
    "words_used": [
      "B2U16-5",
      "B2U16-6",
      "B2U16-8",
      "B2U16-14"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "at nine on Thursday we will be testing the second group.",
          "at nine on Thursday we will be test the second group.",
          "at nine on Thursday we will testing the second group.",
          "at nine on Thursday we will be tested the second group by us."
        ],
        "answer": 0,
        "why": "The future continuous is will be + -ing."
      },
      {
        "kind": "choice",
        "q": "Which sentence uses the future continuous correctly?",
        "options": [
          "this time tomorrow she will be travelling to the depot.",
          "this time tomorrow she will be travelled to the depot.",
          "this time tomorrow she will travelling to the depot.",
          "this time tomorrow she will be travel to the depot."
        ],
        "answer": 0,
        "why": "Will be + -ing describes an action in progress at a future time."
      }
    ],
    "quiz_ids": []
  }
];
