// One grammar point for B2U10: be due to + infinitive for scheduled events.
export const B2U10_GRAMMAR = [
  {
    "id": "B2G10",
    "unit": "B2U10",
    "level": "B2",
    "order": 107,
    "guide_before_practice": true,
    "title_ar": "التركيز بـ what",
    "title_en": "the what-cleft",
    "rule_ar": "نستخدم what-cleft لتسليط الضوء على جزء من الجملة: نبدأ بـ What ثم جملة كاملة ثم فعل be ثم الجزء المهم، ويكون be مفردًا مع What حتى لو كان الجزء المهم جمعًا: What we need is four slides؛ ويجوز are إذا كان الجزء المهم جمعًا، لأن What تعني «الشيء الذي».",
        "pattern": "What + clause + be + noun",
        "pattern_ar": "What + جملة + be + الاسم",
    "forms": [
      {
        "label": "What + جملة + is + اسم",
        "example": "What the room remembers is one number."
      },
      {
        "label": "What + جملة ماضية + was",
        "example": "What changed the talk was the story at the start."
      },
      {
        "label": "What + جملة + is + اسم جمع",
        "example": "What we need is four slides, not twenty."
      }
    ],
    "examples": [
      "What the room remembers is one number.",
      "What changed the talk was the story at the start.",
      "What we need is four slides, not twenty."
    ],
    "example": "What the room remembers is one number. / What changed the talk was the story at the start. / What we need is four slides, not twenty.",
    "common_mistake_ar": "الخطأ|\nWhat the room remember is one number.\nالصواب|\nWhat the room remembers is one number.\n",
    "words_used": [
      "B2U10-1"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is a what-cleft?",
        "options": [
          "what the last page shows is one date.",
          "the room remembers what is one number.",
          "what is the room remembers one number.",
          "the room what remembers is one number."
        ],
        "answer": 0,
        "why": "A what-cleft starts with the what-clause and puts the focus after is."
      },
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "what we need is a second key for the back door.",
          "what we need are a second key for the back door.",
          "what we need it is a second key for the back door.",
          "what do we need is a second key for the back door."
        ],
        "answer": 0,
        "why": "The what-clause takes a singular verb here, and the focus follows is."
      }
    ],
    "quiz_ids": []
  }
];
