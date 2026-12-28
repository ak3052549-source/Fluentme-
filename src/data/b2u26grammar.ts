// One grammar point for B2U26: stop doing or stop to do. The unit's would rather
// moved down to B1U7, where the band judgement puts it.
export const B2U26_GRAMMAR = [
      {
          "id": "B2G45",
          "order": 334,
          "level": "B2",
          "unit": "B2U26",
          "block": "A",
          "family": "B1G6",
          "title_ar": "stop doing وstop to do",
          "title_en": "stop doing or stop to do",
          "book_ref": "",
          "pattern": "stop + -ing (توقف عن الفعل) — stop + to + مصدر (توقف كي يفعله)",
          "rule_ar": "الفعل stop يتغير معناه بحسب ما بعده:\nI stopped working there - تركت العمل هناك.\nI stopped to apply for the job - توقفت في الطريق كي أتقدّم للوظيفة.\nفـ stop + -ing يعني أن الفعل نفسه توقف، وstop + to + مصدر يعني أنك توقفت من أجل أن تفعله.\nونفس الشيء في remember وforget وtry: remember doing شيء فعلته، وremember to do شيء عليك أن تفعله.",
          "forms": [
              {
                  "label": "توقف عن الفعل",
                  "example": "I stopped working for that company."
              },
              {
                  "label": "توقف كي يفعل",
                  "example": "I stopped to apply for the job."
              },
              {
                  "label": "remember",
                  "example": "Remember to send the report."
              }
          ],
          "common_mistake_ar": "الخطأ|\nI stopped to work for that company.\nالصواب|\nI stopped working for that company.\n",
          "example": "I stopped working for that company. / I stopped to apply for the job. / Remember to send the report.",
          "examples": [
              "I stopped working for that company.",
              "I stopped to apply for the job.",
              "Remember to send the report."
          ],
          "exercises": [
              {
                  "kind": "choice",
                  "q": "I ___ running last winter, and I feel worse for it.",
                  "options": [
                      "stopped to",
                      "stopped",
                      "stop to",
                      "stopping"
                  ],
                  "answer": 1,
                  "why": "توقف عن الفعل نفسه: stop + -ing."
              },
              {
                  "kind": "choice",
                  "q": "On the way home I ___ to buy paint.",
                  "options": [
                      "stopped buying",
                      "stop",
                      "stopped",
                      "stopping"
                  ],
                  "answer": 2,
                  "why": "توقف كي يشتري: stop + to + مصدر."
              },
              {
                  "kind": "choice",
                  "q": "___ to lock the door when you leave.",
                  "options": [
                      "Remembering",
                      "Remembered",
                      "To remember",
                      "Remember"
                  ],
                  "answer": 3,
                  "why": "الأمر يبدأ بالفعل في المصدر: Remember to lock."
              },
              {
                  "kind": "fix",
                  "wrong": "I stopped to play chess three years ago.",
                  "accept": [
                      "I stopped playing chess three years ago."
                  ],
                  "why": "توقف عن اللعب نفسه، فنستخدم stop + -ing."
              },
              {
                  "kind": "order",
                  "tokens": [
                      "working",
                      "stopped",
                      "I",
                      "company",
                      "that",
                      "for",
                      "."
                  ],
                  "answer": "I stopped working for that company.",
                  "sentenceAr": "توقفت عن العمل في تلك الشركة.",
                  "why": "الفاعل ثم stopped ثم -ing ثم بقية الجملة."
              },
              {
                  "kind": "say",
                  "prompt_ar": "تقول إنك تركت العمل في تلك الشركة.",
                  "accept": [
                      "I stopped working for that company.",
                      "I stopped working for that company last year."
                  ],
                  "why": "I stopped working for that company."
              }
          ],
          "quiz_ids": [],
          "words_used": [
              "hobby",
              "paint",
              "brush",
              "weekend",
              "spare",
              "join",
              "practice",
              "improve"
          ]
      }
  ];
