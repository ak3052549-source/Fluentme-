// One grammar point for B2U2: the passive reduced relative. The relative
// pronoun and be are both dropped, which is what makes it new against the
// B1 passives and B1 defining relatives. See docs/content-rules.md.
export const B2U2_GRAMMAR = [
  {
    "id": "B2G2",
    "unit": "B2U2",
    "level": "B2",
    "order": 99,
    "guide_before_practice": true,
    "title_ar": "نصف شيئًا بما حدث له",
    "title_en": "Describing something by what happened to it",
    "rule_ar": "لوصف شيء بما جرى له، نضع التصريف الثالث مباشرة بعد الاسم من دون who أو which أو that ومن دون فعل be، ثم نذكر الفاعل بعد by أو المكان أو الزمان أو الحدث الذي وقع فيه.",
        "pattern": "noun + past participle (+ by + agent)",
        "pattern_ar": "اسم + التصريف الثالث (+ by + الفاعل)",
    "forms": [
      {
        "label": "الفاعل مذكور",
        "example": "The flat rented by the previous tenant has a new boiler."
      },
      {
        "label": "التصريف الثالث + عبارة زمان",
        "example": "We checked every door damaged in the move."
      },
      {
        "label": "التصريف الثالث لفعل مركّب (put up)",
        "example": "The shelves put up by the owner are still in the hall."
      }
    ],
    "examples": [
      "The flat rented by the previous tenant has a new boiler.",
      "We checked every door damaged in the move.",
      "The shelves put up by the owner are still in the hall."
    ],
    "example": "The flat rented by the previous tenant has a new boiler. / We checked every door damaged in the move. / The shelves put up by the owner are still in the hall.",
    "common_mistake_ar": "الخطأ|\nThe flat which rented by the previous tenant has a new boiler.\nالصواب|\nThe flat rented by the previous tenant has a new boiler.\n",
    "words_used": [
      "B2U2-36"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "the boiler replaced last winter is still under guarantee.",
          "the boiler replacing last winter is still under guarantee.",
          "the boiler was replaced last winter is still under guarantee.",
          "the boiler which replaced last winter is still under guarantee."
        ],
        "answer": 0,
        "why": "A reduced passive relative puts the participle straight after the noun: the boiler replaced last winter."
      },
      {
        "kind": "choice",
        "q": "“The keys handed over on Saturday work.” What does this mean?",
        "options": [
          "the keys that were handed over on Saturday work.",
          "the keys will be handed over on Saturday.",
          "we handed the keys over and they stopped working.",
          "the keys were handed over before they worked."
        ],
        "answer": 0,
        "why": "Handed over is a reduced passive: the keys that were handed over."
      }
    ],
    "quiz_ids": []
  }
];
