// Everything that is not a word: the eight units and their sections, grammar,
// phrases, dialogues, the library and the exam items.
export const CORE: any = {
    "app": "FluentMe",
    "level": "A1",
    "level_ar": "مبتدئ",
    "version": "1.0-sample",
    "source_book": "الانجليزية بدون معلم - محسة الجبالي (151 صفحة)",
    "counts": {
        "units": 9,
        "vocab": 570,
        "grammar": 61,
        "phrases": 26,
        "dialogues": 44,
        "library": 26,
        "quiz": 81
    },
    "grammar": [
        {
            "id": "G1", "reference": true,
            "order": 1,
            "level": "A1",
            "title_ar": "الضمائر الشخصية والملكية",
            "title_en": "Subject, object and possessive pronouns",
            "book_ref": "book p132-133",
            "rule_ar": "الضمير الفاعل يحل مكان الاسم قبل الفعل: I, you, he, she, it, we, they. وضمير المفعول يأتي بعد الفعل أو بعد حرف الجر: me, you, him, her, it, us, them. وضمير الملكية يقف وحده بدل الاسم: mine, yours, his, hers, ours, theirs. وصفة الملكية تأتي قبل الاسم: my, your, his, her, its, our, their.",
            "forms": [
                {
                    "label": "فاعل",
                    "example": "I / you / he / she / it / we / they"
                },
                {
                    "label": "مفعول",
                    "example": "me / you / him / her / it / us / them"
                },
                {
                    "label": "ملكية",
                    "example": "mine / yours / his / hers / its / ours / theirs"
                },
                {
                    "label": "صفة ملكية",
                    "example": "my / your / his / her / its / our / their"
                }
            ],
            "common_mistake_ar": "بعد حرف الجر نستخدم ضمير المفعول.\nالخطأ|\nwith I\nالصواب|\nwith me\n",
            "example": "This is my friend. She is a teacher. I live with her. That book is mine.",
            "quiz_ids": [
                "Q61",
                "Q62",
                "Q63"
            ]
        },
        {
            "id": "G2", "reference": true,
            "order": 2,
            "level": "A1",
            "title_ar": "فعل الكينونة في المضارع",
            "title_en": "The verb to be: am / is / are",
            "book_ref": "book p134, 138",
            "rule_ar": "نستخدم am مع I، و is مع he/she/it، و are مع you/we/they. للنفي نضيف not بعد الفعل. للسؤال نقدّم الفعل على الفاعل.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I am a student. / She is happy. / They are friends."
                },
                {
                    "label": "منفي",
                    "example": "I am not late. / He is not old. / We are not ready."
                },
                {
                    "label": "سؤال",
                    "example": "Am I late? / Is she happy? / Are they friends?"
                },
                {
                    "label": "اختصارات",
                    "example": "I'm / he's / she's / it's / we're / they're / isn't / aren't"
                }
            ],
            "common_mistake_ar": "نسيان الفعل مع الصفة أو الاسم.\nالخطأ|\nShe tired\nالصواب|\nShe is tired\n",
            "example": "I am from Canada. My friend is a doctor. We are at home.",
            "quiz_ids": [
                "Q3",
                "Q35",
                "Q56"
            ]
        },
        {
            "id": "G3", "reference": true,
            "order": 3,
            "level": "A1",
            "title_ar": "أدوات التعريف والتنكير",
            "title_en": "Articles: a / an / the",
            "book_ref": "book p145-146",
            "rule_ar": "نستخدم a قبل الاسم المفرد الذي يبدأ بحرف ساكن، و an قبل حرف متحرك (a, e, i, o, u). ونستخدم the عندما يكون الشيء معروفًا أو ذُكر قبل ذلك. ولا نستخدم أداة قبل الجمع العام أو الأسماء غير المعدودة.",
            "forms": [
                {
                    "label": "a",
                    "example": "a table / a train / a week"
                },
                {
                    "label": "an",
                    "example": "an egg / an old man / an orange"
                },
                {
                    "label": "the",
                    "example": "Close the door, please. / The keys are on the shelf."
                },
                {
                    "label": "بدون أداة",
                    "example": "Bread is cheap. / Windows are open."
                }
            ],
            "common_mistake_ar": "حرف a قبل صوت ساكن، و an قبل صوت متحرك\nالخطأ|\na hour\nالصواب|\nan hour\n",
            "example": "I need an umbrella. Here is a shop. The umbrella by the door is mine.",
            "quiz_ids": [
                "Q64",
                "Q65",
                "Q66"
            ]
        },
        {
            "id": "G4", "reference": true,
            "order": 4,
            "level": "A1",
            "title_ar": "هذا / ذلك والجمع",
            "title_en": "this / that / these / those and plurals",
            "book_ref": "added",
            "rule_ar": "this للمفرد القريب، that للمفرد البعيد، these للجمع القريب، those للجمع البعيد. والجمع عادةً بإضافة s، وأحيانًا es، وبعض الكلمات شاذة.",
            "forms": [
                {
                    "label": "مفرد قريب",
                    "example": "This is my bag."
                },
                {
                    "label": "مفرد بعيد",
                    "example": "That is my car."
                },
                {
                    "label": "جمع قريب",
                    "example": "These are my books."
                },
                {
                    "label": "جمع بعيد",
                    "example": "Those are my friends."
                },
                {
                    "label": "جمع شاذ",
                    "example": "child → children / man → men / woman → women / person → people"
                }
            ],
            "common_mistake_ar": "this مع الجمع.\nالخطأ|\nThis are my books\nالصواب|\nThese are my books\n",
            "example": "This is my phone. Those are their children. These shoes are nice.",
            "quiz_ids": [
                "Q53",
                "Q67",
                "Q68"
            ]
        },
        {
            "id": "G5", "reference": true,
            "order": 5,
            "level": "A1",
            "title_ar": "have / has للتعبير عن الملك",
            "title_en": "have / has got",
            "book_ref": "book p136-137",
            "rule_ar": "نستخدم have مع I/you/we/they، و has مع he/she/it. للنفي: don't have أو doesn't have، أو haven't got أو hasn't got. وللسؤال: Do you have...? أو Have you got...?",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I have a car. / She has two pens."
                },
                {
                    "label": "منفي",
                    "example": "I don't have a car. / She doesn't have a car."
                },
                {
                    "label": "سؤال",
                    "example": "Do you have a pen? / Does she have a pen?"
                },
                {
                    "label": "بريطاني",
                    "example": "I've got a car. / She's got a car."
                }
            ],
            "common_mistake_ar": "has مع I أو have مع she.\nالخطأ|\nShe have\nالصواب|\nShe has\n",
            "example": "I have two sisters. Does he have a car? We've got a small house.",
            "quiz_ids": [
                "Q8",
                "Q69",
                "Q70"
            ]
        },
        {
            "id": "G6", "reference": true,
            "order": 6,
            "level": "A1",
            "title_ar": "المضارع البسيط",
            "title_en": "Present simple",
            "book_ref": "book p138",
            "rule_ar": "للعادات والحقائق. نضيف s للفاعل he/she/it فقط. وللنفي والسؤال نستخدم do/does + الفعل في المصدر.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I like coffee. / He likes coffee."
                },
                {
                    "label": "منفي",
                    "example": "I do not like coffee. / He does not like coffee."
                },
                {
                    "label": "سؤال",
                    "example": "Do you like coffee? / Does he like coffee?"
                },
                {
                    "label": "ظروف",
                    "example": "always / usually / often / sometimes / never"
                }
            ],
            "common_mistake_ar": "حذف s مع he/she/it، أو إضافتها بعد does.\nالخطأ|\nDoes he likes\nالصواب|\nDoes he like\n",
            "example": "I work in a bank. She studies English every day. They don't live here. Do you speak Arabic?",
            "quiz_ids": [
                "Q12",
                "Q19",
                "Q24",
                "Q28",
                "Q59"
            ]
        },
        {
            "id": "G7", "reference": true,
            "order": 7,
            "level": "A1",
            "title_ar": "المضارع المستمر",
            "title_en": "Present continuous",
            "book_ref": "book p138-139",
            "rule_ar": "لما يحدث الآن. التكوين: am/is/are + الفعل + ing. للنفي نضيف not بعد الفعل المساعد. وللسؤال نقدّم الفعل المساعد.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I am speaking to you. / She is reading."
                },
                {
                    "label": "منفي",
                    "example": "She is not staying at home. / We are not working."
                },
                {
                    "label": "سؤال",
                    "example": "Are you reading? / Is she working?"
                },
                {
                    "label": "تغيير الإملاء",
                    "example": "run → running / make → making / lie → lying"
                }
            ],
            "common_mistake_ar": "نسيان الفعل المساعد.\nالخطأ|\nShe reading\nالصواب|\nShe is reading\n",
            "example": "I am learning English now. What are you doing? They are not working today.",
            "quiz_ids": [
                "Q49",
                "Q71",
                "Q72"
            ]
        },
        {
            "id": "G8", "reference": true,
            "order": 8,
            "level": "A1",
            "title_ar": "can للقدرة والطلب",
            "title_en": "can / can't",
            "book_ref": "added",
            "rule_ar": "can تعني «يستطيع» ولا تتغير مع الضمائر. بعدها الفعل في المصدر بدون to. وللنفي can't، وللسؤال نقدّم can.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I can swim. / She can drive."
                },
                {
                    "label": "منفي",
                    "example": "I can't come today."
                },
                {
                    "label": "سؤال",
                    "example": "Can you help me?"
                },
                {
                    "label": "طلب مؤدب",
                    "example": "Can I have the bill, please?"
                }
            ],
            "common_mistake_ar": "إضافة to أو s.\nالخطأ|\nShe can swims\nولا\nShe can to swim\nالصواب|\nShe can swim\n",
            "example": "Can you speak English? I can't find my keys. Can I pay by card?",
            "quiz_ids": [
                "Q38",
                "Q46"
            ]
        },
        {
            "id": "G9", "reference": true,
            "order": 9,
            "level": "A1",
            "title_ar": "حروف الجر للمكان والزمان",
            "title_en": "Prepositions: in / on / at",
            "book_ref": "book p147-150",
            "rule_ar": "at للمكان المحدد والوقت المحدد، on للسطح وللأيام والتواريخ، in للمساحة المغلقة وللشهور والسنوات والفترات الطويلة.",
            "forms": [
                {
                    "label": "مكان",
                    "example": "at the bus stop / at the door / on the table / in the box / in the city"
                },
                {
                    "label": "وقت",
                    "example": "at 7 o'clock / at noon / on Sunday / on 5 May / in May / in summer / in 2026"
                },
                {
                    "label": "ملاحظة",
                    "example": "at night / in the morning / in the afternoon / in the evening"
                }
            ],
            "common_mistake_ar": "أيام الأسبوع تأخذ on، والمواقف تأخذ at\nالخطأ|\nin Sunday\nالصواب|\non Sunday\n",
            "example": "I get up at seven in the morning. We meet on Friday. The keys are on the table.",
            "quiz_ids": [
                "Q31",
                "Q41"
            ]
        },
        {
            "id": "G47",
            "order": 10,
            "level": "A1",
            "unit": "U7",
            "block": "F",
            "family": "G2",
            "title_ar": "الماضي: was و were",
            "title_en": "was / were",
            "book_ref": "",
            "rule_ar": "was و were هما كان و كانت. was مع I و he و she و it، و were مع you و we و they، وبلا فعل مساعد: نقول\nI was tired\nلا\nI am tired yesterday.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I was at work. / She was at home. / We were at home."
                },
                {
                    "label": "منفي",
                    "example": "I wasn't at work. / She wasn't at home. / They weren't at home."
                },
                {
                    "label": "سؤال",
                    "example": "Was she at home? / Were you at work?"
                },
                {
                    "label": "جواب قصير",
                    "example": "Yes, she was. / No, she wasn't. / Yes, we were. / No, they weren't."
                }
            ],
            "common_mistake_ar": "الفعل was يأتي مع I\nالخطأ|\nI were tired\nالصواب|\nI was tired\n",
            "example": "I was at work yesterday. / The children were at home. / Were you sick yesterday.",
            "examples": [
                "I was at work yesterday.",
                "The children were at home.",
                "Were you sick yesterday?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ at home yesterday.",
                    "options": [
                        "was",
                        "were",
                        "am",
                        "be"
                    ],
                    "answer": 0,
                    "why": "مع I نستخدم was."
                },
                {
                    "kind": "choice",
                    "q": "She ___ at school yesterday.",
                    "options": [
                        "wasn't",
                        "weren't",
                        "isn't",
                        "aren't"
                    ],
                    "answer": 0,
                    "why": "النفي مع she هو wasn't."
                },
                {
                    "kind": "fix",
                    "wrong": "I were at work yesterday.",
                    "accept": [
                        "I was at work yesterday."
                    ],
                    "why": "مع I نستخدم was، و yesterday تحتاج ماضيًا."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "you",
                        "Were",
                        "sick",
                        "yesterday"
                    ],
                    "answer": "Were you sick yesterday?",
                    "why": "السؤال يبدأ بـ Were ثم الفاعل."
                },
                {
                    "kind": "answer",
                    "q": "Was she at home?",
                    "options": [
                        "Yes, she was.",
                        "Yes, she were.",
                        "Yes, she is.",
                        "Yes, she did."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد الفعل المساعد نفسه: was."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تريد أن تقول إنك كنت متعبًا أمس.",
                    "options": [
                        "I was tired yesterday.",
                        "I were tired yesterday.",
                        "I am tired yesterday.",
                        "I was tired tomorrow."
                    ],
                    "answer": 0,
                    "why": "الماضي مع I هو was، و yesterday تحتاج ماضيًا."
                }
            ],
            "words_used": [
                "home",
                "work",
                "yesterday",
                "sick",
                "tired",
                "happy",
                "school",
                "at"
            ],
            "quiz_ids": []
        },
        {
            "id": "G48",
            "order": 11,
            "level": "A1",
            "unit": "U7",
            "block": "A",
            "family": "",
            "title_ar": "توكيد الصفة وربط صفتين",
            "title_en": "very + adjective: and / but",
            "book_ref": "",
            "rule_ar": "very تأتي قبل الصفة:\nvery tired.\nو and تجمع صفتين متوافقتين، و but تفصل بين صفتين متعارضتين:\ntired but happy.",
            "forms": [
                {
                    "label": "very + صفة",
                    "example": "very tired / very happy / very small"
                },
                {
                    "label": "and",
                    "example": "tired and hungry"
                },
                {
                    "label": "but",
                    "example": "small but clean"
                }
            ],
            "common_mistake_ar": "very تصف الصفة لا الفعل\nالخطأ|\nI very like it\nالصواب|\nI really like it\n",
            "example": "I am very tired today. / She is tired but happy. / The room is small but clean.",
            "examples": [
                "I am very tired today.",
                "She is tired but happy.",
                "The room is small but clean."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I am ___ tired today.",
                    "options": [
                        "very",
                        "much",
                        "many",
                        "very much"
                    ],
                    "answer": 0,
                    "why": "very تأتي قبل الصفة مباشرة."
                },
                {
                    "kind": "choice",
                    "q": "The room is small ___ clean.",
                    "options": [
                        "but",
                        "so",
                        "or",
                        "because"
                    ],
                    "answer": 1,
                    "why": "but بين صفتين متعارضتين."
                },
                {
                    "kind": "choice",
                    "q": "I am hungry ___ tired.",
                    "options": [
                        "and",
                        "so",
                        "or",
                        "because"
                    ],
                    "answer": 0,
                    "why": "and تجمع صفتين متوافقتين."
                },
                {
                    "kind": "fix",
                    "wrong": "I very like this food.",
                    "accept": [
                        "I really like this food.",
                        "I like this food very much."
                    ],
                    "why": "very لا تأتي قبل الفعل."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "tired",
                        "but",
                        "She",
                        "is",
                        "happy"
                    ],
                    "answer": "She is tired but happy.",
                    "why": "الصفة بعد الفعل، و but بين الصفتين."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تصف يومك: أنت متعب لكن سعيد.",
                    "options": [
                        "I am tired but happy.",
                        "I very tired but happy.",
                        "I am tired but I happy.",
                        "I am tired but happy very."
                    ],
                    "answer": 0,
                    "why": "نحتاج am، و but بين الصفتين."
                }
            ],
            "words_used": [
                "very",
                "and",
                "but",
                "tired",
                "happy",
                "hungry",
                "small",
                "clean",
                "room",
                "food"
            ],
            "quiz_ids": []
        },
        {
            "id": "G49",
            "order": 12,
            "level": "A1",
            "unit": "U7",
            "block": "D",
            "family": "G7",
            "title_ar": "المضارع المستمر: السؤال والجواب القصير",
            "title_en": "Present continuous: questions and short answers",
            "book_ref": "",
            "rule_ar": "السؤال بتقديم am/is/are على الفاعل:\nAre you working?\nوالجواب القصير يعيد الفعل المساعد نفسه: Yes,\nI am\n/ No,\nI'm not.",
            "forms": [
                {
                    "label": "سؤال",
                    "example": "Are you working now? / Is she eating? / What are you doing?"
                },
                {
                    "label": "جواب قصير",
                    "example": "Yes, I am. / No, I'm not. / Yes, she is. / No, she isn't."
                }
            ],
            "common_mistake_ar": "سؤال المضارع المستمر يبدأ بـ Are\nالخطأ|\nDo you working?\nالصواب|\nAre you working?\n",
            "example": "Are you working now? / What are you doing? / Is she eating?",
            "examples": [
                "Are you working now?",
                "What are you doing?",
                "Is she eating?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ you working now?",
                    "options": [
                        "Are",
                        "Do",
                        "Is",
                        "Be"
                    ],
                    "answer": 0,
                    "why": "you مع المضارع المستمر يأخذ are."
                },
                {
                    "kind": "choice",
                    "q": "What ___ she doing?",
                    "options": [
                        "is",
                        "are",
                        "does",
                        "do"
                    ],
                    "answer": 0,
                    "why": "she مع المضارع المستمر يأخذ is."
                },
                {
                    "kind": "answer",
                    "q": "Are you listening?",
                    "options": [
                        "Yes, I am.",
                        "Yes, I do.",
                        "Yes, I listening.",
                        "Yes, am I."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد are في صورة am."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "working",
                        "Are",
                        "today",
                        "you"
                    ],
                    "answer": "Are you working today?",
                    "why": "السؤال يبدأ بـ Are ثم الفاعل ثم الفعل + ing."
                },
                {
                    "kind": "fix",
                    "wrong": "Do you working now?",
                    "accept": [
                        "Are you working now?"
                    ],
                    "why": "المضارع المستمر يسأل بـ are لا do."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك إن كان يعمل الآن.",
                    "options": [
                        "Are you working now?",
                        "Do you working now?",
                        "Are you work now?",
                        "You are working now?"
                    ],
                    "answer": 0,
                    "why": "السؤال بتقديم are على الفاعل."
                }
            ],
            "words_used": [
                "work",
                "now",
                "today",
                "what",
                "eat",
                "listen"
            ],
            "quiz_ids": []
        },
        {
            "id": "G50",
            "order": 13,
            "level": "A1",
            "unit": "U7",
            "block": "C",
            "family": "G6",
            "title_ar": "المضارع البسيط: السؤال بأداة استفهام",
            "title_en": "Present simple: wh-questions",
            "book_ref": "",
            "rule_ar": "السؤال يبدأ بأداة السؤال ثم do أو does ثم الفاعل ثم الفعل في المصدر:\nWhere do you work?\nWhat does she want?",
            "forms": [
                {
                    "label": "do مع I/you/we/they",
                    "example": "Where do you work? / When do you study?"
                },
                {
                    "label": "does مع he/she/it",
                    "example": "What does she want? / Where does he live?"
                }
            ],
            "common_mistake_ar": "السؤال في المضارع البسيط يحتاج do بعد الأداة\nالخطأ|\nWhere you work?\nالصواب|\nWhere do you work?\n",
            "example": "Where do you work? / What does she want? / When do you study?",
            "examples": [
                "Where do you work?",
                "What does she want?",
                "When do you study?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Where ___ you work?",
                    "options": [
                        "do",
                        "does",
                        "are",
                        "is"
                    ],
                    "answer": 0,
                    "why": "you يأخذ do في المضارع البسيط."
                },
                {
                    "kind": "choice",
                    "q": "What ___ she want?",
                    "options": [
                        "does",
                        "do",
                        "is",
                        "are"
                    ],
                    "answer": 0,
                    "why": "she يأخذ does، وبعدها الفعل في المصدر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "do",
                        "Where",
                        "work",
                        "you"
                    ],
                    "answer": "Where do you work?",
                    "why": "الأداة ثم do ثم الفاعل ثم المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "What does she wants?",
                    "accept": [
                        "What does she want?"
                    ],
                    "why": "بعد does يعود الفعل إلى المصدر."
                },
                {
                    "kind": "choice",
                    "q": "___ do you study English?",
                    "options": [
                        "Why",
                        "What",
                        "Who",
                        "Whose"
                    ],
                    "answer": 0,
                    "why": "why للسؤال عن السبب."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك أين يعمل.",
                    "options": [
                        "Where do you work?",
                        "Where you work?",
                        "Where does you work?",
                        "Where do you works?"
                    ],
                    "answer": 0,
                    "why": "الأداة ثم do ثم الفاعل ثم المصدر."
                }
            ],
            "words_used": [
                "where",
                "what",
                "when",
                "why",
                "work",
                "study",
                "want",
                "live",
                "do"
            ],
            "quiz_ids": []
        },
        {
            "id": "G51",
            "order": 14,
            "level": "A1",
            "unit": "U7",
            "block": "G",
            "family": "",
            "title_ar": "السبب بـ because",
            "title_en": "because",
            "book_ref": "",
            "rule_ar": "because تصل السبب بالنتيجة:\nI am tired because I work a lot.\nولا تجتمع مع so في الجملة نفسها.",
            "forms": [
                {
                    "label": "السبب بعد النتيجة",
                    "example": "I am tired because I work a lot."
                },
                {
                    "label": "السبب في البداية",
                    "example": "Because it is late, I go home."
                }
            ],
            "common_mistake_ar": "because و so تؤديان المعنى نفسه، فلا تجتمعان في جملة\nالخطأ|\nBecause I am tired, so I go home\nالصواب|\nBecause I am tired, I go home\n",
            "example": "I am tired because I work a lot. / I study English because I want a better job.",
            "examples": ["I am tired because I work a lot.","I study English because I want a better job.","Because it is late, I go home."],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I am tired ___ I work a lot.",
                    "options": [
                        "because",
                        "because of",
                        "despite",
                        "during"
                    ],
                    "answer": 0,
                    "why": "because تشرح السبب."
                },
                {
                    "kind": "choice",
                    "q": "It was late, ___ I went home.",
                    "options": [
                        "so",
                        "because of",
                        "despite",
                        "during"
                    ],
                    "answer": 0,
                    "why": "so للنتيجة، و because للسبب."
                },
                {
                    "kind": "fix",
                    "wrong": "Because I was tired, so I went home.",
                    "accept": [
                        "Because I was tired, I went home.",
                        "I went home because I was tired."
                    ],
                    "why": "because و so لا تجتمعان."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "tired",
                        "I",
                        "because",
                        "am",
                        "work",
                        "I"
                    ],
                    "answer": "I am tired because I work.",
                    "why": "النتيجة أولًا ثم because ثم السبب."
                },
                {
                    "kind": "choice",
                    "q": "___ it was late, I went home.",
                    "options": [
                        "Because",
                        "So",
                        "But",
                        "And"
                    ],
                    "answer": 0,
                    "why": "السبب في بداية الجملة يبدأ بـ Because."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تشرح لماذا تدرس الإنجليزية.",
                    "options": [
                        "I study English because I want a better job.",
                        "I study English so because I want a better job.",
                        "Because I study English, so I want a better job.",
                        "I study English because so I want a better job."
                    ],
                    "answer": 0,
                    "why": "because وحدها تكفي للسبب."
                }
            ],
            "words_used": [
                "because",
                "so",
                "tired",
                "work",
                "study",
                "late",
                "home"
            ],
            "quiz_ids": []
        },
        {
            "id": "G52",
            "order": 15,
            "level": "A1",
            "unit": "U8",
            "block": "F",
            "family": "",
            "title_ar": "الماضي المنتظم",
            "title_en": "Past simple: regular verbs (-ed)",
            "book_ref": "",
            "rule_ar": "الفعل في الماضي نوعان: منتظم يأخذ ed، وشاذ يُحفظ كما هو. والمنتظم بإضافة ed إلى الفعل: work تصبح worked، و live تصبح lived. والفعل المنتهي بحرف ساكن ثم y يقلبها إلى i: study تصبح studied.",
            "forms": [
                {
                    "label": "+ ed",
                    "example": "work -> worked / visit -> visited"
                },
                {
                    "label": "الفعل المنتهي بـ e",
                    "example": "live -> lived"
                },
                {
                    "label": "ساكن + y",
                    "example": "study -> studied / carry -> carried"
                }
            ],
            "common_mistake_ar": "yesterday تحتاج ماضيًا\nالخطأ|\nI study English yesterday\nالصواب|\nI studied English yesterday\n",
            "example": "I worked at home yesterday. / She studied English last week.",
            "examples": [
                "I worked at home yesterday.",
                "She studied English last week.",
                "We walked to the station."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "We ___ at home last Sunday.",
                    "options": [
                        "worked",
                        "work",
                        "working",
                        "works"
                    ],
                    "answer": 0,
                    "why": "yesterday تحتاج ماضيًا منتهيًا بـ ed."
                },
                {
                    "kind": "choice",
                    "q": "She ___ English last week.",
                    "options": [
                        "studied",
                        "studyed",
                        "study",
                        "studiing"
                    ],
                    "answer": 0,
                    "why": "study تنتهي بساكن + y فتصبح studied."
                },
                {
                    "kind": "fix",
                    "wrong": "I study English yesterday.",
                    "accept": [
                        "I studied English yesterday."
                    ],
                    "why": "yesterday تحتاج الماضي: studied."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "yesterday",
                        "walked",
                        "We",
                        "station",
                        "the",
                        "to"
                    ],
                    "answer": "We walked to the station yesterday.",
                    "why": "الفعل في الماضي ثم المكان ثم الزمن."
                },
                {
                    "kind": "choice",
                    "q": "They ___ a museum last week.",
                    "options": [
                        "visited",
                        "visiting",
                        "visit",
                        "visits"
                    ],
                    "answer": 0,
                    "why": "last week ماضٍ، و visit تصبح visited."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك عملت في البيت أمس.",
                    "options": [
                        "I worked at home yesterday.",
                        "I work at home yesterday.",
                        "I worked at home tomorrow.",
                        "I am worked at home yesterday."
                    ],
                    "answer": 0,
                    "why": "الماضي المنتظم worked مع yesterday."
                }
            ],
            "words_used": [
                "work",
                "yesterday",
                "study",
                "last week",
                "walk",
                "station",
                "visit",
                "home"
            ],
            "quiz_ids": []
        },
        {
            "id": "G53",
            "order": 16,
            "level": "A1",
            "unit": "U8",
            "block": "E",
            "family": "G8",
            "title_ar": "can: الإذن",
            "title_en": "can for permission",
            "book_ref": "",
            "rule_ar": "للإذن نسأل بـ\nCan I\n:\nCan I open the window?\nو\nCan I sit here?\nوالجواب Yes,\nof course\nأو Sorry,\nnot now.",
            "forms": [{"label":"إذن","example":"Can I open the window? / Can I sit here?"},{"label":"جواب","example":"Yes, of course. / Sorry, not now."}],
            "common_mistake_ar": "بدء الطلب بـ\nI can.\nالخطأ|\nI can have the bill\nالصواب|\nCan I have the bill?\n",
            "example": "Can I open the window? / Can I sit here? / Sorry, not now.",
            "examples": ["Can I open the window?","Can I sit here?","Sorry, not now."],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ I have the bill, please?",
                    "options": [
                        "Can",
                        "Do",
                        "Am",
                        "Is"
                    ],
                    "answer": 0,
                    "why": "الطلب يبدأ بـ Can I."
                },
                {
                    "kind": "choice",
                    "q": "Can I open the window? — Yes, ___.",
                    "options": [
                        "of course",
                        "please",
                        "sorry",
                        "not now"
                    ],
                    "answer": 0,
                    "why": "الموافقة: Yes, of course."
                },
                {
                    "kind": "fix",
                    "wrong": "I can have the bill?",
                    "accept": [
                        "Can I have the bill?",
                        "Can I have the bill, please?"
                    ],
                    "why": "الطلب سؤال يبدأ بـ Can I."
                },
                {
                    "kind": "order",
                    "tokens": ["I", "Can", "?", "have", "the", "menu"],
                    "answer": "Can I have the menu?",
                    "why": "Can ثم الفاعل ثم الفعل."
                },
                {
                    "kind": "choice",
                    "q": "___ you help me with this bag?",
                    "options": [
                        "Can",
                        "Are",
                        "Do",
                        "Is"
                    ],
                    "answer": 0,
                    "why": "الطلب من شخص آخر يبدأ بـ Can you."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تطلب من النادل الفاتورة بلطف.",
                    "accept": [
                        "Can I have the bill?",
                        "Can I have the bill, please?"
                    ],
                    "why": "Can I have the bill, please?"
                }
            ],
            "quiz_ids": [],
            "words_used": ["please", "bill", "menu", "window", "help", "bag", "sorry", "open"]
        },
        {
            "id": "G54",
            "order": 17,
            "level": "A1",
            "unit": "U8",
            "block": "E",
            "family": "",
            "title_ar": "الاقتراح بـ let's",
            "title_en": "Let's + verb",
            "book_ref": "",
            "rule_ar": "let's + الفعل في المصدر للاقتراح:\nLet's go.\nوالنفي\nLet's not go.",
            "forms": [
                {
                    "label": "اقتراح",
                    "example": "Let's go. / Let's study together."
                },
                {
                    "label": "نفي",
                    "example": "Let's not go now."
                }
            ],
            "common_mistake_ar": "بعد let's يجيء الفعل بلا to\nالخطأ|\nLet's to go\nالصواب|\nLet's go\n",
            "example": "Let's go home. / Let's study together. / Let's take a taxi.",
            "examples": [
                "Let's go home.",
                "Let's study together.",
                "Let's take a taxi."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Let's ___ home.",
                    "options": [
                        "go",
                        "to go",
                        "going",
                        "goes"
                    ],
                    "answer": 0,
                    "why": "بعد let's المصدر بلا to."
                },
                {
                    "kind": "choice",
                    "q": "Let's ___ now, it is late.",
                    "options": [
                        "not go",
                        "don't go",
                        "no go",
                        "not to go"
                    ],
                    "answer": 0,
                    "why": "نفي الاقتراح بـ Let's not."
                },
                {
                    "kind": "fix",
                    "wrong": "Let's to take a taxi.",
                    "accept": [
                        "Let's take a taxi."
                    ],
                    "why": "بعد let's لا نضع to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "together",
                        "Let's",
                        "study"
                    ],
                    "answer": "Let's study together.",
                    "why": "let's ثم الفعل في المصدر."
                },
                {
                    "kind": "choice",
                    "q": "Let's ___ a taxi.",
                    "options": [
                        "take",
                        "takes",
                        "taking",
                        "to take"
                    ],
                    "answer": 0,
                    "why": "بعد let's المصدر."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقترح على صديقك أن تعودا إلى البيت.",
                    "options": [
                        "Let's go home.",
                        "Let's to go home.",
                        "Let's we go home.",
                        "Let's going home."
                    ],
                    "answer": 0,
                    "why": "let's ثم المصدر بلا to."
                }
            ],
            "words_used": [
                "go",
                "home",
                "study",
                "together",
                "take",
                "taxi",
                "late"
            ],
            "quiz_ids": []
        },
        {
            "id": "G55",
            "order": 18,
            "level": "A1",
            "unit": "U8",
            "block": "E",
            "family": "",
            "title_ar": "must للالتزام",
            "title_en": "must / must not",
            "book_ref": "",
            "rule_ar": "must للالتزام:\nI must study.\nوالنفي\nmust not\nيمنع الفعل:\nYou must not eat here.",
            "forms": [
                {
                    "label": "التزام",
                    "example": "I must study tonight. / You must wear a coat."
                },
                {
                    "label": "منع",
                    "example": "You must not eat in the classroom."
                }
            ],
            "common_mistake_ar": "بعد must يجيء الفعل بلا to\nالخطأ|\nI must to study\nالصواب|\nI must study\n",
            "example": "I must study tonight. / You must not eat in the classroom.",
            "examples": [
                "I must study tonight.",
                "You must not eat in the classroom.",
                "She must go now."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ study tonight.",
                    "options": [
                        "must",
                        "musts",
                        "must to",
                        "am must"
                    ],
                    "answer": 0,
                    "why": "must لا تتغير وبعدها المصدر."
                },
                {
                    "kind": "choice",
                    "q": "You ___ eat in the classroom.",
                    "options": [
                        "must not",
                        "musted",
                        "not must",
                        "don't must"
                    ],
                    "answer": 0,
                    "why": "must not تمنع الفعل."
                },
                {
                    "kind": "fix",
                    "wrong": "I must to study tonight.",
                    "accept": [
                        "I must study tonight."
                    ],
                    "why": "بعد must لا نضع to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "now",
                        "She",
                        "go",
                        "must"
                    ],
                    "answer": "She must go now.",
                    "why": "must ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "You ___ wear a coat today.",
                    "options": [
                        "must",
                        "musts",
                        "must to",
                        "to must"
                    ],
                    "answer": 0,
                    "why": "بعد must المصدر بلا to."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك يجب أن تدرس الليلة.",
                    "options": [
                        "I must study tonight.",
                        "I must to study tonight.",
                        "I must studying tonight.",
                        "I musts study tonight."
                    ],
                    "answer": 0,
                    "why": "must ثم المصدر."
                }
            ],
            "words_used": [
                "study",
                "tonight",
                "eat",
                "classroom",
                "wear",
                "coat",
                "go"
            ],
            "quiz_ids": []
        },
        {
            "id": "G56",
            "order": 19,
            "level": "A1",
            "unit": "U8",
            "block": "H",
            "family": "",
            "title_ar": "will للمستقبل",
            "title_en": "will: plans and intentions",
            "book_ref": "",
            "rule_ar": "will للمستقبل، ولا تتغير مع الضمائر، وبعدها المصدر:\nI will call you tomorrow.\nوالنفي won't.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I will call you tomorrow. / She will come next week."
                },
                {
                    "label": "منفي",
                    "example": "I won't be late."
                },
                {
                    "label": "سؤال",
                    "example": "Will you come tomorrow?"
                }
            ],
            "common_mistake_ar": "بعد will يجيء الفعل بلا to\nالخطأ|\nI will to call\nالصواب|\nI will call\n",
            "example": "I will call you tomorrow. / She will come next week.",
            "examples": [
                "I will call you tomorrow.",
                "She will come next week.",
                "Will you come tomorrow?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ call you tomorrow.",
                    "options": [
                        "will",
                        "wills",
                        "will to",
                        "am will"
                    ],
                    "answer": 0,
                    "why": "will لا تتغير وبعدها المصدر."
                },
                {
                    "kind": "choice",
                    "q": "She ___ come next week.",
                    "options": [
                        "will",
                        "wills",
                        "is will",
                        "will to"
                    ],
                    "answer": 0,
                    "why": "will مع كل الضمائر."
                },
                {
                    "kind": "fix",
                    "wrong": "I will to call you tomorrow.",
                    "accept": [
                        "I will call you tomorrow."
                    ],
                    "why": "بعد will لا نضع to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "tomorrow",
                        "Will",
                        "come",
                        "you"
                    ],
                    "answer": "Will you come tomorrow?",
                    "why": "السؤال يبدأ بـ Will ثم الفاعل."
                },
                {
                    "kind": "answer",
                    "q": "Will you come tomorrow?",
                    "options": [
                        "Yes, I will.",
                        "Yes, I do.",
                        "Yes, I am.",
                        "Yes, will I."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد will."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك ستتصل بصديقك غدًا.",
                    "options": [
                        "I will call you tomorrow.",
                        "I will to call you tomorrow.",
                        "I will calling you tomorrow.",
                        "I wills call you tomorrow."
                    ],
                    "answer": 0,
                    "why": "will ثم المصدر."
                }
            ],
            "words_used": [
                "call",
                "tomorrow",
                "come",
                "next week",
                "late"
            ],
            "quiz_ids": []
        },
        {
            "id": "G57",
            "order": 20,
            "level": "A1",
            "unit": "U8",
            "block": "D",
            "family": "G6",
            "title_ar": "المضارع البسيط أم المستمر",
            "title_en": "Present simple vs present continuous",
            "book_ref": "",
            "rule_ar": "المضارع البسيط للعادة، والمستمر لما يحدث الآن:\nI work every day\n,\nbut I am working now.",
            "forms": [
                {
                    "label": "عادة",
                    "example": "I work every day. / She studies in the morning."
                },
                {
                    "label": "الآن",
                    "example": "I am working now. / She is studying now."
                }
            ],
            "common_mistake_ar": "العادة تأخذ المضارع البسيط بلا am\nالخطأ|\nI am work every day\nالصواب|\nI work every day\n",
            "example": "I work every day, but today I am working at home.",
            "examples": [
                "I work every day, but today I am working at home.",
                "She studies in the morning.",
                "I am studying now."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ every day.",
                    "options": [
                        "work",
                        "am working",
                        "working",
                        "works"
                    ],
                    "answer": 0,
                    "why": "every day عادة، فتأخذ المضارع البسيط."
                },
                {
                    "kind": "choice",
                    "q": "I ___ now.",
                    "options": [
                        "am working",
                        "work",
                        "works",
                        "working"
                    ],
                    "answer": 0,
                    "why": "now تحتاج المضارع المستمر."
                },
                {
                    "kind": "choice",
                    "q": "She ___ in the morning.",
                    "options": [
                        "studies",
                        "is studying",
                        "study",
                        "studying"
                    ],
                    "answer": 0,
                    "why": "العادة مع she تأخذ studies."
                },
                {
                    "kind": "fix",
                    "wrong": "I am work every day.",
                    "accept": [
                        "I work every day."
                    ],
                    "why": "العادة بلا am."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "now",
                        "I",
                        "studying",
                        "am"
                    ],
                    "answer": "I am studying now.",
                    "why": "am ثم الفعل + ing ثم now."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تعمل كل يوم، لكنك تعمل في البيت اليوم.",
                    "options": [
                        "I work every day, but today I am working at home.",
                        "I am work every day, but today I work at home.",
                        "I work every day, but today I work at home now.",
                        "I am working every day, but today I am work at home."
                    ],
                    "answer": 0,
                    "why": "العادة بسيط، والآن مستمر."
                }
            ],
            "words_used": [
                "work",
                "every day",
                "now",
                "study",
                "morning",
                "today",
                "home"
            ],
            "quiz_ids": []
        },
        {
            "id": "G58",
            "order": 21,
            "level": "A1",
            "unit": "U9",
            "block": "F",
            "family": "",
            "title_ar": "الماضي الشاذ",
            "title_en": "Past simple: common irregular verbs",
            "book_ref": "",
            "rule_ar": "بعض الأفعال لا تأخذ ed بل تتغير: go تصبح went، و see تصبح saw، و have تصبح had. وتُحفظ كما هي.",
            "forms": [
                {
                    "label": "تتغير كلمة",
                    "example": "go -> went / see -> saw / have -> had"
                },
                {
                    "label": "تتغير في الوسط",
                    "example": "write -> wrote / speak -> spoke / know -> knew"
                },
                {
                    "label": "يُحفظ كل فعل وحده",
                    "example": "tell -> told / sit -> sat"
                }
            ],
            "common_mistake_ar": "ماضي go هو went\nالخطأ|\nI goed\nالصواب|\nI went\n",
            "example": "I went home early. / I saw my friend at the station. / We had a small car last year.",
            "examples": [
                "I went home early.",
                "I saw my friend at the station.",
                "We had a small car last year."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ home early yesterday.",
                    "options": [
                        "went",
                        "goed",
                        "go",
                        "going"
                    ],
                    "answer": 0,
                    "why": "ماضي go هو went."
                },
                {
                    "kind": "choice",
                    "q": "I ___ my friend at the station.",
                    "options": [
                        "saw",
                        "seed",
                        "see",
                        "seen"
                    ],
                    "answer": 0,
                    "why": "ماضي see هو saw."
                },
                {
                    "kind": "fix",
                    "wrong": "I goed home early.",
                    "accept": [
                        "I went home early."
                    ],
                    "why": "ماضي go هو went."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "yesterday",
                        "wrote",
                        "I",
                        "message",
                        "a"
                    ],
                    "answer": "I wrote a message yesterday.",
                    "why": "الماضي الشاذ ثم المفعول ثم الزمن."
                },
                {
                    "kind": "choice",
                    "q": "We ___ a small car last year.",
                    "options": [
                        "had",
                        "haved",
                        "have",
                        "having"
                    ],
                    "answer": 0,
                    "why": "ماضي have هو had."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك رأيت صديقك في المحطة.",
                    "options": [
                        "I saw my friend at the station.",
                        "I seed my friend at the station.",
                        "I see my friend at the station yesterday.",
                        "I was see my friend at the station."
                    ],
                    "answer": 0,
                    "why": "ماضي see هو saw."
                }
            ],
            "words_used": [
                "go",
                "home",
                "see",
                "friend",
                "station",
                "have",
                "car",
                "write",
                "message",
                "yesterday"
            ],
            "quiz_ids": []
        },
        {
            "id": "G59",
            "order": 22,
            "level": "A1",
            "unit": "U9",
            "block": "F",
            "family": "",
            "title_ar": "النفي في الماضي بـ didn't",
            "title_en": "Past simple: negative with did not",
            "book_ref": "",
            "rule_ar": "النفي في الماضي بـ didn't ثم الفعل في المصدر:\nI didn't go.\nوالفعل بعدها لا يأخذ ed.",
            "forms": [
                {
                    "label": "منفي",
                    "example": "I didn't go. / She didn't see the message."
                },
                {
                    "label": "اختصار",
                    "example": "did not -> didn't"
                }
            ],
            "common_mistake_ar": "بعد didn't يعود الفعل إلى المصدر\nالخطأ|\nI didn't went\nالصواب|\nI didn't go\n",
            "example": "I didn't go to work yesterday. / She didn't see the message.",
            "examples": [
                "I didn't go to work yesterday.",
                "She didn't see the message.",
                "We didn't have time."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ to work yesterday.",
                    "options": [
                        "didn't go",
                        "didn't went",
                        "not go",
                        "don't go"
                    ],
                    "answer": 0,
                    "why": "بعد didn't المصدر."
                },
                {
                    "kind": "choice",
                    "q": "She ___ the message.",
                    "options": [
                        "didn't see",
                        "didn't saw",
                        "doesn't saw",
                        "not see"
                    ],
                    "answer": 0,
                    "why": "بعد didn't المصدر: see."
                },
                {
                    "kind": "fix",
                    "wrong": "I didn't went to work.",
                    "accept": [
                        "I didn't go to work."
                    ],
                    "why": "بعد didn't المصدر بلا ed."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "have",
                        "We",
                        "time",
                        "didn't"
                    ],
                    "answer": "We didn't have time.",
                    "why": "didn't ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "I ___ anything yesterday.",
                    "options": [
                        "didn't eat",
                        "didn't ate",
                        "don't ate",
                        "not ate"
                    ],
                    "answer": 0,
                    "why": "بعد didn't المصدر: eat."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لم تذهب إلى العمل أمس.",
                    "options": [
                        "I didn't go to work yesterday.",
                        "I didn't went to work yesterday.",
                        "I don't go to work yesterday.",
                        "I not go to work yesterday."
                    ],
                    "answer": 0,
                    "why": "didn't ثم المصدر."
                }
            ],
            "words_used": [
                "go",
                "work",
                "yesterday",
                "see",
                "message",
                "have",
                "time",
                "eat"
            ],
            "quiz_ids": []
        },
        {
            "id": "G60",
            "order": 23,
            "level": "A1",
            "unit": "U9",
            "block": "F",
            "family": "",
            "title_ar": "السؤال في الماضي بـ Did",
            "title_en": "Past simple: questions with did",
            "book_ref": "",
            "rule_ar": "السؤال بـ Did ثم الفاعل ثم المصدر:\nDid you go?\nوالجواب القصير Yes,\nI did\n/ No,\nI didn't.",
            "forms": [
                {
                    "label": "سؤال",
                    "example": "Did you go? / Did she see the message?"
                },
                {
                    "label": "سؤال بأداة",
                    "example": "Where did you go? / What did you eat?"
                },
                {
                    "label": "جواب قصير",
                    "example": "Yes, I did. / No, I didn't. / Yes, she did."
                }
            ],
            "common_mistake_ar": "بعد Did يعود الفعل إلى المصدر\nالخطأ|\nDid you went?\nالصواب|\nDid you go?\n",
            "example": "Did you go to work yesterday? / Where did you go?",
            "examples": [
                "Did you go to work yesterday?",
                "Did she see the message?",
                "Where did you go?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ you go to work yesterday?",
                    "options": [
                        "Did",
                        "Do",
                        "Was",
                        "Were"
                    ],
                    "answer": 0,
                    "why": "السؤال في الماضي يبدأ بـ Did."
                },
                {
                    "kind": "choice",
                    "q": "Did she ___ the message?",
                    "options": [
                        "see",
                        "saw",
                        "sees",
                        "seeing"
                    ],
                    "answer": 0,
                    "why": "بعد Did المصدر."
                },
                {
                    "kind": "answer",
                    "q": "Did you go to work?",
                    "options": [
                        "Yes, I did.",
                        "Yes, I was.",
                        "Yes, I do.",
                        "Yes, did I."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد did."
                },
                {
                    "kind": "order",
                    "tokens": ["?", "see", "the", "Did", "you", "message"],
                    "answer": "Did you see the message?",
                    "why": "Did ثم الفاعل ثم المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "Did you went home?",
                    "accept": [
                        "Did you go home?"
                    ],
                    "why": "بعد Did المصدر."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك أين ذهب أمس.",
                    "options": [
                        "Where did you go yesterday?",
                        "Where you went yesterday?",
                        "Where did you went yesterday?",
                        "Where do you go yesterday?"
                    ],
                    "answer": 0,
                    "why": "الأداة ثم Did ثم الفاعل ثم المصدر."
                }
            ],
            "words_used": [
                "go",
                "work",
                "yesterday",
                "see",
                "message",
                "home",
                "where",
                "what",
                "eat"
            ],
            "quiz_ids": []
        },
        {
            "id": "G61",
            "order": 24,
            "level": "A1",
            "unit": "U9",
            "block": "B",
            "family": "",
            "title_ar": "الضمائر غير المحددة",
            "title_en": "something / anything / nothing",
            "book_ref": "",
            "rule_ar": "something و someone في الإثبات، و anything و anyone في النفي والسؤال، و nothing و nobody تنفي وحدها:\nI have something\n/\nI don't have anything\n/\nI have nothing.",
            "forms": [
                {
                    "label": "إثبات",
                    "example": "I have something. / Someone is at the door."
                },
                {
                    "label": "نفي وسؤال",
                    "example": "I don't have anything. / Is anyone at home?"
                },
                {
                    "label": "نفي وحده",
                    "example": "I have nothing. / Nobody is in the office."
                }
            ],
            "common_mistake_ar": "نفيان في جملة واحدة خطأ\nالخطأ|\nI don't have nothing\nالصواب|\nI don't have anything\n",
            "example": "I want something cold. / I don't have anything to say. / Nobody is in the office.",
            "examples": [
                "I want something cold.",
                "I don't have anything to say.",
                "Nobody is in the office."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I want ___ cold.",
                    "options": [
                        "something",
                        "anything",
                        "nothing",
                        "anyone"
                    ],
                    "answer": 0,
                    "why": "الإثبات يأخذ something."
                },
                {
                    "kind": "choice",
                    "q": "I don't have ___ to say.",
                    "options": [
                        "anything",
                        "something",
                        "nothing",
                        "everything"
                    ],
                    "answer": 0,
                    "why": "النفي يأخذ anything."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't have nothing.",
                    "accept": [
                        "I don't have anything.",
                        "I have nothing."
                    ],
                    "why": "نفي واحد يكفي."
                },
                {
                    "kind": "choice",
                    "q": "___ is in the office today.",
                    "options": [
                        "Nobody",
                        "Anybody",
                        "Everywhere",
                        "Anything"
                    ],
                    "answer": 0,
                    "why": "nobody تنفي وحدها."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "at",
                        "Someone",
                        "door",
                        "the",
                        "is"
                    ],
                    "answer": "Someone is at the door.",
                    "why": "something و someone في الإثبات."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لا تريد شيئًا.",
                    "options": [
                        "I don't want anything.",
                        "I don't want nothing.",
                        "I not want anything.",
                        "I don't want something."
                    ],
                    "answer": 0,
                    "why": "النفي مع anything."
                }
            ],
            "words_used": [
                "something",
                "anything",
                "nothing",
                "someone",
                "anyone",
                "nobody",
                "cold",
                "say",
                "office",
                "door",
                "want"
            ],
            "quiz_ids": []
        },
        {
            "id": "G10",
            "order": 10,
            "level": "A1",
            "unit": "U1",
            "block": "B",
            "family": "G1",
            "title_ar": "ضمائر الفاعل",
            "title_en": "Subject pronouns",
            "book_ref": "",
            "rule_ar": "الضمير يحل مكان الاسم: I و you و he و she و it و we و they. و he للذكر، و she للأنثى، و it للشيء.",
            "forms": [
                {
                    "label": "مفرد",
                    "example": "I / you / he / she / it"
                },
                {
                    "label": "جمع",
                    "example": "we / you / they"
                }
            ],
            "common_mistake_ar": "الصديق شخص، والضمير المناسب له هو he\nالخطأ|\nIt is my friend\nالصواب|\nHe is my friend\n",
            "example": "I am a student. / She is my friend. / They are students.",
            "examples": [
                "I am a student.",
                "She is my friend.",
                "They are students."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "My friend is a teacher. ___ is from Canada.",
                    "options": [
                        "She",
                        "It",
                        "Her",
                        "They"
                    ],
                    "answer": 0,
                    "why": "الجملة تحتاج ضمير فاعل مفرد يعود على شخص، وهو She."
                },
                {
                    "kind": "choice",
                    "q": "My friend and I are students. ___ are at home.",
                    "options": [
                        "We",
                        "They",
                        "He",
                        "She"
                    ],
                    "answer": 0,
                    "why": "أنا وصديقي = we."
                },
                {
                    "kind": "fix",
                    "wrong": "It is my friend.",
                    "accept": [
                        "He is my friend."
                    ],
                    "why": "للشخص he لا it."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "student",
                        "I",
                        "a",
                        "am"
                    ],
                    "answer": "I am a student.",
                    "why": "الضمير أولًا ثم الفعل."
                },
                {
                    "kind": "choice",
                    "q": "My teacher and my friend are here. ___ are fine.",
                    "options": [
                        "They",
                        "We",
                        "She",
                        "It"
                    ],
                    "answer": 0,
                    "why": "اثنان غائبان = they."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تعريف بنفسك: أنت طالب.",
                    "options": [
                        "I am a student.",
                        "I is a student.",
                        "Me am a student.",
                        "I are a student."
                    ],
                    "answer": 0,
                    "why": "I تأخذ am."
                }
            ],
            "words_used": [
                "sister",
                "brother",
                "student",
                "friend",
                "home",
                "fine",
                "teacher"
            ],
            "quiz_ids": []
        },
        {
            "id": "G11",
            "order": 11,
            "level": "A1",
            "unit": "U1",
            "block": "B",
            "family": "G2",
            "title_ar": "فعل الكينونة: المثبت",
            "title_en": "be: affirmative",
            "book_ref": "",
            "rule_ar": "am مع I، و is مع he و she و it، و are مع you و we و they. والاختصار I'm و she's و they're.",
            "forms": [
                {
                    "label": "كامل",
                    "example": "I am a student. / She is a teacher. / They are friends."
                },
                {
                    "label": "مختصر",
                    "example": "I'm a student. / She's a teacher. / They're friends."
                }
            ],
            "common_mistake_ar": "الجملة تحتاج فعل الكينونة is قبل الاسم\nالخطأ|\nShe teacher\nالصواب|\nShe is a teacher\n",
            "example": "I am from Canada. / She is my friend. / We are students.",
            "examples": [
                "I am from Canada.",
                "She is my friend.",
                "We are students."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ from Canada.",
                    "options": [
                        "am",
                        "is",
                        "are",
                        "be"
                    ],
                    "answer": 0,
                    "why": "I تأخذ am."
                },
                {
                    "kind": "choice",
                    "q": "She ___ a teacher.",
                    "options": [
                        "is",
                        "am",
                        "are",
                        "be"
                    ],
                    "answer": 0,
                    "why": "she تأخذ is."
                },
                {
                    "kind": "fix",
                    "wrong": "She teacher.",
                    "accept": [
                        "She is a teacher."
                    ],
                    "why": "الفعل is لا يُحذف."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "friends",
                        "We",
                        "are"
                    ],
                    "answer": "We are friends.",
                    "why": "we تأخذ are."
                },
                {
                    "kind": "choice",
                    "q": "They ___ from Brazil.",
                    "options": [
                        "are",
                        "is",
                        "am",
                        "be"
                    ],
                    "answer": 0,
                    "why": "they تأخذ are."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك من مصر.",
                    "options": [
                        "I am from Canada.",
                        "I is from Canada.",
                        "I are from Canada.",
                        "I from Canada."
                    ],
                    "answer": 0,
                    "why": "I تأخذ am."
                }
            ],
            "words_used": [
                "student",
                "teacher",
                "friend",
                "from"
            ],
            "quiz_ids": []
        },
        {
            "id": "G12",
            "order": 12,
            "level": "A1",
            "unit": "U1",
            "block": "B",
            "family": "G2",
            "title_ar": "فعل الكينونة: المنفي",
            "title_en": "be: negative",
            "book_ref": "",
            "rule_ar": "النفي بإضافة not بعد am أو is أو are:\nI am not late\n، و\nShe isn't here\n، و\nThey aren't students.",
            "forms": [
                {
                    "label": "كامل",
                    "example": "I am not late. / She is not here. / They are not students."
                },
                {
                    "label": "مختصر",
                    "example": "I'm not late. / She isn't here. / They aren't students."
                }
            ],
            "common_mistake_ar": "النفي في جملة الكينونة يكون بـ not بعد الفعل\nالخطأ|\nI no late\nالصواب|\nI am not late\n",
            "example": "I am not late. / She isn't a teacher. / They aren't late.",
            "examples": [
                "I am not late.",
                "She isn't a teacher.",
                "They aren't late."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ late.",
                    "options": [
                        "am not",
                        "is not",
                        "are not",
                        "no"
                    ],
                    "answer": 0,
                    "why": "I تأخذ am not."
                },
                {
                    "kind": "choice",
                    "q": "She ___ here.",
                    "options": [
                        "isn't",
                        "aren't",
                        "amn't",
                        "no"
                    ],
                    "answer": 0,
                    "why": "she تأخذ isn't."
                },
                {
                    "kind": "fix",
                    "wrong": "I no late.",
                    "accept": [
                        "I am not late."
                    ],
                    "why": "النفي بـ not لا بـ no."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "students",
                        "They",
                        "aren't"
                    ],
                    "answer": "They aren't students.",
                    "why": "they تأخذ aren't."
                },
                {
                    "kind": "choice",
                    "q": "We ___ late.",
                    "options": [
                        "aren't",
                        "isn't",
                        "am not",
                        "not"
                    ],
                    "answer": 0,
                    "why": "we تأخذ aren't."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لست متأخرًا.",
                    "options": [
                        "I am not late.",
                        "I no late.",
                        "I not late.",
                        "I amn't late."
                    ],
                    "answer": 0,
                    "why": "I am not."
                }
            ],
            "words_used": [
                "late",
                "here",
                "student",
                "teacher"
            ],
            "quiz_ids": []
        },
        {
            "id": "G13",
            "order": 13,
            "level": "A1",
            "unit": "U1",
            "block": "B",
            "family": "G2",
            "title_ar": "فعل الكينونة: السؤال",
            "title_en": "be: yes/no questions",
            "book_ref": "",
            "rule_ar": "السؤال بتقديم am أو is أو are على الفاعل:\nAre you a student?\nوالجواب القصير Yes,\nI am\nأو No,\nI'm not.",
            "forms": [
                {
                    "label": "سؤال",
                    "example": "Are you a student? / Is she your friend? / Are they here?"
                },
                {
                    "label": "جواب قصير",
                    "example": "Yes, I am. / No, I'm not. / Yes, she is. / No, they aren't."
                }
            ],
            "common_mistake_ar": "فعل الكينونة يسأل بتقديم are على الفاعل\nالخطأ|\nDo you are a student\nالصواب|\nAre you a student?\n",
            "example": "Are you a student? / Is she your friend? / Are they late?",
            "examples": [
                "Are you a student?",
                "Is she your friend?",
                "Are they late?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ you a student?",
                    "options": [
                        "Are",
                        "Is",
                        "Am",
                        "Do"
                    ],
                    "answer": 0,
                    "why": "you تأخذ are في السؤال."
                },
                {
                    "kind": "choice",
                    "q": "___ she your friend?",
                    "options": [
                        "Is",
                        "Are",
                        "Am",
                        "Does"
                    ],
                    "answer": 0,
                    "why": "she تأخذ is في السؤال."
                },
                {
                    "kind": "answer",
                    "q": "Are you a student?",
                    "options": [
                        "Yes, I am.",
                        "Yes, I do.",
                        "Yes, I'm.",
                        "Yes, am I."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد am."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "a",
                        "Are",
                        "student",
                        "you"
                    ],
                    "answer": "Are you a student?",
                    "why": "الفعل أولًا ثم الفاعل."
                },
                {
                    "kind": "fix",
                    "wrong": "Do you are a student?",
                    "accept": [
                        "Are you a student?"
                    ],
                    "why": "السؤال بـ are لا do."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك إن كان متأخرًا.",
                    "options": [
                        "Are you late?",
                        "Is you late?",
                        "Do you late?",
                        "You are late?"
                    ],
                    "answer": 0,
                    "why": "you تأخذ are في السؤال."
                }
            ],
            "words_used": [
                "student",
                "friend",
                "here",
                "late"
            ],
            "quiz_ids": []
        },
        {
            "id": "G14",
            "order": 14,
            "level": "A1",
            "unit": "U1",
            "block": "A",
            "family": "G4",
            "title_ar": "هذا و ذلك و الجمع",
            "title_en": "this / that / these / those",
            "book_ref": "",
            "rule_ar": "this للمفرد القريب، و that للمفرد البعيد، و these للجمع القريب، و those للجمع البعيد.",
            "forms": [
                {
                    "label": "مفرد",
                    "example": "This is my friend. / That is my friend."
                },
                {
                    "label": "جمع",
                    "example": "These are my friends. / Those are my friends."
                }
            ],
            "common_mistake_ar": "friends جمع، والجمع القريب يأخذ these\nالخطأ|\nThis are my friends\nالصواب|\nThese are my friends\n",
            "example": "This is my friend. / These are my friends.",
            "examples": [
                "This is my friend.",
                "These are my friends.",
                "Those are my books."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ is my friend.",
                    "options": [
                        "This",
                        "These",
                        "Those",
                        "They"
                    ],
                    "answer": 0,
                    "why": "مفرد قريب: this."
                },
                {
                    "kind": "choice",
                    "q": "___ are my friends.",
                    "options": [
                        "These",
                        "This",
                        "That",
                        "It"
                    ],
                    "answer": 0,
                    "why": "جمع قريب: these."
                },
                {
                    "kind": "fix",
                    "wrong": "This are my friends.",
                    "accept": [
                        "These are my friends."
                    ],
                    "why": "الجمع يأخذ these."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "my",
                        "These",
                        "are",
                        "books"
                    ],
                    "answer": "These are my books.",
                    "why": "these ثم are ثم الجمع."
                },
                {
                    "kind": "choice",
                    "q": "Look at those men. ___ are my friends.",
                    "options": [
                        "Those",
                        "These",
                        "This",
                        "That"
                    ],
                    "answer": 0,
                    "why": "جمع بعيد: those."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تشير إلى صديق قريب منك.",
                    "options": [
                        "This is my friend.",
                        "These is my friend.",
                        "This are my friend.",
                        "Those is my friend."
                    ],
                    "answer": 0,
                    "why": "مفرد قريب: this is."
                }
            ],
            "words_used": [
                "friend",
                "book"
            ],
            "quiz_ids": []
        },
        {
            "id": "G15",
            "order": 15,
            "level": "A1",
            "unit": "U2",
            "block": "A",
            "family": "G4",
            "title_ar": "الجمع المنتظم",
            "title_en": "Plural nouns: -s and -es",
            "book_ref": "",
            "rule_ar": "الجمع بإضافة s، و es بعد s و sh و ch و x: brother تصبح brothers، و box تصبح boxes. والاسم المنتهي بساكن ثم y يقلبها إلى ies: family تصبح families.",
            "forms": [
                {
                    "label": "+ s",
                    "example": "brother -> brothers / sister -> sisters"
                },
                {
                    "label": "+ es",
                    "example": "box -> boxes / watch -> watches"
                },
                {
                    "label": "ساكن + y",
                    "example": "family -> families"
                }
            ],
            "common_mistake_ar": "العدد أكثر من واحد يحتاج اسمًا في الجمع\nالخطأ|\ntwo brother\nالصواب|\ntwo brothers\n",
            "example": "brothers / boxes / families",
            "examples": ["My two brothers live here.","The boxes are heavy.","The families meet on Friday."],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She has two ___.",
                    "options": [
                        "brothers",
                        "brother",
                        "brotheries",
                        "brother's"
                    ],
                    "answer": 0,
                    "why": "الجمع بإضافة s."
                },
                {
                    "kind": "choice",
                    "q": "She has two ___.",
                    "options": [
                        "sisters",
                        "sister",
                        "sisteres",
                        "sister's"
                    ],
                    "answer": 0,
                    "why": "الجمع بإضافة s."
                },
                {
                    "kind": "fix",
                    "wrong": "She has two brother.",
                    "accept": [
                        "She has two brothers."
                    ],
                    "why": "بعد العدد نحتاج جمعًا."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "two",
                        "has",
                        "She",
                        "sons"
                    ],
                    "answer": "She has two sons.",
                    "why": "العدد ثم الاسم في الجمع."
                },
                {
                    "kind": "choice",
                    "q": "How many ___ does she have?",
                    "options": [
                        "sisters",
                        "sister",
                        "sisteres"
                    ],
                    "answer": 0,
                    "why": "how many يأخذ جمعًا."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تصف عائلة صديقك: له أخوان.",
                    "options": [
                        "He has two brothers.",
                        "He have two brothers.",
                        "He has two brother.",
                        "He has two brother's."
                    ],
                    "answer": 0,
                    "why": "he تأخذ has، والعدد يأخذ جمعًا."
                }
            ],
            "words_used": [
                "brother",
                "sister",
                "son",
                "aunt",
                "children",
                "home",
                "how many"
            ],
            "quiz_ids": []
        },
        {
            "id": "G16",
            "order": 16,
            "level": "A1",
            "unit": "U2",
            "block": "A",
            "family": "G4",
            "title_ar": "الجمع الشاذ",
            "title_en": "Irregular plurals",
            "book_ref": "",
            "rule_ar": "بعض الجموع لا تأخذ s: child تصبح children، و man تصبح men، و woman تصبح women. وتُحفظ كما هي.",
            "forms": [
                {
                    "label": "شاذ",
                    "example": "child -> children / man -> men / woman -> women"
                },
                {
                    "label": "للمقارنة",
                    "example": "cousin -> cousins"
                }
            ],
            "common_mistake_ar": "كلمة children جمع في أصلها، فلا نضيف لها s\nالخطأ|\ntwo childrens\nالصواب|\ntwo children\n",
            "example": "children / men / women",
            "examples": ["The men work here.","The women sit together.","The children are at school."],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "My aunt has two ___.",
                    "options": [
                        "children",
                        "childs",
                        "childrens",
                        "childes"
                    ],
                    "answer": 0,
                    "why": "جمع child هو children."
                },
                {
                    "kind": "choice",
                    "q": "The ___ are at home.",
                    "options": [
                        "children",
                        "childs",
                        "childrens"
                    ],
                    "answer": 0,
                    "why": "children جمع بلا s."
                },
                {
                    "kind": "fix",
                    "wrong": "She has two childrens.",
                    "accept": [
                        "She has two children."
                    ],
                    "why": "children جمع، ولا نضيف s."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "children",
                        "The",
                        "are",
                        "here"
                    ],
                    "answer": "The children are here.",
                    "why": "children ثم are."
                },
                {
                    "kind": "choice",
                    "q": "How many ___ do they have?",
                    "options": [
                        "children",
                        "childs",
                        "childrens"
                    ],
                    "answer": 0,
                    "why": "how many مع الجمع الشاذ children."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن له ثلاثة أطفال.",
                    "options": [
                        "He has three children.",
                        "He has three childs.",
                        "He have three children.",
                        "He has three childrens."
                    ],
                    "answer": 0,
                    "why": "children جمع شاذ."
                }
            ],
            "words_used": [
                "children",
                "child",
                "aunt",
                "home",
                "here",
                "how many"
            ],
            "quiz_ids": []
        },
        {
            "id": "G17",
            "order": 17,
            "level": "A1",
            "unit": "U2",
            "block": "A",
            "family": "G3",
            "title_ar": "أدوات التنكير: a و an",
            "title_en": "a / an",
            "book_ref": "",
            "rule_ar": "a قبل الاسم المفرد الذي يبدأ بصوت ساكن، و an قبل صوت متحرك:\na brother\n، و\nan uncle.",
            "forms": [
                {
                    "label": "a",
                    "example": "a brother / a cousin / a family"
                },
                {
                    "label": "an",
                    "example": "an uncle / an aunt"
                }
            ],
            "common_mistake_ar": "كلمة uncle تبدأ بصوت متحرك، فتأخذ an لا a\nالخطأ|\na uncle\nالصواب|\nan uncle\n",
            "example": "She has a brother. / He has an aunt.",
            "examples": [
                "She has a brother.",
                "He has an aunt.",
                "She has an uncle."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She has ___ brother.",
                    "options": [
                        "a",
                        "an",
                        "the",
                        "—"
                    ],
                    "answer": 0,
                    "why": "brother تبدأ بصوت ساكن: a."
                },
                {
                    "kind": "choice",
                    "q": "He has ___ uncle.",
                    "options": [
                        "an",
                        "a",
                        "the",
                        "—"
                    ],
                    "answer": 0,
                    "why": "uncle تبدأ بصوت متحرك: an."
                },
                {
                    "kind": "fix",
                    "wrong": "She has a aunt.",
                    "accept": [
                        "She has an aunt."
                    ],
                    "why": "aunt تبدأ بصوت متحرك: an."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "uncle",
                        "He",
                        "an",
                        "has"
                    ],
                    "answer": "He has an uncle.",
                    "why": "an قبل uncle."
                },
                {
                    "kind": "choice",
                    "q": "This is ___ small family.",
                    "options": [
                        "a",
                        "an",
                        "the"
                    ],
                    "answer": 0,
                    "why": "family تبدأ بصوت ساكن: a."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن له عمًّا.",
                    "options": [
                        "He has an uncle.",
                        "He has a uncle.",
                        "He have an uncle.",
                        "He has an uncle's."
                    ],
                    "answer": 0,
                    "why": "an قبل uncle."
                }
            ],
            "words_used": [
                "brother",
                "uncle",
                "aunt",
                "family",
                "small"
            ],
            "quiz_ids": []
        },
        {
            "id": "G18",
            "order": 18,
            "level": "A1",
            "unit": "U2",
            "block": "A",
            "family": "G3",
            "title_ar": "أداة التعريف: the",
            "title_en": "the",
            "book_ref": "",
            "rule_ar": "the للشيء المعروف أو المذكور قبل ذلك:\nI have a brother.\nThe brother is a student.\nولا نضيف the قبل my أو your.",
            "forms": [
                {
                    "label": "معروف أو مذكور",
                    "example": "The children are at home. / The family is small."
                },
                {
                    "label": "مع my و your",
                    "example": "my family / your brother"
                }
            ],
            "common_mistake_ar": "my تحدد الاسم وحدها، فلا تجتمع مع the\nالخطأ|\nthe my family\nالصواب|\nmy family\n",
            "example": "The children are at home. / The family is small.",
            "examples": [
                "The children are at home.",
                "The family is small.",
                "I have a brother. The brother is a student."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ children are at home.",
                    "options": [
                        "The",
                        "A",
                        "An",
                        "—"
                    ],
                    "answer": 0,
                    "why": "معروف: the."
                },
                {
                    "kind": "choice",
                    "q": "This is my family. ___ family is small.",
                    "options": [
                        "The",
                        "A",
                        "An",
                        "—"
                    ],
                    "answer": 0,
                    "why": "ذُكر قبل ذلك: the."
                },
                {
                    "kind": "fix",
                    "wrong": "This is the my family.",
                    "accept": [
                        "This is my family."
                    ],
                    "why": "my لا تأخذ the."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "small",
                        "The",
                        "is",
                        "family"
                    ],
                    "answer": "The family is small.",
                    "why": "the ثم الاسم ثم الفعل."
                },
                {
                    "kind": "choice",
                    "q": "I have a brother. ___ brother is a student.",
                    "options": [
                        "The",
                        "A",
                        "An",
                        "—"
                    ],
                    "answer": 0,
                    "why": "ذُكر قبل ذلك: the."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تصف عائلة صديقك: العائلة صغيرة.",
                    "options": [
                        "The family is small.",
                        "Family the is small.",
                        "The family are small.",
                        "The family small is."
                    ],
                    "answer": 0,
                    "why": "the ثم الاسم المفرد."
                }
            ],
            "words_used": [
                "children",
                "family",
                "home",
                "small",
                "brother",
                "student"
            ],
            "quiz_ids": []
        },
        {
            "id": "G19",
            "order": 19,
            "level": "A1",
            "unit": "U2",
            "block": "A",
            "family": "G1",
            "title_ar": "الملكية: my و 's",
            "title_en": "Possessives: my, your, 's",
            "book_ref": "",
            "rule_ar": "my و your و his و her و our و their تأتي قبل الاسم، و 's تضيف ملكية:\nmy friend's name.\nولا نقول\nmy friend name.",
            "forms": [
                {
                    "label": "صفة ملكية",
                    "example": "my / your / his / her / our / their"
                },
                {
                    "label": "'s",
                    "example": "my friend's name / his friend's job"
                }
            ],
            "common_mistake_ar": "الملكية تحتاج 's بعد الاسم\nالخطأ|\nmy friend name\nالصواب|\nmy friend's name\n",
            "example": "What is your sister's name? / His family is small.",
            "examples": [
                "What is your sister's name?",
                "His family is small.",
                "Her brother is a student."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "What is ___ sister's name?",
                    "options": [
                        "your",
                        "you",
                        "yours",
                        "you're"
                    ],
                    "answer": 0,
                    "why": "قبل الاسم نستخدم your."
                },
                {
                    "kind": "choice",
                    "q": "This is my ___ name.",
                    "options": [
                        "sister's",
                        "sister",
                        "sisters",
                        "sister is"
                    ],
                    "answer": 0,
                    "why": "الملكية تحتاج 's."
                },
                {
                    "kind": "fix",
                    "wrong": "This is my friend name.",
                    "accept": [
                        "This is my friend's name."
                    ],
                    "why": "'s للملكية."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "name",
                        "Her",
                        "is",
                        "short"
                    ],
                    "answer": "Her name is short.",
                    "why": "her قبل الاسم."
                },
                {
                    "kind": "choice",
                    "q": "___ brother is a student.",
                    "options": [
                        "His",
                        "He",
                        "Him",
                        "He's"
                    ],
                    "answer": 0,
                    "why": "قبل الاسم his."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك عن اسم صديقه.",
                    "options": [
                        "What is your brother's name?",
                        "What is your brother name?",
                        "What is you brother's name?",
                        "What your brother's name?"
                    ],
                    "answer": 0,
                    "why": "your ثم الاسم ثم 's."
                }
            ],
            "words_used": [
                "sister",
                "brother",
                "family",
                "name",
                "student",
                "small"
            ],
            "quiz_ids": []
        },
        {
            "id": "G20",
            "order": 20,
            "level": "A1",
            "unit": "U2",
            "block": "B",
            "family": "G2",
            "title_ar": "السؤال بأداة استفهام",
            "title_en": "be: wh-questions",
            "book_ref": "",
            "rule_ar": "أداة السؤال ثم am أو is أو are ثم الفاعل:\nWhere are you from?\nو\nHow old is she?",
            "forms": [
                {
                    "label": "سؤال",
                    "example": "Where are you from? / How old is she? / Who is he?"
                },
                {
                    "label": "جواب",
                    "example": "I am from Canada. / She is ten."
                }
            ],
            "common_mistake_ar": "في السؤال يتقدم الفعل على الفاعل\nالخطأ|\nWhere you are from\nالصواب|\nWhere are you from?\n",
            "example": "Where are you from? / How old is she?",
            "examples": [
                "Where are you from?",
                "How old is she?",
                "Who is he?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Where ___ you from?",
                    "options": [
                        "are",
                        "is",
                        "am",
                        "do"
                    ],
                    "answer": 0,
                    "why": "you تأخذ are."
                },
                {
                    "kind": "choice",
                    "q": "How old ___ she?",
                    "options": [
                        "is",
                        "are",
                        "am",
                        "does"
                    ],
                    "answer": 0,
                    "why": "she تأخذ is."
                },
                {
                    "kind": "fix",
                    "wrong": "Where you are from?",
                    "accept": [
                        "Where are you from?"
                    ],
                    "why": "الفعل قبل الفاعل في السؤال."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "from",
                        "Where",
                        "you",
                        "are"
                    ],
                    "answer": "Where are you from?",
                    "why": "الأداة ثم الفعل ثم الفاعل."
                },
                {
                    "kind": "choice",
                    "q": "Who ___ he?",
                    "options": [
                        "is",
                        "are",
                        "am"
                    ],
                    "answer": 0,
                    "why": "he تأخذ is."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك عن عمره.",
                    "options": [
                        "How old are you?",
                        "How old you are?",
                        "How many old are you?",
                        "How old is you?"
                    ],
                    "answer": 0,
                    "why": "how old ثم are ثم you."
                }
            ],
            "words_used": [
                "where",
                "who",
                "how old",
                "from",
                "name"
            ],
            "quiz_ids": []
        },
        {
            "id": "G21",
            "order": 21,
            "level": "A1",
            "unit": "U2",
            "block": "B",
            "family": "G1",
            "title_ar": "ضمائر المفعول",
            "title_en": "Object pronouns",
            "book_ref": "",
            "rule_ar": "بعد الفعل أو حرف الجر نستخدم me و you و him و her و it و us و them:\nI know him\n، و\nThis is for her.",
            "forms": [
                {
                    "label": "بعد الفعل",
                    "example": "I know him. / She helps us."
                },
                {
                    "label": "بعد حرف الجر",
                    "example": "with me / for her / to them"
                }
            ],
            "common_mistake_ar": "بعد حرف الجر نستخدم ضمير المفعول\nالخطأ|\nThis is for I\nالصواب|\nThis is for me\n",
            "example": "I know him. / She helps us. / This is for her.",
            "examples": [
                "I know him.",
                "She helps us.",
                "This is for her."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I know ___.",
                    "options": [
                        "him",
                        "he",
                        "his",
                        "he's"
                    ],
                    "answer": 0,
                    "why": "بعد الفعل ضمير مفعول: him."
                },
                {
                    "kind": "choice",
                    "q": "She helps ___.",
                    "options": [
                        "us",
                        "we",
                        "our",
                        "ours"
                    ],
                    "answer": 0,
                    "why": "بعد الفعل: us."
                },
                {
                    "kind": "fix",
                    "wrong": "This is for I.",
                    "accept": [
                        "This is for me."
                    ],
                    "why": "بعد حرف الجر: me."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "them",
                        "know",
                        "I"
                    ],
                    "answer": "I know them.",
                    "why": "الفاعل ثم الفعل ثم المفعول."
                },
                {
                    "kind": "choice",
                    "q": "This is for ___.",
                    "options": [
                        "her",
                        "she",
                        "hers",
                        "she's"
                    ],
                    "answer": 0,
                    "why": "بعد حرف الجر: her."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تعرفهم.",
                    "options": [
                        "I know them.",
                        "I know they.",
                        "I know their.",
                        "I know them's."
                    ],
                    "answer": 0,
                    "why": "them ضمير مفعول."
                }
            ],
            "words_used": [
                "know",
                "help",
                "with",
                "for",
                "to"
            ],
            "quiz_ids": []
        },
        {
            "id": "G22",
            "order": 22,
            "level": "A1",
            "unit": "U2",
            "block": "B",
            "family": "G5",
            "title_ar": "الملكية: have و has",
            "title_en": "have / has (and have got)",
            "book_ref": "",
            "rule_ar": "have مع I و you و we و they، و has مع he و she و it:\nShe has a brother\n، و\nHe has two children.\nوالنفي\ndon't have\nو\ndoesn't have.",
            "forms": [
                {
                    "label": "have / has",
                    "example": "She has a brother. / He has two children."
                },
                {
                    "label": "have got",
                    "example": "I have got a brother. / She has got two children."
                },
                {
                    "label": "نفي وسؤال",
                    "example": "I don't have a car. / Do you have a sister?"
                }
            ],
            "common_mistake_ar": "she تأخذ has لا have\nالخطأ|\nShe have a brother\nالصواب|\nShe has a brother\n",
            "example": "She has two brothers. / Do you have a sister?",
            "examples": [
                "She has two brothers.",
                "I have a small family.",
                "Do you have a sister?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She ___ two brothers.",
                    "options": [
                        "has",
                        "have",
                        "haves",
                        "is"
                    ],
                    "answer": 0,
                    "why": "she تأخذ has."
                },
                {
                    "kind": "choice",
                    "q": "I ___ a small family.",
                    "options": [
                        "have",
                        "has",
                        "haves",
                        "am"
                    ],
                    "answer": 0,
                    "why": "I تأخذ have."
                },
                {
                    "kind": "fix",
                    "wrong": "She have a brother.",
                    "accept": [
                        "She has a brother."
                    ],
                    "why": "she تأخذ has."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "a",
                        "I",
                        "brother",
                        "have"
                    ],
                    "answer": "I have a brother.",
                    "why": "I ثم have ثم الاسم."
                },
                {
                    "kind": "choice",
                    "q": "___ you have a sister?",
                    "options": [
                        "Do",
                        "Does",
                        "Are",
                        "Have"
                    ],
                    "answer": 0,
                    "why": "you في السؤال تأخذ Do."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك إن كان له أخ.",
                    "options": [
                        "Do you have a brother?",
                        "Does you have a brother?",
                        "Do you has a brother?",
                        "You have a brother?"
                    ],
                    "answer": 0,
                    "why": "Do ثم you ثم have."
                }
            ],
            "words_used": [
                "have",
                "brother",
                "sister",
                "children",
                "family",
                "small",
                "car"
            ],
            "quiz_ids": []
        },
        {
            "id": "G23",
            "order": 23,
            "level": "A1",
            "unit": "U2",
            "block": "G",
            "family": "",
            "title_ar": "أدوات السؤال",
            "title_en": "Question words",
            "book_ref": "",
            "rule_ar": "who للشخص، و what للشيء، و where للمكان، و when للزمن، و how old\nللعمر، و\nhow many\nللعدد.",
            "forms": [
                {
                    "label": "who / what",
                    "example": "Who is he? / What is this?"
                },
                {
                    "label": "where / when",
                    "example": "Where are you from? / When is your birthday?"
                },
                {
                    "label": "how old / how many",
                    "example": "How old is she? / How many brothers do you have?"
                }
            ],
            "common_mistake_ar": "السؤال عن العمر يكون بـ\nhow old\nالخطأ|\nHow many old are you\nالصواب|\nHow old are you?\n",
            "example": "Who is he? / Where are you from? / When is your birthday?",
            "examples": [
                "Who is he?",
                "Where are you from?",
                "When is your birthday?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ is he? — He is my friend.",
                    "options": [
                        "Who",
                        "What",
                        "Where",
                        "When"
                    ],
                    "answer": 0,
                    "why": "who للسؤال عن الشخص."
                },
                {
                    "kind": "choice",
                    "q": "___ is your birthday?",
                    "options": [
                        "When",
                        "Who",
                        "What",
                        "How"
                    ],
                    "answer": 0,
                    "why": "when للزمن."
                },
                {
                    "kind": "choice",
                    "q": "___ are you from?",
                    "options": [
                        "Where",
                        "What",
                        "Who",
                        "When"
                    ],
                    "answer": 0,
                    "why": "where للمكان."
                },
                {
                    "kind": "fix",
                    "wrong": "How many old are you?",
                    "accept": [
                        "How old are you?"
                    ],
                    "why": "للعمر how old لا how many."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "is",
                        "What",
                        "name",
                        "your"
                    ],
                    "answer": "What is your name?",
                    "why": "الأداة ثم is ثم الفاعل."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل عن اسم صديقك.",
                    "options": [
                        "What is your name?",
                        "Who is your name?",
                        "How is your name?",
                        "What your name is?"
                    ],
                    "answer": 0,
                    "why": "what للشيء، ثم is ثم الفاعل."
                }
            ],
            "words_used": [
                "who",
                "what",
                "where",
                "when",
                "how old",
                "how many",
                "name",
                "birthday",
                "brother"
            ],
            "quiz_ids": []
        },
        {
            "id": "G24",
            "order": 24,
            "level": "A1",
            "unit": "U2",
            "block": "G",
            "family": "",
            "title_ar": "الربط: and و but و or",
            "title_en": "and / but / or",
            "book_ref": "",
            "rule_ar": "and تجمع، و but تعارض، و or تخيّر:\nmy teacher and my friend\n، و\nsmall but nice\n، و\ntea or coffee.",
            "forms": [
                {
                    "label": "and",
                    "example": "my teacher and my friend"
                },
                {
                    "label": "but",
                    "example": "small but nice"
                },
                {
                    "label": "or",
                    "example": "a brother or a sister"
                }
            ],
            "common_mistake_ar": "الاسم المعطوف يحتاج and بين الاسمين\nالخطأ|\nMy teacher my friend are here\nالصواب|\nMy teacher and my friend are here\n",
            "example": "My teacher and my friend are here. / Is it a cat or a dog?",
            "examples": [
                "My teacher and my friend are here.",
                "Is it a brother or a sister?",
                "The family is small but nice."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "My teacher ___ my friend are here.",
                    "options": [
                        "and",
                        "but",
                        "or"
                    ],
                    "answer": 0,
                    "why": "and تجمع الاثنين."
                },
                {
                    "kind": "choice",
                    "q": "Is it a brother ___ a sister?",
                    "options": [
                        "or",
                        "and",
                        "but"
                    ],
                    "answer": 0,
                    "why": "or للتخيير."
                },
                {
                    "kind": "choice",
                    "q": "The family is small ___ nice.",
                    "options": [
                        "but",
                        "so",
                        "or"
                    ],
                    "answer": 0,
                    "why": "but للتعارض."
                },
                {
                    "kind": "fix",
                    "wrong": "My teacher my friend are here.",
                    "accept": [
                        "My teacher and my friend are here."
                    ],
                    "why": "العطف يحتاج and."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "and",
                        "small",
                        "The",
                        "family",
                        "is",
                        "nice"
                    ],
                    "answer": "The family is small and nice.",
                    "why": "and بين الصفتين."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن أمك وأباك هنا.",
                    "options": [
                        "My teacher and my friend are here.",
                        "My teacher and my friend is here.",
                        "My teacher or my friend are here.",
                        "My teacher, my friend are here."
                    ],
                    "answer": 0,
                    "why": "and ثم are."
                }
            ],
            "words_used": [
                "mother",
                "father",
                "here",
                "brother",
                "sister",
                "family",
                "small",
                "nice"
            ],
            "quiz_ids": []
        },
        {
            "id": "G25",
            "order": 25,
            "level": "A1",
            "unit": "U3",
            "block": "A",
            "family": "",
            "title_ar": "الأعداد والقياس",
            "title_en": "Numbers and measure words",
            "book_ref": "",
            "rule_ar": "العدد يأتي قبل الاسم، والاسم بعده جمع إذا كان العدد أكثر من واحد:\ntwo hours\n، و\nthree days.\nوالعدد نفسه من one إلى twenty ثم hundred.",
            "forms": [
                {
                    "label": "الأعداد",
                    "example": "one, two, three ... twenty, hundred"
                },
                {
                    "label": "مع الاسم",
                    "example": "two hours / three days / five minutes"
                }
            ],
            "common_mistake_ar": "العدد فوق الواحد يترك الاسم في الجمع\nالخطأ|\ntwo hour\nالصواب|\ntwo hours\n",
            "example": "The lesson is two hours. / I have five minutes.",
            "examples": [
                "The lesson is two hours.",
                "I have five minutes.",
                "We are here for three days."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The lesson is two ___.",
                    "options": [
                        "hours",
                        "hour",
                        "hours's",
                        "hour's"
                    ],
                    "answer": 0,
                    "why": "بعد العدد جمع: hours."
                },
                {
                    "kind": "choice",
                    "q": "I have five ___.",
                    "options": [
                        "minutes",
                        "minute",
                        "minutess"
                    ],
                    "answer": 0,
                    "why": "خمسة تأخذ جمعًا."
                },
                {
                    "kind": "fix",
                    "wrong": "The lesson is two hour.",
                    "accept": [
                        "The lesson is two hours."
                    ],
                    "why": "العدد فوق الواحد يأخذ جمعًا."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "three",
                        "for",
                        "We",
                        "days",
                        "here",
                        "are"
                    ],
                    "answer": "We are here for three days.",
                    "why": "for ثم العدد ثم الاسم."
                },
                {
                    "kind": "choice",
                    "q": "I work eight ___ a day.",
                    "options": [
                        "hours",
                        "hour",
                        "hour's"
                    ],
                    "answer": 0,
                    "why": "ثمانية تأخذ جمعًا."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن الدرس ساعتان.",
                    "options": [
                        "The lesson is two hours.",
                        "The lesson is two hour.",
                        "The lesson are two hours.",
                        "The lesson is two hours's."
                    ],
                    "answer": 0,
                    "why": "two ثم hours جمعًا."
                }
            ],
            "words_used": [
                "lesson",
                "hour",
                "minute",
                "day",
                "here",
                "work"
            ],
            "quiz_ids": []
        },
        {
            "id": "G26",
            "order": 26,
            "level": "A1",
            "unit": "U3",
            "block": "B",
            "family": "",
            "title_ar": "it للوقت والجو",
            "title_en": "it as an empty subject",
            "book_ref": "",
            "rule_ar": "نستخدم it للوقت والجو بلا فاعل حقيقي:\nIt is nine o'clock\n، و\nIt is hot today.",
            "forms": [
                {
                    "label": "الوقت",
                    "example": "It is nine o'clock. / What time is it?"
                },
                {
                    "label": "الجو",
                    "example": "It is hot today."
                }
            ],
            "common_mistake_ar": "الجملة تحتاج فاعلًا، والوقت يأخذ it\nالخطأ|\nIs nine o'clock\nالصواب|\nIt is nine o'clock\n",
            "example": "It is nine o'clock. / What time is it? / It is hot today.",
            "examples": [
                "It is nine o'clock.",
                "What time is it?",
                "It is hot today."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ is nine o'clock.",
                    "options": [
                        "It",
                        "This",
                        "That",
                        "There"
                    ],
                    "answer": 0,
                    "why": "للوقت نبدأ بـ It."
                },
                {
                    "kind": "choice",
                    "q": "What time ___ it?",
                    "options": [
                        "is",
                        "are",
                        "am",
                        "do"
                    ],
                    "answer": 0,
                    "why": "it تأخذ is."
                },
                {
                    "kind": "fix",
                    "wrong": "Is nine o'clock.",
                    "accept": [
                        "It is nine o'clock."
                    ],
                    "why": "الجملة تحتاج فاعلًا: it."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "hot",
                        "It",
                        "today",
                        "is"
                    ],
                    "answer": "It is hot today.",
                    "why": "It ثم is ثم الصفة."
                },
                {
                    "kind": "choice",
                    "q": "___ is cold today.",
                    "options": [
                        "It",
                        "He",
                        "She",
                        "They"
                    ],
                    "answer": 0,
                    "why": "للجو نستخدم It."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل عن الوقت.",
                    "options": [
                        "What time is it?",
                        "What time it is?",
                        "What is time?",
                        "How time is it?"
                    ],
                    "answer": 0,
                    "why": "what time ثم is ثم it."
                }
            ],
            "words_used": [
                "time",
                "today",
                "hot",
                "cold",
                "what"
            ],
            "quiz_ids": []
        },
        {
            "id": "G27",
            "order": 27,
            "level": "A1",
            "unit": "U3",
            "block": "G",
            "family": "G9",
            "title_ar": "حروف الجر للزمن",
            "title_en": "Prepositions of time: in / on / at",
            "book_ref": "",
            "rule_ar": "at للساعة، و on لليوم والتاريخ، و in للشهر والسنة وفترات اليوم:\nat nine\n، و\non Monday\n، و\nin the morning.",
            "forms": [
                {
                    "label": "at",
                    "example": "at nine o'clock / at night"
                },
                {
                    "label": "on",
                    "example": "on Monday / on my birthday"
                },
                {
                    "label": "in",
                    "example": "in the morning / in the afternoon / in the evening"
                }
            ],
            "common_mistake_ar": "أيام الأسبوع تأخذ on لا in\nالخطأ|\nMy birthday is in Monday\nالصواب|\non Monday\n",
            "example": "I work at nine o'clock. / My birthday is on Monday.",
            "examples": [
                "I work at nine o'clock.",
                "My birthday is on Monday.",
                "We meet in the morning."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I work ___ nine o'clock.",
                    "options": ["at", "on", "in", "with"],
                    "answer": 0,
                    "why": "الساعة تأخذ at."
                },
                {
                    "kind": "choice",
                    "q": "My birthday is ___ Monday.",
                    "options": [
                        "on",
                        "at",
                        "in"
                    ],
                    "answer": 0,
                    "why": "اليوم يأخذ on."
                },
                {
                    "kind": "choice",
                    "q": "I study ___ the morning.",
                    "options": [
                        "in",
                        "on",
                        "at"
                    ],
                    "answer": 0,
                    "why": "فترة اليوم تأخذ in."
                },
                {
                    "kind": "fix",
                    "wrong": "My birthday is in Monday.",
                    "accept": [
                        "My birthday is on Monday."
                    ],
                    "why": "الأيام تأخذ on."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "the",
                        "in",
                        "We",
                        "morning",
                        "meet"
                    ],
                    "answer": "We meet in the morning.",
                    "why": "in the morning."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تعمل في الساعة التاسعة.",
                    "options": [
                        "I work at nine o'clock.",
                        "I work on nine o'clock.",
                        "I work in nine o'clock.",
                        "I work nine o'clock at."
                    ],
                    "answer": 0,
                    "why": "الساعة تأخذ at."
                }
            ],
            "words_used": [
                "work",
                "birthday",
                "meet",
                "morning",
                "study"
            ],
            "quiz_ids": []
        },
        {
            "id": "G28",
            "order": 28,
            "level": "A1",
            "unit": "U3",
            "block": "G",
            "family": "G9",
            "title_ar": "ظروف الزمن والمكان",
            "title_en": "Adverbs of time and place",
            "book_ref": "",
            "rule_ar": "today و tomorrow و yesterday للزمن، و here و there للمكان، وتأتي في نهاية الجملة:\nI am here today.",
            "forms": [
                {
                    "label": "زمن",
                    "example": "today / tomorrow / yesterday / now"
                },
                {
                    "label": "مكان",
                    "example": "here / there"
                }
            ],
            "common_mistake_ar": "المكان يجيء قبل الزمن في الجملة\nالخطأ|\nI am today here\nالصواب|\nI am here today\n",
            "example": "I am here today. / We are there tomorrow.",
            "examples": [
                "I am here today.",
                "We are there tomorrow.",
                "I am at home now."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I am here ___.",
                    "options": [
                        "today",
                        "on today",
                        "in today",
                        "at today"
                    ],
                    "answer": 0,
                    "why": "today بلا حرف جر."
                },
                {
                    "kind": "choice",
                    "q": "We are there ___.",
                    "options": [
                        "tomorrow",
                        "on tomorrow",
                        "in tomorrow",
                        "at tomorrow"
                    ],
                    "answer": 0,
                    "why": "tomorrow بلا حرف جر."
                },
                {
                    "kind": "fix",
                    "wrong": "I am today here.",
                    "accept": [
                        "I am here today."
                    ],
                    "why": "المكان قبل الزمن."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "now",
                        "home",
                        "I",
                        "at",
                        "am"
                    ],
                    "answer": "I am at home now.",
                    "why": "المكان ثم الزمن."
                },
                {
                    "kind": "choice",
                    "q": "___ is my birthday.",
                    "options": [
                        "Tomorrow",
                        "On tomorrow",
                        "In tomorrow",
                        "At tomorrow"
                    ],
                    "answer": 0,
                    "why": "tomorrow بلا حرف جر."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك هنا الآن.",
                    "options": [
                        "I am here now.",
                        "I am now here at.",
                        "I here am now.",
                        "I am here the now."
                    ],
                    "answer": 0,
                    "why": "here ثم now."
                }
            ],
            "words_used": [
                "here",
                "there",
                "today",
                "tomorrow",
                "yesterday",
                "now",
                "home",
                "birthday"
            ],
            "quiz_ids": []
        },
        {
            "id": "G29",
            "order": 29,
            "level": "A1",
            "unit": "U3",
            "block": "C",
            "family": "G6",
            "title_ar": "ظروف التكرار",
            "title_en": "Adverbs of frequency",
            "book_ref": "",
            "rule_ar": "always و often و sometimes و never تأتي قبل الفعل الأساسي، وبعد فعل الكينونة:\nI always study\n، و\nShe is always here.\nو never تنفي وحدها بلا don't:\nI never study\nتعني لا أدرس أبدًا.",
            "forms": [
                {
                    "label": "قبل الفعل",
                    "example": "I always study in the morning."
                },
                {
                    "label": "بعد be",
                    "example": "She is always here. / I am never late."
                }
            ],
            "common_mistake_ar": "ظرف التكرار يجيء قبل الفعل الأساسي\nالخطأ|\nI study always\nالصواب|\nI always study\n",
            "example": "I always study in the morning. / I am never late.",
            "examples": [
                "I always study in the morning.",
                "She is always here.",
                "I am never late."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ study in the morning.",
                    "options": [
                        "always",
                        "always study",
                        "am always",
                        "study always"
                    ],
                    "answer": 0,
                    "why": "الظرف قبل الفعل."
                },
                {
                    "kind": "choice",
                    "q": "She is ___ here.",
                    "options": [
                        "always",
                        "always is",
                        "is always"
                    ],
                    "answer": 0,
                    "why": "بعد be يأتي الظرف."
                },
                {
                    "kind": "fix",
                    "wrong": "I study always in the morning.",
                    "accept": [
                        "I always study in the morning."
                    ],
                    "why": "الظرف قبل الفعل."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "never",
                        "I",
                        "late",
                        "am"
                    ],
                    "answer": "I am never late.",
                    "why": "بعد am يأتي never."
                },
                {
                    "kind": "choice",
                    "q": "أي جملة تقول إنك لا تدرس في الصباح أبدًا؟",
                    "options": [
                        "I never study in the morning.",
                        "I don't never study in the morning.",
                        "I never don't study in the morning.",
                        "I not never study in the morning."
                    ],
                    "answer": 0,
                    "why": "never تنفي وحدها، فلا نضيف don't."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تدرس دائمًا في الصباح.",
                    "options": [
                        "I always study in the morning.",
                        "I study always in the morning.",
                        "I am always study in the morning.",
                        "Always I study in the morning."
                    ],
                    "answer": 0,
                    "why": "always قبل الفعل."
                }
            ],
            "words_used": [
                "always",
                "never",
                "often",
                "sometimes",
                "study",
                "morning",
                "here",
                "late"
            ],
            "quiz_ids": []
        },
        {
            "id": "G30",
            "order": 30,
            "level": "A1",
            "unit": "U4",
            "block": "A",
            "family": "",
            "title_ar": "some و any",
            "title_en": "some / any",
            "book_ref": "",
            "rule_ar": "some في الإثبات، و any في النفي والسؤال:\nI have some bread\n، و\nI don't have any milk\n، و\nDo you have any water?",
            "forms": [
                {
                    "label": "some",
                    "example": "I have some bread. / There is some water."
                },
                {
                    "label": "any",
                    "example": "I don't have any bread. / Do you have any water?"
                }
            ],
            "common_mistake_ar": "النفي يأخذ any لا some\nالخطأ|\nI don't have some milk\nالصواب|\nI don't have any milk\n",
            "example": "I have some bread. / Do you have any water?",
            "examples": [
                "I have some bread.",
                "I don't have any milk.",
                "Do you have any water?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I have ___ bread.",
                    "options": [
                        "some",
                        "any",
                        "a",
                        "many"
                    ],
                    "answer": 0,
                    "why": "الإثبات يأخذ some."
                },
                {
                    "kind": "choice",
                    "q": "I don't have ___ milk.",
                    "options": [
                        "any",
                        "some",
                        "a",
                        "many"
                    ],
                    "answer": 0,
                    "why": "النفي يأخذ any."
                },
                {
                    "kind": "choice",
                    "q": "Do you have ___ water?",
                    "options": [
                        "any",
                        "many",
                        "a",
                        "an"
                    ],
                    "answer": 0,
                    "why": "السؤال يأخذ any."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't have some milk.",
                    "accept": [
                        "I don't have any milk."
                    ],
                    "why": "النفي يأخذ any."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "some",
                        "I",
                        "tea",
                        "have"
                    ],
                    "answer": "I have some tea.",
                    "why": "some قبل الاسم غير المعدود."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن عندك بعض الخبز.",
                    "options": [
                        "I have some bread.",
                        "I have any bread.",
                        "I have some breads.",
                        "I don't have some bread."
                    ],
                    "answer": 0,
                    "why": "الإثبات مع some."
                }
            ],
            "words_used": [
                "bread",
                "milk",
                "water",
                "tea",
                "have"
            ],
            "quiz_ids": []
        },
        {
            "id": "G31",
            "order": 31,
            "level": "A1",
            "unit": "U4",
            "block": "C",
            "family": "G6",
            "title_ar": "المضارع البسيط: المثبت",
            "title_en": "Present simple: affirmative",
            "book_ref": "",
            "rule_ar": "المضارع البسيط للعادة، والفعل لا يتغير مع I و you و we و they:\nI eat bread every day.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I eat bread every day. / We drink tea in the morning."
                },
                {
                    "label": "مع الجمع",
                    "example": "They eat rice every day."
                }
            ],
            "common_mistake_ar": "العادة في المضارع البسيط بلا ing\nالخطأ|\nI eating bread\nالصواب|\nI eat bread\n",
            "example": "I eat bread every day. / We drink tea in the morning.",
            "examples": [
                "I eat bread every day.",
                "We drink tea in the morning.",
                "I like coffee."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ bread every day.",
                    "options": [
                        "eat",
                        "eating",
                        "eats",
                        "ate"
                    ],
                    "answer": 0,
                    "why": "مع I الفعل بلا s وبلا ing."
                },
                {
                    "kind": "choice",
                    "q": "We ___ tea in the morning.",
                    "options": [
                        "drink",
                        "drinking",
                        "drinks"
                    ],
                    "answer": 0,
                    "why": "we تأخذ الفعل بلا s."
                },
                {
                    "kind": "fix",
                    "wrong": "I eating bread every day.",
                    "accept": [
                        "I eat bread every day."
                    ],
                    "why": "العادة تأخذ المضارع البسيط بلا ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "coffee",
                        "I",
                        "like"
                    ],
                    "answer": "I like coffee.",
                    "why": "I ثم الفعل ثم المفعول."
                },
                {
                    "kind": "choice",
                    "q": "They ___ rice every day.",
                    "options": [
                        "eat",
                        "eats",
                        "eating"
                    ],
                    "answer": 0,
                    "why": "they تأخذ الفعل بلا s."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تشرب القهوة كل صباح.",
                    "options": [
                        "I drink coffee every morning.",
                        "I drinking coffee every morning.",
                        "I drinks coffee every morning.",
                        "I am drink coffee every morning."
                    ],
                    "answer": 0,
                    "why": "مع I الفعل بلا s."
                }
            ],
            "words_used": [
                "eat",
                "bread",
                "drink",
                "tea",
                "morning",
                "coffee",
                "rice",
                "like"
            ],
            "quiz_ids": []
        },
        {
            "id": "G32",
            "order": 32,
            "level": "A1",
            "unit": "U4",
            "block": "C",
            "family": "G6",
            "title_ar": "المضارع البسيط: he و she",
            "title_en": "Present simple: third person -s",
            "book_ref": "",
            "rule_ar": "مع he و she و it نضيف s إلى الفعل:\nshe drinks\n، و\nhe eats.\nوالفعل المنتهي بـ o أو sh أو ch يأخذ es: goes، و watches.",
            "forms": [
                {
                    "label": "+ s",
                    "example": "drink -> drinks / eat -> eats"
                },
                {
                    "label": "+ es",
                    "example": "go -> goes / watch -> watches"
                }
            ],
            "common_mistake_ar": "الفعل مع she يأخذ s\nالخطأ|\nShe drink tea\nالصواب|\nShe drinks tea\n",
            "example": "She drinks tea. / He eats rice every day.",
            "examples": [
                "She drinks tea.",
                "He eats rice every day.",
                "She likes coffee."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She ___ tea.",
                    "options": ["drinks", "drink", "drinking", "to drink"],
                    "answer": 0,
                    "why": "she تأخذ s."
                },
                {
                    "kind": "choice",
                    "q": "He ___ rice every day.",
                    "options": [
                        "eats",
                        "eat",
                        "eating"
                    ],
                    "answer": 0,
                    "why": "he تأخذ s."
                },
                {
                    "kind": "fix",
                    "wrong": "She drink tea.",
                    "accept": [
                        "She drinks tea."
                    ],
                    "why": "she تأخذ s."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "coffee",
                        "She",
                        "likes"
                    ],
                    "answer": "She likes coffee.",
                    "why": "she ثم الفعل بـ s."
                },
                {
                    "kind": "choice",
                    "q": "Her mother ___ vegetables.",
                    "options": [
                        "cooks",
                        "cook",
                        "cooking"
                    ],
                    "answer": 0,
                    "why": "her mother = she."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تصف صديقك: هو يأكل الأرز كل يوم.",
                    "options": [
                        "He eats rice every day.",
                        "He eat rice every day.",
                        "He eating rice every day.",
                        "He eats rices every day."
                    ],
                    "answer": 0,
                    "why": "he تأخذ eats."
                }
            ],
            "words_used": [
                "drink",
                "tea",
                "eat",
                "rice",
                "like",
                "coffee",
                "cook",
                "vegetables"
            ],
            "quiz_ids": []
        },
        {
            "id": "G33",
            "order": 33,
            "level": "A1",
            "unit": "U4",
            "block": "C",
            "family": "G6",
            "title_ar": "like و would like",
            "title_en": "like / love / hate + -ing: would like",
            "book_ref": "",
            "rule_ar": "بعد like و love و hate يأتي اسم أو فعل مع ing:\nI like tea\n، و\nI like reading.\nو\nwould like\nللطلب:\nI would like some water.",
            "forms": [
                {
                    "label": "+ اسم",
                    "example": "I like tea. / She loves fish."
                },
                {
                    "label": "+ فعل + ing",
                    "example": "I like reading. / He hates cooking."
                },
                {
                    "label": "would like",
                    "example": "I would like some water."
                }
            ],
            "common_mistake_ar": "الفعل بعد like يأخذ ing\nالخطأ|\nI like read\nالصواب|\nI like reading\n",
            "example": "I like tea. / I like reading. / I would like some water.",
            "examples": [
                "I like tea.",
                "I like reading.",
                "I would like some water."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I like ___.",
                    "options": [
                        "tea",
                        "an tea",
                        "a teas"
                    ],
                    "answer": 0,
                    "why": "tea غير معدود."
                },
                {
                    "kind": "choice",
                    "q": "I like ___.",
                    "options": [
                        "reading",
                        "read",
                        "to read reads"
                    ],
                    "answer": 0,
                    "why": "بعد like الفعل + ing."
                },
                {
                    "kind": "fix",
                    "wrong": "I like read.",
                    "accept": [
                        "I like reading."
                    ],
                    "why": "بعد like الفعل + ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "water",
                        "would",
                        "I",
                        "some",
                        "like"
                    ],
                    "answer": "I would like some water.",
                    "why": "would like ثم الاسم."
                },
                {
                    "kind": "choice",
                    "q": "She ___ fish.",
                    "options": [
                        "loves",
                        "love",
                        "loving"
                    ],
                    "answer": 0,
                    "why": "she تأخذ loves."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تطلب بعض الماء بأدب.",
                    "options": [
                        "I would like some water.",
                        "I like some water.",
                        "I would like any water.",
                        "I will like some water."
                    ],
                    "answer": 0,
                    "why": "would like للطلب."
                }
            ],
            "words_used": [
                "like",
                "love",
                "hate",
                "tea",
                "fish",
                "read",
                "cook",
                "water",
                "some"
            ],
            "quiz_ids": []
        },
        {
            "id": "G34",
            "order": 34,
            "level": "A1",
            "unit": "U4",
            "block": "E",
            "family": "G8",
            "title_ar": "الطلب بـ Can I",
            "title_en": "can for requests",
            "book_ref": "",
            "rule_ar": "للطلب المهذب نسأل بـ\nCan I\n:\nCan I have the menu?\nو\nCan I have the bill?\nوالجواب Yes,\nof course. وبعد can يأتي الفعل في المصدر بلا to.",
            "forms": [
                {
                    "label": "طلب",
                    "example": "Can I have the menu? / Can I have the bill?"
                },
                {
                    "label": "جواب",
                    "example": "Yes, of course. / Here you are."
                }
            ],
            "common_mistake_ar": "الطلب سؤال يبدأ بـ Can\nالخطأ|\nI can have the bill?\nالصواب|\nCan I have the bill?\n",
            "example": "Can I have the menu? / Can I have the bill?",
            "examples": [
                "Can I have the menu?",
                "Can I have the bill?",
                "Can you help me?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ I have the menu?",
                    "options": [
                        "Can",
                        "Do",
                        "Am",
                        "Is"
                    ],
                    "answer": 0,
                    "why": "الطلب يبدأ بـ Can."
                },
                {
                    "kind": "choice",
                    "q": "Can I ___ the bill?",
                    "options": [
                        "have",
                        "has",
                        "having"
                    ],
                    "answer": 0,
                    "why": "بعد Can الفعل في المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "I can have the bill?",
                    "accept": [
                        "Can I have the bill?"
                    ],
                    "why": "الطلب سؤال بتقديم Can."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "the",
                        "Can",
                        "have",
                        "menu",
                        "I"
                    ],
                    "answer": "Can I have the menu?",
                    "why": "Can ثم I ثم have."
                },
                {
                    "kind": "answer",
                    "q": "Can I have the bill?",
                    "options": [
                        "Yes, of course.",
                        "Yes, I can.",
                        "Yes, you do.",
                        "Yes, am I."
                    ],
                    "answer": 0,
                    "why": "الجواب المهذب: Yes, of course."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تطلب قائمة الطعام.",
                    "options": [
                        "Can I have the menu?",
                        "I can have the menu?",
                        "Can I has the menu?",
                        "Do I can have the menu?"
                    ],
                    "answer": 0,
                    "why": "Can ثم I ثم have."
                }
            ],
            "words_used": [
                "menu",
                "bill",
                "have",
                "help"
            ],
            "quiz_ids": []
        },
        {
            "id": "G35",
            "order": 35,
            "level": "A1",
            "unit": "U5",
            "block": "A",
            "family": "",
            "title_ar": "اسم و اسم: bedroom",
            "title_en": "Noun + noun compounds",
            "book_ref": "",
            "rule_ar": "اسمان معًا يصنعان كلمة واحدة، والأول يصف الثاني: bed و room تصيران bedroom، و bath و room تصيران bathroom.",
            "forms": [
                {
                    "label": "اسم + اسم",
                    "example": "bed + room = bedroom / bath + room = bathroom"
                }
            ],
            "common_mistake_ar": "في الكلمة المركبة يجيء الوصف أولًا\nالخطأ|\nthe room bed\nالصواب|\nthe bedroom\n",
            "example": "The bedroom is small. / The bathroom is clean.",
            "examples": [
                "The bedroom is small.",
                "The bathroom is clean.",
                "I am in the living room."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The ___ is small.",
                    "options": ["bedroom", "room bed", "bed room", "rooms bed"],
                    "answer": 0,
                    "why": "bed قبل room."
                },
                {
                    "kind": "choice",
                    "q": "The ___ is clean.",
                    "options": [
                        "bathroom",
                        "bath room",
                        "room bath"
                    ],
                    "answer": 0,
                    "why": "bath قبل room."
                },
                {
                    "kind": "fix",
                    "wrong": "The room bed is small.",
                    "accept": [
                        "The bedroom is small."
                    ],
                    "why": "الترتيب ثابت: bedroom."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "in",
                        "I",
                        "living",
                        "the",
                        "am",
                        "room"
                    ],
                    "answer": "I am in the living room.",
                    "why": "living room كلمة واحدة."
                },
                {
                    "kind": "choice",
                    "q": "We are in the ___.",
                    "options": [
                        "living room",
                        "room living",
                        "living's room"
                    ],
                    "answer": 0,
                    "why": "living قبل room."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن غرفة النوم صغيرة.",
                    "options": [
                        "The bedroom is small.",
                        "The room bed is small.",
                        "The bed room is small.",
                        "The bedroom are small."
                    ],
                    "answer": 0,
                    "why": "bedroom ثم is."
                }
            ],
            "words_used": [
                "bedroom",
                "bathroom",
                "room",
                "bed",
                "bath",
                "living room",
                "small",
                "clean",
                "house"
            ],
            "quiz_ids": []
        },
        {
            "id": "G36",
            "order": 36,
            "level": "A1",
            "unit": "U5",
            "block": "B",
            "family": "",
            "title_ar": "there is و there are",
            "title_en": "there is / there are",
            "book_ref": "",
            "rule_ar": "there is\nللمفرد، و there are\nللجمع:\nThere is a bed in the room\n، و\nThere are two chairs.",
            "forms": [
                {
                    "label": "there is",
                    "example": "There is a bed in the room."
                },
                {
                    "label": "there are",
                    "example": "There are two chairs."
                },
                {
                    "label": "نفي وسؤال",
                    "example": "There isn't a table. / Are there any chairs?"
                }
            ],
            "common_mistake_ar": "chairs جمع، والجمع يأخذ\nthere are\nالخطأ|\nThere is two chairs\nالصواب|\nThere are two chairs\n",
            "example": "There is a bed in the room. / There are two chairs.",
            "examples": [
                "There is a bed in the room.",
                "There are two chairs.",
                "There isn't a table."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ a bed in the room.",
                    "options": [
                        "There is",
                        "There are",
                        "It is",
                        "There have"
                    ],
                    "answer": 0,
                    "why": "المفرد يأخذ there is."
                },
                {
                    "kind": "choice",
                    "q": "___ two chairs.",
                    "options": [
                        "There are",
                        "There is",
                        "It are"
                    ],
                    "answer": 0,
                    "why": "الجمع يأخذ there are."
                },
                {
                    "kind": "fix",
                    "wrong": "There is two chairs.",
                    "accept": [
                        "There are two chairs."
                    ],
                    "why": "الجمع يأخذ there are."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "a",
                        "There",
                        "table",
                        "is"
                    ],
                    "answer": "There is a table.",
                    "why": "there is ثم الاسم المفرد."
                },
                {
                    "kind": "choice",
                    "q": "___ any chairs in the kitchen?",
                    "options": [
                        "Are there",
                        "Is there",
                        "There are"
                    ],
                    "answer": 0,
                    "why": "السؤال عن الجمع: Are there."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن في الغرفة سريرًا.",
                    "options": [
                        "There is a bed in the room.",
                        "There are a bed in the room.",
                        "It is a bed in the room.",
                        "There have a bed in the room."
                    ],
                    "answer": 0,
                    "why": "المفرد: there is."
                }
            ],
            "words_used": [
                "bed",
                "room",
                "chair",
                "table",
                "kitchen",
                "house"
            ],
            "quiz_ids": []
        },
        {
            "id": "G37",
            "order": 37,
            "level": "A1",
            "unit": "U5",
            "block": "E",
            "family": "",
            "title_ar": "الأمر",
            "title_en": "Imperatives",
            "book_ref": "",
            "rule_ar": "الأمر بالفعل في المصدر بلا فاعل:\nOpen the door.\nوالنفي بـ Don't:\nDon't close the window.",
            "forms": [
                {
                    "label": "أمر",
                    "example": "Open the door. / Close the window."
                },
                {
                    "label": "نفي",
                    "example": "Don't open the window."
                }
            ],
            "common_mistake_ar": "الأمر لا يحتاج فاعلًا\nالخطأ|\nYou close the door\nالصواب|\nClose the door\n",
            "example": "Open the door. / Close the window.",
            "examples": [
                "Open the door.",
                "Close the window.",
                "Don't open the window."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ the door.",
                    "options": [
                        "Open",
                        "You open",
                        "To open",
                        "Opening"
                    ],
                    "answer": 0,
                    "why": "الأمر بلا فاعل وبلا to."
                },
                {
                    "kind": "choice",
                    "q": "___ close the window.",
                    "options": [
                        "Don't",
                        "No",
                        "Not",
                        "You don't"
                    ],
                    "answer": 0,
                    "why": "نفي الأمر بـ Don't."
                },
                {
                    "kind": "fix",
                    "wrong": "You close the door.",
                    "accept": [
                        "Close the door."
                    ],
                    "why": "الأمر بلا فاعل."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "the",
                        "Open",
                        "door"
                    ],
                    "answer": "Open the door.",
                    "why": "الفعل ثم المفعول."
                },
                {
                    "kind": "choice",
                    "q": "___ the window, please.",
                    "options": [
                        "Close",
                        "You close",
                        "Closing"
                    ],
                    "answer": 0,
                    "why": "الأمر بالفعل وحده."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تطلب فتح الباب.",
                    "options": [
                        "Open the door.",
                        "You open the door.",
                        "To open the door.",
                        "Opening the door."
                    ],
                    "answer": 0,
                    "why": "الأمر بلا فاعل."
                }
            ],
            "words_used": [
                "open",
                "close",
                "door",
                "window"
            ],
            "quiz_ids": []
        },
        {
            "id": "G38",
            "order": 38,
            "level": "A1",
            "unit": "U5",
            "block": "G",
            "family": "G9",
            "title_ar": "حروف الجر للمكان",
            "title_en": "Prepositions of place",
            "book_ref": "",
            "rule_ar": "in للمساحة المغلقة، و on للسطح، و at للمكان المحدد، و next to بجانب، و between بين شيئين. الأمثلة تحت كل حرف.",
            "forms": [
                {
                    "label": "in / on / at",
                    "example": "in the room / on the table / at the door"
                },
                {
                    "label": "next to / between",
                    "example": "next to the window / between the chairs"
                }
            ],
            "common_mistake_ar": "المفتاح على سطح الطاولة لا داخلها\nالخطأ|\nThe key is in the table\nالصواب|\non the table\n",
            "example": "The key is on the table. / The phone is in the room.",
            "examples": [
                "The key is on the table.",
                "The phone is in the room.",
                "The chair is next to the window."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The key is ___ the table.",
                    "options": [
                        "on",
                        "in",
                        "at"
                    ],
                    "answer": 0,
                    "why": "على السطح: on."
                },
                {
                    "kind": "choice",
                    "q": "The phone is ___ the room.",
                    "options": [
                        "in",
                        "on",
                        "at"
                    ],
                    "answer": 0,
                    "why": "داخل: in."
                },
                {
                    "kind": "choice",
                    "q": "The chair is ___ the table and the window.",
                    "options": [
                        "between",
                        "under",
                        "on"
                    ],
                    "answer": 0,
                    "why": "بين شيئين: between."
                },
                {
                    "kind": "fix",
                    "wrong": "The key is in the table.",
                    "accept": [
                        "The key is on the table."
                    ],
                    "why": "على السطح on."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "the",
                        "next",
                        "chair",
                        "to",
                        "the",
                        "is",
                        "window"
                    ],
                    "answer": "The chair is next to the window.",
                    "why": "next to ثم الاسم."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن المفتاح على الطاولة.",
                    "options": [
                        "The key is on the table.",
                        "The key is in the table.",
                        "The key is at the table.",
                        "The key on the table is."
                    ],
                    "answer": 0,
                    "why": "على السطح on."
                }
            ],
            "words_used": [
                "key",
                "table",
                "phone",
                "room",
                "chair",
                "window"
            ],
            "quiz_ids": []
        },
        {
            "id": "G39",
            "order": 39,
            "level": "A1",
            "unit": "U5",
            "block": "C",
            "family": "G6",
            "title_ar": "المضارع البسيط: المنفي",
            "title_en": "Present simple: negative",
            "book_ref": "",
            "rule_ar": "النفي في المضارع البسيط بـ don't أو doesn't ثم المصدر:\nI don't drink coffee\n، و\nShe doesn't eat meat.",
            "forms": [
                {
                    "label": "don't",
                    "example": "I don't drink coffee."
                },
                {
                    "label": "doesn't",
                    "example": "She doesn't eat meat."
                }
            ],
            "common_mistake_ar": "بعد doesn't يعود الفعل إلى المصدر\nالخطأ|\nShe doesn't eats meat\nالصواب|\nShe doesn't eat meat\n",
            "example": "I don't drink coffee. / She doesn't eat meat.",
            "examples": [
                "I don't drink coffee.",
                "She doesn't eat meat.",
                "They don't like fish."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ drink coffee.",
                    "options": [
                        "don't",
                        "doesn't",
                        "not"
                    ],
                    "answer": 0,
                    "why": "I تأخذ don't."
                },
                {
                    "kind": "choice",
                    "q": "She ___ eat meat.",
                    "options": [
                        "doesn't",
                        "don't",
                        "not"
                    ],
                    "answer": 0,
                    "why": "she تأخذ doesn't."
                },
                {
                    "kind": "fix",
                    "wrong": "She doesn't eats meat.",
                    "accept": [
                        "She doesn't eat meat."
                    ],
                    "why": "بعد doesn't المصدر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "like",
                        "They",
                        "fish",
                        "don't"
                    ],
                    "answer": "They don't like fish.",
                    "why": "don't ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "He ___ drink tea.",
                    "options": [
                        "doesn't",
                        "don't"
                    ],
                    "answer": 0,
                    "why": "he تأخذ doesn't."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لا تشرب القهوة.",
                    "options": [
                        "I don't drink coffee.",
                        "I doesn't drink coffee.",
                        "I not drink coffee.",
                        "I don't drinks coffee."
                    ],
                    "answer": 0,
                    "why": "I don't ثم المصدر."
                }
            ],
            "words_used": [
                "drink",
                "coffee",
                "eat",
                "meat",
                "like",
                "fish",
                "tea"
            ],
            "quiz_ids": []
        },
        {
            "id": "G40",
            "order": 40,
            "level": "A1",
            "unit": "U5",
            "block": "C",
            "family": "G6",
            "title_ar": "المضارع البسيط: السؤال",
            "title_en": "Present simple: yes/no questions",
            "book_ref": "",
            "rule_ar": "السؤال بـ Do أو Does ثم الفاعل ثم المصدر:\nDo you drink tea?\nو\nDoes she eat meat?\nوالجواب Yes,\nI do\nأو No,\nshe doesn't.",
            "forms": [
                {
                    "label": "Do",
                    "example": "Do you drink tea?"
                },
                {
                    "label": "Does",
                    "example": "Does she eat meat?"
                },
                {
                    "label": "جواب",
                    "example": "Yes, I do. / No, she doesn't."
                }
            ],
            "common_mistake_ar": "بعد Does يعود الفعل إلى المصدر\nالخطأ|\nDoes she eats meat?\nالصواب|\nDoes she eat meat?\n",
            "example": "Do you drink tea? / Does she eat meat?",
            "examples": [
                "Do you drink tea?",
                "Does she eat meat?",
                "Do they like fish?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ you drink tea?",
                    "options": [
                        "Do",
                        "Does",
                        "Are"
                    ],
                    "answer": 0,
                    "why": "you تأخذ Do."
                },
                {
                    "kind": "choice",
                    "q": "___ she eat meat?",
                    "options": [
                        "Does",
                        "Do",
                        "Is"
                    ],
                    "answer": 0,
                    "why": "she تأخذ Does."
                },
                {
                    "kind": "fix",
                    "wrong": "Does she eats meat?",
                    "accept": [
                        "Does she eat meat?"
                    ],
                    "why": "بعد Does المصدر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "like",
                        "Do",
                        "fish",
                        "they"
                    ],
                    "answer": "Do they like fish?",
                    "why": "Do ثم الفاعل ثم المصدر."
                },
                {
                    "kind": "answer",
                    "q": "Does she eat meat?",
                    "options": [
                        "Yes, she does.",
                        "Yes, she is.",
                        "Yes, she do.",
                        "Yes, does she."
                    ],
                    "answer": 0,
                    "why": "الجواب القصير يعيد does."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك إن كان يشرب الشاي.",
                    "options": [
                        "Do you drink tea?",
                        "Does you drink tea?",
                        "Do you drinks tea?",
                        "Are you drink tea?"
                    ],
                    "answer": 0,
                    "why": "Do ثم you ثم المصدر."
                }
            ],
            "words_used": [
                "drink",
                "tea",
                "eat",
                "meat",
                "like",
                "fish"
            ],
            "quiz_ids": []
        },
        {
            "id": "G41",
            "order": 41,
            "level": "A1",
            "unit": "U6",
            "block": "A",
            "family": "",
            "title_ar": "الصفة قبل الاسم وبعده",
            "title_en": "Adjectives before a noun and after be",
            "book_ref": "",
            "rule_ar": "الصفة تأتي قبل الاسم أو بعد be:\na red shirt\n، و\nThe shirt is red.\nولا تتغير مع الجمع.",
            "forms": [
                {
                    "label": "قبل الاسم",
                    "example": "a red shirt / a cheap bag"
                },
                {
                    "label": "بعد be",
                    "example": "The shirt is red. / The shoes are black."
                }
            ],
            "common_mistake_ar": "الصفة تجيء قبل الاسم في الإنجليزية\nالخطأ|\na shirt red\nالصواب|\na red shirt\n",
            "example": "I have a red shirt. / The shirt is cheap.",
            "examples": [
                "I have a red shirt.",
                "The shirt is cheap.",
                "The shoes are black."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I have a ___ shirt.",
                    "options": ["red", "shirt red", "redly", "reds"],
                    "answer": 0,
                    "why": "الصفة قبل الاسم."
                },
                {
                    "kind": "choice",
                    "q": "The shoes are ___.",
                    "options": [
                        "black",
                        "black's",
                        "blackly"
                    ],
                    "answer": 0,
                    "why": "الصفة بعد be."
                },
                {
                    "kind": "fix",
                    "wrong": "I have a shirt red.",
                    "accept": [
                        "I have a red shirt."
                    ],
                    "why": "الصفة قبل الاسم."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "cheap",
                        "The",
                        "is",
                        "shirt"
                    ],
                    "answer": "The shirt is cheap.",
                    "why": "الصفة بعد is."
                },
                {
                    "kind": "choice",
                    "q": "I want a ___ jacket.",
                    "options": [
                        "black",
                        "black's",
                        "blackly"
                    ],
                    "answer": 0,
                    "why": "الصفة قبل الاسم."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن لديك قميصًا أحمر.",
                    "options": [
                        "I have a red shirt.",
                        "I have a shirt red.",
                        "I have a reds shirt.",
                        "I have red a shirt."
                    ],
                    "answer": 0,
                    "why": "الصفة قبل الاسم."
                }
            ],
            "words_used": [
                "shirt",
                "shoe",
                "jacket",
                "bag",
                "red",
                "black",
                "cheap"
            ],
            "quiz_ids": []
        },
        {
            "id": "G42",
            "order": 42,
            "level": "A1",
            "unit": "U6",
            "block": "A",
            "family": "",
            "title_ar": "much و many و a lot of",
            "title_en": "much / many / a lot of",
            "book_ref": "",
            "rule_ar": "many مع المعدود، و much مع غير المعدود، و a lot of\nمع الاثنين:\nmany shoes\n، و\nmuch money\n، و\na lot of water.",
            "forms": [
                {
                    "label": "many",
                    "example": "many shoes / many shirts"
                },
                {
                    "label": "much",
                    "example": "much money / much water"
                },
                {
                    "label": "a lot of",
                    "example": "a lot of shoes / a lot of water"
                }
            ],
            "common_mistake_ar": "كلمة money غير معدودة، فتأخذ much لا many\nالخطأ|\nI don't have many money\nالصواب|\nmuch money\n",
            "example": "I don't have much money. / There are many shoes.",
            "examples": [
                "I don't have much money.",
                "There are many shoes.",
                "I have a lot of work."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I don't have ___ money.",
                    "options": ["much", "many", "a", "some"],
                    "answer": 0,
                    "why": "money غير معدود: much."
                },
                {
                    "kind": "choice",
                    "q": "There are ___ shoes.",
                    "options": [
                        "many",
                        "much",
                        "much of"
                    ],
                    "answer": 0,
                    "why": "shoes معدود: many."
                },
                {
                    "kind": "choice",
                    "q": "I have ___ work today.",
                    "options": [
                        "a lot of",
                        "many",
                        "much of"
                    ],
                    "answer": 0,
                    "why": "a lot of مع الاثنين."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't have many money.",
                    "accept": [
                        "I don't have much money."
                    ],
                    "why": "money غير معدود: much."
                },
                {
                    "kind": "choice",
                    "q": "How ___ is this shirt?",
                    "options": [
                        "much",
                        "many"
                    ],
                    "answer": 0,
                    "why": "السعر: how much."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لا تملك مالًا كثيرًا.",
                    "options": [
                        "I don't have much money.",
                        "I don't have many money.",
                        "I don't have much moneys.",
                        "I no have much money."
                    ],
                    "answer": 0,
                    "why": "much مع money."
                }
            ],
            "words_used": [
                "money",
                "shoe",
                "shirt",
                "work",
                "water",
                "much",
                "many",
                "a lot of"
            ],
            "quiz_ids": []
        },
        {
            "id": "G43",
            "order": 43,
            "level": "A1",
            "unit": "U6",
            "block": "H",
            "family": "",
            "title_ar": "المقارنة بـ than",
            "title_en": "Comparative adjectives",
            "book_ref": "",
            "rule_ar": "المقارنة بإضافة er للصفة القصيرة أو more للطويلة ثم than:\ncheaper than\n، و\nmore expensive than.",
            "forms": [
                {
                    "label": "-er + than",
                    "example": "cheap -> cheaper than / small -> smaller than"
                },
                {
                    "label": "more + than",
                    "example": "expensive -> more expensive than"
                }
            ],
            "common_mistake_ar": "الصفة القصيرة مثل cheap تأخذ er وحدها ولا تجمعها مع more\nالخطأ|\nmore cheaper\nالصواب|\ncheaper\n",
            "example": "This shirt is cheaper than that one. / The bag is more expensive than the shoes.",
            "examples": [
                "This shirt is cheaper than that one.",
                "The bag is more expensive than the shoes.",
                "This one is smaller than that."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "This shirt is ___ than that one.",
                    "options": ["cheaper", "more cheap", "cheapest", "most cheap"],
                    "answer": 0,
                    "why": "cheap القصيرة تأخذ er."
                },
                {
                    "kind": "choice",
                    "q": "The bag is ___ than the shoes.",
                    "options": [
                        "more expensive",
                        "expensiver",
                        "most expensive"
                    ],
                    "answer": 0,
                    "why": "expensive الطويلة تأخذ more."
                },
                {
                    "kind": "fix",
                    "wrong": "This shirt is more cheaper.",
                    "accept": [
                        "This shirt is cheaper."
                    ],
                    "why": "cheap تأخذ er وحدها."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "smaller",
                        "This",
                        "is",
                        "than",
                        "that"
                    ],
                    "answer": "This is smaller than that.",
                    "why": "الصفة ثم than."
                },
                {
                    "kind": "choice",
                    "q": "The shoes are ___ than the shirt.",
                    "options": [
                        "cheaper",
                        "more cheap",
                        "cheap"
                    ],
                    "answer": 0,
                    "why": "cheap تأخذ er."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن هذا القميص أرخص من ذاك.",
                    "options": [
                        "This shirt is cheaper than that one.",
                        "This shirt is more cheap than that one.",
                        "This shirt is cheaper that one.",
                        "This shirt is cheapest than that one."
                    ],
                    "answer": 0,
                    "why": "cheaper ثم than."
                }
            ],
            "words_used": [
                "shirt",
                "bag",
                "shoe",
                "cheap",
                "expensive",
                "small"
            ],
            "quiz_ids": []
        },
        {
            "id": "G44",
            "order": 44,
            "level": "A1",
            "unit": "U6",
            "block": "H",
            "family": "",
            "title_ar": "التفضيل بـ the",
            "title_en": "Superlative adjectives",
            "book_ref": "",
            "rule_ar": "التفضيل بإضافة est للصفة القصيرة أو most للطويلة مع the:\nthe cheapest\n، و\nthe most expensive.",
            "forms": [
                {
                    "label": "the -est",
                    "example": "the cheapest / the smallest"
                },
                {
                    "label": "the most",
                    "example": "the most expensive"
                }
            ],
            "common_mistake_ar": "الصفة القصيرة تأخذ est وحدها ولا تجمعها مع most\nالخطأ|\nthe most cheapest\nالصواب|\nthe cheapest\n",
            "example": "This is the cheapest shirt. / That is the most expensive bag.",
            "examples": [
                "This is the cheapest shirt.",
                "That is the most expensive bag.",
                "This is the smallest one."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "This is the ___ shirt.",
                    "options": [
                        "cheapest",
                        "cheaper",
                        "most cheap"
                    ],
                    "answer": 0,
                    "why": "cheap القصيرة تأخذ est."
                },
                {
                    "kind": "choice",
                    "q": "That is the ___ bag.",
                    "options": [
                        "most expensive",
                        "expensivest",
                        "more expensive"
                    ],
                    "answer": 0,
                    "why": "expensive الطويلة تأخذ most."
                },
                {
                    "kind": "fix",
                    "wrong": "This is the most cheapest shirt.",
                    "accept": [
                        "This is the cheapest shirt."
                    ],
                    "why": "cheap تأخذ est وحدها."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "the",
                        "is",
                        "This",
                        "smallest",
                        "one"
                    ],
                    "answer": "This is the smallest one.",
                    "why": "the ثم الصفة."
                },
                {
                    "kind": "choice",
                    "q": "These are the ___ shoes.",
                    "options": [
                        "cheapest",
                        "cheaper",
                        "most cheap"
                    ],
                    "answer": 0,
                    "why": "التفضيل: est."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن هذا أرخص قميص.",
                    "options": [
                        "This is the cheapest shirt.",
                        "This is the cheaper shirt.",
                        "This is cheapest shirt.",
                        "This is the most cheap shirt."
                    ],
                    "answer": 0,
                    "why": "the cheapest."
                }
            ],
            "words_used": [
                "shirt",
                "bag",
                "shoe",
                "cheap",
                "expensive",
                "small"
            ],
            "quiz_ids": []
        },
        {
            "id": "G45",
            "order": 45,
            "level": "A1",
            "unit": "U6",
            "block": "D",
            "family": "G7",
            "title_ar": "المضارع المستمر: المثبت",
            "title_en": "Present continuous: affirmative",
            "book_ref": "",
            "rule_ar": "المضارع المستمر لما يحدث الآن: am أو is أو are ثم الفعل + ing:\nI am looking for a shirt.",
            "forms": [
                {
                    "label": "am/is/are + ing",
                    "example": "I am looking. / She is trying on a jacket. / They are waiting."
                }
            ],
            "common_mistake_ar": "المضارع المستمر يحتاج am قبل الفعل\nالخطأ|\nI looking for a shirt\nالصواب|\nI am looking for a shirt\n",
            "example": "I am looking for a shirt. / She is trying on a jacket.",
            "examples": [
                "I am looking for a shirt.",
                "She is trying on a jacket.",
                "They are waiting."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ looking for a shirt.",
                    "options": [
                        "am",
                        "is",
                        "are"
                    ],
                    "answer": 0,
                    "why": "I تأخذ am."
                },
                {
                    "kind": "choice",
                    "q": "She ___ trying on a jacket.",
                    "options": [
                        "is",
                        "am",
                        "are"
                    ],
                    "answer": 0,
                    "why": "she تأخذ is."
                },
                {
                    "kind": "fix",
                    "wrong": "I looking for a shirt.",
                    "accept": [
                        "I am looking for a shirt."
                    ],
                    "why": "نحتاج am قبل الفعل + ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "waiting",
                        "They",
                        "are"
                    ],
                    "answer": "They are waiting.",
                    "why": "they تأخذ are."
                },
                {
                    "kind": "choice",
                    "q": "We ___ buying shoes.",
                    "options": [
                        "are",
                        "is",
                        "am"
                    ],
                    "answer": 0,
                    "why": "we تأخذ are."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تبحث عن قميص.",
                    "options": [
                        "I am looking for a shirt.",
                        "I looking for a shirt.",
                        "I am look for a shirt.",
                        "I are looking for a shirt."
                    ],
                    "answer": 0,
                    "why": "am ثم الفعل + ing."
                }
            ],
            "words_used": [
                "shirt",
                "jacket",
                "shoe",
                "look",
                "try on",
                "wait",
                "buy"
            ],
            "quiz_ids": []
        },
        {
            "id": "G46",
            "order": 46,
            "level": "A1",
            "unit": "U6",
            "block": "D",
            "family": "G7",
            "title_ar": "المضارع المستمر: المنفي",
            "title_en": "Present continuous: negative",
            "book_ref": "",
            "rule_ar": "النفي بإضافة not بعد am أو is أو are:\nI am not working today\n، و\nShe isn't buying anything.",
            "forms": [
                {
                    "label": "not",
                    "example": "I am not working today."
                },
                {
                    "label": "مختصر",
                    "example": "She isn't buying anything. / They aren't waiting."
                }
            ],
            "common_mistake_ar": "النفي في المضارع المستمر يكون بعد am\nالخطأ|\nI not working today\nالصواب|\nI am not working today\n",
            "example": "I am not working today. / She isn't buying anything.",
            "examples": [
                "I am not working today.",
                "She isn't buying anything.",
                "They aren't waiting."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ working today.",
                    "options": [
                        "am not",
                        "is not",
                        "are not",
                        "not"
                    ],
                    "answer": 0,
                    "why": "I am not."
                },
                {
                    "kind": "choice",
                    "q": "She ___ buying anything.",
                    "options": [
                        "isn't",
                        "aren't",
                        "amn't",
                        "not"
                    ],
                    "answer": 0,
                    "why": "she isn't."
                },
                {
                    "kind": "fix",
                    "wrong": "I not working today.",
                    "accept": [
                        "I am not working today."
                    ],
                    "why": "النفي بعد am."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "waiting",
                        "They",
                        "aren't"
                    ],
                    "answer": "They aren't waiting.",
                    "why": "they aren't."
                },
                {
                    "kind": "choice",
                    "q": "We ___ buying shoes today.",
                    "options": [
                        "aren't",
                        "isn't",
                        "am not"
                    ],
                    "answer": 0,
                    "why": "we aren't."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك لا تعمل اليوم.",
                    "options": [
                        "I am not working today.",
                        "I not working today.",
                        "I don't working today.",
                        "I am not work today."
                    ],
                    "answer": 0,
                    "why": "am not ثم الفعل + ing."
                }
            ],
            "words_used": [
                "work",
                "today",
                "buy",
                "wait",
                "anything"
            ],
            "quiz_ids": []
        }
    ],
    "phrases": [
        {
            "en": "Nice to meet you",
            "ar": "سعيد بلقائك",
            "when_ar": "أول مرة تقابل فيها شخصًا",
            "unit": "U1",
            "src": "book p92"
        },
        {
            "en": "How are you?",
            "ar": "كيف حالك؟",
            "when_ar": "تحية عادية، لا تحتاج جوابًا طويلًا",
            "unit": "U1",
            "src": "book p92"
        },
        {
            "en": "I'm fine, thanks. And you?",
            "ar": "أنا بخير، شكرًا. وأنت؟",
            "when_ar": "ردّ مهذب على كيف حالك",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "See you later",
            "ar": "أراك لاحقًا",
            "when_ar": "وداع شخص ستراه في اليوم نفسه",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "Have a nice day",
            "ar": "يومًا سعيدًا",
            "when_ar": "وداع زبون بعد خدمة في محل",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "Take care",
            "ar": "اعتني بنفسك",
            "when_ar": "وداع شخص مسافر أو مريض",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "Thank you for coming.",
            "ar": "شكرًا لحضورك.",
            "when_ar": "تشكر ضيفًا وصل إلى مناسبة",
            "unit": "U2",
            "src": "added"
        },
        {
            "en": "How do you know the family?",
            "ar": "كيف تعرف العائلة؟",
            "when_ar": "تسأل ضيفًا عن صلته بالعائلة",
            "unit": "U2",
            "src": "added"
        },
        {
            "en": "I can't find my keys.",
            "ar": "لا أجد مفاتيحي.",
            "when_ar": "تخبر أنك فقدت شيئًا",
            "unit": "U5",
            "src": "added"
        },
        {
            "en": "Have you seen my keys?",
            "ar": "هل رأيت مفاتيحي؟",
            "when_ar": "تسأل عن شيء ضاع منك",
            "unit": "U5",
            "src": "added"
        },
        {
            "en": "I have a headache.",
            "ar": "عندي صداع.",
            "when_ar": "تصف عارضًا للطبيب",
            "unit": "U7",
            "src": "added"
        },
        {
            "en": "Take this medicine twice a day.",
            "ar": "خذ هذا الدواء مرتين يوميًا.",
            "when_ar": "الطبيب يعطيك دواءً",
            "unit": "U7",
            "src": "added"
        },
        {
            "en": "Where did you go yesterday?",
            "ar": "أين ذهبت أمس؟",
            "when_ar": "تسأل عن مكان ذهب إليه شخص",
            "unit": "U9",
            "src": "added"
        },
        {
            "en": "Did you write back?",
            "ar": "هل رددت عليه بالكتابة؟",
            "when_ar": "تسأل هل أجاب أحد على رسالة",
            "unit": "U9",
            "src": "added"
        },
        {
            "en": "No problem",
            "ar": "لا مشكلة",
            "when_ar": "ردّ على شكر أو اعتذار",
            "src": "added"
        },
        {
            "en": "Never mind",
            "ar": "لا يهم / انسَ الأمر",
            "when_ar": "عندما تقول شيئًا خاطئًا أو يُعتذر لك",
            "src": "added"
        },
        {
            "en": "Of course",
            "ar": "بالطبع",
            "when_ar": "موافقة أو تأكيد",
            "src": "book p95"
        },
        {
            "en": "By the way",
            "ar": "بالمناسبة",
            "when_ar": "لتغيير الموضوع أو إضافة معلومة",
            "src": "added"
        },
        {
            "en": "I'm sorry, I don't understand",
            "ar": "آسف، لا أفهم",
            "when_ar": "عندما لا تفهم الكلام",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "Can you say that again, please?",
            "ar": "هل يمكنك أن تقولها مرة أخرى؟",
            "when_ar": "طلب تكرار مهذب",
            "unit": "U1",
            "src": "added"
        },
        {
            "en": "How much is it?",
            "ar": "كم ثمنه؟",
            "when_ar": "السؤال عن السعر",
            "unit": "U3",
            "src": "book p98"
        },
        {
            "en": "Can I have the bill, please?",
            "ar": "الفاتورة، من فضلك",
            "when_ar": "في نهاية الأكل في مطعم",
            "unit": "U4",
            "src": "added"
        },
        {
            "en": "Where is the bathroom?",
            "ar": "أين الحمّام؟",
            "when_ar": "في مطعم أو مكان عامّ",
            "unit": "U5",
            "src": "added"
        },
        {
            "en": "I'd like...",
            "ar": "أريد...",
            "when_ar": "طلب مهذب في مطعم أو محل",
            "unit": "U4",
            "src": "book p96"
        },
        {
            "en": "Do you have...?",
            "ar": "هل لديكم...؟",
            "when_ar": "سؤال عن توفّر شيء في محل",
            "unit": "U6",
            "src": "book p98"
        },
        {
            "en": "I'm looking for...",
            "ar": "أبحث عن...",
            "when_ar": "عندما تبحث عن شيء في محل",
            "unit": "U6",
            "src": "book p100"
        },
        {
            "en": "How do I get to...?",
            "ar": "كيف أصل إلى...؟",
            "when_ar": "السؤال عن الطريق",
            "unit": "U8",
            "src": "added"
        },
        {
            "en": "Is it far from here?",
            "ar": "هل هو بعيد عن هنا؟",
            "when_ar": "بعد معرفة الطريق",
            "unit": "U8",
            "src": "added"
        },
        {
            "en": "One moment, please",
            "ar": "لحظة، من فضلك",
            "when_ar": "تطلب وقتًا قصيرًا",
            "unit": "U3",
            "src": "added"
        },
        {
            "en": "Good luck",
            "ar": "حظًا سعيدًا",
            "when_ar": "قبل امتحان أو مقابلة",
            "unit": "U8",
            "src": "added"
        },
        {
            "en": "Congratulations",
            "ar": "تهانينا",
            "when_ar": "عند نجاح أو مناسبة سعيدة",
            "src": "added"
        },
        {
            "en": "I don't know",
            "ar": "لا أعرف",
            "when_ar": "عندما لا تملك المعلومة",
            "src": "book p97"
        },
        {
            "en": "That's a good idea",
            "ar": "فكرة جيدة",
            "when_ar": "عند الموافقة على اقتراح",
            "src": "added"
        },
        {
            "en": "Let's go",
            "ar": "هيا نذهب",
            "when_ar": "دعوة للتحرك",
            "src": "added"
        }
    ],
    "dialogues": [
        {
            "id": "D1",
            "title_ar": "أول مرة تقابل شخصًا",
            "title_en": "Meeting someone for the first time",
            "scene_ar": "في مؤتمر. تقف بجانب شخص لا تعرفه وتبدأ معه حديثًا.",
            "book_ref": "book p91 (معدّل)",
            "lines": [
                {
                    "who": "B",
                    "en": "Hello. Good morning. Are you here for the conference?",
                    "ar": "مرحبًا. صباح الخير. هل أنت هنا من أجل المؤتمر؟"
                },
                {
                    "who": "A",
                    "en": "Yes, I am. Excuse me, is this your first time here?",
                    "ar": "نعم. لو سمحت، هل هذه أول مرة لك هنا؟"
                },
                {
                    "who": "B",
                    "en": "Yes, it is. I'm from Italy. My name is Marco.",
                    "ar": "نعم، هي كذلك. أنا من إيطاليا. اسمي ماركو."
                },
                {
                    "who": "A",
                    "en": "Hi, Marco. Nice to meet you. What is your job?",
                    "ar": "أهلًا يا ماركو. سعيد بلقائك. ما وظيفتك؟"
                },
                {
                    "who": "B",
                    "en": "I'm an engineer. My job is with a company in Milan.",
                    "ar": "أنا مهندس. وظيفتي في شركة في ميلانو."
                },
                {
                    "who": "A",
                    "en": "That is interesting. And where do you live in Milan?",
                    "ar": "هذا مثير للاهتمام. وأين تسكن في ميلانو؟"
                },
                {
                    "who": "B",
                    "en": "I live near the station, and the city is beautiful.",
                    "ar": "أسكن قرب المحطة، والمدينة جميلة."
                },
                {
                    "who": "A",
                    "en": "I agree. Well, goodbye, and good luck on Thursday.",
                    "ar": "أوافقك. حسنًا، مع السلامة، وحظًا سعيدًا الخميس."
                },
                {
                    "who": "B",
                    "en": "Goodbye, and a good evening to you.",
                    "ar": "مع السلامة، ومساء الخير لك."
                }
            ],
            "note_ar": "الكتاب يقدّم نفس الموقف بصيغة «Are you English? I'm Italian?» مع علامات استفهام في غير موضعها. أعدنا كتابة الحوار بإنجليزية طبيعية ونفس المفردات."
        },
        {
            "id": "D2",
            "title_ar": "في المقهى",
            "title_en": "At the café",
            "scene_ar": "تدخل مقهى، تطلب مشروبًا وشيئًا تأكله، ثم تطلب الفاتورة.",
            "book_ref": "book p96, 110-112 (معدّل)",
            "lines": [
                {
                    "who": "B",
                    "en": "Good morning. What would you like?",
                    "ar": "صباح الخير. ماذا تريد؟"
                },
                {
                    "who": "A",
                    "en": "Good morning. A coffee, please.",
                    "ar": "صباح الخير. قهوة، من فضلك."
                },
                {
                    "who": "B",
                    "en": "Small or large?",
                    "ar": "صغيرة أم كبيرة؟"
                },
                {
                    "who": "A",
                    "en": "Large, please. And I'd like a piece of chocolate cake.",
                    "ar": "كبيرة، من فضلك. وأريد قطعة كيك شوكولاتة."
                },
                {
                    "who": "B",
                    "en": "Of course. Anything else?",
                    "ar": "بالطبع. أي شيء آخر؟"
                },
                {
                    "who": "A",
                    "en": "No, thank you. How much is it?",
                    "ar": "لا، شكرًا. كم ثمنه؟"
                },
                {
                    "who": "B",
                    "en": "Nine dollars thirty.",
                    "ar": "تسعة دولارات وثلاثون سنتًا."
                },
                {
                    "who": "A",
                    "en": "Here you are.",
                    "ar": "تفضل."
                },
                {
                    "who": "B",
                    "en": "Thank you. Here's your change.",
                    "ar": "شكرًا. هذا باقي نقودك."
                },
                {
                    "who": "A",
                    "en": "Thanks a lot. Have a nice day.",
                    "ar": "شكرًا جزيلًا. يومًا سعيدًا."
                }
            ],
            "note_ar": "من حوارات الكتاب في المطعم والمقهى. أزلنا الترجمة الحرفية واحتفظنا بالعبارات التي يستخدمها الناس فعلًا مثل What would you like و Anything else و Here you are."
        },
        {
            "id": "D3",
            "title_ar": "في محل ملابس",
            "title_en": "Shopping for clothes",
            "scene_ar": "تدخل محلًا تبحث فيه عن جاكيت، وتسأل عن المقاس واللون والسعر.",
            "book_ref": "book p100-101 (معدّل)",
            "lines": [
                {
                    "who": "A",
                    "en": "Morning. I need a jacket for the cold.",
                    "ar": "صباح الخير. أبحث عن جاكيت."
                },
                {
                    "who": "B",
                    "en": "What size do you wear?",
                    "ar": "ما مقاسك؟"
                },
                {
                    "who": "A",
                    "en": "Medium. Do you have it in black?",
                    "ar": "وسط. هل لديكم إياه بالأسود؟"
                },
                {
                    "who": "B",
                    "en": "Yes, we do. Here you are.",
                    "ar": "نعم، لدينا. تفضل."
                },
                {
                    "who": "A",
                    "en": "May I put it on?",
                    "ar": "هل يمكنني قياسه؟"
                },
                {
                    "who": "B",
                    "en": "Of course. The mirror is over there.",
                    "ar": "بالطبع. المرآة هناك."
                },
                {
                    "who": "A",
                    "en": "It fits well. How much is it?",
                    "ar": "مقاسه مناسب. كم ثمنه؟"
                },
                {
                    "who": "B",
                    "en": "Eighty dollars.",
                    "ar": "ثمانون دولارًا."
                },
                {
                    "who": "A",
                    "en": "Eighty is more than I planned. Is there a cheaper one?",
                    "ar": "هذا غالٍ قليلًا. هل لديكم واحد أرخص؟"
                },
                {
                    "who": "B",
                    "en": "Yes, this one is fifty dollars.",
                    "ar": "نعم، هذا بخمسين دولارًا."
                },
                {
                    "who": "A",
                    "en": "I'll take it. Can I pay by card?",
                    "ar": "سآخذه. هل يمكنني الدفع بالبطاقة؟"
                },
                {
                    "who": "B",
                    "en": "Yes, no problem.",
                    "ar": "نعم، لا مشكلة."
                }
            ,
                    {
                        "who": "A",
                        "en": "And do you have this t-shirt in white?",
                        "ar": "وهل عندكم هذا القميص القصير بالأبيض؟"
                    },
                    {
                        "who": "B",
                        "en": "White, yes. What colour do you want the trousers in?",
                        "ar": "الأبيض، نعم. بأي لون تريد البنطال؟"
                    },
                    {
                        "who": "A",
                        "en": "Grey, if you have it. And a dress for my sister, and a hat.",
                        "ar": "رمادي، إن كان عندكم. وفستان لأختي، وقبعة."
                    },
                    {
                        "who": "B",
                        "en": "The dresses are over there, and the hats are by the door.",
                        "ar": "الفساتين هناك، والقبعات عند الباب."
                    },
                    {
                        "who": "A",
                        "en": "Here is sixty. Keep the change.",
                        "ar": "هذه ستون. احتفظ بالباقي."
                    }],
            "note_ar": "الكتاب يستخدم I'm looking for a smart jacket و That's a bit expensive و Have you got a cheaper one. أبقينا عليها لأنها مفيدة، وحذفنا أسماء الألوان الكثيرة التي لا يحتاجها المبتدئ."
        },
        {
            "id": "D4",
            "title_ar": "السؤال عن الطريق",
            "title_en": "Asking for directions",
            "scene_ar": "في الشارع. تحتاج بنكًا ولا تعرف الطريق، فتسأل شخصًا لا تعرفه.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. Is there a bank near here?",
                    "ar": "عفوًا، هل يوجد بنك قريب من هنا؟"
                },
                {
                    "who": "B",
                    "en": "Yes. Go straight, then turn left at the traffic light.",
                    "ar": "نعم. امشِ مستقيمًا، ثم انعطف يسارًا عند إشارة المرور."
                },
                {
                    "who": "A",
                    "en": "Is it far?",
                    "ar": "هو بعيد؟"
                },
                {
                    "who": "B",
                    "en": "No, about five minutes on foot.",
                    "ar": "لا، خمس دقائق سيرًا تقريبًا."
                },
                {
                    "who": "A",
                    "en": "Thank you. Is it open now?",
                    "ar": "شكرًا. هل هو مفتوح الآن؟"
                },
                {
                    "who": "B",
                    "en": "Yes, it closes at five.",
                    "ar": "نعم، يُغلق في الخامسة."
                },
                {
                    "who": "A",
                    "en": "Great. Thanks a lot.",
                    "ar": "حسنًا. شكرًا جزيلًا."
                }
            ,
                    {
                        "who": "A",
                        "en": "And is there a train station near here?",
                        "ar": "وهل هناك محطة قطار قريبة من هنا؟"
                    },
                    {
                        "who": "B",
                        "en": "Yes, at the end of this street, on the right.",
                        "ar": "نعم، في نهاية هذا الشارع، على اليمين."
                    },
                    {
                        "who": "A",
                        "en": "Can I go by car?",
                        "ar": "هل أستطيع الذهاب بالسيارة؟"
                    },
                    {
                        "who": "B",
                        "en": "You can, but there is no car park there.",
                        "ar": "تستطيع، لكن لا موقف سيارات هناك."
                    }]
        },
        {
            "id": "D5",
            "title_ar": "عند الطبيب",
            "title_en": "At the doctor",
            "scene_ar": "لديك صداع والتهاب في الحلق منذ يومين.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Good morning. What's the problem?",
                    "ar": "صباح الخير. ما الذي يؤلمك؟"
                },
                {
                    "who": "A",
                    "en": "I have a headache and a sore throat.",
                    "ar": "عندي صداع والتهاب في الحلق."
                },
                {
                    "who": "B",
                    "en": "When did it start?",
                    "ar": "متى بدأ؟"
                },
                {
                    "who": "A",
                    "en": "Two days ago.",
                    "ar": "منذ يومين."
                },
                {
                    "who": "B",
                    "en": "Do you have a temperature?",
                    "ar": "هل لديك حرارة؟"
                },
                {
                    "who": "A",
                    "en": "Yes, thirty-eight.",
                    "ar": "نعم، ثمانية وثلاثون."
                },
                {
                    "who": "B",
                    "en": "Take this medicine twice a day and drink water.",
                    "ar": "خذ هذا الدواء مرتين في اليوم واشرب ماءً كثيرًا."
                }
            ,
                    {
                        "who": "A",
                        "en": "My head hurts, and my eyes are tired.",
                        "ar": "رأسي يؤلمني، وعيناي متعبتان."
                    },
                    {
                        "who": "B",
                        "en": "And your stomach? Does it hurt?",
                        "ar": "ومعدتك؟ هل تؤلمك؟"
                    },
                    {
                        "who": "A",
                        "en": "A little. And this tooth, here, is bad.",
                        "ar": "قليلًا. وهذا الضرس هنا سيئ."
                    },
                    {
                        "who": "B",
                        "en": "Let me see. Open, please. And your back, any pain there?",
                        "ar": "دعني أرى. افتح من فضلك. وظهرك، أي ألم هناك؟"
                    },
                    {
                        "who": "A",
                        "en": "Yes, in my back. And my right hand is always cold.",
                        "ar": "نعم، في ظهري. ويدي اليمنى باردة دائمًا."
                    },
                    {
                        "who": "B",
                        "en": "That is the fever. Take this and rest for two days.",
                        "ar": "هذه هي الحمى. خذ هذا واسترح يومين."
                    }]
        },
        {
            "id": "D6",
            "title_ar": "في الصيدلية",
            "title_en": "At the pharmacy",
            "scene_ar": "لديك كحة وتريد شيئًا لها.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Good evening. Do you have something for a cough?",
                    "ar": "مساء الخير. هل لديك شيء للكحة؟"
                },
                {
                    "who": "B",
                    "en": "Yes. This syrup is good.",
                    "ar": "نعم، هذا الشراب جيد."
                },
                {
                    "who": "A",
                    "en": "How often do I take it?",
                    "ar": "كم مرة آخذه؟"
                },
                {
                    "who": "B",
                    "en": "Three times a day after food.",
                    "ar": "ثلاث مرات في اليوم بعد الأكل."
                },
                {
                    "who": "A",
                    "en": "Is it safe for children?",
                    "ar": "هل هو آمن للأطفال؟"
                },
                {
                    "who": "B",
                    "en": "Yes, but half the dose.",
                    "ar": "نعم، لكن نصف الجرعة."
                },
                {
                    "who": "A",
                    "en": "OK. How much is it?",
                    "ar": "حسنًا. كم السعر؟"
                },
                {
                    "who": "B",
                    "en": "Twelve dollars.",
                    "ar": "اثنا عشر دولارًا."
                }
            ]
        },
        {
            "id": "D7",
            "title_ar": "تسجيل الوصول في المطار",
            "title_en": "Airport check-in",
            "scene_ar": "تسجّل حقيبتك وتحصل على بطاقة الصعود.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Good morning. Where can I check in?",
                    "ar": "صباح الخير. أين أسجّل؟"
                },
                {
                    "who": "B",
                    "en": "Counter twelve. May I see your passport?",
                    "ar": "النافذة الثانية عشرة. هل يمكنني رؤية جواز السفر؟"
                },
                {
                    "who": "A",
                    "en": "Here you are. I'd like a window seat, please.",
                    "ar": "تفضل. وأريد مقعدًا عند النافذة، من فضلك."
                },
                {
                    "who": "B",
                    "en": "Sure. How many bags?",
                    "ar": "حسنًا. كم حقيبة؟"
                },
                {
                    "who": "A",
                    "en": "One bag. Is it too heavy?",
                    "ar": "حقيبة واحدة. هل هي ثقيلة؟"
                },
                {
                    "who": "B",
                    "en": "No, it's fine. Here's your boarding pass.",
                    "ar": "لا، لا مشكلة. هذه بطاقة الصعود."
                },
                {
                    "who": "A",
                    "en": "What time does boarding start?",
                    "ar": "في أي ساعة يبدأ الصعود؟"
                },
                {
                    "who": "B",
                    "en": "At ten thirty, at gate six.",
                    "ar": "العاشرة والنصف، عند البوابة السادسة."
                }
            ,
                    {
                        "who": "A",
                        "en": "I travel a lot, so I know this airport.",
                        "ar": "أسافر كثيرًا، لذلك أعرف هذا المطار."
                    },
                    {
                        "who": "B",
                        "en": "Then you know where you arrive. Gate six, at the end.",
                        "ar": "إذن تعرف أين تصل. البوابة ستة، في النهاية."
                    }]
        },
        {
            "id": "D8",
            "title_ar": "الجوازات",
            "title_en": "Passport control",
            "scene_ar": "عند كشك الجوازات في المطار. يسألك الضابط عن سبب الزيارة ومدة الإقامة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Passport, please.",
                    "ar": "جواز السفر، من فضلك."
                },
                {
                    "who": "A",
                    "en": "Here you are.",
                    "ar": "تفضل."
                },
                {
                    "who": "B",
                    "en": "What's the purpose of your visit?",
                    "ar": "ما الغرض من زيارتك؟"
                },
                {
                    "who": "A",
                    "en": "I'm here on holiday for two weeks.",
                    "ar": "أنا هنا في إجازة لمدة أسبوعين."
                },
                {
                    "who": "B",
                    "en": "Where will you stay?",
                    "ar": "أين ستقيم؟"
                },
                {
                    "who": "A",
                    "en": "At a hotel in the city centre.",
                    "ar": "في فندق في وسط البلد."
                },
                {
                    "who": "B",
                    "en": "Thank you. Enjoy your stay.",
                    "ar": "شكرًا. إقامة سعيدة."
                }
            ]
        },
        {
            "id": "D9",
            "title_ar": "تسجيل الوصول في الفندق",
            "title_en": "Hotel check-in",
            "scene_ar": "في الاستقبال. لديك حجز لثلاث ليالٍ.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Good afternoon. I have a reservation for three nights.",
                    "ar": "مساء الخير. لديّ حجز لثلاث ليالٍ."
                },
                {
                    "who": "B",
                    "en": "Yes, a double room. May I have your passport?",
                    "ar": "نعم، غرفة مزدوجة. هل يمكنني رؤية جواز السفر؟"
                },
                {
                    "who": "A",
                    "en": "Here you are. Is breakfast included?",
                    "ar": "تفضل. هل الإفطار مشمول؟"
                },
                {
                    "who": "B",
                    "en": "Yes, from seven to ten.",
                    "ar": "نعم، من السابعة إلى العاشرة."
                },
                {
                    "who": "A",
                    "en": "What's the room number?",
                    "ar": "ما رقم الغرفة؟"
                },
                {
                    "who": "B",
                    "en": "Room 304, on the third floor. Here's your key.",
                    "ar": "الغرفة ٣٠٤، في الطابق الثالث. هذا هو المفتاح."
                },
                {
                    "who": "A",
                    "en": "Thank you. Is there a lift?",
                    "ar": "شكرًا. هل يوجد مصعد؟"
                },
                {
                    "who": "B",
                    "en": "Yes, behind you.",
                    "ar": "نعم، خلفك."
                }
            ]
        },
        {
            "id": "D10",
            "title_ar": "في البنك",
            "title_en": "At the bank",
            "scene_ar": "تريد فتح حساب، والموظف يطلب أوراقًا.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Good morning. I'd like to open an account.",
                    "ar": "صباح الخير. أريد فتح حساب."
                },
                {
                    "who": "B",
                    "en": "Are you a resident here?",
                    "ar": "هل أنت مقيم هنا؟"
                },
                {
                    "who": "A",
                    "en": "Yes, I live in Cairo.",
                    "ar": "نعم، أسكن في القاهرة."
                },
                {
                    "who": "B",
                    "en": "You need your passport and a bill with your address.",
                    "ar": "ستحتاج جواز السفر وإيصالًا يحمل عنوانك."
                },
                {
                    "who": "A",
                    "en": "I have my passport. The bill is at home.",
                    "ar": "جواز السفر معي. الإيصال في البيت."
                },
                {
                    "who": "B",
                    "en": "That's fine. Bring it tomorrow and we'll finish.",
                    "ar": "لا مشكلة. أحضره غدًا وننهِ الأمر."
                },
                {
                    "who": "A",
                    "en": "What time do you open?",
                    "ar": "في أي ساعة تفتحون؟"
                },
                {
                    "who": "B",
                    "en": "At nine.",
                    "ar": "الساعة تسعة."
                }
            ]
        },
        {
            "id": "D11",
            "title_ar": "تذكرة قطار",
            "title_en": "Buying a train ticket",
            "scene_ar": "في نافذة التذاكر. تريد الذهاب إلى الإسكندرية والعودة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Two tickets to Alexandria, please.",
                    "ar": "تذكرتين لإسكندرية لو سمحت."
                },
                {
                    "who": "B",
                    "en": "Single or return?",
                    "ar": "ذهاب فقط أم ذهاب وعودة؟"
                },
                {
                    "who": "A",
                    "en": "Return, coming back on Sunday.",
                    "ar": "ذهاب وعودة، والعودة يوم الأحد."
                },
                {
                    "who": "B",
                    "en": "First or second class?",
                    "ar": "الأولى أم الثانية؟"
                },
                {
                    "who": "A",
                    "en": "Second class, please. What time is the next train?",
                    "ar": "الدرجة الثانية، من فضلك. متى القطار التالي؟"
                },
                {
                    "who": "B",
                    "en": "At two fifteen, from platform four.",
                    "ar": "في الثانية والربع، من الرصيف الرابع."
                },
                {
                    "who": "A",
                    "en": "Thank you. How much is that?",
                    "ar": "شكرًا. كم الثمن؟"
                },
                {
                    "who": "B",
                    "en": "Eight dollars.",
                    "ar": "ثمانية دولارات."
                }
            ]
        },
        {
            "id": "D12",
            "title_ar": "تذكرة حافلة",
            "title_en": "Buying a bus ticket",
            "scene_ar": "تركب حافلة إلى الجامعة، وتسأل السائق عن الطريق والأجرة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Does this bus go to the university?",
                    "ar": "هل تذهب هذه الحافلة إلى الجامعة؟"
                },
                {
                    "who": "B",
                    "en": "Yes, but you have to change at the square.",
                    "ar": "نعم، لكن يجب أن تغيّر في الميدان."
                },
                {
                    "who": "A",
                    "en": "How much is the ticket?",
                    "ar": "كم سعر التذكرة؟"
                },
                {
                    "who": "B",
                    "en": "One dollar. Pay the driver.",
                    "ar": "دولار واحد. ادفع للسائق."
                },
                {
                    "who": "A",
                    "en": "How long does it take?",
                    "ar": "كم يستغرق الوقت؟"
                },
                {
                    "who": "B",
                    "en": "About forty minutes.",
                    "ar": "أربعين دقيقة تقريبًا."
                },
                {
                    "who": "A",
                    "en": "Thank you. Where should I get off?",
                    "ar": "شكرًا. أين أنزل؟"
                },
                {
                    "who": "B",
                    "en": "The stop after the bridge.",
                    "ar": "المحطة التي بعد الجسر."
                }
            ]
        },
        {
            "id": "D13",
            "title_ar": "في السوق",
            "title_en": "At the market",
            "scene_ar": "تشتري طماطم وخيارًا وتسأل عن السعر.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "How much are the tomatoes?",
                    "ar": "كم سعر الطماطم؟"
                },
                {
                    "who": "B",
                    "en": "Three dollars a kilo.",
                    "ar": "ثلاثة دولارات للكيلو."
                },
                {
                    "who": "A",
                    "en": "That's expensive. And the cucumbers?",
                    "ar": "هذا غالٍ. والخيار؟"
                },
                {
                    "who": "B",
                    "en": "Two dollars a kilo. They are fresh today.",
                    "ar": "دولاران للكيلو. إنه طازج اليوم."
                },
                {
                    "who": "A",
                    "en": "I'll take a kilo of tomatoes and half a kilo of cucumbers.",
                    "ar": "سآخذ كيلو من الطماطم ونصف كيلو من الخيار."
                },
                {
                    "who": "B",
                    "en": "Anything else? The oranges are very sweet.",
                    "ar": "شيء آخر؟ البرتقال حلو جدًّا."
                },
                {
                    "who": "A",
                    "en": "No, that's all. How much in total?",
                    "ar": "لا، هذا يكفي. كم المجموع؟"
                },
                {
                    "who": "B",
                    "en": "Four dollars.",
                    "ar": "أربعة دولارات."
                }
            ]
        },
        {
            "id": "D14",
            "title_ar": "الطلب في مطعم",
            "title_en": "Ordering in a restaurant",
            "scene_ar": "في مطعم. النادل جاهز لتلقي الطلب.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Are you ready to order?",
                    "ar": "هل أنت مستعد للطلب؟"
                },
                {
                    "who": "A",
                    "en": "Yes. I'd like the grilled chicken, please.",
                    "ar": "نعم. أريد الدجاج المشوي، من فضلك."
                },
                {
                    "who": "B",
                    "en": "With rice or chips?",
                    "ar": "مع الأرز أم البطاطس؟"
                },
                {
                    "who": "A",
                    "en": "Rice, please. And a glass of water.",
                    "ar": "الأرز، من فضلك. وكوب ماء."
                },
                {
                    "who": "B",
                    "en": "Anything to start?",
                    "ar": "شيء قبل ذلك؟"
                },
                {
                    "who": "A",
                    "en": "A green salad, please.",
                    "ar": "سلطة خضراء، من فضلك."
                },
                {
                    "who": "B",
                    "en": "Good choice. I'll bring the bread now.",
                    "ar": "اختيار جيد. سأحضر الخبز الآن."
                }
            ,
                    {
                        "who": "B",
                        "en": "And something to drink?",
                        "ar": "وماذا للشرب؟"
                    },
                    {
                        "who": "A",
                        "en": "Orange juice, please, and an apple for the child.",
                        "ar": "عصير برتقال من فضلك، وتفاحة للطفل."
                    },
                    {
                        "who": "B",
                        "en": "The child is hungry, then.",
                        "ar": "إذن الطفل جائع."
                    },
                    {
                        "who": "A",
                        "en": "Very. He wants an egg as well, and some cheese.",
                        "ar": "جدًا. يريد بيضة أيضًا، وبعض الجبن."
                    },
                    {
                        "who": "B",
                        "en": "We have no meat today, but the soup is good.",
                        "ar": "ليس عندنا لحم اليوم، لكن الحساء جيد."
                    },
                    {
                        "who": "A",
                        "en": "Then the soup for me, and the egg for him.",
                        "ar": "إذن الحساء لي، والبيضة له."
                    },
                    {
                        "who": "B",
                        "en": "The soup is delicious. You will want it again.",
                        "ar": "الحساء لذيذ. ستطلبه مرة أخرى."
                    },
                    {
                        "who": "A",
                        "en": "We will see. And the bill, when you have a minute.",
                        "ar": "سنرى. والفاتورة، حين تجد دقيقة."
                    }]
        },
        {
            "id": "D15",
            "title_ar": "في محل الهاتف",
            "title_en": "At the phone shop",
            "scene_ar": "توقف هاتفك عن الشحن، فدخلت المحل الذي اشتريته منه.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "My phone stopped charging yesterday.",
                    "ar": "توقف هاتفي عن الشحن منذ أمس."
                },
                {
                    "who": "B",
                    "en": "Let me see it. Is it still under warranty?",
                    "ar": "أرنيه. هل ما زال في الضمان؟"
                },
                {
                    "who": "A",
                    "en": "Yes, I bought it here in March.",
                    "ar": "نعم، اشتريته من هنا في مارس."
                },
                {
                    "who": "B",
                    "en": "I'll check the battery. It will take an hour.",
                    "ar": "سأفحص البطارية. سيستغرق ساعة."
                },
                {
                    "who": "A",
                    "en": "Can I wait here?",
                    "ar": "أستنى هنا؟"
                },
                {
                    "who": "B",
                    "en": "Yes, or come back at four.",
                    "ar": "نعم، أو أعود في الرابعة."
                },
                {
                    "who": "A",
                    "en": "I'll come back at four. Thank you.",
                    "ar": "هرجع الساعة أربعة. شكرًا."
                }
            ]
        },
        {
            "id": "D16",
            "title_ar": "الجار الجديد",
            "title_en": "Meeting a neighbour",
            "scene_ar": "عند باب العمارة. جارك يسلّم عليك أول مرة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Hello. Are you the new neighbour?",
                    "ar": "أهلًا. هل أنت الجار الجديد؟"
                },
                {
                    "who": "A",
                    "en": "Yes, I moved in on Saturday.",
                    "ar": "نعم، سكنت يوم السبت."
                },
                {
                    "who": "B",
                    "en": "Welcome. I'm Samir, from the flat next door.",
                    "ar": "أهلًا بك. أنا سمير، من الشقة المجاورة."
                },
                {
                    "who": "A",
                    "en": "Nice to meet you.",
                    "ar": "فرصة سعيدة."
                },
                {
                    "who": "B",
                    "en": "If you need anything, just knock.",
                    "ar": "إذا احتجت أي شيء، اطرق بابي فقط."
                },
                {
                    "who": "A",
                    "en": "Thank you. Do you know where I can buy bread?",
                    "ar": "شكرًا. من أين أشتري الخبز؟"
                },
                {
                    "who": "B",
                    "en": "The bakery at the corner, it opens at six.",
                    "ar": "المخبز عند الناصية يفتح في السادسة."
                }
            ]
        },
        {
            "id": "D17",
            "title_ar": "طلب مساعدة من زميل",
            "title_en": "Asking a colleague for help at work",
            "scene_ar": "في المكتب. الملف لا يفتح معك وتطلب مساعدة زميل.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Do you have a minute?",
                    "ar": "هل لديك دقيقة؟"
                },
                {
                    "who": "B",
                    "en": "Sure. What's up?",
                    "ar": "بالتأكيد. ما الأمر؟"
                },
                {
                    "who": "A",
                    "en": "I can't open this file. The password doesn't work.",
                    "ar": "هذا الملف لا يفتح عندي. كلمة المرور لا تعمل."
                },
                {
                    "who": "B",
                    "en": "Let me try. Ah, it's the old password.",
                    "ar": "دعني أجرّب. آه، هذه كلمة المرور القديمة."
                },
                {
                    "who": "A",
                    "en": "Can you send it to me again?",
                    "ar": "هل ترسله إليّ مرة أخرى؟"
                },
                {
                    "who": "B",
                    "en": "Yes, I'll send it now.",
                    "ar": "نعم، سأرسله الآن."
                },
                {
                    "who": "A",
                    "en": "Thanks. That saves me an hour.",
                    "ar": "شكرًا. بهذا وفّرت عليّ ساعة."
                }
            ]
        },
        {
            "id": "D18",
            "title_ar": "مقابلة عمل",
            "title_en": "A job interview",
            "scene_ar": "في فندق. تتحدث عن عملك السابق ولماذا تريد الوظيفة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Good morning. Please sit down.",
                    "ar": "صباح الخير. تفضل بالجلوس."
                },
                {
                    "who": "A",
                    "en": "Thank you.",
                    "ar": "شكرًا."
                },
                {
                    "who": "B",
                    "en": "Tell me about your last job.",
                    "ar": "حدثني عن عملك السابق."
                },
                {
                    "who": "A",
                    "en": "I worked in a hotel for three years. I was at reception.",
                    "ar": "عملت في فندق ثلاث سنوات. كنت في الاستقبال."
                },
                {
                    "who": "B",
                    "en": "Why do you want to work here?",
                    "ar": "لماذا تريد العمل هنا؟"
                },
                {
                    "who": "A",
                    "en": "I like working with people, and I want to learn more.",
                    "ar": "أحب العمل مع الناس، وأريد أن أتعلم أكثر."
                },
                {
                    "who": "B",
                    "en": "Do you speak any other languages?",
                    "ar": "هل تتكلم لغات أخرى؟"
                },
                {
                    "who": "A",
                    "en": "A little French.",
                    "ar": "الفرنسية قليلًا."
                }
            ]
        },
        {
            "id": "D19",
            "title_ar": "في صالة الرياضة",
            "title_en": "At the gym",
            "scene_ar": "تسأل عن سعر الشهر وعن المدرب.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. How much is a month here?",
                    "ar": "لو سمحت. كم يبلغ سعر الشهر هنا؟"
                },
                {
                    "who": "B",
                    "en": "Fifty dollars, and there is a student price.",
                    "ar": "خمسون دولارًا، وهناك سعر للطلبة."
                },
                {
                    "who": "A",
                    "en": "What's the student price?",
                    "ar": "وكم سعر الطلاب؟"
                },
                {
                    "who": "B",
                    "en": "Thirty dollars. Do you need a trainer?",
                    "ar": "ثلاثون دولارًا. هل تحتاج مدربًا؟"
                },
                {
                    "who": "A",
                    "en": "Not for now. What time do you open?",
                    "ar": "ليس الآن. متى تفتحون؟"
                },
                {
                    "who": "B",
                    "en": "At six in the morning.",
                    "ar": "السادسة صباحًا."
                }
            ,
                    {
                        "who": "A",
                        "en": "I'll pay for a week first.",
                        "ar": "سأدفع لأسبوع أولًا."
                    },
                    {
                        "who": "B",
                        "en": "A week is fifteen dollars. You pay the money at the desk.",
                        "ar": "الأسبوع خمسة عشر دولارًا. تدفع المال في المكتب."
                    },
                    {
                        "who": "A",
                        "en": "Good. If I like it, I'll come every day for a year.",
                        "ar": "جيد. إن أعجبني، سآتي كل يوم لسنة."
                    }]
        },
        {
            "id": "D20",
            "title_ar": "السؤال عن الوقت",
            "title_en": "Asking a stranger the time",
            "scene_ar": "في المحطة. لا تحمل هاتفًا وتسأل شخصًا عن الوقت.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me, what time is it?",
                    "ar": "لو سمحت، كم الساعة؟"
                },
                {
                    "who": "B",
                    "en": "It's ten past four.",
                    "ar": "أربعة وعشر."
                },
                {
                    "who": "A",
                    "en": "Thank you. Do you know when the next bus comes?",
                    "ar": "شكرًا. هل تعرف متى تأتي الحافلة القادمة؟"
                },
                {
                    "who": "B",
                    "en": "In about ten minutes.",
                    "ar": "بعد عشر دقائق تقريبًا."
                },
                {
                    "who": "A",
                    "en": "Thanks a lot.",
                    "ar": "شكرًا جزيلًا."
                }
            ]
        },
        {
            "id": "D21",
            "title_ar": "حجز موعد بالهاتف",
            "title_en": "Making an appointment on the phone",
            "scene_ar": "تتصل بعيادة لحجز موعد.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Clinic. Good morning.",
                    "ar": "العيادة. صباح الخير."
                },
                {
                    "who": "A",
                    "en": "Good morning. I'd like an appointment with Dr. Adel.",
                    "ar": "صباح الخير. أريد موعدًا عند الطبيب عادل."
                },
                {
                    "who": "B",
                    "en": "When would you like to come?",
                    "ar": "متى تحب أن تأتي؟"
                },
                {
                    "who": "A",
                    "en": "Tomorrow afternoon, if possible.",
                    "ar": "غدًا بعد الظهر، إن أمكن."
                },
                {
                    "who": "B",
                    "en": "He has three o'clock or five thirty.",
                    "ar": "لديه الساعة الثالثة أو الخامسة والنصف."
                },
                {
                    "who": "A",
                    "en": "Three o'clock is fine.",
                    "ar": "الثالثة مناسبة."
                },
                {
                    "who": "B",
                    "en": "Your phone number, please.",
                    "ar": "رقم تليفونك لو سمحت."
                },
                {
                    "who": "A",
                    "en": "0101 234 5678.",
                    "ar": "0101 234 5678."
                }
            ]
        },
        {
            "id": "D22",
            "title_ar": "الإبلاغ عن حقيبة مفقودة",
            "title_en": "Reporting a lost bag",
            "scene_ar": "في مكتب المفقودات في المحطة. ضاعت الحقيبة في القطار.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. I lost my bag on the train.",
                    "ar": "لو سمحت. فقدت حقيبتي في القطار."
                },
                {
                    "who": "B",
                    "en": "What does it look like?",
                    "ar": "كيف تبدو؟"
                },
                {
                    "who": "A",
                    "en": "A small black bag, with my passport inside.",
                    "ar": "حقيبة سوداء صغيرة، وفيها جواز السفر."
                },
                {
                    "who": "B",
                    "en": "Where were you sitting?",
                    "ar": "أين كنت جالسًا؟"
                },
                {
                    "who": "A",
                    "en": "In the second carriage, near the window.",
                    "ar": "في العربة الثانية، عند النافذة."
                },
                {
                    "who": "B",
                    "en": "We'll call you if we find it. Your number?",
                    "ar": "سنكلمك إن وجدناها. ما رقمك؟"
                },
                {
                    "who": "A",
                    "en": "0122 987 6543. Thank you.",
                    "ar": "0122 987 6543. شكرًا."
                }
            ]
        },
        {
            "id": "D23",
            "title_ar": "الكلام مع صاحب الشقة",
            "title_en": "Talking to a landlord about renting a flat",
            "scene_ar": "تتحدث مع صاحب الشقة التي تريد استئجارها.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "I saw the flat on the internet. Is it still free?",
                    "ar": "رأيت الشقة على الإنترنت. هل ما زالت متاحة؟"
                },
                {
                    "who": "B",
                    "en": "Yes, it's free from next month.",
                    "ar": "نعم، متاحة من الشهر القادم."
                },
                {
                    "who": "A",
                    "en": "How much is the rent?",
                    "ar": "كم الإيجار؟"
                },
                {
                    "who": "B",
                    "en": "Five hundred a month, plus the bills.",
                    "ar": "خمس مئة في الشهر، والفواتير عليك."
                },
                {
                    "who": "A",
                    "en": "Is it furnished?",
                    "ar": "هي مفروشة؟"
                },
                {
                    "who": "B",
                    "en": "Yes, and there's a washing machine.",
                    "ar": "نعم، وفيها غسالة."
                },
                {
                    "who": "A",
                    "en": "Can I see it tomorrow?",
                    "ar": "هل يمكنني رؤيتها غدًا؟"
                },
                {
                    "who": "B",
                    "en": "Yes, at eleven.",
                    "ar": "نعم، في الحادية عشرة."
                }
            ]
        },
        {
            "id": "D24",
            "title_ar": "في مكتب البريد",
            "title_en": "At the post office",
            "scene_ar": "تريد إرسال طرد إلى إنجلترا.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "I want to send this parcel to London.",
                    "ar": "أريد إرسال هذا الطرد إلى لندن."
                },
                {
                    "who": "B",
                    "en": "By air or by sea?",
                    "ar": "بالطائرة أم بالسفينة؟"
                },
                {
                    "who": "A",
                    "en": "By air, please. How long does it take?",
                    "ar": "بالطائرة، من فضلك. كم يستغرق الوقت؟"
                },
                {
                    "who": "B",
                    "en": "About a week. Do you want insurance?",
                    "ar": "أسبوعًا تقريبًا. هل تريد تأمينًا؟"
                },
                {
                    "who": "A",
                    "en": "No, it's not expensive. How much is it?",
                    "ar": "لا، إنه ليس غاليًا. كم الثمن؟"
                },
                {
                    "who": "B",
                    "en": "Forty dollars.",
                    "ar": "أربعون دولارًا."
                }
            ]
        },
        {
            "id": "D25",
            "title_ar": "عند الحلاق",
            "title_en": "At the barber",
            "scene_ar": "تشرح له كيف تحب أن يُقص شعرك.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "How would you like it?",
                    "ar": "كيف تريده؟"
                },
                {
                    "who": "A",
                    "en": "Short on the sides, please. Not too short on top.",
                    "ar": "قصيرًا من الجانبين، من فضلك. وليس قصيرًا جدًّا من الأعلى."
                },
                {
                    "who": "B",
                    "en": "Shall I trim your beard?",
                    "ar": "أهذّب اللحية؟"
                },
                {
                    "who": "A",
                    "en": "Yes, please. Just a little.",
                    "ar": "نعم، من فضلك. قليلًا فقط."
                },
                {
                    "who": "B",
                    "en": "Anything for the hair?",
                    "ar": "شيء للشعر؟"
                },
                {
                    "who": "A",
                    "en": "No, thank you.",
                    "ar": "لا، شكرًا."
                }
            ]
        },
        {
            "id": "D26",
            "title_ar": "طلب مساعدة في حمل حقيبة",
            "title_en": "Asking someone to help carry a bag",
            "scene_ar": "في مدخل العمارة. الحقيبة ثقيلة وتطلب من أحدهم أن يساعدك.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. Could you help me with this bag?",
                    "ar": "عفوًا. هل يمكنك مساعدتي في هذه الحقيبة؟"
                },
                {
                    "who": "B",
                    "en": "Of course. Where are you going?",
                    "ar": "بالتأكيد. إلى أين أنت ذاهب؟"
                },
                {
                    "who": "A",
                    "en": "To the second floor. It's very heavy.",
                    "ar": "الطابق الثاني. إنها ثقيلة جدًّا."
                },
                {
                    "who": "B",
                    "en": "I'll take it. Is it books?",
                    "ar": "هشيلها أنا. كتب؟"
                },
                {
                    "who": "A",
                    "en": "Yes, all of them.",
                    "ar": "نعم، كلها كُتُب."
                },
                {
                    "who": "B",
                    "en": "Here we are. Is this your door?",
                    "ar": "وصلنا. هل هذا بابك؟"
                },
                {
                    "who": "A",
                    "en": "Yes. Thank you so much.",
                    "ar": "نعم. شكرًا جزيلًا."
                }
            ]
        },
        {
            "id": "D27",
            "title_ar": "حديث عن الطقس",
            "title_en": "Small talk about the weather",
            "scene_ar": "في الشارع. تتحدث مع شخص تعرفه عن الحر والمطر.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "It's very hot today.",
                    "ar": "الحر شديد اليوم."
                },
                {
                    "who": "A",
                    "en": "Yes, much hotter than yesterday.",
                    "ar": "نعم، أشد من أمس بكثير."
                },
                {
                    "who": "B",
                    "en": "Did you hear the news? Rain tomorrow.",
                    "ar": "هل سمعت الأخبار؟ غدًا مطر."
                },
                {
                    "who": "A",
                    "en": "Really? That's good for the plants.",
                    "ar": "حقًّا؟ هذا جيد للزرع."
                },
                {
                    "who": "B",
                    "en": "I hope it's not too heavy.",
                    "ar": "يا رب ما يكونش شديد."
                },
                {
                    "who": "A",
                    "en": "Me too. Have a nice day.",
                    "ar": "وأنا أيضًا. يومًا سعيدًا."
                }
            ]
        },
        {
            "id": "D28",
            "title_ar": "دعوة صديقك للخروج",
            "title_en": "Inviting a friend out",
            "scene_ar": "تتصل بصديقك لتدعوه إلى عشاء في مطعم جديد.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Are you free on Friday?",
                    "ar": "هل أنت متاح يوم الجمعة؟"
                },
                {
                    "who": "B",
                    "en": "I think so. Why?",
                    "ar": "أظن ذلك. لماذا؟"
                },
                {
                    "who": "A",
                    "en": "I want to try the new restaurant near the river.",
                    "ar": "أريد تجربة المطعم الجديد قرب النيل."
                },
                {
                    "who": "B",
                    "en": "That sounds good. What time?",
                    "ar": "يبدو جيدًا. في أي ساعة؟"
                },
                {
                    "who": "A",
                    "en": "Seven, if that's OK.",
                    "ar": "السابعة، إن كانت مناسبة."
                },
                {
                    "who": "B",
                    "en": "Seven is perfect. Shall I ask my friend too?",
                    "ar": "السابعة مناسبة جدًّا. هل أسأل منى أيضًا؟"
                },
                {
                    "who": "A",
                    "en": "Yes, do that.",
                    "ar": "نعم، افعل ذلك."
                }
            ]
        },
        {
            "id": "D29",
            "title_ar": "الاعتذار عن التأخير",
            "title_en": "Apologising for being late",
            "scene_ar": "وصلت متأخرًا على صديقك في المقهى، وتعتذر.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Sorry I'm late. The traffic was terrible.",
                    "ar": "آسف على التأخير. الزحمة كانت صعبة."
                },
                {
                    "who": "B",
                    "en": "Don't worry. I just arrived.",
                    "ar": "لا تقلق. أنا وصلت للتو."
                },
                {
                    "who": "A",
                    "en": "Have you been waiting long?",
                    "ar": "هل انتظرت طويلًا؟"
                },
                {
                    "who": "B",
                    "en": "Ten minutes. I ordered a coffee.",
                    "ar": "عشر دقائق. طلبت قهوة."
                },
                {
                    "who": "A",
                    "en": "Let me order and then we can start.",
                    "ar": "دعني أطلب ثم نبدأ."
                },
                {
                    "who": "B",
                    "en": "No problem at all.",
                    "ar": "لا توجد أي مشكلة."
                }
            ]
        },
        {
            "id": "D30",
            "title_ar": "مكتب الكلية",
            "title_en": "At the school or university office",
            "scene_ar": "في مكتب الكلية. تريد التسجيل في دورة إنجليزي.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Good morning. I'd like to register for the English course.",
                    "ar": "صباح الخير. أريد التسجيل في دورة الإنجليزية."
                },
                {
                    "who": "B",
                    "en": "Which level?",
                    "ar": "أي مستوى؟"
                },
                {
                    "who": "A",
                    "en": "I'm not sure. Maybe A2.",
                    "ar": "لست متأكدًا. ربما المستوى الثاني."
                },
                {
                    "who": "B",
                    "en": "You can take a short test on Sunday.",
                    "ar": "يمكنك أداء اختبار قصير يوم الأحد."
                },
                {
                    "who": "A",
                    "en": "What time?",
                    "ar": "كم الساعة؟"
                },
                {
                    "who": "B",
                    "en": "At ten, in room twelve. Bring your ID.",
                    "ar": "في العاشرة، في الغرفة الثانية عشرة. أحضر بطاقتك معك."
                },
                {
                    "who": "A",
                    "en": "Thank you.",
                    "ar": "شكرًا."
                }
            ,
                    {
                        "who": "B",
                        "en": "Who is your teacher this year?",
                        "ar": "من مدرسك هذا العام؟"
                    },
                    {
                        "who": "A",
                        "en": "Miss Hana. She is a good teacher, and we learn fast.",
                        "ar": "الآنسة هناء. هي مدرسة جيدة، ونتعلم بسرعة."
                    },
                    {
                        "who": "B",
                        "en": "Do you have a pen? The form is paper only.",
                        "ar": "هل معك قلم؟ الاستمارة ورقية فقط."
                    },
                    {
                        "who": "A",
                        "en": "Yes. I wrote my name last night, but not the date.",
                        "ar": "نعم. كتبت اسمي ليل أمس، لكن ليس التاريخ."
                    },
                    {
                        "who": "B",
                        "en": "Then write it now. The course starts next month.",
                        "ar": "اكتبه الآن إذن. الدورة تبدأ الشهر القادم."
                    },
                    {
                        "who": "A",
                        "en": "At the moment I work in the morning, so I need an evening class.",
                        "ar": "حاليًا أعمل صباحًا، فأحتاج صفًا مسائيًا."
                    }]
        },
        {
            "id": "D31",
            "title_ar": "التهنئة في حفل زفاف",
            "title_en": "Greeting people at a wedding",
            "scene_ar": "في حفل زفاف. تسلّم على أهل العروس.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Congratulations! This is a lovely wedding.",
                    "ar": "تهانينا! الحفل جميل جدًّا."
                },
                {
                    "who": "B",
                    "en": "Thank you for coming. How do you know the family?",
                    "ar": "شكرًا لحضورك. كيف تعرف العائلة؟"
                },
                {
                    "who": "A",
                    "en": "I work with the bride.",
                    "ar": "بشتغل مع العروسة."
                },
                {
                    "who": "B",
                    "en": "Then you must try the food. It's excellent.",
                    "ar": "إذًا يجب أن تجرب الطعام. إنه رائع."
                },
                {
                    "who": "A",
                    "en": "I will. Where are they taking photos?",
                    "ar": "سأجربه. أين يلتقطون الصور؟"
                },
                {
                    "who": "B",
                    "en": "In the garden, on the left.",
                    "ar": "في الجنينة، على الشمال."
                }
            ,
                    {
                        "who": "A",
                        "en": "Are your parents here too?",
                        "ar": "هل والداك هنا أيضًا؟"
                    },
                    {
                        "who": "B",
                        "en": "Yes, and my grandfather and grandmother, by the door.",
                        "ar": "نعم، وجدي وجدتي، عند الباب."
                    },
                    {
                        "who": "A",
                        "en": "Is that your wife in the blue dress?",
                        "ar": "هل تلك زوجتك في الفستان الأزرق؟"
                    },
                    {
                        "who": "B",
                        "en": "No, that's my sister. My husband is over there, with the camera.",
                        "ar": "لا، تلك أختي. زوجي هناك، مع الكاميرا."
                    },
                    {
                        "who": "A",
                        "en": "You have a big family. Do you have siblings too?",
                        "ar": "لديك عائلة كبيرة. هل لديك أشقاء أيضًا؟"
                    },
                    {
                        "who": "B",
                        "en": "Two brothers. And my daughter is the little girl dancing.",
                        "ar": "أخوان. وابنتي هي الطفلة الصغيرة التي ترقص."
                    }]
        },
        {
            "id": "D32",
            "title_ar": "عند الكاشير في السوبر ماركت",
            "title_en": "At the supermarket checkout",
            "scene_ar": "عند الكاشير. تدفع وتطلب الفاتورة.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Do you need a bag?",
                    "ar": "هل تحتاج كيسًا؟"
                },
                {
                    "who": "A",
                    "en": "Yes, please. Two.",
                    "ar": "نعم، من فضلك. اثنان."
                },
                {
                    "who": "B",
                    "en": "Cash or card?",
                    "ar": "نقدًا أم بطاقة؟"
                },
                {
                    "who": "A",
                    "en": "Card. Can I have the receipt?",
                    "ar": "بطاقة. هل يمكنني الحصول على الفاتورة؟"
                },
                {
                    "who": "B",
                    "en": "Of course. Here you are.",
                    "ar": "بالتأكيد. تفضل."
                },
                {
                    "who": "A",
                    "en": "Thank you. Have a good evening.",
                    "ar": "شكرًا. تصبح على خير."
                }
            ]
        },
        {
            "id": "D33",
            "title_ar": "في سيارة الأجرة",
            "title_en": "Taking a taxi",
            "scene_ar": "في سيارة أجرة متجهة إلى المطار، وتسأل عن الوقت والسعر.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "To the airport, please.",
                    "ar": "للمطار لو سمحت."
                },
                {
                    "who": "B",
                    "en": "Which terminal?",
                    "ar": "أي صالة؟"
                },
                {
                    "who": "A",
                    "en": "Terminal two. How long will it take?",
                    "ar": "الصالة الثانية. كم سيستغرق؟"
                },
                {
                    "who": "B",
                    "en": "About forty minutes at this time.",
                    "ar": "أربعين دقيقة تقريبًا في هذا الوقت."
                },
                {
                    "who": "A",
                    "en": "How much will it be?",
                    "ar": "كم سيبلغ؟"
                },
                {
                    "who": "B",
                    "en": "Around a hundred and fifty dollars.",
                    "ar": "حوالي مئة وخمسين دولارًا."
                },
                {
                    "who": "A",
                    "en": "OK. Please stop at the departures door.",
                    "ar": "حسنًا. توقف عند باب المغادرة، من فضلك."
                }
            ]
        },
        {
            "id": "D34",
            "title_ar": "إرجاع قطعة وطلب مقاس آخر",
            "title_en": "Returning something and asking for another size",
            "scene_ar": "في المحل. اشتريت قميصًا أمس وهو ضيّق، وعدت لتغييره.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. I bought this shirt here yesterday, but it's too small.",
                    "ar": "عفوًا. اشتريت هذا القميص من هنا أمس، لكنه ضيّق جدًّا."
                },
                {
                    "who": "B",
                    "en": "Do you have the receipt?",
                    "ar": "هل معك الفاتورة؟"
                },
                {
                    "who": "A",
                    "en": "Yes, here it is.",
                    "ar": "نعم، ها هي."
                },
                {
                    "who": "B",
                    "en": "Do you want your money back, or another size?",
                    "ar": "أتريد استرداد نقودك، أم مقاسًا آخر؟"
                },
                {
                    "who": "A",
                    "en": "Another size, please. Do you have it in large?",
                    "ar": "مقاسًا آخر، من فضلك. هل لديك منه مقاس كبير؟"
                },
                {
                    "who": "B",
                    "en": "Yes, we do. Here you are.",
                    "ar": "نعم، عندنا. تفضل."
                },
                {
                    "who": "A",
                    "en": "Thank you. Can I try it on?",
                    "ar": "شكرًا. هل يمكنني قياسه؟"
                },
                {
                    "who": "B",
                    "en": "Of course. The room is over there.",
                    "ar": "بالتأكيد. الغرفة هناك."
                }
            ]
        },
        {
            "id": "D35",
            "title_ar": "تقسيم الحساب مع الأصدقاء",
            "title_en": "Splitting a bill with friends",
            "scene_ar": "في مطعم. انتهى الطعام وتقسّمون الحساب بينكم.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "That was a good dinner. Shall we ask for the bill?",
                    "ar": "كان العشاء لذيذًا. هل نطلب الحساب؟"
                },
                {
                    "who": "B",
                    "en": "Yes. It's a hundred dollars.",
                    "ar": "نعم. الحساب مئة دولار."
                },
                {
                    "who": "A",
                    "en": "How much is my part?",
                    "ar": "كم نصيبي؟"
                },
                {
                    "who": "B",
                    "en": "Twenty each. There are five of us.",
                    "ar": "عشرون لكل واحد. نحن خمسة."
                },
                {
                    "who": "A",
                    "en": "Here's fifty.",
                    "ar": "تفضل خمسين."
                },
                {
                    "who": "B",
                    "en": "Sorry, I don't have change for fifty. Do you have a card?",
                    "ar": "عذرًا، ليس لديّ نقود صغيرة لخمسين. هل معك بطاقة؟"
                },
                {
                    "who": "A",
                    "en": "Yes. I'll pay my twenty by card, and you pay the rest in cash.",
                    "ar": "نعم. سأدفع العشرين الخاصة بي بالبطاقة، وأنت ادفع الباقي نقدًا."
                },
                {
                    "who": "B",
                    "en": "Fine. That works.",
                    "ar": "حسنًا. هذا يناسب."
                }
            ]
        },
        {
            "id": "D36",
            "title_ar": "ضاعت المفاتيح ثم وجدتها",
            "title_en": "Losing your keys and finding them",
            "scene_ar": "في البيت. لا تجد مفاتيحك وتسأل من معك.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "I can't find my keys. Have you seen them?",
                    "ar": "لا أجد مفاتيحي. هل رأيتها؟"
                },
                {
                    "who": "B",
                    "en": "Did you look in your bag?",
                    "ar": "هل بحثت في حقيبتك؟"
                },
                {
                    "who": "A",
                    "en": "Yes, they're not there.",
                    "ar": "نعم، ليست فيها."
                },
                {
                    "who": "B",
                    "en": "Maybe they're on the table, under the newspaper.",
                    "ar": "يمكن على الترابيزة، تحت الجرنان."
                },
                {
                    "who": "A",
                    "en": "No. Oh wait, they're in my jacket.",
                    "ar": "لا. انتظر، إنها في جاكيتي."
                },
                {
                    "who": "B",
                    "en": "Good. I was going to look outside.",
                    "ar": "حسنًا. كنت سأنزل لأنظر في الخارج."
                },
                {
                    "who": "A",
                    "en": "Thanks for helping.",
                    "ar": "شكرًا على مساعدتك."
                }
            ,
                    {
                        "who": "A",
                        "en": "They were inside my other jacket, not this one.",
                        "ar": "كانت داخل سترتي الأخرى، لا هذه."
                    }]
        },
        {
            "id": "D37",
            "title_ar": "التأكد من الموقد والباب قبل الخروج",
            "title_en": "Checking the stove and the door before leaving",
            "scene_ar": "عند الباب. تخرج من الشقة وتتأكد من كل شيء أولًا.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Are you ready to go?",
                    "ar": "هل أنت مستعد للذهاب؟"
                },
                {
                    "who": "B",
                    "en": "One minute. I always check the stove.",
                    "ar": "دقيقة. أتفقد الموقد دائمًا."
                },
                {
                    "who": "A",
                    "en": "And the door?",
                    "ar": "والباب؟"
                },
                {
                    "who": "B",
                    "en": "I'll lock it now. Did you close the window?",
                    "ar": "سأقفله الآن. هل أغلقت النافذة؟"
                },
                {
                    "who": "A",
                    "en": "Yes, and I turned off the lights.",
                    "ar": "نعم، وأطفأت النور."
                },
                {
                    "who": "B",
                    "en": "Good. Let's go.",
                    "ar": "حسنًا. لنذهب."
                }
            ]
        },
        {
            "id": "D38",
            "title_ar": "تقسيم أعمال البيت مع من يسكن معك",
            "title_en": "Chores split with a roommate",
            "scene_ar": "في الشقة. تتحدث مع من يسكن معك عن تنظيف البيت.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Can we talk about the flat?",
                    "ar": "ممكن نتكلم عن الشقة؟"
                },
                {
                    "who": "B",
                    "en": "Sure. What's the problem?",
                    "ar": "بالتأكيد. ما الأمر؟"
                },
                {
                    "who": "A",
                    "en": "I clean the kitchen every day, and I do the shopping.",
                    "ar": "أنا بنضف المطبخ كل يوم، وبجيب حاجات البيت."
                },
                {
                    "who": "B",
                    "en": "OK. I can clean the bathroom on Friday.",
                    "ar": "حسنًا. سأنظف الحمام يوم الجمعة."
                },
                {
                    "who": "A",
                    "en": "And the rubbish?",
                    "ar": "والزبالة؟"
                },
                {
                    "who": "B",
                    "en": "I'll take it out every night.",
                    "ar": "هطلعها كل ليلة."
                },
                {
                    "who": "A",
                    "en": "Good. That's fair.",
                    "ar": "حسنًا. هذا عدل."
                }
            ]
        },
        {
            "id": "D39",
            "title_ar": "متعب وتحتاج إلى النوم مبكرًا",
            "title_en": "Telling someone you feel ill and taking an early night",
            "scene_ar": "في البيت. لا تشعر أنك بخير وتقول لمن معك إنك ستنام.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "I'm not feeling well. I think I'll go to bed early.",
                    "ar": "لا أشعر أنني بخير. أظن أنني سأنام مبكرًا."
                },
                {
                    "who": "B",
                    "en": "What's wrong?",
                    "ar": "مالك؟"
                },
                {
                    "who": "A",
                    "en": "I have a headache and I'm very tired.",
                    "ar": "عندي صداع وأنا متعب جدًّا."
                },
                {
                    "who": "B",
                    "en": "Do you want some tea?",
                    "ar": "تحب تشرب شاي؟"
                },
                {
                    "who": "A",
                    "en": "No, thanks. I just need to sleep.",
                    "ar": "لا، شكرًا. أحتاج أن أنام فقط."
                },
                {
                    "who": "B",
                    "en": "OK. I'll be quiet. Good night.",
                    "ar": "حسنًا. سأصمت. تصبح على خير."
                }
            ,
                    {
                        "who": "A",
                        "en": "I'm sad, and a little afraid, but I don't know why.",
                        "ar": "أنا حزين، وخائف قليلًا، لكنني لا أعرف لماذا."
                    },
                    {
                        "who": "B",
                        "en": "Do you want help? I can call the doctor.",
                        "ar": "أتريد مساعدة؟ أستطيع الاتصال بالطبيب."
                    },
                    {
                        "who": "A",
                        "en": "No. When I'm ill I get angry about small things.",
                        "ar": "لا. حين أكون مريضًا أغضب من أشياء صغيرة."
                    },
                    {
                        "who": "B",
                        "en": "That is normal. Sleep now, and I'll be here.",
                        "ar": "هذا طبيعي. نم الآن، وسأكون هنا."
                    }]
        },
        {
            "id": "D40",
            "title_ar": "تطلب من أحدهم إعادة كلامه",
            "title_en": "Asking someone to repeat what they said",
            "scene_ar": "في المحطة. لم تسمع الكلام، وتطلب من الشخص أن يعيده.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Sorry, I didn't catch that. Could you say it again?",
                    "ar": "عذرًا، لم أفهم. هل يمكنك أن تقولها مرة أخرى؟"
                },
                {
                    "who": "B",
                    "en": "I said the train leaves at eight.",
                    "ar": "قلت إن القطار يتحرك في الساعة الثامنة."
                },
                {
                    "who": "A",
                    "en": "At eight? And from which platform?",
                    "ar": "الثامنة؟ ومن أي رصيف؟"
                },
                {
                    "who": "B",
                    "en": "Platform three. You have ten minutes.",
                    "ar": "الرصيف الثالث. لديك عشر دقائق."
                },
                {
                    "who": "A",
                    "en": "Thank you. I couldn't hear you before.",
                    "ar": "شكرًا. لم أكن أسمعك قبل ذلك."
                },
                {
                    "who": "B",
                    "en": "No problem. Hurry now.",
                    "ar": "لا مشكلة. أسرع الآن."
                }
            ]
        },
        {
            "id": "D41",
            "title_ar": "تستعير شاحن هاتف",
            "title_en": "Borrowing a phone charger",
            "scene_ar": "في مكان عامّ. فرغ شحن هاتفك وتستعير شاحنًا من أحدهم.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. Do you have a phone charger I can borrow?",
                    "ar": "عفوًا. هل لديك شاحن هاتف أستطيع استعارته؟"
                },
                {
                    "who": "B",
                    "en": "Yes, I have one in my bag. What phone is it?",
                    "ar": "نعم، عندي واحد في حقيبتي. ما نوع هاتفك؟"
                },
                {
                    "who": "A",
                    "en": "It's a small one, with a black cable.",
                    "ar": "هاتف صغير، بكابل أسود."
                },
                {
                    "who": "B",
                    "en": "This cable is for my phone, but you can try it.",
                    "ar": "هذا الكابل لهاتفي، لكن جرّبه."
                },
                {
                    "who": "A",
                    "en": "It works. Thank you. I'll give it back in an hour.",
                    "ar": "شغال. شكرًا. هرجّعه بعد ساعة."
                },
                {
                    "who": "B",
                    "en": "No hurry. I'm here all day.",
                    "ar": "لا تستعجل. أنا هنا طوال اليوم."
                }
            ]
        },
        {
            "id": "D42",
            "title_ar": "تسأل البائع أيّهما أفضل",
            "title_en": "Asking a shop assistant which of two things is better",
            "scene_ar": "في محل. أمامك قطعتان وتسأل البائع أن يختار لك.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "A",
                    "en": "Excuse me. Which of these two is better?",
                    "ar": "لو سمحت. أي الاثنين أفضل؟"
                },
                {
                    "who": "B",
                    "en": "The black one is cheaper, and it's very good.",
                    "ar": "الأسود أرخص، وهو جيد جدًّا."
                },
                {
                    "who": "A",
                    "en": "And the brown one?",
                    "ar": "والبني؟"
                },
                {
                    "who": "B",
                    "en": "It's bigger, and it's made of leather.",
                    "ar": "هو أكبر، ومعمول من الجلد."
                },
                {
                    "who": "A",
                    "en": "Which one do you like?",
                    "ar": "أيّهما تحب؟"
                },
                {
                    "who": "B",
                    "en": "I'd take the brown one, but it costs more.",
                    "ar": "سآخذ البني، لكنه أغلى."
                }
            ]
        },
        {
            "id": "D43",
            "title_ar": "طرد يصل إلى الباب",
            "title_en": "A delivery arriving at the door",
            "scene_ar": "على باب الشقة. أحدهم يوصّل طردًا ويطرق الباب.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "Hello. Is this the flat of Mr. Adel?",
                    "ar": "مرحبًا. هل هذه شقة الأستاذ عادل؟"
                },
                {
                    "who": "A",
                    "en": "Yes, it is. Can I help you?",
                    "ar": "نعم. هل أستطيع مساعدتك؟"
                },
                {
                    "who": "B",
                    "en": "I have a parcel for him. Can you sign here?",
                    "ar": "معي طرد له. هل يمكنك التوقيع هنا؟"
                },
                {
                    "who": "A",
                    "en": "Sure. Is it heavy? I can take it.",
                    "ar": "بالتأكيد. هل هو ثقيل؟ أستطيع حمله."
                },
                {
                    "who": "B",
                    "en": "It's light. Thank you.",
                    "ar": "خفيف. شكرًا."
                },
                {
                    "who": "A",
                    "en": "Wait, is there anything to pay?",
                    "ar": "انتظر، هل هناك شيء يجب دفعه؟"
                },
                {
                    "who": "B",
                    "en": "No, it's paid.",
                    "ar": "لا، مدفوع."
                }
            ]
        },
        {
            "id": "D44",
            "title_ar": "ماذا فعلت أمس؟",
            "title_en": "What did you do yesterday?",
            "scene_ar": "في المقهى. صديقك يسألك عن يوم أمس، وتحكي له ما حدث.",
            "book_ref": "added",
            "lines": [
                {
                    "who": "B",
                    "en": "I didn't see you yesterday. Where did you go?",
                    "ar": "لم أرك أمس. أين ذهبت؟"
                },
                {
                    "who": "A",
                    "en": "I went to the market with my sister.",
                    "ar": "ذهبت إلى السوق مع أختي."
                },
                {
                    "who": "B",
                    "en": "Did you speak to her there?",
                    "ar": "هل تحدثت معها هناك؟"
                },
                {
                    "who": "A",
                    "en": "Yes, I did. We sat in a cafe for an hour.",
                    "ar": "نعم. جلسنا في مقهى ساعة."
                },
                {
                    "who": "B",
                    "en": "Did she tell you her news?",
                    "ar": "هل أخبرتك بخبرها؟"
                },
                {
                    "who": "A",
                    "en": "She told me a lot. She has a new job.",
                    "ar": "أخبرتني بالكثير. لديها عمل جديد."
                },
                {
                    "who": "B",
                    "en": "I knew about it. She wrote to me last week.",
                    "ar": "عرفت بالأمر. كتبت إليّ الأسبوع الماضي."
                },
                {
                    "who": "A",
                    "en": "Did you write back?",
                    "ar": "هل رددت عليها بالكتابة؟"
                },
                {
                    "who": "B",
                    "en": "No, I didn't. I didn't have time.",
                    "ar": "لا. لم يكن لديّ وقت."
                },
                {
                    "who": "A",
                    "en": "I had a long day too. Let's meet tomorrow.",
                    "ar": "كان يومي طويلًا أيضًا. لنتقابل غدًا."
                }
            ,
                    {
                        "who": "B",
                        "en": "How many people work in her office?",
                        "ar": "كم شخصًا يعمل في مكتبها؟"
                    },
                    {
                        "who": "A",
                        "en": "A lot of people, maybe forty.",
                        "ar": "كثير من الناس، ربما أربعون."
                    },
                    {
                        "who": "B",
                        "en": "And how often does she travel?",
                        "ar": "وكم مرة تسافر؟"
                    },
                    {
                        "who": "A",
                        "en": "Once a month. She was born in Alexandria, so she goes there too.",
                        "ar": "مرة في الشهر. وُلدت في الإسكندرية، فتذهب إلى هناك أيضًا."
                    },
                    {
                        "who": "B",
                        "en": "Somebody told me that. Everyone in her family is from there.",
                        "ar": "أخبرني أحدهم بذلك. كل من في عائلتها من هناك."
                    },
                    {
                        "who": "A",
                        "en": "Whose idea was the new job, hers or her father's?",
                        "ar": "فكرة من كانت الوظيفة الجديدة، فكرتها أم فكرة أبيها؟"
                    }]
        }
    ],
    "library": [
        {
            "en": "piece of cake",
            "ar": "سهل جدًا (حرفيًا: قطعة كيك)",
            "type": "idiom",
            "ex_en": "The exam was a piece of cake.",
            "ex_ar": "كان الامتحان سهلًا جدًا.",
            "when_ar": "عندما تصف شيئًا سهلًا"
        },
        {
            "en": "break a leg",
            "ar": "حظًا سعيدًا (قبل تمثيل أو امتحان)",
            "type": "idiom",
            "ex_en": "Break a leg in your interview!",
            "ex_ar": "حظًا سعيدًا في مقابلتك!",
            "when_ar": "قبل أداء أو اختبار"
        },
        {
            "en": "under the weather",
            "ar": "متوعّك قليلًا",
            "type": "idiom",
            "ex_en": "I'm a bit under the weather today.",
            "ex_ar": "أنا متوعّك قليلًا اليوم.",
            "when_ar": "عندما تكون مريضًا بشكل بسيط"
        },
        {
            "en": "hit the books",
            "ar": "يذاكر بجد",
            "type": "idiom",
            "ex_en": "I have to hit the books tonight.",
            "ex_ar": "يجب أن أذاكر بجد الليلة.",
            "when_ar": "قبل امتحان"
        },
        {
            "en": "once in a blue moon",
            "ar": "نادرًا جدًا",
            "type": "idiom",
            "ex_en": "I eat fast food once in a blue moon.",
            "ex_ar": "آكل الوجبات السريعة نادرًا جدًا.",
            "when_ar": "لوصف شيء نادر"
        },
        {
            "en": "call it a day",
            "ar": "نكتفي بهذا اليوم",
            "type": "idiom",
            "ex_en": "It's late, let's call it a day.",
            "ex_ar": "الوقت متأخر، لنكتفِ بهذا اليوم.",
            "when_ar": "نهاية العمل"
        },
        {
            "en": "long time no see",
            "ar": "لم أرك منذ وقت طويل",
            "type": "idiom",
            "ex_en": "Long time no see! How are you?",
            "ex_ar": "لم أرك منذ وقت طويل! كيف حالك؟",
            "when_ar": "عند مقابلة شخص بعد غياب"
        },
        {
            "en": "better late than never",
            "ar": "أن تأتي متأخرًا أفضل من ألا تأتي",
            "type": "saying",
            "ex_en": "He arrived an hour late, but better late than never.",
            "ex_ar": "وصل متأخرًا ساعة، لكن أن تأتي متأخرًا أفضل من ألا تأتي.",
            "when_ar": "لتخفيف الاعتذار عن التأخير"
        },
        {
            "en": "practice makes perfect",
            "ar": "التدريب يصنع الإتقان",
            "type": "saying",
            "ex_en": "Practice makes perfect, so speak every day.",
            "ex_ar": "التدريب يصنع الإتقان، لذا تحدّث كل يوم.",
            "when_ar": "تشجيع على التكرار"
        },
        {
            "en": "no pain, no gain",
            "ar": "لا مكسب بدون تعب",
            "type": "saying",
            "ex_en": "Learning a language is hard, but no pain, no gain.",
            "ex_ar": "تعلّم لغة صعب، لكن لا مكسب بدون تعب.",
            "when_ar": "تشجيع عند الصعوبة"
        },
        {
            "en": "the ball is in your court",
            "ar": "القرار لديك الآن",
            "type": "idiom",
            "ex_en": "I sent the offer, so the ball is in your court.",
            "ex_ar": "أرسلت العرض، فالقرار الآن لديك.",
            "when_ar": "عند ترك القرار للطرف الآخر"
        },
        {
            "en": "get out of hand",
            "ar": "يخرج عن السيطرة",
            "type": "idiom",
            "ex_en": "The situation got out of hand.",
            "ex_ar": "خرج الموقف عن السيطرة.",
            "when_ar": "عند تدهور مَوْقِف"
        },
        {
            "en": "bite the bullet",
            "ar": "يتحمّل الأمر الصعب",
            "type": "idiom",
            "ex_en": "I'll bite the bullet and pay the fine.",
            "ex_ar": "سأتحمّل الأمر وأدفع الغرامة.",
            "when_ar": "عند قبول شيء مزعج لا مفر منه"
        },
        {
            "en": "cut corners",
            "ar": "يتساهل في الجودة",
            "type": "idiom",
            "ex_en": "Don't cut corners on safety.",
            "ex_ar": "لا تتساهل في السلامة.",
            "when_ar": "عند الحديث عن الجودة"
        },
        {
            "en": "a blessing in disguise",
            "ar": "نعمة في ثوب نقمة",
            "type": "idiom",
            "ex_en": "Losing that job was a blessing in disguise.",
            "ex_ar": "كانت خسارة تلك الوظيفة نعمة في ثوب نقمة.",
            "when_ar": "عن شيء بدا سيئًا ثم صار خيرًا"
        },
        {
            "en": "burn the midnight oil",
            "ar": "يسهر للعمل",
            "type": "idiom",
            "ex_en": "She burned the midnight oil before the launch.",
            "ex_ar": "سهرت للعمل قبل الإطلاق.",
            "when_ar": "عمل متأخر في الليل"
        },
        {
            "en": "how's it going?",
            "ar": "كيف الأمور؟",
            "type": "common",
            "ex_en": "How's it going? I haven't seen you for a while.",
            "ex_ar": "كيف الأمور؟ لم أرك منذ فترة.",
            "when_ar": "تحية ودية غير رسمية"
        },
        {
            "en": "what's up?",
            "ar": "ما الأخبار؟",
            "type": "common",
            "ex_en": "Hey, what's up?",
            "ex_ar": "أهلًا، ما الأخبار؟",
            "when_ar": "تحية بين الأصدقاء"
        },
        {
            "en": "I'm on my way",
            "ar": "أنا في الطريق",
            "type": "common",
            "ex_en": "Don't worry, I'm on my way.",
            "ex_ar": "لا تقلق، أنا في الطريق.",
            "when_ar": "عند التأخر عن موعد"
        },
        {
            "en": "it's up to you",
            "ar": "القرار لك",
            "type": "common",
            "ex_en": "We can eat now or later, it's up to you.",
            "ex_ar": "يمكننا الأكل الآن أو لاحقًا، القرار لك.",
            "when_ar": "عند ترك الخيار للآخر"
        },
        {
            "en": "hang on / hold on",
            "ar": "انتظر لحظة",
            "type": "common",
            "ex_en": "Hold on, I'll check.",
            "ex_ar": "انتظر، سأتحقق.",
            "when_ar": "عند طلب مهلة قصيرة"
        },
        {
            "en": "go ahead",
            "ar": "تفضل (ابدأ)",
            "type": "common",
            "ex_en": "Go ahead, ask your question.",
            "ex_ar": "تفضل، اسأل سؤالك.",
            "when_ar": "إعطاء الإذن بالكلام أو الفعل"
        },
        {
            "en": "I have no idea",
            "ar": "ليس لديّ فكرة",
            "type": "common",
            "ex_en": "I have no idea where he is.",
            "ex_ar": "ليس لديّ فكرة أين هو.",
            "when_ar": "عندما لا تعرف الإجابة"
        },
        {
            "en": "it doesn't matter",
            "ar": "لا يهم",
            "type": "common",
            "ex_en": "It doesn't matter, we can fix it.",
            "ex_ar": "لا يهم، يمكننا إصلاحه.",
            "when_ar": "لتخفيف مَوْقِف"
        },
        {
            "en": "that makes sense",
            "ar": "هذا منطقي",
            "type": "common",
            "ex_en": "That makes sense, thank you.",
            "ex_ar": "هذا منطقي، شكرًا لك.",
            "when_ar": "عند فهم تفسير"
        },
        {
            "en": "I can't wait",
            "ar": "لا أطيق الانتظار",
            "type": "common",
            "ex_en": "I can't wait to see you.",
            "ex_ar": "لا أطيق الانتظار لرؤيتك.",
            "when_ar": "للتعبير عن الحماس"
        }
    ],
    "quiz": [
        {
            "id": "Q1",
            "ref": "U1",
            "type": "w2m",
            "prompt": "friend",
            "options": [
                "صديق",
                "طبيب",
                "طالب",
                "وظيفة"
            ],
            "answer": 0,
            "why_ar": "friend = صديق. لا تخلطها مع job = وظيفة."
        },
        {
            "id": "Q2",
            "ref": "U2",
            "type": "m2w",
            "prompt": "أخ",
            "options": [
                "brother",
                "sister",
                "son",
                "uncle"
            ],
            "answer": 0,
            "why_ar": "brother أخ، sister أخت، son ابن، uncle عم أو خال."
        },
        {
            "id": "Q3",
            "ref": "G2",
            "type": "gap",
            "prompt": "I ___ a student.",
            "options": [
                "am",
                "is",
                "are"
            ],
            "answer": 0,
            "why_ar": "مع I نستخدم am دائمًا."
        },
        {
            "id": "Q4",
            "ref": "U1",
            "type": "phrase",
            "prompt": "تريد أن تعرف سعر شيء في محل.",
            "options": [
                "How much is it?",
                "Where is it?",
                "What time is it?",
                "How old are you?"
            ],
            "answer": 0,
            "why_ar": "السؤال عن السعر يبدأ بـ How much."
        },
        {
            "id": "Q5",
            "ref": "U1",
            "type": "reply",
            "prompt": "Nice to meet you.",
            "options": [
                "Nice to meet you too.",
                "I'm sorry.",
                "Good night.",
                "You're welcome."
            ],
            "answer": 0,
            "why_ar": "الرد الطبيعي يردّ نفس العبارة بإضافة too."
        },
        {
            "id": "Q6",
            "ref": "U1",
            "type": "listen",
            "prompt": "excuse me",
            "options": [
                "لو سمحت (لجذب الانتباه)",
                "مع السلامة",
                "شكرًا لك",
                "صباح الخير"
            ],
            "answer": 0,
            "why_ar": "excuse me تُستخدم قبل سؤال غريب أو لمقاطعة مؤدبة."
        },
        {
            "id": "Q7",
            "ref": "U2",
            "type": "w2m",
            "prompt": "daughter",
            "options": [
                "ابنة",
                "ابن",
                "أخت",
                "زوجة"
            ],
            "answer": 0,
            "why_ar": "daughter ابنة، son ابن."
        },
        {
            "id": "Q8",
            "ref": "G5",
            "type": "gap",
            "prompt": "She ___ two brothers.",
            "options": [
                "has",
                "have",
                "is"
            ],
            "answer": 0,
            "why_ar": "مع she نستخدم has."
        },
        {
            "id": "Q9",
            "ref": "U3",
            "type": "m2w",
            "prompt": "صباح الخير",
            "options": [
                "good morning",
                "good evening",
                "good night",
                "goodbye"
            ],
            "answer": 0,
            "why_ar": "good morning في الصباح، good evening بعد العصر."
        },
        {
            "id": "Q10",
            "ref": "U1",
            "type": "phrase",
            "prompt": "وصلت متأخرًا وتريد الاعتذار.",
            "options": [
                "Sorry I'm late.",
                "Nice to meet you.",
                "How much is it?",
                "See you later."
            ],
            "answer": 0,
            "why_ar": "Sorry I'm late هي الاعتذار المعتاد عن التأخر."
        },
        {
            "id": "Q11",
            "ref": "U4",
            "type": "w2m",
            "prompt": "bread",
            "options": [
                "خبز",
                "أرز",
                "حليب",
                "جبن"
            ],
            "answer": 0,
            "why_ar": "bread خبز. rice أرز."
        },
        {
            "id": "Q12",
            "ref": "G6",
            "type": "gap",
            "prompt": "I don't ___ meat.",
            "options": [
                "eat",
                "eats",
                "eating"
            ],
            "answer": 0,
            "why_ar": "بعد don't يأتي الفعل في المصدر بدون s."
        },
        {
            "id": "Q13",
            "ref": "U4",
            "type": "reply",
            "prompt": "What would you like?",
            "options": [
                "A coffee, please.",
                "I'm fine, thanks.",
                "Yes, I am.",
                "See you later."
            ],
            "answer": 0,
            "why_ar": "السؤال عن الطلب يُجاب بالطلب نفسه + please."
        },
        {
            "id": "Q14",
            "ref": "U4",
            "type": "m2w",
            "prompt": "فاتورة",
            "options": [
                "bill",
                "menu",
                "price",
                "money"
            ],
            "answer": 0,
            "why_ar": "bill الفاتورة، menu قائمة الطعام."
        },
        {
            "id": "Q15",
            "ref": "U6",
            "type": "w2m",
            "prompt": "expensive",
            "options": [
                "غالي",
                "رخيص",
                "جديد",
                "كبير"
            ],
            "answer": 0,
            "why_ar": "expensive غالي، cheap رخيص."
        },
        {
            "id": "Q16",
            "ref": "U5",
            "type": "gap",
            "prompt": "There ___ two chairs in the room.",
            "options": [
                "are",
                "is",
                "be"
            ],
            "answer": 0,
            "why_ar": "مع الجمع two chairs نستخدم are."
        },
        {
            "id": "Q17",
            "ref": "U5",
            "type": "phrase",
            "prompt": "أنت في مطعم وتريد معرفة مكان الحمّام.",
            "options": [
                "Where is the bathroom?",
                "Where is the kitchen?",
                "What time is it?",
                "Can I pay by card?"
            ],
            "answer": 0,
            "why_ar": "Where is the bathroom? هي الصيغة المتعارف عليها."
        },
        {
            "id": "Q18",
            "ref": "U8",
            "type": "w2m",
            "prompt": "ticket",
            "options": [
                "تذكرة",
                "محطة",
                "حافلة",
                "مطار"
            ],
            "answer": 0,
            "why_ar": "ticket تذكرة، station محطة."
        },
        {
            "id": "Q19",
            "ref": "G6",
            "type": "gap",
            "prompt": "He ___ to work by bus.",
            "options": [
                "goes",
                "go",
                "going"
            ],
            "answer": 0,
            "why_ar": "مع he نضيف es: go → goes."
        },
        {
            "id": "Q20",
            "ref": "U6",
            "type": "listen",
            "prompt": "How much does it cost?",
            "options": [
                "كم يكلّف؟",
                "كيف حالك؟",
                "أين هو؟",
                "ما اسمك؟"
            ],
            "answer": 0,
            "why_ar": "How much does it cost? سؤال عن السعر."
        },
        {
            "id": "Q21",
            "ref": "U7",
            "type": "m2w",
            "prompt": "متعب",
            "options": [
                "tired",
                "happy",
                "sad",
                "angry"
            ],
            "answer": 0,
            "why_ar": "tired متعب، happy سعيد."
        },
        {
            "id": "Q22",
            "ref": "U1",
            "type": "phrase",
            "prompt": "لم تفهم كلامًا وتريد أن يعيده المتحدث.",
            "options": [
                "Can you say that again, please?",
                "Can I have the bill, please?",
                "How old are you?",
                "Where are you from?"
            ],
            "answer": 0,
            "why_ar": "طلب التكرار المهذب هو Can you say that again, please?"
        },
        {
            "id": "Q23",
            "ref": "LIB",
            "type": "w2m",
            "prompt": "under the weather",
            "options": [
                "متوعّك قليلًا",
                "سعيد جدًا",
                "غاضب جدًا",
                "مشغول جدًا"
            ],
            "answer": 0,
            "why_ar": "تعبير مجازي معناه أنك لست في أفضل حالك صحيًا."
        },
        {
            "id": "Q24",
            "ref": "G6",
            "type": "gap",
            "prompt": "I ___ coffee every morning.",
            "options": [
                "drink",
                "drinks",
                "drinking"
            ],
            "answer": 0,
            "why_ar": "مع I يأتي الفعل بدون s."
        },
        {
            "id": "Q25",
            "ref": "U1",
            "type": "reply",
            "prompt": "Thank you very much.",
            "options": [
                "You're welcome.",
                "Nice to meet you.",
                "Good morning.",
                "How much?"
            ],
            "answer": 0,
            "why_ar": "الرد على الشكر هو You're welcome."
        },
        {
            "id": "Q26",
            "ref": "U6",
            "type": "w2m",
            "prompt": "change",
            "options": [
                "الباقي من النقود",
                "السعر الكامل",
                "الخصم",
                "الفاتورة"
            ],
            "answer": 0,
            "why_ar": "change في المحل تعني الباقي الذي يعيده البائع."
        },
        {
            "id": "Q27",
            "ref": "U1",
            "type": "phrase",
            "prompt": "تودّع زميلًا في نهاية يوم العمل.",
            "options": [
                "Have a nice day.",
                "How are you?",
                "What's your name?",
                "I'm sorry."
            ],
            "answer": 0,
            "why_ar": "Have a nice day وداع مهذب شائع في العمل والمحلات."
        },
        {
            "id": "Q28",
            "ref": "G6",
            "type": "gap",
            "prompt": "___ you like coffee?",
            "options": [
                "Do",
                "Does",
                "Are"
            ],
            "answer": 0,
            "why_ar": "مع you نستخدم Do في السؤال."
        },
        {
            "id": "Q29",
            "ref": "U5",
            "type": "w2m",
            "prompt": "kitchen",
            "options": [
                "مطبخ",
                "حمّام",
                "غرفة نوم",
                "حديقة"
            ],
            "answer": 0,
            "why_ar": "kitchen مطبخ، bathroom حمّام."
        },
        {
            "id": "Q30",
            "ref": "U5",
            "type": "m2w",
            "prompt": "مفتاح",
            "options": [
                "key",
                "door",
                "window",
                "table"
            ],
            "answer": 0,
            "why_ar": "key مفتاح، door باب."
        },
        {
            "id": "Q31",
            "ref": "G9",
            "type": "gap",
            "prompt": "The keys are ___ the table.",
            "options": [
                "on",
                "in",
                "at"
            ],
            "answer": 0,
            "why_ar": "على السطح نستخدم on."
        },
        {
            "id": "Q32",
            "ref": "U7",
            "type": "w2m",
            "prompt": "back",
            "options": [
                "ظهر",
                "رأس",
                "يد",
                "سن"
            ],
            "answer": 0,
            "why_ar": "back الظهر، head الرأس."
        },
        {
            "id": "Q33",
            "ref": "U7",
            "type": "phrase",
            "prompt": "في الصيدلية وتريد أن تقول إن رأسك يؤلمك.",
            "options": [
                "My head hurts.",
                "My head is happy.",
                "I have a ticket.",
                "I'm looking for a jacket."
            ],
            "answer": 0,
            "why_ar": "my head hurts هي الطريقة المباشرة لوصف ألم الرأس."
        },
        {
            "id": "Q34",
            "ref": "U7",
            "type": "w2m",
            "prompt": "medicine",
            "options": [
                "دواء",
                "طبيب",
                "صيدلية",
                "ألم"
            ],
            "answer": 0,
            "why_ar": "medicine دواء، doctor طبيب."
        },
        {
            "id": "Q35",
            "ref": "G2",
            "type": "gap",
            "prompt": "I ___ not late.",
            "options": [
                "am",
                "is",
                "are"
            ],
            "answer": 0,
            "why_ar": "مع I نستخدم am حتى في النفي."
        },
        {
            "id": "Q36",
            "ref": "U7",
            "type": "m2w",
            "prompt": "طبيب",
            "options": [
                "doctor",
                "medicine",
                "pharmacy",
                "nurse"
            ],
            "answer": 0,
            "why_ar": "doctor طبيب، pharmacy صيدلية."
        },
        {
            "id": "Q37",
            "ref": "U7",
            "type": "w2m",
            "prompt": "pharmacy",
            "options": [
                "صيدلية",
                "مستشفى",
                "مطبخ",
                "مكتب"
            ],
            "answer": 0,
            "why_ar": "pharmacy صيدلية."
        },
        {
            "id": "Q38",
            "ref": "G8",
            "type": "gap",
            "prompt": "I can't ___ my keys.",
            "options": [
                "find",
                "finds",
                "finding"
            ],
            "answer": 0,
            "why_ar": "بعد can و can't يأتي الفعل في المصدر بدون to."
        },
        {
            "id": "Q39",
            "ref": "U8",
            "type": "phrase",
            "prompt": "تريد أن تعرف الطريق إلى المطار.",
            "options": [
                "How do I get to the airport?",
                "How much is the airport?",
                "Where is the ticket?",
                "What time is the airport?"
            ],
            "answer": 0,
            "why_ar": "How do I get to...? هي الصيغة الصحيحة للسؤال عن الطريق."
        },
        {
            "id": "Q40",
            "ref": "U8",
            "type": "w2m",
            "prompt": "left",
            "options": [
                "يسار",
                "يمين",
                "أمام",
                "خلف"
            ],
            "answer": 0,
            "why_ar": "left يسار، right يمين."
        },
        {
            "id": "Q41",
            "ref": "G9",
            "type": "gap",
            "prompt": "The bank is ___ the right.",
            "options": [
                "on",
                "in",
                "at"
            ],
            "answer": 0,
            "why_ar": "on the right و on the left تعبير ثابت."
        },
        {
            "id": "Q42",
            "ref": "U8",
            "type": "m2w",
            "prompt": "تذكرة",
            "options": [
                "ticket",
                "street",
                "taxi",
                "train"
            ],
            "answer": 0,
            "why_ar": "ticket تذكرة، taxi سيارة أجرة."
        },
        {
            "id": "Q43",
            "ref": "U8",
            "type": "w2m",
            "prompt": "office",
            "options": [
                "مكتب",
                "مدرسة",
                "مطار",
                "محل"
            ],
            "answer": 0,
            "why_ar": "office مكتب، school مدرسة."
        },
        {
            "id": "Q44",
            "ref": "U8",
            "type": "phrase",
            "prompt": "تسأل هل المكان بعيد عن موقعك.",
            "options": [
                "Is it far from here?",
                "Is it near here?",
                "How much is it?",
                "Is it open today?"
            ],
            "answer": 0,
            "why_ar": "Is it far from here? سؤال عن المسافة."
        },
        {
            "id": "Q45",
            "ref": "LIB",
            "type": "w2m",
            "prompt": "piece of cake",
            "options": [
                "سهل جدًا",
                "غالٍ جدًا",
                "لذيذ جدًا",
                "بعيد جدًا"
            ],
            "answer": 0,
            "why_ar": "تعبير مجازي معناه أن الأمر سهل جدًا."
        },
        {
            "id": "Q46",
            "ref": "G8",
            "type": "gap",
            "prompt": "Can you ___ English?",
            "options": [
                "speak",
                "speaks",
                "speaking"
            ],
            "answer": 0,
            "why_ar": "بعد can يأتي الفعل في المصدر."
        },
        {
            "id": "Q47",
            "ref": "U6",
            "type": "reply",
            "prompt": "Can I help you?",
            "options": [
                "I'm looking for a jacket.",
                "I'm fine, thanks.",
                "Yes, I am.",
                "Good night."
            ],
            "answer": 0,
            "why_ar": "في المحل تُجيب بذكر ما تبحث عنه."
        },
        {
            "id": "Q48",
            "ref": "LIB",
            "type": "w2m",
            "prompt": "practice makes perfect",
            "options": [
                "التدريب يصنع الإتقان",
                "الوقت من ذهب",
                "الهدوء أفضل",
                "العلم نور"
            ],
            "answer": 0,
            "why_ar": "مثل شائع يشجّع على التكرار والتدريب."
        },
        {
            "id": "Q49",
            "ref": "G7",
            "type": "gap",
            "prompt": "I'm ___ English now.",
            "options": [
                "learning",
                "learn",
                "learns"
            ],
            "answer": 0,
            "why_ar": "المضارع المستمر: am + الفعل + ing."
        },
        {
            "id": "Q50",
            "ref": "U1",
            "type": "phrase",
            "prompt": "على الهاتف وتريد أن تطلب مهلة قصيرة.",
            "options": [
                "Hold on, please.",
                "Come on, please.",
                "Go ahead, please.",
                "Take care, please."
            ],
            "answer": 0,
            "why_ar": "Hold on تعني انتظر لحظة."
        },
        {
            "id": "Q51",
            "ref": "U3",
            "type": "m2w",
            "prompt": "غدًا",
            "options": [
                "tomorrow",
                "today",
                "yesterday",
                "tonight"
            ],
            "answer": 0,
            "why_ar": "tomorrow غدًا، yesterday أمس."
        },
        {
            "id": "Q52",
            "ref": "U6",
            "type": "w2m",
            "prompt": "size",
            "options": [
                "مقاس",
                "لون",
                "سعر",
                "ثمن"
            ],
            "answer": 0,
            "why_ar": "size المقاس، colour اللون."
        },
        {
            "id": "Q53",
            "ref": "G4",
            "type": "gap",
            "prompt": "___ is my friend.",
            "options": [
                "This",
                "These",
                "Those"
            ],
            "answer": 0,
            "why_ar": "مع المفرد نستخدم This، ومع الجمع These و Those."
        },
        {
            "id": "Q54",
            "ref": "U1",
            "type": "phrase",
            "prompt": "شخص يقترح فكرة وتعجبك.",
            "options": [
                "That's a good idea.",
                "That's expensive.",
                "I don't know.",
                "Never mind."
            ],
            "answer": 0,
            "why_ar": "That's a good idea هي الموافقة على الاقتراح."
        },
        {
            "id": "Q55",
            "ref": "LIB",
            "type": "w2m",
            "prompt": "it's up to you",
            "options": [
                "القرار لك",
                "أنا مشغول",
                "لا أعرف",
                "الوقت متأخر"
            ],
            "answer": 0,
            "why_ar": "it's up to you تعني أن القرار متروك للطرف الآخر."
        },
        {
            "id": "Q56",
            "ref": "G2",
            "type": "gap",
            "prompt": "We ___ at home.",
            "options": [
                "are",
                "is",
                "am"
            ],
            "answer": 0,
            "why_ar": "مع we نستخدم are."
        },
        {
            "id": "Q57",
            "ref": "LIB",
            "type": "reply",
            "prompt": "How's it going?",
            "options": [
                "Not bad, thanks.",
                "Nine dollars thirty.",
                "At seven o'clock.",
                "I'm from Canada."
            ],
            "answer": 0,
            "why_ar": "How's it going? تحية ودية، والرد المعتاد Not bad, thanks."
        },
        {
            "id": "Q58",
            "ref": "LIB",
            "type": "w2m",
            "prompt": "long time no see",
            "options": [
                "لم أرك منذ وقت طويل",
                "أراك قريبًا",
                "إلى اللقاء غدًا",
                "تصبح على خير"
            ],
            "answer": 0,
            "why_ar": "تحية تُقال عند مقابلة شخص بعد غياب طويل."
        },
        {
            "id": "Q59",
            "ref": "G6",
            "type": "gap",
            "prompt": "She ___ in a hotel.",
            "options": [
                "works",
                "work",
                "working"
            ],
            "answer": 0,
            "why_ar": "مع she نضيف s للفعل."
        },
        {
            "id": "Q60",
            "ref": "U6",
            "type": "phrase",
            "prompt": "في محل وتسأل إن كان متوفرًا بمقاس معيّن.",
            "options": [
                "Do you have this in medium?",
                "How much is the medium?",
                "Where is the medium?",
                "What is a medium?"
            ],
            "answer": 0,
            "why_ar": "Do you have this in...? هي الصيغة للسؤال عن المقاس."
        },
        {
            "id": "Q61",
            "ref": "G1",
            "type": "gap",
            "prompt": "This is my friend. ___ is a teacher.",
            "options": [
                "She",
                "It",
                "Her",
                "Him"
            ],
            "answer": 0,
            "why_ar": "الضمير الفاعل يحل مكان الاسم، والمؤنث هو She."
        },
        {
            "id": "Q62",
            "ref": "G1",
            "type": "gap",
            "prompt": "I live with ___.",
            "options": [
                "her",
                "she",
                "hers"
            ],
            "answer": 0,
            "why_ar": "بعد حرف الجر with نستخدم الضمير المتصل her."
        },
        {
            "id": "Q63",
            "ref": "G1",
            "type": "gap",
            "prompt": "That book is ___.",
            "options": [
                "mine",
                "my",
                "me"
            ],
            "answer": 0,
            "why_ar": "ضمير الملكية mine يأتي وحده بدل الاسم."
        },
        {
            "id": "Q64",
            "ref": "G3",
            "type": "gap",
            "prompt": "I want to buy ___ umbrella.",
            "options": [
                "an",
                "a",
                "the"
            ],
            "answer": 0,
            "why_ar": "umbrella تبدأ بحرف متحرك في النطق، لذا نستخدم an."
        },
        {
            "id": "Q65",
            "ref": "G3",
            "type": "gap",
            "prompt": "___ capital of France is Paris.",
            "options": [
                "The",
                "A",
                "An"
            ],
            "answer": 0,
            "why_ar": "العاصمة معروفة ومحددة، لذا نستخدم The."
        },
        {
            "id": "Q66",
            "ref": "G3",
            "type": "gap",
            "prompt": "She is ___ engineer.",
            "options": [
                "an",
                "a",
                "the"
            ],
            "answer": 0,
            "why_ar": "engineer تبدأ بحرف متحرك، لذا an."
        },
        {
            "id": "Q67",
            "ref": "G4",
            "type": "gap",
            "prompt": "___ are my books.",
            "options": [
                "These",
                "This",
                "That"
            ],
            "answer": 0,
            "why_ar": "مع الجمع القريب نستخدم These."
        },
        {
            "id": "Q68",
            "ref": "G4",
            "type": "gap",
            "prompt": "child → ___",
            "options": [
                "children",
                "childs",
                "childes"
            ],
            "answer": 0,
            "why_ar": "جمع child شاذ: children."
        },
        {
            "id": "Q69",
            "ref": "G5",
            "type": "gap",
            "prompt": "___ she have a car?",
            "options": [
                "Does",
                "Do",
                "Is"
            ],
            "answer": 0,
            "why_ar": "مع she في السؤال نستخدم Does + الفعل في المصدر."
        },
        {
            "id": "Q70",
            "ref": "G5",
            "type": "gap",
            "prompt": "I ___ a car.",
            "options": [
                "have",
                "has",
                "am"
            ],
            "answer": 0,
            "why_ar": "مع I نستخدم have."
        },
        {
            "id": "Q71",
            "ref": "G7",
            "type": "gap",
            "prompt": "She ___ reading now.",
            "options": [
                "is",
                "are",
                "am"
            ],
            "answer": 0,
            "why_ar": "مع she نستخدم is في المضارع المستمر."
        },
        {
            "id": "Q72",
            "ref": "G7",
            "type": "gap",
            "prompt": "They ___ working today.",
            "options": [
                "are not",
                "is not",
                "am not"
            ],
            "answer": 0,
            "why_ar": "مع they نستخدم are not."
        },
        {
            "id": "Q73",
            "ref": "U2",
            "type": "w2m",
            "prompt": "mother",
            "options": [
                "أم",
                "أب",
                "أخت",
                "جدة"
            ],
            "answer": 0,
            "why_ar": "mother أم، father أب."
        },
        {
            "id": "Q74",
            "ref": "U2",
            "type": "phrase",
            "prompt": "تريد أن تسأل شخصًا عن عمره.",
            "options": [
                "How old are you?",
                "How are you?",
                "Where are you?",
                "How much is it?"
            ],
            "answer": 0,
            "why_ar": "السؤال عن العمر يبدأ بـ How old."
        },
        {
            "id": "Q75",
            "ref": "U2",
            "type": "m2w",
            "prompt": "والدان",
            "options": [
                "parents",
                "children",
                "siblings",
                "cousins"
            ],
            "answer": 0,
            "why_ar": "parents الوالدان، children الأطفال."
        },
        {
            "id": "Q76",
            "ref": "U3",
            "type": "w2m",
            "prompt": "tomorrow",
            "options": [
                "غدًا",
                "أمس",
                "اليوم",
                "الليلة"
            ],
            "answer": 0,
            "why_ar": "tomorrow غدًا، yesterday أمس."
        },
        {
            "id": "Q77",
            "ref": "U3",
            "type": "m2w",
            "prompt": "ساعة (مدة)",
            "options": [
                "hour",
                "day",
                "week",
                "month"
            ],
            "answer": 0,
            "why_ar": "hour ساعة كمدة زمنية."
        },
        {
            "id": "Q78",
            "ref": "U3",
            "type": "phrase",
            "prompt": "تريد أن تعرف الساعة من شخص.",
            "options": [
                "What time is it?",
                "What day is it?",
                "How old is it?",
                "How much is it?"
            ],
            "answer": 0,
            "why_ar": "السؤال عن الساعة هو What time is it?"
        },
        {
            "id": "Q79",
            "ref": "U5",
            "type": "listen",
            "prompt": "Where is the bathroom?",
            "options": [
                "أين الحمّام؟",
                "كم الساعة؟",
                "ما اسمك؟",
                "كم ثمنه؟"
            ],
            "answer": 0,
            "why_ar": "Where is...? سؤال عن المكان."
        },
        {
            "id": "Q80",
            "ref": "U6",
            "type": "listen",
            "prompt": "How much is it?",
            "options": [
                "كم ثمنه؟",
                "هل لديكم مقاس آخر؟",
                "أين المحل؟",
                "ماذا تريد؟"
            ],
            "answer": 0,
            "why_ar": "How much is it? سؤال عن السعر."
        },
        {
            "id": "Q81",
            "ref": "U8",
            "type": "listen",
            "prompt": "Which bus goes to the airport?",
            "options": [
                "أي حافلة تذهب إلى المطار؟",
                "متى يغادر القطار؟",
                "أين التذكرة؟",
                "كم تستغرق الرحلة؟"
            ],
            "answer": 0,
            "why_ar": "Which bus...? سؤال عن الحافلة المناسبة."
        }
    ],
    "units": [
        {
            "id": "U1",
            "level": "A1",
            "title_ar": "التحيات والتعريف بالنفس",
            "title_en": "Greetings and introductions",
            "goal_ar": "تسلّم، تعرّف بنفسك، وتسأل عن الشخص الآخر في أول دقيقة من أي لقاء.",
            "book_ref": "book p91-95",
            "vocab_ids": [
                "U1-1",
                "U1-2",
                "U1-3",
                "U1-4",
                "U1-5",
                "U1-6",
                "U1-7",
                "U1-8",
                "U1-9",
                "U1-10",
                "U1-11",
                "U1-12",
                "U1-13",
                "U1-14",
                "U1-15",
                "U1-16",
                "U1-17",
                "U1-18",
                "U1-19",
                "U1-20"
            ],
            "sections": [
                {
                    "id": "U1S1",
                    "title_ar": "التحيات والمجاملة",
                    "vocab_ids": [
                        "U1-1",
                        "U1-2",
                        "U1-3",
                        "U1-4",
                        "U1-5",
                        "U1-6",
                        "U1-7",
                        "U1-8",
                        "U1-9",
                        "U1-10"
                    ]
                },
                {
                    "id": "U1S2",
                    "title_ar": "التعريف بالنفس",
                    "vocab_ids": [
                        "U1-11",
                        "U1-12",
                        "U1-13",
                        "U1-14",
                        "U1-15",
                        "U1-16",
                        "U1-17",
                        "U1-18",
                        "U1-19",
                        "U1-20"
                    ]
                }
            ]
        },
        {
            "id": "U2",
            "level": "A1",
            "title_ar": "العائلة والناس",
            "title_en": "Family and people",
            "goal_ar": "تتكلم عن عائلتك وأقاربك وأعمارهم، وتعرف من هو من.",
            "book_ref": "book p18-19",
            "vocab_ids": [
                "U2-1",
                "U2-2",
                "U2-3",
                "U2-4",
                "U2-5",
                "U2-6",
                "U2-7",
                "U2-8",
                "U2-9",
                "U2-10",
                "U2-11",
                "U2-12",
                "U2-13",
                "U2-14",
                "U2-15",
                "U2-16",
                "U2-17",
                "U2-18",
                "U2-19",
                "U2-20"
            ],
            "sections": [
                {
                    "id": "U2S1",
                    "title_ar": "الأسرة المباشرة",
                    "vocab_ids": [
                        "U2-1",
                        "U2-2",
                        "U2-3",
                        "U2-4",
                        "U2-5",
                        "U2-6",
                        "U2-7",
                        "U2-8"
                    ]
                },
                {
                    "id": "U2S2",
                    "title_ar": "الأقارب والعمر",
                    "vocab_ids": [
                        "U2-9",
                        "U2-10",
                        "U2-11",
                        "U2-12",
                        "U2-13",
                        "U2-14",
                        "U2-15",
                        "U2-16",
                        "U2-17",
                        "U2-18",
                        "U2-19",
                        "U2-20"
                    ]
                }
            ]
        },
        {
            "id": "U3",
            "level": "A1",
            "title_ar": "الوقت والمال",
            "title_en": "Time and money",
            "goal_ar": "تقول الساعة والتاريخ والثمن، وتسأل عن الوقت والموعد.",
            "book_ref": "book p7-13",
            "vocab_ids": [
                "U3-5",
                "U3-6",
                "U3-7",
                "U3-8",
                "U3-9",
                "U3-10",
                "U3-11",
                "U3-12",
                "U3-13",
                "U3-14",
                "U3-15",
                "U3-16",
                "U3-17",
                "U3-18",
                "U3-19",
                "U3-20"
            ],
            "sections": [
                {
                    "id": "U3S1",
                    "title_ar": "النقود والسعر",
                    "vocab_ids": [
                        "U3-5",
                        "U3-6"
                    ]
                },
                {
                    "id": "U3S2",
                    "title_ar": "الوقت والتاريخ",
                    "vocab_ids": [
                        "U3-7",
                        "U3-8",
                        "U3-9",
                        "U3-10",
                        "U3-11",
                        "U3-12",
                        "U3-13"
                    ]
                },
                {
                    "id": "U3S3",
                    "title_ar": "أوقات اليوم",
                    "vocab_ids": [
                        "U3-14",
                        "U3-15",
                        "U3-16",
                        "U3-17",
                        "U3-18",
                        "U3-19",
                        "U3-20"
                    ]
                }
            ]
        },
        {
            "id": "U4",
            "level": "A1",
            "title_ar": "الطعام والشراب",
            "title_en": "Food and drink",
            "goal_ar": "تطلب أكلًا وشربًا، وتسأل عن السعر، وتعبر عمّا تحب وما لا تحب.",
            "book_ref": "book p23-28",
            "vocab_ids": [
                "U4-1",
                "U4-2",
                "U4-3",
                "U4-4",
                "U4-5",
                "U4-6",
                "U4-7",
                "U4-8",
                "U4-9",
                "U4-10",
                "U4-11",
                "U4-12",
                "U4-13",
                "U4-14",
                "U4-15",
                "U4-16",
                "U4-17",
                "U4-18",
                "U4-19",
                "U4-20",
                "U4-21",
                "U4-22",
                "U4-23"
            ],
            "sections": [
                {
                    "id": "U4S1",
                    "title_ar": "الطعام والشراب",
                    "vocab_ids": [
                        "U4-1",
                        "U4-2",
                        "U4-3",
                        "U4-4",
                        "U4-5",
                        "U4-6",
                        "U4-7",
                        "U4-8",
                        "U4-9",
                        "U4-10",
                        "U4-11",
                        "U4-12",
                        "U4-13",
                        "U4-23"
                    ]
                },
                {
                    "id": "U4S2",
                    "title_ar": "في المطعم",
                    "vocab_ids": [
                        "U4-14",
                        "U4-15",
                        "U4-16",
                        "U4-17",
                        "U4-18",
                        "U4-19",
                        "U4-20",
                        "U4-21",
                        "U4-22"
                    ]
                }
            ]
        },
        {
            "id": "U5",
            "level": "A1",
            "title_ar": "البيت والأشياء اليومية",
            "title_en": "The house and everyday objects",
            "goal_ar": "تسمّي غرف بيتك وأثاثه وأدواته، وتقول أين الأشياء.",
            "book_ref": "book p48-57",
            "vocab_ids": [
                "U5-1",
                "U5-2",
                "U5-3",
                "U5-4",
                "U5-5",
                "U5-6",
                "U5-7",
                "U5-8",
                "U5-9",
                "U5-10",
                "U5-11",
                "U5-12",
                "U5-13",
                "U5-14",
                "U5-15",
                "U5-16",
                "U5-17",
                "U5-18",
                "U5-19",
                "U5-20"
            ],
            "sections": [
                {
                    "id": "U5S1",
                    "title_ar": "البيت والغرف",
                    "vocab_ids": [
                        "U5-1",
                        "U5-2",
                        "U5-3",
                        "U5-4",
                        "U5-5",
                        "U5-6",
                        "U5-7",
                        "U5-8",
                        "U5-9",
                        "U5-10",
                        "U5-11"
                    ]
                },
                {
                    "id": "U5S2",
                    "title_ar": "أشياء البيت وأفعاله",
                    "vocab_ids": [
                        "U5-12",
                        "U5-13",
                        "U5-14",
                        "U5-15",
                        "U5-16",
                        "U5-17",
                        "U5-18",
                        "U5-19",
                        "U5-20"
                    ]
                }
            ]
        },
        {
            "id": "U6",
            "level": "A1",
            "title_ar": "الملابس والشراء",
            "title_en": "Clothes and shopping",
            "goal_ar": "تشتري ملابس، تسأل عن المقاس واللون والسعر، وتدفع.",
            "book_ref": "book p20-22, 100-103",
            "vocab_ids": [
                "U6-1",
                "U6-2",
                "U6-3",
                "U6-4",
                "U6-5",
                "U6-6",
                "U6-7",
                "U6-8",
                "U6-9",
                "U6-10",
                "U6-11",
                "U6-12",
                "U6-13",
                "U6-14",
                "U6-15",
                "U6-16",
                "U6-17",
                "U6-18",
                "U6-19",
                "U6-20"
            ],
            "sections": [
                {
                    "id": "U6S1",
                    "title_ar": "الملابس",
                    "vocab_ids": [
                        "U6-1",
                        "U6-2",
                        "U6-3",
                        "U6-4",
                        "U6-5",
                        "U6-6",
                        "U6-7",
                        "U6-8"
                    ]
                },
                {
                    "id": "U6S2",
                    "title_ar": "اللون والمقاس",
                    "vocab_ids": [
                        "U6-9",
                        "U6-10",
                        "U6-11",
                        "U6-12"
                    ]
                },
                {
                    "id": "U6S3",
                    "title_ar": "الشراء والثمن",
                    "vocab_ids": [
                        "U6-13",
                        "U6-14",
                        "U6-15",
                        "U6-16",
                        "U6-17",
                        "U6-18",
                        "U6-19",
                        "U6-20"
                    ]
                }
            ]
        },
        {
            "id": "U7",
            "level": "A1",
            "title_ar": "الجسم والصحة والشعور",
            "title_en": "Body, health and feelings",
            "goal_ar": "تقول ما يؤلمك، وتشتري دواء، وتعبر عن شعورك.",
            "book_ref": "book p15-17, 104-105",
            "vocab_ids": [
                "U7-1",
                "U7-2",
                "U7-3",
                "U7-4",
                "U7-5",
                "U7-6",
                "U7-7",
                "U7-8",
                "U7-9",
                "U7-10",
                "U7-11",
                "U7-12",
                "U7-13",
                "U7-14",
                "U7-15",
                "U7-16",
                "U7-17",
                "U7-18"
            ],
            "sections": [
                {
                    "id": "U7S1",
                    "title_ar": "أعضاء الجسم",
                    "vocab_ids": [
                        "U7-1",
                        "U7-2",
                        "U7-3",
                        "U7-4",
                        "U7-5",
                        "U7-6"
                    ]
                },
                {
                    "id": "U7S2",
                    "title_ar": "الصحة والمرض",
                    "vocab_ids": [
                        "U7-7",
                        "U7-8",
                        "U7-9",
                        "U7-10",
                        "U7-11",
                        "U7-12"
                    ]
                },
                {
                    "id": "U7S3",
                    "title_ar": "الشعور",
                    "vocab_ids": [
                        "U7-13",
                        "U7-14",
                        "U7-15",
                        "U7-16",
                        "U7-17",
                        "U7-18"
                    ]
                }
            ]
        },
        {
            "id": "U8",
            "level": "A1",
            "title_ar": "العمل والدراسة والمواصلات",
            "title_en": "Work, school and getting around",
            "goal_ar": "تتكلم عن عملك ودراستك، وتسأل عن الطريق والتذكرة والمواصلات.",
            "book_ref": "book p58-59, 66-71, 116-122",
            "vocab_ids": [
                "U8-1",
                "U8-2",
                "U8-3",
                "U8-4",
                "U8-5",
                "U8-6",
                "U8-7",
                "U8-8",
                "U8-9",
                "U8-10",
                "U8-11",
                "U8-12",
                "U8-13",
                "U8-14",
                "U8-15",
                "U8-16",
                "U8-17",
                "U8-18",
                "U8-19",
                "U8-20",
                "U8-21",
                "U8-22",
                "U8-23",
                "U8-24",
                "U8-25",
                "U8-26",
                "U8-27",
                "U8-28",
                "U8-29"
            ],
            "sections": [
                {
                    "id": "U8S1",
                    "title_ar": "العمل والدراسة",
                    "vocab_ids": [
                        "U8-1",
                        "U8-2",
                        "U8-3",
                        "U8-4",
                        "U8-5",
                        "U8-6",
                        "U8-8"
                    ]
                },
                {
                    "id": "U8S2",
                    "title_ar": "المواصلات والاتجاهات",
                    "vocab_ids": [
                        "U8-9",
                        "U8-10",
                        "U8-11",
                        "U8-12",
                        "U8-13",
                        "U8-14",
                        "U8-15",
                        "U8-16",
                        "U8-17",
                        "U8-18",
                        "U8-19",
                        "U8-20",
                        "U8-21",
                        "U8-22",
                        "U8-29"]
                },
                {
                    "id": "U8S3",
                    "title_ar": "التعبير عن الوقت",
                    "vocab_ids": [
                        "U8-23",
                        "U8-24",
                        "U8-25",
                        "U8-26",
                        "U8-27",
                        "U8-28"
                    ]
                }
            ]
        }
,
        {
            "id": "U9",
            "level": "A1",
            "title_ar": "الماضي: ما حدث",
            "title_en": "the past",
            "goal_ar": "أن تحكي ما حدث أمس، وتسأل عنه، وتنفيه.",
            "book_ref": "",
            "vocab_ids": [
                "U9-1",
                "U9-2",
                "U9-3",
                "U9-4",
                "U9-5",
                "U9-6",
                "U9-7",
                "U9-8",
                "U9-11",
                "U9-12",
                "U9-13",
                "U9-14",
                "U9-15",
                "U9-16",
                "U9-17",
                "U9-18",
                "U9-19",
                "U9-20",
                "U9-21",
                "U9-22",
                "U9-23"
            ],
            "sections": [
                {
                    "id": "U9S1",
                    "title_ar": "أفعال الماضي الشاذة",
                    "vocab_ids": [
                        "U9-1",
                        "U9-2",
                        "U9-3",
                        "U9-4",
                        "U9-5",
                        "U9-6",
                        "U9-7",
                        "U9-8"
                    ]
                },
                {
                    "id": "U9S2",
                    "title_ar": "ضمائر غير محددة",
                    "vocab_ids": [
                        "U9-11",
                        "U9-12",
                        "U9-13",
                        "U9-14",
                        "U9-15",
                        "U9-16",
                        "U9-17"
                    ]
                },
                {
                    "id": "U9S3",
                    "title_ar": "كلمات السؤال والكم",
                    "vocab_ids": [
                        "U9-18",
                        "U9-19",
                        "U9-20",
                        "U9-21",
                        "U9-22",
                        "U9-23"
                    ]
                }
            ]
        }    ],
    "topics": [
        {
            "id": "T01",
            "title_ar": "وصف الأشياء",
            "title_en": "describing things",
            "vocab_ids": []
        },
        {
            "id": "T02",
            "title_ar": "كلمات مساعدة",
            "title_en": "function words",
            "vocab_ids": []
        },
        {
            "id": "T03",
            "title_ar": "أفعال شائعة",
            "title_en": "common verbs",
            "vocab_ids": []
        },
        {
            "id": "T04",
            "title_ar": "الأماكن والاتجاهات",
            "title_en": "places and directions",
            "vocab_ids": []
        },
        {
            "id": "T05",
            "title_ar": "الناس والعلاقات",
            "title_en": "people and relationships",
            "vocab_ids": [
                "T05-3",
                "T05-1",
                "T05-2",
                "T05-4"
            ]
        },
        {
            "id": "T06",
            "title_ar": "الرياضة ووقت الفراغ",
            "title_en": "sports and free time",
            "vocab_ids": []
        },
        {
            "id": "T07",
            "title_ar": "الحيوانات",
            "title_en": "animals",
            "vocab_ids": [
                "T07-1",
                "T07-3",
                "T07-5",
                "T07-2",
                "T07-4",
                "T07-6",
                "T07-7"
            ]
        },
        {
            "id": "T08",
            "title_ar": "كلمات عامة ومجردة",
            "title_en": "general and abstract",
            "vocab_ids": [
                "T08-1",
                "T08-2",
                "T08-3"
            ]
        },
        {
            "id": "T09",
            "title_ar": "المشاعر",
            "title_en": "feelings",
            "vocab_ids": []
        },
        {
            "id": "T10",
            "title_ar": "الطبيعة والطقس",
            "title_en": "nature and weather",
            "vocab_ids": [
                "T10-7",
                "T10-5",
                "T10-3",
                "T10-4",
                "T10-6",
                "T10-2",
                "T10-1"
            ]
        },
        {
            "id": "T11",
            "title_ar": "التقنية والتواصل",
            "title_en": "technology and communication",
            "vocab_ids": []
        },
        {
            "id": "T12",
            "title_ar": "الألوان والأشكال",
            "title_en": "colours and shapes",
            "vocab_ids": [
                "T12-1",
                "T12-5",
                "T12-8",
                "T12-2",
                "T12-6",
                "T12-3",
                "T12-4",
                "T12-7"
            ]
        },
        {
            "id": "T13",
            "title_ar": "التسوق والنقود",
            "title_en": "shopping and money",
            "vocab_ids": [
                "T13-1",
                "T13-2"
            ]
        },
        {
            "id": "T14",
            "title_ar": "العائلة",
            "title_en": "family",
            "vocab_ids": [
                "T14-4",
                "T14-5",
                "T14-1",
                "T14-2",
                "T14-3"
            ]
        },
        {
            "id": "T15",
            "title_ar": "السفر والمواصلات",
            "title_en": "transport and travel",
            "vocab_ids": [
                "T15-3",
                "T15-4",
                "T15-7",
                "T15-5",
                "T15-1",
                "T15-6",
                "T15-2"
            ]
        },
        {
            "id": "T16",
            "title_ar": "الملابس",
            "title_en": "clothes",
            "vocab_ids": [
                "T16-2",
                "T16-3",
                "T16-4",
                "T16-6",
                "T16-5",
                "T16-1",
                "T16-7"
            ]
        },
        {
            "id": "T17",
            "title_ar": "الجسم والصحة",
            "title_en": "body and health",
            "vocab_ids": [
                "T17-2",
                "T17-5",
                "T17-6",
                "T17-4",
                "T17-10",
                "T17-9",
                "T17-1",
                "T17-8",
                "T17-11",
                "T17-7",
                "T17-3"
            ]
        },
        {
            "id": "T18",
            "title_ar": "البيت",
            "title_en": "the house",
            "vocab_ids": [
                "T18-7",
                "T18-4",
                "T18-5",
                "T18-11",
                "T18-6",
                "T18-2",
                "T18-9",
                "T18-10",
                "T18-3",
                "T18-8",
                "T18-1"
            ]
        },
        {
            "id": "T19",
            "title_ar": "الأماكن والاتجاهات",
            "title_en": "places and directions",
            "vocab_ids": [
                "T19-7",
                "T19-14",
                "T19-11",
                "T19-15",
                "T19-16",
                "T19-5",
                "T19-6",
                "T19-17",
                "T19-12",
                "T19-3",
                "T19-10",
                "T19-1",
                "T19-13",
                "T19-9",
                "T19-2",
                "T19-4",
                "T19-8"
            ]
        },
        {
            "id": "T20",
            "title_ar": "الرياضة ووقت الفراغ",
            "title_en": "sports and free time",
            "vocab_ids": [
                "T20-16",
                "T20-8",
                "T20-13",
                "T20-1",
                "T20-7",
                "T20-18",
                "T20-17",
                "T20-4",
                "T20-5",
                "T20-11",
                "T20-15",
                "T20-9",
                "T20-2",
                "T20-6",
                "T20-10",
                "T20-14",
                "T20-3",
                "T20-12"
            ]
        },
        {
            "id": "T21",
            "title_ar": "الطعام والشراب",
            "title_en": "food and drink",
            "vocab_ids": [
                "T21-3",
                "T21-13",
                "T21-9",
                "T21-14",
                "T21-10",
                "T21-11",
                "T21-15",
                "T21-1",
                "T21-18",
                "T21-16",
                "T21-5",
                "T21-6",
                "T21-19",
                "T21-17",
                "T21-4",
                "T21-2",
                "T21-20",
                "T21-12",
                "T21-8",
                "T21-7"
            ]
        },
        {
            "id": "T22",
            "title_ar": "أفعال شائعة",
            "title_en": "common verbs",
            "vocab_ids": [
                "T22-7",
                "T22-13",
                "T22-14",
                "T22-25",
                "T22-20",
                "T22-17",
                "T22-9",
                "T22-11",
                "T22-16",
                "T22-21",
                "T22-18",
                "T22-28",
                "T22-8",
                "T22-22",
                "T22-10",
                "T22-12",
                "T22-24",
                "T22-23",
                "T22-15",
                "T22-27",
                "T22-26",
                "T22-6",
                "T22-19",
                "T22-1",
                "T22-2",
                "T22-3",
                "T22-4",
                "T22-5"
            ]
        },
        {
            "id": "T23",
            "title_ar": "العمل والدراسة",
            "title_en": "work and study",
            "vocab_ids": [
                "T23-1",
                "T23-2",
                "T23-3",
                "T23-7",
                "T23-6",
                "T23-13",
                "T23-21",
                "T23-4",
                "T23-20",
                "T23-5",
                "T23-34",
                "T23-28",
                "T23-26",
                "T23-35",
                "T23-17",
                "T23-18",
                "T23-11",
                "T23-12",
                "T23-15",
                "T23-30",
                "T23-25",
                "T23-8",
                "T23-24",
                "T23-14",
                "T23-33",
                "T23-10",
                "T23-19",
                "T23-27",
                "T23-32",
                "T23-16",
                "T23-22",
                "T23-23",
                "T23-31",
                "T23-29",
                "T23-9"
            ]
        },
        {
            "id": "T24",
            "title_ar": "وصف الأشياء",
            "title_en": "describing things",
            "vocab_ids": [
                "T24-3",
                "T24-32",
                "T24-33",
                "T24-30",
                "T24-21",
                "T24-11",
                "T24-14",
                "T24-15",
                "T24-23",
                "T24-1",
                "T24-9",
                "T24-4",
                "T24-13",
                "T24-19",
                "T24-18",
                "T24-7",
                "T24-8",
                "T24-16",
                "T24-27",
                "T24-12",
                "T24-22",
                "T24-24",
                "T24-38",
                "T24-10",
                "T24-31",
                "T24-26",
                "T24-17",
                "T24-5",
                "T24-36",
                "T24-35",
                "T24-28",
                "T24-34",
                "T24-25",
                "T24-29",
                "T24-6",
                "T24-37",
                "T24-20",
                "T24-2"
            ]
        },
        {
            "id": "T25",
            "title_ar": "الشعور والحالة",
            "title_en": "feelings",
            "vocab_ids": [
                "T25-6",
                "T25-7",
                "T25-3",
                "T25-5",
                "T25-2",
                "T25-4",
                "T25-8",
                "T25-1",
                "T25-9"
            ]
        },
        {
            "id": "T26",
            "title_ar": "التحيات",
            "title_en": "greetings",
            "vocab_ids": [
                "T26-2",
                "T26-5",
                "T26-6",
                "T26-3",
                "T26-4",
                "T26-1"
            ]
        },
        {
            "id": "T27",
            "title_ar": "التقنية والتواصل",
            "title_en": "technology and communication",
            "vocab_ids": [
                "T27-1",
                "T27-8",
                "T27-3",
                "T27-5",
                "T27-2",
                "T27-6",
                "T27-7",
                "T27-4"
            ]
        },
        {
            "id": "T28",
            "title_ar": "الأرقام والوقت والأيام والشهور",
            "title_en": "numbers, time, days and months",
            "vocab_ids": [
                "T28-1",
                "T28-2",
                "T28-3",
                "T28-4",
                "T28-5",
                "T28-6",
                "T28-7",
                "T28-8",
                "T28-9",
                "T28-10",
                "T28-11",
                "T28-12",
                "T28-63",
                "T28-13",
                "T28-14",
                "T28-15",
                "T28-16",
                "T28-17",
                "T28-18",
                "T28-19",
                "T28-20",
                "T28-21",
                "T28-22",
                "T28-64",
                "T28-65",
                "T28-23",
                "T28-25",
                "T28-24",
                "T28-43",
                "T28-26",
                "T28-27",
                "T28-28",
                "T28-29",
                "T28-30",
                "T28-31",
                "T28-32",
                "T28-33",
                "T28-34",
                "T28-35",
                "T28-37",
                "T28-36",
                "T28-38",
                "T28-39",
                "T28-40",
                "T28-41",
                "T28-42",
                "T28-44",
                "T28-45",
                "T28-46",
                "T28-47",
                "T28-48",
                "T28-66",
                "T28-49",
                "T28-50",
                "T28-51",
                "T28-52",
                "T28-53",
                "T28-54",
                "T28-55",
                "T28-56",
                "T28-57",
                "T28-58",
                "T28-59",
                "T28-60",
                "T28-61",
                "T28-62"
            ]
        },
        {
            "id": "T29",
            "title_ar": "كلمات الربط والضمائر",
            "title_en": "function words",
            "vocab_ids": [
                "T29-28",
                "T29-65",
                "T29-24",
                "T29-43",
                "T29-30",
                "T29-57",
                "T29-51",
                "T29-33",
                "T29-26",
                "T29-25",
                "T29-56",
                "T29-49",
                "T29-36",
                "T29-66",
                "T29-67",
                "T29-27",
                "T29-31",
                "T29-42",
                "T29-48",
                "T29-47",
                "T29-11",
                "T29-52",
                "T29-46",
                "T29-1",
                "T29-2",
                "T29-15",
                "T29-3",
                "T29-4",
                "T29-5",
                "T29-6",
                "T29-7",
                "T29-37",
                "T29-29",
                "T29-55",
                "T29-20",
                "T29-39",
                "T29-23",
                "T29-63",
                "T29-53",
                "T29-8",
                "T29-9",
                "T29-13",
                "T29-44",
                "T29-35",
                "T29-32",
                "T29-34",
                "T29-21",
                "T29-22",
                "T29-17",
                "T29-41",
                "T29-12",
                "T29-40",
                "T29-18",
                "T29-16",
                "T29-10",
                "T29-14",
                "T29-45",
                "T29-50",
                "T29-54",
                "T29-58",
                "T29-59",
                "T29-60",
                "T29-61",
                "T29-62",
                "T29-64",
                "T29-19",
                "T29-38"
            ]
        }
    ]
};
