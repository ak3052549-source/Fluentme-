// One grammar point for B2U15: was/were going to for a past plan that changed.
export const B2U15_GRAMMAR = [
  {
    "id": "B2G15",
    "unit": "B2U15",
    "level": "B2",
    "order": 112,
    "guide_before_practice": true,
    "title_ar": "have/get + المفعول + التصريف الثالث",
    "title_en": "have/get + object + past participle",
    "rule_ar": "نستخدم have أو get مع المفعول والتصريف الثالث للفعل حين يقوم شخص آخر بالعمل لنا أو حين نطلب إنجازه. الفاعل هو من يطلب، والعمل يقع على المفعول، ولا نذكر من فعله إلا بـ by.",
        "pattern": "have / get + object + past participle",
        "pattern_ar": "have / get + مفعول + التصريف الثالث",
    "forms": [
      {
        "label": "have + مفعول + تصريف ثالث",
        "example": "We had the seal replaced before the trial."
      },
      {
        "label": "get + مفعول + تصريف ثالث",
        "example": "I got the bracket tightened at the workshop."
      },
      {
        "label": "have + مفعول + تصريف ثالث + by + الفاعل",
        "example": "They had the whole assembly rebuilt by a specialist after the flaw."
      }
    ],
    "examples": [
      "We had the seal replaced before the trial.",
      "I got the bracket tightened at the workshop.",
      "They had the whole assembly rebuilt by a specialist after the flaw."
    ],
    "example": "We had the seal replaced before the trial. / I got the bracket tightened at the workshop. / They had the whole assembly rebuilt by a specialist after the flaw.",
    "common_mistake_ar": "الخطأ|\nWe had replace the seal.\nالصواب|\nWe had the seal replaced.",
    "words_used": [
      "B2U15-1",
      "B2U15-6",
      "B2U15-9",
      "B2U15-13",
      "B2U15-32"
    ],
    "exercises": [
      {
        "kind": "choice",
        "q": "Which sentence is correct?",
        "options": [
          "we had the lock changed after the keys went missing.",
          "we had the lock change after the keys went missing.",
          "we had changed the lock the keys went missing.",
          "we had the lock changing after the keys went missing."
        ],
        "answer": 0,
        "why": "Have + object + past participle: the lock was changed by somebody else."
      },
      {
        "kind": "choice",
        "q": "Which sentence means somebody else did the work?",
        "options": [
          "she got the windows cleaned before the opening.",
          "she cleaned the windows before the opening.",
          "she was cleaning the windows before the opening.",
          "she has cleaned the windows before the opening."
        ],
        "answer": 0,
        "why": "Got + object + past participle puts the work on somebody else."
      }
    ],
    "quiz_ids": []
  }
];
