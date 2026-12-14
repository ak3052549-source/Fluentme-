import "react";
import "react/jsx-runtime";
// src/data/core.ts
var CORE = {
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
			"id": "G1",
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
			"common_mistake_ar": "بعد حرف الجر نستخدم ضمير المفعول.\nالخطأ|with I\nالصواب|with me",
			"example": "This is my friend. She is a teacher. I live with her. That book is mine.",
			"quiz_ids": [
				"Q61",
				"Q62",
				"Q63"
			]
		},
		{
			"id": "G2",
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
			"common_mistake_ar": "نسيان الفعل مع الصفة أو الاسم.\nالخطأ|She tired\nالصواب|She is tired",
			"example": "I am from Canada. My friend is a doctor. We are at home.",
			"quiz_ids": [
				"Q3",
				"Q35",
				"Q56"
			]
		},
		{
			"id": "G3",
			"order": 3,
			"level": "A1",
			"title_ar": "أدوات التعريف والتنكير",
			"title_en": "Articles: a / an / the",
			"book_ref": "book p145-146",
			"rule_ar": "نستخدم a قبل الاسم المفرد الذي يبدأ بحرف ساكن، و an قبل حرف متحرك (a, e, i, o, u). ونستخدم the عندما يكون الشيء معروفًا أو ذُكر قبل ذلك. ولا نستخدم أداة قبل الجمع العام أو الأسماء غير المعدودة.",
			"forms": [
				{
					"label": "a",
					"example": "a book / a car / a university"
				},
				{
					"label": "an",
					"example": "an apple / an hour / an engineer"
				},
				{
					"label": "the",
					"example": "I saw the moon last night. / The capital of France is Paris."
				},
				{
					"label": "بدون أداة",
					"example": "I like coffee. / Cats are nice."
				}
			],
			"common_mistake_ar": "حرف a قبل صوت ساكن، و an قبل صوت متحرك\nالخطأ|a hour\nالصواب|an hour",
			"example": "I want to buy an umbrella. Have you got a pen? The pen on the table is mine.",
			"quiz_ids": [
				"Q64",
				"Q65",
				"Q66"
			]
		},
		{
			"id": "G4",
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
			"common_mistake_ar": "this مع الجمع.\nالخطأ|This are my books\nالصواب|These are my books",
			"example": "This is my phone. Those are their children. These shoes are nice.",
			"quiz_ids": [
				"Q53",
				"Q67",
				"Q68"
			]
		},
		{
			"id": "G5",
			"order": 5,
			"level": "A1",
			"title_ar": "have / has للتعبير عن الملك",
			"title_en": "have / has got",
			"book_ref": "book p136-137",
			"rule_ar": "نستخدم have مع I/you/we/they، و has مع he/she/it. للنفي: don't have / doesn't have، أو haven't got / hasn't got. وللسؤال: Do you have...? / Have you got...?",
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
			"common_mistake_ar": "has مع I أو have مع she.\nالخطأ|She have\nالصواب|She has",
			"example": "I have two sisters. Does he have a car? We've got a small house.",
			"quiz_ids": [
				"Q8",
				"Q69",
				"Q70"
			]
		},
		{
			"id": "G6",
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
			"common_mistake_ar": "حذف s مع he/she/it، أو إضافتها بعد does.\nالخطأ|Does he likes\nالصواب|Does he like",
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
			"id": "G7",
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
			"common_mistake_ar": "نسيان الفعل المساعد.\nالخطأ|She reading\nالصواب|She is reading",
			"example": "I am learning English now. What are you doing? They are not working today.",
			"quiz_ids": [
				"Q49",
				"Q71",
				"Q72"
			]
		},
		{
			"id": "G8",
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
			"common_mistake_ar": "إضافة to أو s.\nالخطأ|She can swims ولا She can to swim\nالصواب|She can swim",
			"example": "Can you speak English? I can't find my keys. Can I pay by card?",
			"quiz_ids": ["Q38", "Q46"]
		},
		{
			"id": "G9",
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
			"common_mistake_ar": "أيام الأسبوع تأخذ on، والمواقف تأخذ at\nالخطأ|in Sunday\nالصواب|on Sunday",
			"example": "I get up at seven in the morning. We meet on Friday. The keys are on the table.",
			"quiz_ids": ["Q31", "Q41"]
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
			"rule_ar": "was و were هما كان و كانت. was مع I و he و she و it، و were مع you و we و they، وبلا فعل مساعد: نقول I was tired لا I am tired yesterday.",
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
			"common_mistake_ar": "الفعل was يأتي مع I\nالخطأ|I were tired\nالصواب|I was tired",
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
					"accept": ["I was at work yesterday."],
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
			"rule_ar": "very تأتي قبل الصفة: very tired. و and تجمع صفتين متوافقتين، و but تفصل بين صفتين متعارضتين: tired but happy.",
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
			"common_mistake_ar": "very تصف الصفة لا الفعل\nالخطأ|I very like it\nالصواب|I really like it",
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
					"accept": ["I really like this food.", "I like this food very much."],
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
			"rule_ar": "السؤال بتقديم am/is/are على الفاعل: Are you working? والجواب القصير يعيد الفعل المساعد نفسه: Yes, I am / No, I'm not.",
			"forms": [{
				"label": "سؤال",
				"example": "Are you working now? / Is she eating? / What are you doing?"
			}, {
				"label": "جواب قصير",
				"example": "Yes, I am. / No, I'm not. / Yes, she is. / No, she isn't."
			}],
			"common_mistake_ar": "سؤال المضارع المستمر يبدأ بـ Are\nالخطأ|Do you working?\nالصواب|Are you working?",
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
					"accept": ["Are you working now?"],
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
			"rule_ar": "السؤال يبدأ بأداة السؤال ثم do أو does ثم الفاعل ثم الفعل في المصدر: Where do you work? What does she want?",
			"forms": [{
				"label": "do مع I/you/we/they",
				"example": "Where do you work? / When do you study?"
			}, {
				"label": "does مع he/she/it",
				"example": "What does she want? / Where does he live?"
			}],
			"common_mistake_ar": "السؤال في المضارع البسيط يحتاج do بعد الأداة\nالخطأ|Where you work?\nالصواب|Where do you work?",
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
					"accept": ["What does she want?"],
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
			"rule_ar": "because تصل السبب بالنتيجة: I am tired because I work a lot. ولا تجتمع مع so في الجملة نفسها.",
			"forms": [{
				"label": "السبب بعد النتيجة",
				"example": "I am tired because I work a lot."
			}, {
				"label": "السبب في البداية",
				"example": "Because it was late, I went home."
			}],
			"common_mistake_ar": "because و so تؤديان المعنى نفسه، فلا تجتمعان في جملة\nالخطأ|Because I was tired, so I went home\nالصواب|Because I was tired, I went home",
			"example": "I am tired because I work a lot. / I study English because I want a better job.",
			"examples": [
				"I am tired because I work a lot.",
				"I study English because I want a better job.",
				"Because it was late, I went home."
			],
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
					"accept": ["Because I was tired, I went home.", "I went home because I was tired."],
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
			"rule_ar": "الماضي المنتظم بإضافة ed إلى الفعل: work تصبح worked، و live تصبح lived. والفعل المنتهي بحرف ساكن ثم y يقلبها إلى i: study تصبح studied.",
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
			"common_mistake_ar": "yesterday تحتاج ماضيًا\nالخطأ|I study English yesterday\nالصواب|I studied English yesterday",
			"example": "I worked at home yesterday. / She studied English last week.",
			"examples": [
				"I worked at home yesterday.",
				"She studied English last week.",
				"We walked to the station."
			],
			"exercises": [
				{
					"kind": "choice",
					"q": "I ___ at home yesterday.",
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
					"accept": ["I studied English yesterday."],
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
			"title_ar": "can مرة أخرى: الطلب والإذن",
			"title_en": "can for requests and permission",
			"book_ref": "",
			"rule_ar": "لطلب شيء نبدأ بـ Can I: Can I have the menu, please? وللإذن: Can I open the window? والجواب Yes, of course أو Sorry, not now. وللطلب من شخص آخر: Can you help me? وبعد can يأتي الفعل في المصدر بلا to.",
			"forms": [
				{
					"label": "طلب شيء",
					"example": "Can I have the menu, please? / Can I have some water?"
				},
				{
					"label": "إذن",
					"example": "Can I open the window? / Can I sit here?"
				},
				{
					"label": "طلب من شخص",
					"example": "Can you help me? / Can you say that again?"
				},
				{
					"label": "الجواب",
					"example": "Yes, of course. / Sorry, not now."
				}
			],
			"common_mistake_ar": "بدء الطلب بـ I can.\nالخطأ|I can have the bill\nالصواب|Can I have the bill?",
			"example": "Can I have the bill, please? / Can you help me? / Yes, of course.",
			"examples": [
				"Can I have the bill, please?",
				"Can I sit here?",
				"Can you help me?"
			],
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
					"accept": ["Can I have the bill?", "Can I have the bill, please?"],
					"why": "الطلب سؤال يبدأ بـ Can I."
				},
				{
					"kind": "order",
					"tokens": [
						"I",
						"Can",
						"?",
						"have",
						"the",
						"menu"
					],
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
					"accept": ["Can I have the bill?", "Can I have the bill, please?"],
					"why": "Can I have the bill, please?"
				}
			],
			"quiz_ids": [],
			"words_used": [
				"please",
				"bill",
				"menu",
				"window",
				"help",
				"bag",
				"sorry",
				"open"
			]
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
			"rule_ar": "let's + الفعل في المصدر للاقتراح: Let's go. والنفي Let's not go.",
			"forms": [{
				"label": "اقتراح",
				"example": "Let's go. / Let's study together."
			}, {
				"label": "نفي",
				"example": "Let's not go now."
			}],
			"common_mistake_ar": "بعد let's يجيء الفعل بلا to\nالخطأ|Let's to go\nالصواب|Let's go",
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
					"accept": ["Let's take a taxi."],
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
			"rule_ar": "must للالتزام: I must study. والنفي must not يمنع الفعل: You must not eat here.",
			"forms": [{
				"label": "التزام",
				"example": "I must study tonight. / You must wear a coat."
			}, {
				"label": "منع",
				"example": "You must not eat in the classroom."
			}],
			"common_mistake_ar": "بعد must يجيء الفعل بلا to\nالخطأ|I must to study\nالصواب|I must study",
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
					"accept": ["I must study tonight."],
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
			"rule_ar": "will للمستقبل، ولا تتغير مع الضمائر، وبعدها المصدر: I will call you tomorrow. والنفي won't.",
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
			"common_mistake_ar": "بعد will يجيء الفعل بلا to\nالخطأ|I will to call\nالصواب|I will call",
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
					"accept": ["I will call you tomorrow."],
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
			"rule_ar": "المضارع البسيط للعادة، والمستمر لما يحدث الآن: I work every day, but I am working now.",
			"forms": [{
				"label": "عادة",
				"example": "I work every day. / She studies in the morning."
			}, {
				"label": "الآن",
				"example": "I am working now. / She is studying now."
			}],
			"common_mistake_ar": "العادة تأخذ المضارع البسيط بلا am\nالخطأ|I am work every day\nالصواب|I work every day",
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
					"accept": ["I work every day."],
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
					"label": "لا تتغير",
					"example": "tell -> told / sit -> sat"
				}
			],
			"common_mistake_ar": "ماضي go هو went\nالخطأ|I goed\nالصواب|I went",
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
					"accept": ["I went home early."],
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
			"rule_ar": "النفي في الماضي بـ didn't ثم الفعل في المصدر: I didn't go. والفعل بعدها لا يأخذ ed.",
			"forms": [{
				"label": "منفي",
				"example": "I didn't go. / She didn't see the message."
			}, {
				"label": "اختصار",
				"example": "did not -> didn't"
			}],
			"common_mistake_ar": "بعد didn't يعود الفعل إلى المصدر\nالخطأ|I didn't went\nالصواب|I didn't go",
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
					"accept": ["I didn't go to work."],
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
			"rule_ar": "السؤال بـ Did ثم الفاعل ثم المصدر: Did you go? والجواب القصير Yes, I did / No, I didn't.",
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
			"common_mistake_ar": "بعد Did يعود الفعل إلى المصدر\nالخطأ|Did you went?\nالصواب|Did you go?",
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
					"tokens": [
						"?",
						"see",
						"the",
						"Did",
						"you",
						"message"
					],
					"answer": "Did you see the message?",
					"why": "Did ثم الفاعل ثم المصدر."
				},
				{
					"kind": "fix",
					"wrong": "Did you went home?",
					"accept": ["Did you go home?"],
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
			"rule_ar": "something و someone في الإثبات، و anything و anyone في النفي والسؤال، و nothing و nobody تنفي وحدها: I have something / I don't have anything / I have nothing.",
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
			"common_mistake_ar": "نفيان في جملة واحدة خطأ\nالخطأ|I don't have nothing\nالصواب|I don't have anything",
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
					"accept": ["I don't have anything.", "I have nothing."],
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
			"forms": [{
				"label": "مفرد",
				"example": "I / you / he / she / it"
			}, {
				"label": "جمع",
				"example": "we / you / they"
			}],
			"common_mistake_ar": "الصديق شخص، والضمير المناسب له هو he\nالخطأ|It is my friend\nالصواب|He is my friend",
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
					"why": "sister أنثى، فنستخدم She."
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
					"accept": ["He is my friend."],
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
			"forms": [{
				"label": "كامل",
				"example": "I am a student. / She is a teacher. / They are friends."
			}, {
				"label": "مختصر",
				"example": "I'm a student. / She's a teacher. / They're friends."
			}],
			"common_mistake_ar": "الجملة تحتاج فعل الكينونة is قبل الاسم\nالخطأ|She teacher\nالصواب|She is a teacher",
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
					"accept": ["She is a teacher."],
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
			"rule_ar": "النفي بإضافة not بعد am أو is أو are: I am not late، و She isn't here، و They aren't students.",
			"forms": [{
				"label": "كامل",
				"example": "I am not late. / She is not here. / They are not students."
			}, {
				"label": "مختصر",
				"example": "I'm not late. / She isn't here. / They aren't students."
			}],
			"common_mistake_ar": "النفي في جملة الكينونة يكون بـ not بعد الفعل\nالخطأ|I no late\nالصواب|I am not late",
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
					"accept": ["I am not late."],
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
			"rule_ar": "السؤال بتقديم am أو is أو are على الفاعل: Are you a student? والجواب القصير Yes, I am أو No, I'm not.",
			"forms": [{
				"label": "سؤال",
				"example": "Are you a student? / Is she your friend? / Are they here?"
			}, {
				"label": "جواب قصير",
				"example": "Yes, I am. / No, I'm not. / Yes, she is. / No, they aren't."
			}],
			"common_mistake_ar": "فعل الكينونة يسأل بتقديم are على الفاعل\nالخطأ|Do you are a student\nالصواب|Are you a student?",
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
					"accept": ["Are you a student?"],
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
			"forms": [{
				"label": "مفرد",
				"example": "This is my friend. / That is my friend."
			}, {
				"label": "جمع",
				"example": "These are my friends. / Those are my friends."
			}],
			"common_mistake_ar": "friends جمع، والجمع القريب يأخذ these\nالخطأ|This are my friends\nالصواب|These are my friends",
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
					"accept": ["These are my friends."],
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
			"words_used": ["friend", "book"],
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
			"common_mistake_ar": "العدد أكثر من واحد يحتاج اسمًا في الجمع\nالخطأ|two brother\nالصواب|two brothers",
			"example": "She has two brothers. / My aunt has three children.",
			"examples": [
				"She has two brothers.",
				"My aunt has three children.",
				"The children are at home."
			],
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
					"accept": ["She has two brothers."],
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
			"forms": [{
				"label": "شاذ",
				"example": "child -> children / man -> men / woman -> women"
			}, {
				"label": "للمقارنة",
				"example": "cousin -> cousins"
			}],
			"common_mistake_ar": "كلمة children جمع في أصلها، فلا نضيف لها s\nالخطأ|two childrens\nالصواب|two children",
			"example": "My aunt has three children. / The children are at home.",
			"examples": [
				"My aunt has three children.",
				"The children are at home.",
				"She has two children."
			],
			"exercises": [
				{
					"kind": "choice",
					"q": "She has two ___.",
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
					"accept": ["She has two children."],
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
			"rule_ar": "a قبل الاسم المفرد الذي يبدأ بصوت ساكن، و an قبل صوت متحرك: a brother، و an uncle.",
			"forms": [{
				"label": "a",
				"example": "a brother / a cousin / a family"
			}, {
				"label": "an",
				"example": "an uncle / an aunt"
			}],
			"common_mistake_ar": "كلمة uncle تبدأ بصوت متحرك، فتأخذ an لا a\nالخطأ|a uncle\nالصواب|an uncle",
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
					"accept": ["She has an aunt."],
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
			"rule_ar": "the للشيء المعروف أو المذكور قبل ذلك: I have a brother. The brother is a student. ولا نضيف the قبل my أو your.",
			"forms": [{
				"label": "معروف أو مذكور",
				"example": "The children are at home. / The family is small."
			}, {
				"label": "مع my و your",
				"example": "my family / your brother"
			}],
			"common_mistake_ar": "my تحدد الاسم وحدها، فلا تجتمع مع the\nالخطأ|the my family\nالصواب|my family",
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
					"accept": ["This is my family."],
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
			"rule_ar": "my و your و his و her و our و their تأتي قبل الاسم، و 's تضيف ملكية: my friend's name. ولا نقول my friend name.",
			"forms": [{
				"label": "صفة ملكية",
				"example": "my / your / his / her / our / their"
			}, {
				"label": "'s",
				"example": "my friend's name / his friend's job"
			}],
			"common_mistake_ar": "الملكية تحتاج 's بعد الاسم\nالخطأ|my friend name\nالصواب|my friend's name",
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
					"accept": ["This is my friend's name."],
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
			"rule_ar": "أداة السؤال ثم am أو is أو are ثم الفاعل: Where are you from? و How old is she?",
			"forms": [{
				"label": "سؤال",
				"example": "Where are you from? / How old is she? / Who is he?"
			}, {
				"label": "جواب",
				"example": "I am from Canada. / She is ten."
			}],
			"common_mistake_ar": "في السؤال يتقدم الفعل على الفاعل\nالخطأ|Where you are from\nالصواب|Where are you from?",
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
					"accept": ["Where are you from?"],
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
			"rule_ar": "بعد الفعل أو حرف الجر نستخدم me و you و him و her و it و us و them: I know him، و This is for her.",
			"forms": [{
				"label": "بعد الفعل",
				"example": "I know him. / She helps us."
			}, {
				"label": "بعد حرف الجر",
				"example": "with me / for her / to them"
			}],
			"common_mistake_ar": "بعد حرف الجر نستخدم ضمير المفعول\nالخطأ|This is for I\nالصواب|This is for me",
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
					"accept": ["This is for me."],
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
			"rule_ar": "have مع I و you و we و they، و has مع he و she و it: She has a brother، و He has two children. والنفي don't have و doesn't have.",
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
			"common_mistake_ar": "she تأخذ has لا have\nالخطأ|She have a brother\nالصواب|She has a brother",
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
					"accept": ["She has a brother."],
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
			"rule_ar": "who للشخص، و what للشيء، و where للمكان، و when للزمن، و how old للعمر، و how many للعدد.",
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
			"common_mistake_ar": "السؤال عن العمر يكون بـ how old\nالخطأ|How many old are you\nالصواب|How old are you?",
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
					"accept": ["How old are you?"],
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
			"rule_ar": "and تجمع، و but تعارض، و or تخيّر: my teacher and my friend، و small but nice، و tea or coffee.",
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
			"common_mistake_ar": "الاسم المعطوف يحتاج and بين الاسمين\nالخطأ|My teacher my friend are here\nالصواب|My teacher and my friend are here",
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
					"accept": ["My teacher and my friend are here."],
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
			"rule_ar": "العدد يأتي قبل الاسم، والاسم بعده جمع إذا كان العدد أكثر من واحد: two hours، و three days. والعدد نفسه من one إلى twenty ثم hundred.",
			"forms": [{
				"label": "الأعداد",
				"example": "one, two, three ... twenty, hundred"
			}, {
				"label": "مع الاسم",
				"example": "two hours / three days / five minutes"
			}],
			"common_mistake_ar": "العدد فوق الواحد يترك الاسم في الجمع\nالخطأ|two hour\nالصواب|two hours",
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
					"accept": ["The lesson is two hours."],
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
			"rule_ar": "نستخدم it للوقت والجو بلا فاعل حقيقي: It is nine o'clock، و It is hot today.",
			"forms": [{
				"label": "الوقت",
				"example": "It is nine o'clock. / What time is it?"
			}, {
				"label": "الجو",
				"example": "It is hot today."
			}],
			"common_mistake_ar": "الجملة تحتاج فاعلًا، والوقت يأخذ it\nالخطأ|Is nine o'clock\nالصواب|It is nine o'clock",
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
					"accept": ["It is nine o'clock."],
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
			"rule_ar": "at للساعة، و on لليوم والتاريخ، و in للشهر والسنة وفترات اليوم: at nine، و on Monday، و in the morning.",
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
			"common_mistake_ar": "أيام الأسبوع تأخذ on لا in\nالخطأ|My birthday is in Monday\nالصواب|on Monday",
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
					"options": [
						"at",
						"on",
						"in"
					],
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
					"accept": ["My birthday is on Monday."],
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
			"rule_ar": "today و tomorrow و yesterday للزمن، و here و there للمكان، وتأتي في نهاية الجملة: I am here today.",
			"forms": [{
				"label": "زمن",
				"example": "today / tomorrow / yesterday / now"
			}, {
				"label": "مكان",
				"example": "here / there"
			}],
			"common_mistake_ar": "المكان يجيء قبل الزمن في الجملة\nالخطأ|I am today here\nالصواب|I am here today",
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
					"accept": ["I am here today."],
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
			"rule_ar": "always و often و sometimes و never تأتي قبل الفعل الأساسي، وبعد فعل الكينونة: I always study، و She is always here. و never تنفي وحدها بلا don't: I never study تعني لا أدرس أبدًا.",
			"forms": [{
				"label": "قبل الفعل",
				"example": "I always study in the morning."
			}, {
				"label": "بعد be",
				"example": "She is always here. / I am never late."
			}],
			"common_mistake_ar": "ظرف التكرار يجيء قبل الفعل الأساسي\nالخطأ|I study always\nالصواب|I always study",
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
					"accept": ["I always study in the morning."],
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
			"rule_ar": "some في الإثبات، و any في النفي والسؤال: I have some bread، و I don't have any milk، و Do you have any water?",
			"forms": [{
				"label": "some",
				"example": "I have some bread. / There is some water."
			}, {
				"label": "any",
				"example": "I don't have any bread. / Do you have any water?"
			}],
			"common_mistake_ar": "النفي يأخذ any لا some\nالخطأ|I don't have some milk\nالصواب|I don't have any milk",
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
					"accept": ["I don't have any milk."],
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
			"rule_ar": "المضارع البسيط للعادة، والفعل لا يتغير مع I و you و we و they: I eat bread every day.",
			"forms": [{
				"label": "مثبت",
				"example": "I eat bread every day. / We drink tea in the morning."
			}, {
				"label": "مع الجمع",
				"example": "They eat rice every day."
			}],
			"common_mistake_ar": "العادة في المضارع البسيط بلا ing\nالخطأ|I eating bread\nالصواب|I eat bread",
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
					"accept": ["I eat bread every day."],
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
			"rule_ar": "مع he و she و it نضيف s إلى الفعل: she drinks، و he eats. والفعل المنتهي بـ o أو sh أو ch يأخذ es: goes، و watches.",
			"forms": [{
				"label": "+ s",
				"example": "drink -> drinks / eat -> eats"
			}, {
				"label": "+ es",
				"example": "go -> goes / watch -> watches"
			}],
			"common_mistake_ar": "الفعل مع she يأخذ s\nالخطأ|She drink tea\nالصواب|She drinks tea",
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
					"options": [
						"drinks",
						"drink",
						"drinking"
					],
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
					"accept": ["She drinks tea."],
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
			"rule_ar": "بعد like و love و hate يأتي اسم أو فعل مع ing: I like tea، و I like reading. و would like للطلب: I would like some water.",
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
			"common_mistake_ar": "الفعل بعد like يأخذ ing\nالخطأ|I like read\nالصواب|I like reading",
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
					"accept": ["I like reading."],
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
			"rule_ar": "للطلب المهذب نسأل بـ Can I: Can I have the menu? و Can I have the bill? والجواب Yes, of course.",
			"forms": [{
				"label": "طلب",
				"example": "Can I have the menu? / Can I have the bill?"
			}, {
				"label": "جواب",
				"example": "Yes, of course. / Here you are."
			}],
			"common_mistake_ar": "الطلب سؤال يبدأ بـ Can\nالخطأ|I can have the bill?\nالصواب|Can I have the bill?",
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
					"accept": ["Can I have the bill?"],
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
			"forms": [{
				"label": "اسم + اسم",
				"example": "bed + room = bedroom / bath + room = bathroom"
			}],
			"common_mistake_ar": "في الكلمة المركبة يجيء الوصف أولًا\nالخطأ|the room bed\nالصواب|the bedroom",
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
					"options": [
						"bedroom",
						"room bed",
						"bed room"
					],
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
					"accept": ["The bedroom is small."],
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
			"rule_ar": "there is للمفرد، و there are للجمع: There is a bed in the room، و There are two chairs.",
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
			"common_mistake_ar": "chairs جمع، والجمع يأخذ there are\nالخطأ|There is two chairs\nالصواب|There are two chairs",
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
					"accept": ["There are two chairs."],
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
			"rule_ar": "الأمر بالفعل في المصدر بلا فاعل: Open the door. والنفي بـ Don't: Don't close the window.",
			"forms": [{
				"label": "أمر",
				"example": "Open the door. / Close the window."
			}, {
				"label": "نفي",
				"example": "Don't open the window."
			}],
			"common_mistake_ar": "الأمر لا يحتاج فاعلًا\nالخطأ|You close the door\nالصواب|Close the door",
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
					"accept": ["Close the door."],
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
			"rule_ar": "in داخل، و on على، و at عند، و next to بجانب، و between بين: in the room، و on the table، و between the chairs.",
			"forms": [{
				"label": "in / on / at",
				"example": "in the room / on the table / at the door"
			}, {
				"label": "next to / between",
				"example": "next to the window / between the chairs"
			}],
			"common_mistake_ar": "المفتاح على سطح الطاولة لا داخلها\nالخطأ|The key is in the table\nالصواب|on the table",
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
					"accept": ["The key is on the table."],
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
			"rule_ar": "النفي في المضارع البسيط بـ don't أو doesn't ثم المصدر: I don't drink coffee، و She doesn't eat meat.",
			"forms": [{
				"label": "don't",
				"example": "I don't drink coffee."
			}, {
				"label": "doesn't",
				"example": "She doesn't eat meat."
			}],
			"common_mistake_ar": "بعد doesn't يعود الفعل إلى المصدر\nالخطأ|She doesn't eats meat\nالصواب|She doesn't eat meat",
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
					"accept": ["She doesn't eat meat."],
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
					"options": ["doesn't", "don't"],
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
			"rule_ar": "السؤال بـ Do أو Does ثم الفاعل ثم المصدر: Do you drink tea? و Does she eat meat? والجواب Yes, I do أو No, she doesn't.",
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
			"common_mistake_ar": "بعد Does يعود الفعل إلى المصدر\nالخطأ|Does she eats meat?\nالصواب|Does she eat meat?",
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
					"accept": ["Does she eat meat?"],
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
			"rule_ar": "الصفة تأتي قبل الاسم أو بعد be: a red shirt، و The shirt is red. ولا تتغير مع الجمع.",
			"forms": [{
				"label": "قبل الاسم",
				"example": "a red shirt / a cheap bag"
			}, {
				"label": "بعد be",
				"example": "The shirt is red. / The shoes are black."
			}],
			"common_mistake_ar": "الصفة تجيء قبل الاسم في الإنجليزية\nالخطأ|a shirt red\nالصواب|a red shirt",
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
					"options": [
						"red",
						"shirt red",
						"redly"
					],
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
					"accept": ["I have a red shirt."],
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
			"rule_ar": "many مع المعدود، و much مع غير المعدود، و a lot of مع الاثنين: many shoes، و much money، و a lot of water.",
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
			"common_mistake_ar": "كلمة money غير معدودة، فتأخذ much لا many\nالخطأ|I don't have many money\nالصواب|much money",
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
					"options": [
						"much",
						"many",
						"a"
					],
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
					"accept": ["I don't have much money."],
					"why": "money غير معدود: much."
				},
				{
					"kind": "choice",
					"q": "How ___ is this shirt?",
					"options": ["much", "many"],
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
			"rule_ar": "المقارنة بإضافة er للصفة القصيرة أو more للطويلة ثم than: cheaper than، و more expensive than.",
			"forms": [{
				"label": "-er + than",
				"example": "cheap -> cheaper than / small -> smaller than"
			}, {
				"label": "more + than",
				"example": "expensive -> more expensive than"
			}],
			"common_mistake_ar": "الصفة القصيرة مثل cheap تأخذ er وحدها ولا تجمعها مع more\nالخطأ|more cheaper\nالصواب|cheaper",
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
					"options": [
						"cheaper",
						"more cheap",
						"cheapest"
					],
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
					"accept": ["This shirt is cheaper."],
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
			"rule_ar": "التفضيل بإضافة est للصفة القصيرة أو most للطويلة مع the: the cheapest، و the most expensive.",
			"forms": [{
				"label": "the -est",
				"example": "the cheapest / the smallest"
			}, {
				"label": "the most",
				"example": "the most expensive"
			}],
			"common_mistake_ar": "الصفة القصيرة تأخذ est وحدها ولا تجمعها مع most\nالخطأ|the most cheapest\nالصواب|the cheapest",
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
					"accept": ["This is the cheapest shirt."],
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
			"rule_ar": "المضارع المستمر لما يحدث الآن: am أو is أو are ثم الفعل + ing: I am looking for a shirt.",
			"forms": [{
				"label": "am/is/are + ing",
				"example": "I am looking. / She is trying on a jacket. / They are waiting."
			}],
			"common_mistake_ar": "المضارع المستمر يحتاج am قبل الفعل\nالخطأ|I looking for a shirt\nالصواب|I am looking for a shirt",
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
					"accept": ["I am looking for a shirt."],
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
			"rule_ar": "النفي بإضافة not بعد am أو is أو are: I am not working today، و She isn't buying anything.",
			"forms": [{
				"label": "not",
				"example": "I am not working today."
			}, {
				"label": "مختصر",
				"example": "She isn't buying anything. / They aren't waiting."
			}],
			"common_mistake_ar": "النفي في المضارع المستمر يكون بعد am\nالخطأ|I not working today\nالصواب|I am not working today",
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
					"accept": ["I am not working today."],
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
			"when_ar": "وداع بين الأصدقاء والزملاء",
			"unit": "U1",
			"src": "added"
		},
		{
			"en": "Have a nice day",
			"ar": "يومًا سعيدًا",
			"when_ar": "وداع مهذب في محل أو مكتب",
			"unit": "U1",
			"src": "added"
		},
		{
			"en": "Take care",
			"ar": "اعتني بنفسك",
			"when_ar": "وداع ودود",
			"unit": "U1",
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
			"when_ar": "في مطعم أو مكان عَامّ",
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
					"en": "Hello. Are you here for the conference?",
					"ar": "مرحبًا. هل أنت هنا من أجل المؤتمر؟"
				},
				{
					"who": "A",
					"en": "Yes, I am. Is this your first time here?",
					"ar": "نعم. هل هذه أول مرة لك هنا؟"
				},
				{
					"who": "B",
					"en": "Yes, it is. I'm from Italy. My name is Marco.",
					"ar": "نعم، هي كذلك. أنا من إيطاليا. اسمي ماركو."
				},
				{
					"who": "A",
					"en": "Nice to meet you, Marco. What do you do?",
					"ar": "سعيد بلقائك يا ماركو. ما عملك؟"
				},
				{
					"who": "B",
					"en": "I'm an engineer. I work for a company in Milan.",
					"ar": "أنا مهندس. أعمل في شركة في ميلانو."
				},
				{
					"who": "A",
					"en": "That is interesting. Is the city very different for you?",
					"ar": "هذا مثير للاهتمام. هل المدينة مختلفة جدًّا بالنسبة لك؟"
				},
				{
					"who": "B",
					"en": "Yes, it is. The city is beautiful.",
					"ar": "نعم، هي كذلك. المدينة جميلة."
				},
				{
					"who": "A",
					"en": "I agree. Well, see you later.",
					"ar": "أوافقك. حسنًا، أراك لاحقًا."
				},
				{
					"who": "B",
					"en": "See you. Have a nice day.",
					"ar": "أراك. أتمنى لك يومًا سعيدًا."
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
					"en": "Good morning. I'm looking for a jacket.",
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
					"en": "Can I try it on?",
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
					"en": "That's a bit expensive. Have you got a cheaper one?",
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
			],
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
			]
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
			]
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
					"ar": "ينفع للأطفال؟"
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
			]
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
					"ar": "جاهز تطلب؟"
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
			]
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
					"ar": "ستة الصبح."
				}
			]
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
					"ar": "أظبّط اللحية؟"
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
			"scene_ar": "في مكتب الكلية. تريد التسجيل في كورس إنجليزي.",
			"book_ref": "added",
			"lines": [
				{
					"who": "A",
					"en": "Good morning. I'd like to register for the English course.",
					"ar": "صباح الخير. أريد التسجيل في كورس الإنجليزية."
				},
				{
					"who": "B",
					"en": "Which level?",
					"ar": "أي مستوى؟"
				},
				{
					"who": "A",
					"en": "I'm not sure. Maybe A2.",
					"ar": "لست متأكدًا. ربما A2."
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
			]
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
			]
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
					"ar": "شكرًا. ممكن أقيسه؟"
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
			]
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
					"ar": "جاهز تمشي؟"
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
			]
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
			"scene_ar": "في مكان عَامّ. فرغ شحن هاتفك وتستعير شاحنًا من أحدهم.",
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
			]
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
				"ظَهْر",
				"رأس",
				"يد",
				"سِنّ"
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
				"أَلَم"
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
			"sections": [{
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
			}, {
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
			}]
		},
		{
			"id": "U2",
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
			"sections": [{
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
			}, {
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
			}]
		},
		{
			"id": "U3",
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
					"vocab_ids": ["U3-5", "U3-6"]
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
			"sections": [{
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
			}, {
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
			}]
		},
		{
			"id": "U5",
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
			"sections": [{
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
			}, {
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
			}]
		},
		{
			"id": "U6",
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
						"U8-29"
					]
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
		},
		{
			"id": "U9",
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
		}
	],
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
			"vocab_ids": ["T13-1", "T13-2"]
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
// src/data/topics.ts
var TOPIC_WORDS = [
	{
		"id": "T13-1",
		"unit": null,
		"topic": "T13",
		"en": "shopping",
		"ar": "التسوق",
		"pos": "اسم",
		"ex_en": "I do the shopping on Friday.",
		"ex_ar": "أقوم بالتسوق يوم الجمعة.",
		"src": "added"
	},
	{
		"id": "T13-2",
		"unit": null,
		"topic": "T13",
		"en": "poor",
		"ar": "فقير",
		"pos": "صفة",
		"ex_en": "I was poor as a student, but I was happy.",
		"ex_ar": "كنت فقيرًا في سنوات الدراسة، لكنني كنت سعيدًا.",
		"src": "added"
	},
	{
		"id": "T08-1",
		"unit": null,
		"topic": "T08",
		"en": "how",
		"ar": "كيف",
		"pos": "أداة سؤال",
		"ex_en": "How do you go to work?",
		"ex_ar": "كيف تذهب إلى العمل؟",
		"src": "added"
	},
	{
		"id": "T08-2",
		"unit": null,
		"topic": "T08",
		"en": "why",
		"ar": "لماذا",
		"pos": "أداة سؤال",
		"ex_en": "Why are you late today?",
		"ex_ar": "لماذا أنت متأخر اليوم؟",
		"src": "added"
	},
	{
		"id": "T08-3",
		"unit": null,
		"topic": "T08",
		"en": "lot",
		"ar": "الكثير",
		"pos": "اسم",
		"ex_en": "I have a lot of work this week.",
		"ex_ar": "لديّ عمل كثير هذا الأسبوع.",
		"src": "added"
	},
	{
		"id": "T10-1",
		"unit": null,
		"topic": "T10",
		"en": "flower",
		"ar": "زهرة",
		"pos": "اسم",
		"ex_en": "He buys flowers for his mother every Friday.",
		"ex_ar": "يشتري الزهور لأمه كل جمعة.",
		"src": "added"
	},
	{
		"id": "T10-2",
		"unit": null,
		"topic": "T10",
		"en": "plant",
		"ar": "نبتة",
		"pos": "اسم",
		"ex_en": "This plant needs water.",
		"ex_ar": "هذه النبتة تحتاج ماءً.",
		"src": "added"
	},
	{
		"id": "T10-3",
		"unit": null,
		"topic": "T10",
		"en": "rain",
		"ar": "مطر",
		"pos": "اسم",
		"ex_en": "The rain stopped in the afternoon.",
		"ex_ar": "توقف المطر بعد الظهر.",
		"src": "added"
	},
	{
		"id": "T10-4",
		"unit": null,
		"topic": "T10",
		"en": "snow",
		"ar": "ثلج",
		"pos": "اسم",
		"ex_en": "I have never seen snow.",
		"ex_ar": "لم أرَ الثلج من قبل.",
		"src": "added"
	},
	{
		"id": "T10-5",
		"unit": null,
		"topic": "T10",
		"en": "sun",
		"ar": "شمس",
		"pos": "اسم",
		"ex_en": "The sun is strong today.",
		"ex_ar": "الشمس قوية اليوم.",
		"src": "added"
	},
	{
		"id": "T10-6",
		"unit": null,
		"topic": "T10",
		"en": "tree",
		"ar": "شجرة",
		"pos": "اسم",
		"ex_en": "There is a big tree in front of the house.",
		"ex_ar": "هناك شجرة كبيرة أمام المنزل.",
		"src": "added"
	},
	{
		"id": "T10-7",
		"unit": null,
		"topic": "T10",
		"en": "weather",
		"ar": "طقس",
		"pos": "اسم",
		"ex_en": "The weather is nice today.",
		"ex_ar": "الطقس جميل اليوم.",
		"src": "added"
	},
	{
		"id": "T05-1",
		"unit": null,
		"topic": "T05",
		"en": "adult",
		"ar": "بالغ",
		"pos": "اسم",
		"ex_en": "Her brother is an adult now.",
		"ex_ar": "أخوها بالغ الآن.",
		"src": "added"
	},
	{
		"id": "T05-2",
		"unit": null,
		"topic": "T05",
		"en": "driver",
		"ar": "سائق",
		"pos": "اسم",
		"ex_en": "The driver stopped in front of the hotel.",
		"ex_ar": "توقف السائق أمام الفندق.",
		"src": "added"
	},
	{
		"id": "T05-3",
		"unit": null,
		"topic": "T05",
		"en": "man",
		"ar": "رجل",
		"pos": "اسم",
		"ex_en": "A man asked me about the street.",
		"ex_ar": "سألني رجل عن الشارع.",
		"src": "added"
	},
	{
		"id": "T05-4",
		"unit": null,
		"topic": "T05",
		"en": "waiter",
		"ar": "نادل",
		"pos": "اسم",
		"ex_en": "The waiter brought the bill.",
		"ex_ar": "أحضر النادل الفاتورة.",
		"src": "added"
	},
	{
		"id": "T07-1",
		"unit": null,
		"topic": "T07",
		"en": "animal",
		"ar": "حيوان",
		"pos": "اسم",
		"ex_en": "I like animals, but I do not have one at home.",
		"ex_ar": "أحب الحيوانات، لكن ليس عندي حيوان في البيت.",
		"src": "added"
	},
	{
		"id": "T07-2",
		"unit": null,
		"topic": "T07",
		"en": "bird",
		"ar": "طائر",
		"pos": "اسم",
		"ex_en": "A small bird comes to my window every morning.",
		"ex_ar": "يأتي طائر صغير إلى نافذتي كل صباح.",
		"src": "added"
	},
	{
		"id": "T07-3",
		"unit": null,
		"topic": "T07",
		"en": "cat",
		"ar": "قطة",
		"pos": "اسم",
		"ex_en": "My neighbour has a black cat.",
		"ex_ar": "عند جاري قطة سوداء.",
		"src": "added"
	},
	{
		"id": "T07-4",
		"unit": null,
		"topic": "T07",
		"en": "cow",
		"ar": "بقرة",
		"pos": "اسم",
		"ex_en": "The farmer keeps cows in the field.",
		"ex_ar": "المزارع يربي بقرات في الحقل.",
		"src": "added"
	},
	{
		"id": "T07-5",
		"unit": null,
		"topic": "T07",
		"en": "dog",
		"ar": "كلب",
		"pos": "اسم",
		"ex_en": "The dog next door is very quiet.",
		"ex_ar": "الكلب المجاور هادئ جدًا.",
		"src": "added"
	},
	{
		"id": "T07-6",
		"unit": null,
		"topic": "T07",
		"en": "horse",
		"ar": "حصان",
		"pos": "اسم",
		"ex_en": "I would like to ride a horse one day.",
		"ex_ar": "أريد أن أركب حصانًا يومًا ما.",
		"src": "added"
	},
	{
		"id": "T07-7",
		"unit": null,
		"topic": "T07",
		"en": "pig",
		"ar": "خنزير",
		"pos": "اسم",
		"ex_en": "There are three pigs on the farm.",
		"ex_ar": "في المزرعة ثلاثة خنازير.",
		"src": "added"
	},
	{
		"id": "T14-1",
		"unit": null,
		"topic": "T14",
		"en": "baby",
		"ar": "طفل رضيع",
		"pos": "اسم",
		"ex_en": "The baby sleeps for most of the day.",
		"ex_ar": "ينام الرضيع معظم النهار.",
		"src": "added"
	},
	{
		"id": "T14-2",
		"unit": null,
		"topic": "T14",
		"en": "boy",
		"ar": "ولد",
		"pos": "اسم",
		"ex_en": "The boy next door plays football every evening.",
		"ex_ar": "يلعب الولد المجاور كرة القدم كل مساء.",
		"src": "added"
	},
	{
		"id": "T14-3",
		"unit": null,
		"topic": "T14",
		"en": "girl",
		"ar": "بنت",
		"pos": "اسم",
		"ex_en": "A girl in my class speaks three languages.",
		"ex_ar": "تتحدث بنت في صفي ثلاث لغات.",
		"src": "added"
	},
	{
		"id": "T14-4",
		"unit": null,
		"topic": "T14",
		"en": "mum",
		"ar": "أمي",
		"pos": "اسم",
		"ex_en": "I call my mum every Sunday.",
		"ex_ar": "يتصل بأمه كل يوم أحد.",
		"src": "added"
	},
	{
		"id": "T14-5",
		"unit": null,
		"topic": "T14",
		"en": "parent",
		"ar": "أحد الوالدين",
		"pos": "اسم",
		"ex_en": "Every parent needs some time to rest.",
		"ex_ar": "أحد الوالدين يحتاج إلى وقت للراحة.",
		"src": "added"
	},
	{
		"id": "T15-1",
		"unit": null,
		"topic": "T15",
		"en": "boat",
		"ar": "قارب",
		"pos": "اسم",
		"ex_en": "We took a small boat across the river.",
		"ex_ar": "أخذنا قاربًا صغيرًا عبر النهر.",
		"src": "added"
	},
	{
		"id": "T15-2",
		"unit": null,
		"topic": "T15",
		"en": "fly",
		"ar": "يسافر بالطائرة",
		"pos": "فعل",
		"ex_en": "I fly home every summer.",
		"ex_ar": "أسافر بالطائرة إلى بلدي كل صيف.",
		"src": "added"
	},
	{
		"id": "T15-3",
		"unit": null,
		"topic": "T15",
		"en": "holiday",
		"ar": "عطلة",
		"pos": "اسم",
		"ex_en": "I have a holiday next week.",
		"ex_ar": "لديّ عطلة الأسبوع القادم.",
		"src": "added"
	},
	{
		"id": "T15-4",
		"unit": null,
		"topic": "T15",
		"en": "hotel",
		"ar": "فندق",
		"pos": "اسم",
		"ex_en": "We stayed in a small hotel near the sea.",
		"ex_ar": "أقمنا في فندق صغير قريب من البحر.",
		"src": "added"
	},
	{
		"id": "T15-5",
		"unit": null,
		"topic": "T15",
		"en": "plane",
		"ar": "طائرة",
		"pos": "اسم",
		"ex_en": "The plane leaves at eight in the morning.",
		"ex_ar": "تقلع الطائرة في الثامنة صباحًا.",
		"src": "added"
	},
	{
		"id": "T15-6",
		"unit": null,
		"topic": "T15",
		"en": "ride",
		"ar": "يركب",
		"pos": "فعل",
		"ex_en": "I ride the bus to work every day.",
		"ex_ar": "أركب الحافلة إلى العمل كل يوم.",
		"src": "added"
	},
	{
		"id": "T15-7",
		"unit": null,
		"topic": "T15",
		"en": "station",
		"ar": "محطة",
		"pos": "اسم",
		"ex_en": "The train station is ten minutes from my house.",
		"ex_ar": "محطة القطار تبعد عشر دقائق عن بيتي.",
		"src": "added"
	},
	{
		"id": "T16-1",
		"unit": null,
		"topic": "T16",
		"en": "bag",
		"ar": "حقيبة",
		"pos": "اسم",
		"ex_en": "My bag is heavy today.",
		"ex_ar": "حقيبتي ثقيلة اليوم.",
		"src": "added"
	},
	{
		"id": "T16-2",
		"unit": null,
		"topic": "T16",
		"en": "clothes",
		"ar": "ملابس",
		"pos": "اسم",
		"ex_en": "I wash my clothes on Friday.",
		"ex_ar": "أغسل ملابسي يوم الجمعة.",
		"src": "added"
	},
	{
		"id": "T16-3",
		"unit": null,
		"topic": "T16",
		"en": "coat",
		"ar": "معطف",
		"pos": "اسم",
		"ex_en": "I wear a coat in winter.",
		"ex_ar": "ألبس معطفًا في الشتاء.",
		"src": "added"
	},
	{
		"id": "T16-4",
		"unit": null,
		"topic": "T16",
		"en": "jeans",
		"ar": "بنطال جينز",
		"pos": "اسم",
		"ex_en": "I wear jeans at the weekend.",
		"ex_ar": "ألبس بنطال جينز في عطلة الأسبوع.",
		"src": "added"
	},
	{
		"id": "T16-5",
		"unit": null,
		"topic": "T16",
		"en": "shoe",
		"ar": "حذاء",
		"pos": "اسم",
		"ex_en": "One shoe is under the bed.",
		"ex_ar": "حذاء واحد تحت السرير.",
		"src": "added"
	},
	{
		"id": "T16-6",
		"unit": null,
		"topic": "T16",
		"en": "skirt",
		"ar": "تنورة",
		"pos": "اسم",
		"ex_en": "This skirt is too long for me.",
		"ex_ar": "هذه التنورة طويلة جدًا عليّ.",
		"src": "added"
	},
	{
		"id": "T16-7",
		"unit": null,
		"topic": "T16",
		"en": "wear",
		"ar": "يلبس",
		"pos": "فعل",
		"ex_en": "I wear a jacket to work.",
		"ex_ar": "ألبس سترة إلى العمل.",
		"src": "added"
	},
	{
		"id": "T12-1",
		"unit": null,
		"topic": "T12",
		"en": "blue",
		"ar": "أزرق",
		"pos": "صفة",
		"ex_en": "The sky is blue today.",
		"ex_ar": "السماء زرقاء اليوم.",
		"src": "added"
	},
	{
		"id": "T12-2",
		"unit": null,
		"topic": "T12",
		"en": "brown",
		"ar": "بني",
		"pos": "صفة",
		"ex_en": "My shoes are brown.",
		"ex_ar": "حذائي بني.",
		"src": "added"
	},
	{
		"id": "T12-3",
		"unit": null,
		"topic": "T12",
		"en": "dark",
		"ar": "داكن",
		"pos": "صفة",
		"ex_en": "It is dark outside now.",
		"ex_ar": "الجو داكن في الخارج الآن.",
		"src": "added"
	},
	{
		"id": "T12-4",
		"unit": null,
		"topic": "T12",
		"en": "draw",
		"ar": "يرسم",
		"pos": "فعل",
		"ex_en": "I draw at the weekend.",
		"ex_ar": "أرسم في عطلة الأسبوع.",
		"src": "added"
	},
	{
		"id": "T12-5",
		"unit": null,
		"topic": "T12",
		"en": "green",
		"ar": "أخضر",
		"pos": "صفة",
		"ex_en": "The trees are green in spring.",
		"ex_ar": "الأشجار خضراء في الربيع.",
		"src": "added"
	},
	{
		"id": "T12-6",
		"unit": null,
		"topic": "T12",
		"en": "grey",
		"ar": "رمادي",
		"pos": "صفة",
		"ex_en": "The sky is grey today.",
		"ex_ar": "السماء رمادية اليوم.",
		"src": "added"
	},
	{
		"id": "T12-7",
		"unit": null,
		"topic": "T12",
		"en": "paint",
		"ar": "يدهن",
		"pos": "فعل",
		"ex_en": "I paint the wall white.",
		"ex_ar": "أدهن الحائط باللون الأبيض.",
		"src": "added"
	},
	{
		"id": "T12-8",
		"unit": null,
		"topic": "T12",
		"en": "yellow",
		"ar": "أصفر",
		"pos": "صفة",
		"ex_en": "I have a yellow bag.",
		"ex_ar": "عندي حقيبة صفراء.",
		"src": "added"
	},
	{
		"id": "T17-1",
		"unit": null,
		"topic": "T17",
		"en": "arm",
		"ar": "ذراع",
		"pos": "اسم",
		"ex_en": "My arm hurts after the gym.",
		"ex_ar": "تؤلمني ذراعي بعد النادي.",
		"src": "added"
	},
	{
		"id": "T17-2",
		"unit": null,
		"topic": "T17",
		"en": "body",
		"ar": "جسم",
		"pos": "اسم",
		"ex_en": "The body needs water every day.",
		"ex_ar": "يحتاج الجسم إلى الماء كل يوم.",
		"src": "added"
	},
	{
		"id": "T17-3",
		"unit": null,
		"topic": "T17",
		"en": "die",
		"ar": "يموت",
		"pos": "فعل",
		"ex_en": "The plant will die without water.",
		"ex_ar": "ستموت النبتة بلا ماء.",
		"src": "added"
	},
	{
		"id": "T17-4",
		"unit": null,
		"topic": "T17",
		"en": "ear",
		"ar": "أذن",
		"pos": "اسم",
		"ex_en": "My left ear hurts.",
		"ex_ar": "تؤلمني أذني اليسرى.",
		"src": "added"
	},
	{
		"id": "T17-5",
		"unit": null,
		"topic": "T17",
		"en": "face",
		"ar": "وجه",
		"pos": "اسم",
		"ex_en": "I wash my face with cold water.",
		"ex_ar": "أغسل وجهي بماء بارد.",
		"src": "added"
	},
	{
		"id": "T17-6",
		"unit": null,
		"topic": "T17",
		"en": "hair",
		"ar": "شعر",
		"pos": "اسم",
		"ex_en": "I cut my hair every month.",
		"ex_ar": "أقصّ شعري كل شهر.",
		"src": "added"
	},
	{
		"id": "T17-7",
		"unit": null,
		"topic": "T17",
		"en": "hospital",
		"ar": "مستشفى",
		"pos": "اسم",
		"ex_en": "The hospital is near the station.",
		"ex_ar": "المستشفى قريب من المحطة.",
		"src": "added"
	},
	{
		"id": "T17-8",
		"unit": null,
		"topic": "T17",
		"en": "leg",
		"ar": "ساق",
		"pos": "اسم",
		"ex_en": "My leg hurts after the long walk.",
		"ex_ar": "تؤلمني ساقي بعد المشي الطويل.",
		"src": "added"
	},
	{
		"id": "T17-9",
		"unit": null,
		"topic": "T17",
		"en": "mouth",
		"ar": "فم",
		"pos": "اسم",
		"ex_en": "My mouth is dry.",
		"ex_ar": "فمي جاف.",
		"src": "added"
	},
	{
		"id": "T17-10",
		"unit": null,
		"topic": "T17",
		"en": "nose",
		"ar": "أنف",
		"pos": "اسم",
		"ex_en": "My nose is cold.",
		"ex_ar": "أنفي بارد.",
		"src": "added"
	},
	{
		"id": "T17-11",
		"unit": null,
		"topic": "T17",
		"en": "sleep",
		"ar": "ينام",
		"pos": "فعل",
		"ex_en": "I sleep seven hours every night.",
		"ex_ar": "أنام سبع ساعات كل ليلة.",
		"src": "added"
	},
	{
		"id": "T18-1",
		"unit": null,
		"topic": "T18",
		"en": "address",
		"ar": "عنوان",
		"pos": "اسم",
		"ex_en": "What is your address?",
		"ex_ar": "ما عنوانك؟",
		"src": "added"
	},
	{
		"id": "T18-2",
		"unit": null,
		"topic": "T18",
		"en": "bath",
		"ar": "حوض استحمام",
		"pos": "اسم",
		"ex_en": "The bath is full of hot water.",
		"ex_ar": "حوض الاستحمام مليء بالماء الساخن.",
		"src": "added"
	},
	{
		"id": "T18-3",
		"unit": null,
		"topic": "T18",
		"en": "box",
		"ar": "صندوق",
		"pos": "اسم",
		"ex_en": "The books are in a box under the bed.",
		"ex_ar": "الكتب في صندوق تحت السرير.",
		"src": "added"
	},
	{
		"id": "T18-4",
		"unit": null,
		"topic": "T18",
		"en": "flat",
		"ar": "شقة",
		"pos": "اسم",
		"ex_en": "My flat is on the third floor.",
		"ex_ar": "شقتي في الطابق الثالث.",
		"src": "added"
	},
	{
		"id": "T18-5",
		"unit": null,
		"topic": "T18",
		"en": "floor",
		"ar": "أرضية",
		"pos": "اسم",
		"ex_en": "The floor is cold in winter.",
		"ex_ar": "الأرضية باردة في الشتاء.",
		"src": "added"
	},
	{
		"id": "T18-6",
		"unit": null,
		"topic": "T18",
		"en": "garden",
		"ar": "حديقة",
		"pos": "اسم",
		"ex_en": "We drink tea in the garden.",
		"ex_ar": "نشرب الشاي في الحديقة.",
		"src": "added"
	},
	{
		"id": "T18-7",
		"unit": null,
		"topic": "T18",
		"en": "home",
		"ar": "بيت",
		"pos": "اسم",
		"ex_en": "My home is near the river.",
		"ex_ar": "بيتي قريب من النهر.",
		"src": "added"
	},
	{
		"id": "T18-8",
		"unit": null,
		"topic": "T18",
		"en": "picture",
		"ar": "صورة",
		"pos": "اسم",
		"ex_en": "There is a picture of the sea on the wall.",
		"ex_ar": "على الحائط صورة للبحر.",
		"src": "added"
	},
	{
		"id": "T18-9",
		"unit": null,
		"topic": "T18",
		"en": "shower",
		"ar": "دش",
		"pos": "اسم",
		"ex_en": "The water in the shower is very hot.",
		"ex_ar": "الماء في الدش ساخن جدًا.",
		"src": "added"
	},
	{
		"id": "T18-10",
		"unit": null,
		"topic": "T18",
		"en": "toilet",
		"ar": "مرحاض",
		"pos": "اسم",
		"ex_en": "The toilet is at the end of the hall.",
		"ex_ar": "المرحاض في نهاية الممر.",
		"src": "added"
	},
	{
		"id": "T18-11",
		"unit": null,
		"topic": "T18",
		"en": "wall",
		"ar": "حائط",
		"pos": "اسم",
		"ex_en": "There is a clock on the wall.",
		"ex_ar": "على الحائط ساعة.",
		"src": "added"
	},
	{
		"id": "T19-1",
		"unit": null,
		"topic": "T19",
		"en": "bank",
		"ar": "مصرف",
		"pos": "اسم",
		"ex_en": "I go to the bank on Thursday.",
		"ex_ar": "أذهب إلى المصرف يوم الخميس.",
		"src": "added"
	},
	{
		"id": "T19-2",
		"unit": null,
		"topic": "T19",
		"en": "bar",
		"ar": "حانة",
		"pos": "اسم",
		"ex_en": "There is a small bar next to the hotel.",
		"ex_ar": "بجوار الفندق حانة صغيرة.",
		"src": "added"
	},
	{
		"id": "T19-3",
		"unit": null,
		"topic": "T19",
		"en": "beach",
		"ar": "شاطئ",
		"pos": "اسم",
		"ex_en": "We go to the beach in summer.",
		"ex_ar": "نذهب إلى الشاطئ في الصيف.",
		"src": "added"
	},
	{
		"id": "T19-4",
		"unit": null,
		"topic": "T19",
		"en": "cinema",
		"ar": "سينما",
		"pos": "اسم",
		"ex_en": "We go to the cinema on Friday.",
		"ex_ar": "نذهب إلى السينما يوم الجمعة.",
		"src": "added"
	},
	{
		"id": "T19-5",
		"unit": null,
		"topic": "T19",
		"en": "city",
		"ar": "مدينة",
		"pos": "اسم",
		"ex_en": "This city is very big.",
		"ex_ar": "القاهرة مدينة كبيرة.",
		"src": "added"
	},
	{
		"id": "T19-6",
		"unit": null,
		"topic": "T19",
		"en": "country",
		"ar": "بلد",
		"pos": "اسم",
		"ex_en": "Which country are you from?",
		"ex_ar": "من أي بلد أنت؟",
		"src": "added"
	},
	{
		"id": "T19-7",
		"unit": null,
		"topic": "T19",
		"en": "here",
		"ar": "هنا",
		"pos": "ظرف مكان",
		"ex_en": "I work here.",
		"ex_ar": "أعمل هنا.",
		"src": "added"
	},
	{
		"id": "T19-8",
		"unit": null,
		"topic": "T19",
		"en": "museum",
		"ar": "متحف",
		"pos": "اسم",
		"ex_en": "The museum opens at nine.",
		"ex_ar": "يفتح المتحف في التاسعة.",
		"src": "added"
	},
	{
		"id": "T19-9",
		"unit": null,
		"topic": "T19",
		"en": "restaurant",
		"ar": "مطعم",
		"pos": "اسم",
		"ex_en": "We eat in a small restaurant near the river.",
		"ex_ar": "نأكل في مطعم صغير قريب من النهر.",
		"src": "added"
	},
	{
		"id": "T19-10",
		"unit": null,
		"topic": "T19",
		"en": "river",
		"ar": "نهر",
		"pos": "اسم",
		"ex_en": "The river is wide here.",
		"ex_ar": "النهر عريض هنا.",
		"src": "added"
	},
	{
		"id": "T19-11",
		"unit": null,
		"topic": "T19",
		"en": "road",
		"ar": "طريق",
		"pos": "اسم",
		"ex_en": "The road to the village is long.",
		"ex_ar": "الطريق إلى القرية طويل.",
		"src": "added"
	},
	{
		"id": "T19-12",
		"unit": null,
		"topic": "T19",
		"en": "sea",
		"ar": "بحر",
		"pos": "اسم",
		"ex_en": "The sea is warm in September.",
		"ex_ar": "البحر دافئ في سبتمبر.",
		"src": "added"
	},
	{
		"id": "T19-13",
		"unit": null,
		"topic": "T19",
		"en": "supermarket",
		"ar": "سوبر ماركت",
		"pos": "اسم",
		"ex_en": "The supermarket is open until ten.",
		"ex_ar": "السوبر ماركت مفتوح حتى العاشرة.",
		"src": "added"
	},
	{
		"id": "T19-14",
		"unit": null,
		"topic": "T19",
		"en": "there",
		"ar": "هناك",
		"pos": "ظرف مكان",
		"ex_en": "I go there every week.",
		"ex_ar": "أذهب إلى هناك كل أسبوع.",
		"src": "added"
	},
	{
		"id": "T19-15",
		"unit": null,
		"topic": "T19",
		"en": "town",
		"ar": "بلدة",
		"pos": "اسم",
		"ex_en": "My town is quiet at night.",
		"ex_ar": "بلدتي هادئة في الليل.",
		"src": "added"
	},
	{
		"id": "T19-16",
		"unit": null,
		"topic": "T19",
		"en": "village",
		"ar": "قرية",
		"pos": "اسم",
		"ex_en": "My grandmother lives in a village.",
		"ex_ar": "تعيش جدتي في قرية.",
		"src": "added"
	},
	{
		"id": "T19-17",
		"unit": null,
		"topic": "T19",
		"en": "world",
		"ar": "العالم",
		"pos": "اسم",
		"ex_en": "I want to see the world.",
		"ex_ar": "أريد أن أرى العالم.",
		"src": "added"
	},
	{
		"id": "T20-1",
		"unit": null,
		"topic": "T20",
		"en": "ball",
		"ar": "كرة",
		"pos": "اسم",
		"ex_en": "The children play with a ball in the street.",
		"ex_ar": "يلعب الأطفال بالكرة في الشارع.",
		"src": "added"
	},
	{
		"id": "T20-2",
		"unit": null,
		"topic": "T20",
		"en": "band",
		"ar": "فرقة موسيقية",
		"pos": "اسم",
		"ex_en": "Her brother plays in a band.",
		"ex_ar": "يعزف أخوه في فرقة موسيقية.",
		"src": "added"
	},
	{
		"id": "T20-3",
		"unit": null,
		"topic": "T20",
		"en": "camera",
		"ar": "كاميرا",
		"pos": "اسم",
		"ex_en": "I take my camera on holiday.",
		"ex_ar": "آخذ كاميرتي في العطلة.",
		"src": "added"
	},
	{
		"id": "T20-4",
		"unit": null,
		"topic": "T20",
		"en": "dance",
		"ar": "يرقص",
		"pos": "فعل",
		"ex_en": "We dance at every wedding.",
		"ex_ar": "نرقص في كل حفل زفاف.",
		"src": "added"
	},
	{
		"id": "T20-5",
		"unit": null,
		"topic": "T20",
		"en": "dancing",
		"ar": "رقص",
		"pos": "اسم",
		"ex_en": "Dancing is good exercise.",
		"ex_ar": "الرقص تمرين جيد.",
		"src": "added"
	},
	{
		"id": "T20-6",
		"unit": null,
		"topic": "T20",
		"en": "film",
		"ar": "فيلم",
		"pos": "اسم",
		"ex_en": "We watched a long film last night.",
		"ex_ar": "شاهدنا فيلمًا طويلًا ليلة أمس.",
		"src": "added"
	},
	{
		"id": "T20-7",
		"unit": null,
		"topic": "T20",
		"en": "football",
		"ar": "كرة القدم",
		"pos": "اسم",
		"ex_en": "I play football on Fridays.",
		"ex_ar": "ألعب كرة القدم أيام الجمعة.",
		"src": "added"
	},
	{
		"id": "T20-8",
		"unit": null,
		"topic": "T20",
		"en": "game",
		"ar": "لعبة",
		"pos": "اسم",
		"ex_en": "This game is easy to learn.",
		"ex_ar": "هذه اللعبة سهلة التعلم.",
		"src": "added"
	},
	{
		"id": "T20-9",
		"unit": null,
		"topic": "T20",
		"en": "guitar",
		"ar": "جيتار",
		"pos": "اسم",
		"ex_en": "I play the guitar in the evening.",
		"ex_ar": "أعزف على الجيتار في المساء.",
		"src": "added"
	},
	{
		"id": "T20-10",
		"unit": null,
		"topic": "T20",
		"en": "movie",
		"ar": "فيلم سينمائي",
		"pos": "اسم",
		"ex_en": "That movie was very funny.",
		"ex_ar": "كان ذلك الفيلم السينمائي مضحكًا جدًا.",
		"src": "added"
	},
	{
		"id": "T20-11",
		"unit": null,
		"topic": "T20",
		"en": "music",
		"ar": "موسيقى",
		"pos": "اسم",
		"ex_en": "I listen to music on the bus.",
		"ex_ar": "أستمع إلى الموسيقى في الحافلة.",
		"src": "added"
	},
	{
		"id": "T20-12",
		"unit": null,
		"topic": "T20",
		"en": "party",
		"ar": "حفلة",
		"pos": "اسم",
		"ex_en": "Her party is on Saturday.",
		"ex_ar": "حفلتها يوم السبت.",
		"src": "added"
	},
	{
		"id": "T20-13",
		"unit": null,
		"topic": "T20",
		"en": "play",
		"ar": "يلعب",
		"pos": "فعل",
		"ex_en": "I play tennis with my friend.",
		"ex_ar": "ألعب التنس مع صديقي.",
		"src": "added"
	},
	{
		"id": "T20-14",
		"unit": null,
		"topic": "T20",
		"en": "radio",
		"ar": "مذياع",
		"pos": "اسم",
		"ex_en": "The radio is on in the kitchen.",
		"ex_ar": "المذياع يعمل في المطبخ.",
		"src": "added"
	},
	{
		"id": "T20-15",
		"unit": null,
		"topic": "T20",
		"en": "sing",
		"ar": "يغني",
		"pos": "فعل",
		"ex_en": "I sing in the shower.",
		"ex_ar": "أغني في الحمام.",
		"src": "added"
	},
	{
		"id": "T20-16",
		"unit": null,
		"topic": "T20",
		"en": "sport",
		"ar": "رياضة",
		"pos": "اسم",
		"ex_en": "Sport is good for the body.",
		"ex_ar": "الرياضة مفيدة للجسم.",
		"src": "added"
	},
	{
		"id": "T20-17",
		"unit": null,
		"topic": "T20",
		"en": "swim",
		"ar": "يسبح",
		"pos": "فعل",
		"ex_en": "I swim in the sea every summer.",
		"ex_ar": "أسبح في البحر كل صيف.",
		"src": "added"
	},
	{
		"id": "T20-18",
		"unit": null,
		"topic": "T20",
		"en": "tennis",
		"ar": "تنس",
		"pos": "اسم",
		"ex_en": "We play tennis on Sunday.",
		"ex_ar": "نلعب التنس يوم الأحد.",
		"src": "added"
	},
	{
		"id": "T21-1",
		"unit": null,
		"topic": "T21",
		"en": "banana",
		"ar": "موزة",
		"pos": "اسم",
		"ex_en": "I eat a banana before the gym.",
		"ex_ar": "آكل موزة قبل النادي.",
		"src": "added"
	},
	{
		"id": "T21-2",
		"unit": null,
		"topic": "T21",
		"en": "beer",
		"ar": "جعة",
		"pos": "اسم",
		"ex_en": "He drinks one beer with dinner.",
		"ex_ar": "يشرب جعة واحدة مع العشاء.",
		"src": "added"
	},
	{
		"id": "T21-3",
		"unit": null,
		"topic": "T21",
		"en": "breakfast",
		"ar": "فطور",
		"pos": "اسم",
		"ex_en": "I have breakfast at seven.",
		"ex_ar": "أتناول الفطور في السابعة.",
		"src": "added"
	},
	{
		"id": "T21-4",
		"unit": null,
		"topic": "T21",
		"en": "butter",
		"ar": "زبدة",
		"pos": "اسم",
		"ex_en": "I put butter on my bread.",
		"ex_ar": "أضع الزبدة على الخبز.",
		"src": "added"
	},
	{
		"id": "T21-5",
		"unit": null,
		"topic": "T21",
		"en": "cake",
		"ar": "كعكة",
		"pos": "اسم",
		"ex_en": "We had cake for her birthday.",
		"ex_ar": "أكلنا كعكة في عيد ميلادها.",
		"src": "added"
	},
	{
		"id": "T21-6",
		"unit": null,
		"topic": "T21",
		"en": "chocolate",
		"ar": "شوكولاتة",
		"pos": "اسم",
		"ex_en": "I like dark chocolate.",
		"ex_ar": "أحب الشوكولاتة الداكنة.",
		"src": "added"
	},
	{
		"id": "T21-7",
		"unit": null,
		"topic": "T21",
		"en": "cook",
		"ar": "يطبخ",
		"pos": "فعل",
		"ex_en": "I cook rice and chicken on Friday.",
		"ex_ar": "أطبخ الأرز والدجاج يوم الجمعة.",
		"src": "added"
	},
	{
		"id": "T21-8",
		"unit": null,
		"topic": "T21",
		"en": "cup",
		"ar": "كوب",
		"pos": "اسم",
		"ex_en": "I drink two cups of tea a day.",
		"ex_ar": "أشرب كوبين من الشاي يوميًا.",
		"src": "added"
	},
	{
		"id": "T21-9",
		"unit": null,
		"topic": "T21",
		"en": "dinner",
		"ar": "عشاء",
		"pos": "اسم",
		"ex_en": "We have dinner at eight.",
		"ex_ar": "نتناول العشاء في الثامنة.",
		"src": "added"
	},
	{
		"id": "T21-10",
		"unit": null,
		"topic": "T21",
		"en": "food",
		"ar": "طعام",
		"pos": "اسم",
		"ex_en": "The food in this restaurant is good.",
		"ex_ar": "الطعام في هذا المطعم جيد.",
		"src": "added"
	},
	{
		"id": "T21-11",
		"unit": null,
		"topic": "T21",
		"en": "fruit",
		"ar": "فاكهة",
		"pos": "اسم",
		"ex_en": "I buy fruit at the market.",
		"ex_ar": "أشتري الفاكهة من السوق.",
		"src": "added"
	},
	{
		"id": "T21-12",
		"unit": null,
		"topic": "T21",
		"en": "glass",
		"ar": "كأس",
		"pos": "اسم",
		"ex_en": "I drink a glass of water with lunch.",
		"ex_ar": "أشرب كأس ماء مع الغداء.",
		"src": "added"
	},
	{
		"id": "T21-13",
		"unit": null,
		"topic": "T21",
		"en": "lunch",
		"ar": "غداء",
		"pos": "اسم",
		"ex_en": "I have lunch at one.",
		"ex_ar": "أتناول الغداء في الواحدة.",
		"src": "added"
	},
	{
		"id": "T21-14",
		"unit": null,
		"topic": "T21",
		"en": "meal",
		"ar": "وجبة",
		"pos": "اسم",
		"ex_en": "This meal is enough for two.",
		"ex_ar": "هذه الوجبة تكفي شخصين.",
		"src": "added"
	},
	{
		"id": "T21-15",
		"unit": null,
		"topic": "T21",
		"en": "orange",
		"ar": "برتقالة",
		"pos": "اسم",
		"ex_en": "I eat an orange every morning.",
		"ex_ar": "آكل برتقالة كل صباح.",
		"src": "added"
	},
	{
		"id": "T21-16",
		"unit": null,
		"topic": "T21",
		"en": "pizza",
		"ar": "بيتزا",
		"pos": "اسم",
		"ex_en": "We order pizza on Friday night.",
		"ex_ar": "نطلب البيتزا ليلة الجمعة.",
		"src": "added"
	},
	{
		"id": "T21-17",
		"unit": null,
		"topic": "T21",
		"en": "salt",
		"ar": "ملح",
		"pos": "اسم",
		"ex_en": "There is too much salt in the soup.",
		"ex_ar": "في الحساء ملح كثير.",
		"src": "added"
	},
	{
		"id": "T21-18",
		"unit": null,
		"topic": "T21",
		"en": "sandwich",
		"ar": "شطيرة",
		"pos": "اسم",
		"ex_en": "I take a sandwich to work.",
		"ex_ar": "آخذ شطيرة إلى العمل.",
		"src": "added"
	},
	{
		"id": "T21-19",
		"unit": null,
		"topic": "T21",
		"en": "sugar",
		"ar": "سكر",
		"pos": "اسم",
		"ex_en": "I take no sugar in my coffee.",
		"ex_ar": "لا أضع سكرًا في القهوة.",
		"src": "added"
	},
	{
		"id": "T21-20",
		"unit": null,
		"topic": "T21",
		"en": "wine",
		"ar": "نبيذ",
		"pos": "اسم",
		"ex_en": "They drink wine with dinner.",
		"ex_ar": "يشربون النبيذ مع العشاء.",
		"src": "added"
	},
	{
		"id": "T22-1",
		"unit": null,
		"topic": "T22",
		"en": "run",
		"ar": "يجري",
		"pos": "فعل",
		"ex_en": "I run in the park on Sunday.",
		"ex_ar": "أجري في الحديقة يوم الأحد.",
		"src": "added"
	},
	{
		"id": "T22-2",
		"unit": null,
		"topic": "T22",
		"en": "walk",
		"ar": "يمشي",
		"pos": "فعل",
		"ex_en": "I walk to the shop every morning.",
		"ex_ar": "أمشي إلى المتجر كل صباح.",
		"src": "added"
	},
	{
		"id": "T22-3",
		"unit": null,
		"topic": "T22",
		"en": "carry",
		"ar": "يحمل",
		"pos": "فعل",
		"ex_en": "I carry my bag on my shoulder.",
		"ex_ar": "أحمل حقيبتي على كتفي.",
		"src": "added"
	},
	{
		"id": "T22-4",
		"unit": null,
		"topic": "T22",
		"en": "wash",
		"ar": "يغسل",
		"pos": "فعل",
		"ex_en": "I wash my hands before I eat.",
		"ex_ar": "أغسل يدي قبل أن آكل.",
		"src": "added"
	},
	{
		"id": "T22-5",
		"unit": null,
		"topic": "T22",
		"en": "wake",
		"ar": "يستيقظ",
		"pos": "فعل",
		"ex_en": "I wake at six every day.",
		"ex_ar": "أستيقظ في السادسة كل يوم.",
		"src": "added"
	},
	{
		"id": "T22-6",
		"unit": null,
		"topic": "T22",
		"en": "read",
		"ar": "يقرأ",
		"pos": "فعل",
		"ex_en": "I read a little before I sleep.",
		"ex_ar": "أقرأ قليلًا قبل أن أنام.",
		"src": "added"
	},
	{
		"id": "T22-7",
		"unit": null,
		"topic": "T22",
		"en": "be",
		"ar": "يكون",
		"pos": "فعل",
		"ex_en": "I want to be a teacher.",
		"ex_ar": "أريد أن أكون مدرسًا.",
		"src": "added"
	},
	{
		"id": "T22-8",
		"unit": null,
		"topic": "T22",
		"en": "begin",
		"ar": "يبدأ",
		"pos": "فعل",
		"ex_en": "The lesson begins at nine.",
		"ex_ar": "يبدأ الدرس في التاسعة.",
		"src": "added"
	},
	{
		"id": "T22-9",
		"unit": null,
		"topic": "T22",
		"en": "do",
		"ar": "يفعل",
		"pos": "فعل",
		"ex_en": "What do you do at the weekend?",
		"ex_ar": "ماذا تفعل في نهاية الأسبوع؟",
		"src": "added"
	},
	{
		"id": "T22-10",
		"unit": null,
		"topic": "T22",
		"en": "end",
		"ar": "نهاية",
		"pos": "اسم",
		"ex_en": "The end of the film is sad.",
		"ex_ar": "نهاية الفيلم حزينة.",
		"src": "added"
	},
	{
		"id": "T22-11",
		"unit": null,
		"topic": "T22",
		"en": "find",
		"ar": "يجد",
		"pos": "فعل",
		"ex_en": "I cannot find my keys.",
		"ex_ar": "لا أجد مفاتيحي.",
		"src": "added"
	},
	{
		"id": "T22-12",
		"unit": null,
		"topic": "T22",
		"en": "finish",
		"ar": "ينتهي",
		"pos": "فعل",
		"ex_en": "I finish work at five.",
		"ex_ar": "أنتهي من العمل في الخامسة.",
		"src": "added"
	},
	{
		"id": "T22-13",
		"unit": null,
		"topic": "T22",
		"en": "get",
		"ar": "يحصل على",
		"pos": "فعل",
		"ex_en": "Where can I get a ticket?",
		"ex_ar": "أين يمكنني الحصول على تذكرة؟",
		"src": "added"
	},
	{
		"id": "T22-14",
		"unit": null,
		"topic": "T22",
		"en": "give",
		"ar": "يعطي",
		"pos": "فعل",
		"ex_en": "Can you give me your number?",
		"ex_ar": "هل يمكنك أن تعطيني رقمك؟",
		"src": "added"
	},
	{
		"id": "T22-15",
		"unit": null,
		"topic": "T22",
		"en": "leave",
		"ar": "يغادر",
		"pos": "فعل",
		"ex_en": "I leave home at seven.",
		"ex_ar": "أغادر البيت في السابعة.",
		"src": "added"
	},
	{
		"id": "T22-16",
		"unit": null,
		"topic": "T22",
		"en": "look",
		"ar": "ينظر",
		"pos": "فعل",
		"ex_en": "Look at this photo.",
		"ex_ar": "انظر إلى هذه الصورة.",
		"src": "added"
	},
	{
		"id": "T22-17",
		"unit": null,
		"topic": "T22",
		"en": "make",
		"ar": "يصنع",
		"pos": "فعل",
		"ex_en": "I make tea for my family.",
		"ex_ar": "أصنع الشاي لعائلتي.",
		"src": "added"
	},
	{
		"id": "T22-18",
		"unit": null,
		"topic": "T22",
		"en": "need",
		"ar": "يحتاج",
		"pos": "فعل",
		"ex_en": "I need more time.",
		"ex_ar": "أحتاج وقتًا أكثر.",
		"src": "added"
	},
	{
		"id": "T22-19",
		"unit": null,
		"topic": "T22",
		"en": "practise",
		"ar": "يتدرب",
		"pos": "فعل",
		"ex_en": "I practise English every day.",
		"ex_ar": "أتدرب على الإنجليزية كل يوم.",
		"src": "added"
	},
	{
		"id": "T22-20",
		"unit": null,
		"topic": "T22",
		"en": "put",
		"ar": "يضع",
		"pos": "فعل",
		"ex_en": "I put my phone on the table.",
		"ex_ar": "أضع هاتفي على الطاولة.",
		"src": "added"
	},
	{
		"id": "T22-21",
		"unit": null,
		"topic": "T22",
		"en": "show",
		"ar": "يعرض",
		"pos": "فعل",
		"ex_en": "I show my photos to my friends.",
		"ex_ar": "أعرض صوري على أصدقائي.",
		"src": "added"
	},
	{
		"id": "T22-22",
		"unit": null,
		"topic": "T22",
		"en": "start",
		"ar": "يبدأ",
		"pos": "فعل",
		"ex_en": "The class starts at eight.",
		"ex_ar": "يبدأ الدرس في الثامنة.",
		"src": "added"
	},
	{
		"id": "T22-23",
		"unit": null,
		"topic": "T22",
		"en": "stay",
		"ar": "يبقى",
		"pos": "فعل",
		"ex_en": "I stay at home on Friday.",
		"ex_ar": "أبقى في البيت يوم الجمعة.",
		"src": "added"
	},
	{
		"id": "T22-24",
		"unit": null,
		"topic": "T22",
		"en": "stop",
		"ar": "يتوقف",
		"pos": "فعل",
		"ex_en": "The bus stops here.",
		"ex_ar": "تتوقف الحافلة هنا.",
		"src": "added"
	},
	{
		"id": "T22-25",
		"unit": null,
		"topic": "T22",
		"en": "take",
		"ar": "يأخذ",
		"pos": "فعل",
		"ex_en": "I take my bag with me.",
		"ex_ar": "آخذ حقيبتي معي.",
		"src": "added"
	},
	{
		"id": "T22-26",
		"unit": null,
		"topic": "T22",
		"en": "visit",
		"ar": "زيارة",
		"pos": "اسم",
		"ex_en": "This is my first visit to this city.",
		"ex_ar": "هذه زيارتي الأولى إلى هذه المدينة.",
		"src": "added"
	},
	{
		"id": "T22-27",
		"unit": null,
		"topic": "T22",
		"en": "wait",
		"ar": "ينتظر",
		"pos": "فعل",
		"ex_en": "I wait for the bus here.",
		"ex_ar": "أنتظر الحافلة هنا.",
		"src": "added"
	},
	{
		"id": "T22-28",
		"unit": null,
		"topic": "T22",
		"en": "want",
		"ar": "يريد",
		"pos": "فعل",
		"ex_en": "I want a cup of tea.",
		"ex_ar": "أريد كوب شاي.",
		"src": "added"
	},
	{
		"id": "T23-1",
		"unit": null,
		"topic": "T23",
		"en": "classroom",
		"ar": "غرفة الصف",
		"pos": "اسم",
		"ex_en": "Our classroom is on the first floor.",
		"ex_ar": "غرفة صفنا في الطابق الأول.",
		"src": "added"
	},
	{
		"id": "T23-2",
		"unit": null,
		"topic": "T23",
		"en": "desk",
		"ar": "مكتب",
		"pos": "اسم",
		"ex_en": "My books are on the desk.",
		"ex_ar": "كتبي على المكتب.",
		"src": "added"
	},
	{
		"id": "T23-3",
		"unit": null,
		"topic": "T23",
		"en": "farm",
		"ar": "مزرعة",
		"pos": "اسم",
		"ex_en": "My uncle lives on a farm.",
		"ex_ar": "يعيش عمي في مزرعة.",
		"src": "added"
	},
	{
		"id": "T23-4",
		"unit": null,
		"topic": "T23",
		"en": "letter",
		"ar": "خطاب",
		"pos": "اسم",
		"ex_en": "I wrote a letter to my friend.",
		"ex_ar": "كتبت خطابًا إلى صديقي.",
		"src": "added"
	},
	{
		"id": "T23-5",
		"unit": null,
		"topic": "T23",
		"en": "newspaper",
		"ar": "صحيفة",
		"pos": "اسم",
		"ex_en": "His father reads the newspaper in the morning.",
		"ex_ar": "يقرأ أبوه الصحيفة في الصباح.",
		"src": "added"
	},
	{
		"id": "T23-6",
		"unit": null,
		"topic": "T23",
		"en": "paper",
		"ar": "ورق",
		"pos": "اسم",
		"ex_en": "I need a pen and some paper.",
		"ex_ar": "أحتاج قلمًا وبعض الورق.",
		"src": "added"
	},
	{
		"id": "T23-7",
		"unit": null,
		"topic": "T23",
		"en": "pencil",
		"ar": "قلم رصاص",
		"pos": "اسم",
		"ex_en": "Can I borrow your pencil?",
		"ex_ar": "هل يمكنني استعارة قلم رصاصك؟",
		"src": "added"
	},
	{
		"id": "T23-8",
		"unit": null,
		"topic": "T23",
		"en": "answer",
		"ar": "جواب",
		"pos": "اسم",
		"ex_en": "I do not know the answer.",
		"ex_ar": "لا أعرف الجواب.",
		"src": "added"
	},
	{
		"id": "T23-9",
		"unit": null,
		"topic": "T23",
		"en": "anything",
		"ar": "أي شيء",
		"pos": "ضمير",
		"ex_en": "Do you need anything from the shop?",
		"ex_ar": "هل تحتاج أي شيء من المتجر؟",
		"src": "added"
	},
	{
		"id": "T23-10",
		"unit": null,
		"topic": "T23",
		"en": "business",
		"ar": "عمل تجاري",
		"pos": "اسم",
		"ex_en": "I want to start a business one day.",
		"ex_ar": "أريد أن أبدأ عملًا تجاريًا يومًا ما.",
		"src": "added"
	},
	{
		"id": "T23-11",
		"unit": null,
		"topic": "T23",
		"en": "class",
		"ar": "صف",
		"pos": "اسم",
		"ex_en": "Our class has twenty students.",
		"ex_ar": "في صفنا عشرون طالبًا.",
		"src": "added"
	},
	{
		"id": "T23-12",
		"unit": null,
		"topic": "T23",
		"en": "course",
		"ar": "دورة",
		"pos": "اسم",
		"ex_en": "I take an English course online.",
		"ex_ar": "أتابع دورة إنجليزية عبر الإنترنت.",
		"src": "added"
	},
	{
		"id": "T23-13",
		"unit": null,
		"topic": "T23",
		"en": "dictionary",
		"ar": "قاموس",
		"pos": "اسم",
		"ex_en": "I look up new words in the dictionary.",
		"ex_ar": "أبحث عن الكلمات الجديدة في القاموس.",
		"src": "added"
	},
	{
		"id": "T23-14",
		"unit": null,
		"topic": "T23",
		"en": "group",
		"ar": "مجموعة",
		"pos": "اسم",
		"ex_en": "We work in a group of four.",
		"ex_ar": "نعمل في مجموعة من أربعة.",
		"src": "added"
	},
	{
		"id": "T23-15",
		"unit": null,
		"topic": "T23",
		"en": "homework",
		"ar": "واجب",
		"pos": "اسم",
		"ex_en": "I do my homework before dinner.",
		"ex_ar": "أنجز واجبي قبل العشاء.",
		"src": "added"
	},
	{
		"id": "T23-16",
		"unit": null,
		"topic": "T23",
		"en": "kind",
		"ar": "نوع",
		"pos": "اسم",
		"ex_en": "What kind of music do you like?",
		"ex_ar": "أي نوع من الموسيقى تحب؟",
		"src": "added"
	},
	{
		"id": "T23-17",
		"unit": null,
		"topic": "T23",
		"en": "language",
		"ar": "لغة",
		"pos": "اسم",
		"ex_en": "How many languages do you speak?",
		"ex_ar": "كم لغة تتحدث؟",
		"src": "added"
	},
	{
		"id": "T23-18",
		"unit": null,
		"topic": "T23",
		"en": "lesson",
		"ar": "دَرْس",
		"pos": "اسم",
		"ex_en": "The lesson is easy today.",
		"ex_ar": "الدرس سهل اليوم.",
		"src": "added"
	},
	{
		"id": "T23-19",
		"unit": null,
		"topic": "T23",
		"en": "message",
		"ar": "رسالة",
		"pos": "اسم",
		"ex_en": "She sends her mother a message every day.",
		"ex_ar": "ترسل إلى أمها رسالة كل يوم.",
		"src": "added"
	},
	{
		"id": "T23-20",
		"unit": null,
		"topic": "T23",
		"en": "note",
		"ar": "ملاحظة",
		"pos": "اسم",
		"ex_en": "I left a note on the door.",
		"ex_ar": "تركت ملاحظة على الباب.",
		"src": "added"
	},
	{
		"id": "T23-21",
		"unit": null,
		"topic": "T23",
		"en": "page",
		"ar": "صفحة",
		"pos": "اسم",
		"ex_en": "Open your book at page ten.",
		"ex_ar": "افتح كتابك على الصفحة العاشرة.",
		"src": "added"
	},
	{
		"id": "T23-22",
		"unit": null,
		"topic": "T23",
		"en": "part",
		"ar": "جزء",
		"pos": "اسم",
		"ex_en": "This is the best part of the film.",
		"ex_ar": "هذا أفضل جزء في الفيلم.",
		"src": "added"
	},
	{
		"id": "T23-23",
		"unit": null,
		"topic": "T23",
		"en": "place",
		"ar": "مكان",
		"pos": "اسم",
		"ex_en": "This is a quiet place to study.",
		"ex_ar": "هذا مكان هادئ للدراسة.",
		"src": "added"
	},
	{
		"id": "T23-24",
		"unit": null,
		"topic": "T23",
		"en": "problem",
		"ar": "مشكلة",
		"pos": "اسم",
		"ex_en": "I have a problem with my phone.",
		"ex_ar": "لدي مشكلة في هاتفي.",
		"src": "added"
	},
	{
		"id": "T23-25",
		"unit": null,
		"topic": "T23",
		"en": "question",
		"ar": "سؤال",
		"pos": "اسم",
		"ex_en": "Can I ask you a question?",
		"ex_ar": "هل يمكنني أن أسألك سؤالًا؟",
		"src": "added"
	},
	{
		"id": "T23-26",
		"unit": null,
		"topic": "T23",
		"en": "reading",
		"ar": "قراءة",
		"pos": "اسم",
		"ex_en": "Reading helps me sleep.",
		"ex_ar": "القراءة تساعدني على النوم.",
		"src": "added"
	},
	{
		"id": "T23-27",
		"unit": null,
		"topic": "T23",
		"en": "remember",
		"ar": "يتذكر",
		"pos": "فعل",
		"ex_en": "I remember your name.",
		"ex_ar": "أتذكر اسمك.",
		"src": "added"
	},
	{
		"id": "T23-28",
		"unit": null,
		"topic": "T23",
		"en": "sentence",
		"ar": "جملة",
		"pos": "اسم",
		"ex_en": "Write one sentence about your family.",
		"ex_ar": "اكتب جملة واحدة عن عائلتك.",
		"src": "added"
	},
	{
		"id": "T23-29",
		"unit": null,
		"topic": "T23",
		"en": "something",
		"ar": "شيء ما",
		"pos": "ضمير",
		"ex_en": "I have something for you.",
		"ex_ar": "لدي شيء لك.",
		"src": "added"
	},
	{
		"id": "T23-30",
		"unit": null,
		"topic": "T23",
		"en": "test",
		"ar": "اختبار",
		"pos": "اسم",
		"ex_en": "We have a test on Monday.",
		"ex_ar": "لدينا اختبار يوم الاثنين.",
		"src": "added"
	},
	{
		"id": "T23-31",
		"unit": null,
		"topic": "T23",
		"en": "thing",
		"ar": "شيء",
		"pos": "اسم",
		"ex_en": "I have many things to do today.",
		"ex_ar": "لدي أشياء كثيرة لأفعلها اليوم.",
		"src": "added"
	},
	{
		"id": "T23-32",
		"unit": null,
		"topic": "T23",
		"en": "think",
		"ar": "يظن",
		"pos": "فعل",
		"ex_en": "I think it will rain today.",
		"ex_ar": "أظن أنها ستمطر اليوم.",
		"src": "added"
	},
	{
		"id": "T23-33",
		"unit": null,
		"topic": "T23",
		"en": "university",
		"ar": "جامعة",
		"pos": "اسم",
		"ex_en": "His sister studies at the university.",
		"ex_ar": "تدرس أخته في الجامعة.",
		"src": "added"
	},
	{
		"id": "T23-34",
		"unit": null,
		"topic": "T23",
		"en": "word",
		"ar": "كلمة",
		"pos": "اسم",
		"ex_en": "I learn ten new words every day.",
		"ex_ar": "أتعلم عشر كلمات جديدة كل يوم.",
		"src": "added"
	},
	{
		"id": "T23-35",
		"unit": null,
		"topic": "T23",
		"en": "writing",
		"ar": "كتابة",
		"pos": "اسم",
		"ex_en": "I practise writing in English.",
		"ex_ar": "أتدرب على الكتابة بالإنجليزية.",
		"src": "added"
	},
	{
		"id": "T24-1",
		"unit": null,
		"topic": "T24",
		"en": "beautiful",
		"ar": "جميل",
		"pos": "صفة",
		"ex_en": "Your garden is beautiful.",
		"ex_ar": "حديقتك جميلة.",
		"src": "added"
	},
	{
		"id": "T24-2",
		"unit": null,
		"topic": "T24",
		"en": "best",
		"ar": "الأفضل",
		"pos": "صفة",
		"ex_en": "This is the best coffee in town.",
		"ex_ar": "هذه أفضل قهوة في المدينة.",
		"src": "added"
	},
	{
		"id": "T24-3",
		"unit": null,
		"topic": "T24",
		"en": "big",
		"ar": "كبير",
		"pos": "صفة",
		"ex_en": "They live in a big house.",
		"ex_ar": "يسكنون في بيت كبير.",
		"src": "added"
	},
	{
		"id": "T24-4",
		"unit": null,
		"topic": "T24",
		"en": "boring",
		"ar": "ممل",
		"pos": "صفة",
		"ex_en": "The film was boring.",
		"ex_ar": "كان الفيلم مملًا.",
		"src": "added"
	},
	{
		"id": "T24-5",
		"unit": null,
		"topic": "T24",
		"en": "cold",
		"ar": "بارد",
		"pos": "صفة",
		"ex_en": "The water is cold today.",
		"ex_ar": "الماء بارد اليوم.",
		"src": "added"
	},
	{
		"id": "T24-6",
		"unit": null,
		"topic": "T24",
		"en": "different",
		"ar": "مختلف",
		"pos": "صفة",
		"ex_en": "My answer is different from yours.",
		"ex_ar": "جوابي مختلف عن جوابك.",
		"src": "added"
	},
	{
		"id": "T24-7",
		"unit": null,
		"topic": "T24",
		"en": "difficult",
		"ar": "صعب",
		"pos": "صفة",
		"ex_en": "This question is difficult.",
		"ex_ar": "هذا السؤال صعب.",
		"src": "added"
	},
	{
		"id": "T24-8",
		"unit": null,
		"topic": "T24",
		"en": "easy",
		"ar": "سهل",
		"pos": "صفة",
		"ex_en": "The test was easy.",
		"ex_ar": "كان الاختبار سهلًا.",
		"src": "added"
	},
	{
		"id": "T24-9",
		"unit": null,
		"topic": "T24",
		"en": "famous",
		"ar": "مشهور",
		"pos": "صفة",
		"ex_en": "She is a famous singer.",
		"ex_ar": "هي مغنية مشهورة.",
		"src": "added"
	},
	{
		"id": "T24-10",
		"unit": null,
		"topic": "T24",
		"en": "fast",
		"ar": "سريع",
		"pos": "صفة",
		"ex_en": "This train is very fast.",
		"ex_ar": "هذا القطار سريع جدًا.",
		"src": "added"
	},
	{
		"id": "T24-11",
		"unit": null,
		"topic": "T24",
		"en": "fat",
		"ar": "سمين",
		"pos": "صفة",
		"ex_en": "The cat is very fat.",
		"ex_ar": "القطة سمينة جدًا.",
		"src": "added"
	},
	{
		"id": "T24-12",
		"unit": null,
		"topic": "T24",
		"en": "favourite",
		"ar": "مفضل",
		"pos": "صفة",
		"ex_en": "This is my favourite song.",
		"ex_ar": "هذه أغنيتي المفضلة.",
		"src": "added"
	},
	{
		"id": "T24-13",
		"unit": null,
		"topic": "T24",
		"en": "funny",
		"ar": "مضحك",
		"pos": "صفة",
		"ex_en": "My friend tells funny stories.",
		"ex_ar": "يحكي صديقي قصصًا مضحكة.",
		"src": "added"
	},
	{
		"id": "T24-14",
		"unit": null,
		"topic": "T24",
		"en": "good",
		"ar": "جيد",
		"pos": "صفة",
		"ex_en": "The food here is good.",
		"ex_ar": "الطعام هنا جيد.",
		"src": "added"
	},
	{
		"id": "T24-15",
		"unit": null,
		"topic": "T24",
		"en": "great",
		"ar": "رائع",
		"pos": "صفة",
		"ex_en": "We had a great time.",
		"ex_ar": "أمضينا وقتًا رائعًا.",
		"src": "added"
	},
	{
		"id": "T24-16",
		"unit": null,
		"topic": "T24",
		"en": "hard",
		"ar": "صلب",
		"pos": "صفة",
		"ex_en": "The bread is hard.",
		"ex_ar": "الخبز صلب.",
		"src": "added"
	},
	{
		"id": "T24-17",
		"unit": null,
		"topic": "T24",
		"en": "hot",
		"ar": "حار",
		"pos": "صفة",
		"ex_en": "The tea is too hot.",
		"ex_ar": "الشاي حار جدًا.",
		"src": "added"
	},
	{
		"id": "T24-18",
		"unit": null,
		"topic": "T24",
		"en": "important",
		"ar": "مهم",
		"pos": "صفة",
		"ex_en": "This is an important meeting.",
		"ex_ar": "هذا اجتماع مهم.",
		"src": "added"
	},
	{
		"id": "T24-19",
		"unit": null,
		"topic": "T24",
		"en": "interesting",
		"ar": "مثير للاهتمام",
		"pos": "صفة",
		"ex_en": "The book is interesting.",
		"ex_ar": "الكتاب مثير للاهتمام.",
		"src": "added"
	},
	{
		"id": "T24-20",
		"unit": null,
		"topic": "T24",
		"en": "last",
		"ar": "الأخير",
		"pos": "صفة",
		"ex_en": "This is the last page.",
		"ex_ar": "هذه الصفحة الأخيرة.",
		"src": "added"
	},
	{
		"id": "T24-21",
		"unit": null,
		"topic": "T24",
		"en": "long",
		"ar": "طويل",
		"pos": "صفة",
		"ex_en": "She has long hair.",
		"ex_ar": "لديها شعر طويل.",
		"src": "added"
	},
	{
		"id": "T24-22",
		"unit": null,
		"topic": "T24",
		"en": "new",
		"ar": "جديد",
		"pos": "صفة",
		"ex_en": "I have a new phone.",
		"ex_ar": "لدي هاتف جديد.",
		"src": "added"
	},
	{
		"id": "T24-23",
		"unit": null,
		"topic": "T24",
		"en": "nice",
		"ar": "لطيف",
		"pos": "صفة",
		"ex_en": "Your neighbours are nice.",
		"ex_ar": "جيرانك لطفاء.",
		"src": "added"
	},
	{
		"id": "T24-24",
		"unit": null,
		"topic": "T24",
		"en": "old",
		"ar": "قديم",
		"pos": "صفة",
		"ex_en": "This is an old building.",
		"ex_ar": "هذا مبنى قديم.",
		"src": "added"
	},
	{
		"id": "T24-25",
		"unit": null,
		"topic": "T24",
		"en": "only",
		"ar": "فقط",
		"pos": "ظرف",
		"ex_en": "I have only one brother.",
		"ex_ar": "لدي أخ واحد فقط.",
		"src": "added"
	},
	{
		"id": "T24-26",
		"unit": null,
		"topic": "T24",
		"en": "quick",
		"ar": "سريع",
		"pos": "صفة",
		"ex_en": "Can I ask a quick question?",
		"ex_ar": "هل يمكنني أن أسأل سؤالًا سريعًا؟",
		"src": "added"
	},
	{
		"id": "T24-27",
		"unit": null,
		"topic": "T24",
		"en": "ready",
		"ar": "مستعد",
		"pos": "صفة",
		"ex_en": "Are you ready to go?",
		"ex_ar": "هل أنت مستعد للذهاب؟",
		"src": "added"
	},
	{
		"id": "T24-28",
		"unit": null,
		"topic": "T24",
		"en": "really",
		"ar": "حقًا",
		"pos": "ظرف",
		"ex_en": "I really like this song.",
		"ex_ar": "أحب هذه الأغنية حقًا.",
		"src": "added"
	},
	{
		"id": "T24-29",
		"unit": null,
		"topic": "T24",
		"en": "same",
		"ar": "نفس",
		"pos": "صفة",
		"ex_en": "We go to the same school.",
		"ex_ar": "نذهب إلى المدرسة نفسها.",
		"src": "added"
	},
	{
		"id": "T24-30",
		"unit": null,
		"topic": "T24",
		"en": "short",
		"ar": "قصير",
		"pos": "صفة",
		"ex_en": "Her hair is short.",
		"ex_ar": "شعرها قصير.",
		"src": "added"
	},
	{
		"id": "T24-31",
		"unit": null,
		"topic": "T24",
		"en": "slow",
		"ar": "بطيء",
		"pos": "صفة",
		"ex_en": "The bus is slow in the morning.",
		"ex_ar": "الحافلة بطيئة في الصباح.",
		"src": "added"
	},
	{
		"id": "T24-32",
		"unit": null,
		"topic": "T24",
		"en": "small",
		"ar": "صغير",
		"pos": "صفة",
		"ex_en": "I live in a small flat.",
		"ex_ar": "أسكن في شقة صغيرة.",
		"src": "added"
	},
	{
		"id": "T24-33",
		"unit": null,
		"topic": "T24",
		"en": "tall",
		"ar": "طويل",
		"pos": "صفة",
		"ex_en": "Her brother is very tall.",
		"ex_ar": "أخوها طويل جدًا.",
		"src": "added"
	},
	{
		"id": "T24-34",
		"unit": null,
		"topic": "T24",
		"en": "too",
		"ar": "أيضًا",
		"pos": "ظرف",
		"ex_en": "I want to come too.",
		"ex_ar": "أريد أن آتي أيضًا.",
		"src": "added"
	},
	{
		"id": "T24-35",
		"unit": null,
		"topic": "T24",
		"en": "very",
		"ar": "جدًا",
		"pos": "ظرف",
		"ex_en": "This coffee is very hot.",
		"ex_ar": "هذه القهوة حارة جدًا.",
		"src": "added"
	},
	{
		"id": "T24-36",
		"unit": null,
		"topic": "T24",
		"en": "warm",
		"ar": "دافئ",
		"pos": "صفة",
		"ex_en": "The water is warm.",
		"ex_ar": "الماء دافئ.",
		"src": "added"
	},
	{
		"id": "T24-37",
		"unit": null,
		"topic": "T24",
		"en": "wrong",
		"ar": "خطأ",
		"pos": "صفة",
		"ex_en": "This is the wrong number.",
		"ex_ar": "هذا الرقم خطأ.",
		"src": "added"
	},
	{
		"id": "T24-38",
		"unit": null,
		"topic": "T24",
		"en": "young",
		"ar": "صغير السن",
		"pos": "صفة",
		"ex_en": "His sister is young.",
		"ex_ar": "أخته صغيرة السن.",
		"src": "added"
	},
	{
		"id": "T25-1",
		"unit": null,
		"topic": "T25",
		"en": "better",
		"ar": "أفضل",
		"pos": "صفة",
		"ex_en": "I feel better today.",
		"ex_ar": "أشعر أنني أفضل اليوم.",
		"src": "added"
	},
	{
		"id": "T25-2",
		"unit": null,
		"topic": "T25",
		"en": "bored",
		"ar": "ملول",
		"pos": "صفة",
		"ex_en": "The children are bored at home.",
		"ex_ar": "الأطفال ملولون في البيت.",
		"src": "added"
	},
	{
		"id": "T25-3",
		"unit": null,
		"topic": "T25",
		"en": "enjoy",
		"ar": "يستمتع",
		"pos": "فعل",
		"ex_en": "I enjoy walking by the river.",
		"ex_ar": "أستمتع بالمشي بجانب النهر.",
		"src": "added"
	},
	{
		"id": "T25-4",
		"unit": null,
		"topic": "T25",
		"en": "excited",
		"ar": "متحمس",
		"pos": "صفة",
		"ex_en": "I am excited about the trip.",
		"ex_ar": "أنا متحمس للرحلة.",
		"src": "added"
	},
	{
		"id": "T25-5",
		"unit": null,
		"topic": "T25",
		"en": "fun",
		"ar": "ممتع",
		"pos": "صفة",
		"ex_en": "The party was fun.",
		"ex_ar": "كانت الحفلة ممتعة.",
		"src": "added"
	},
	{
		"id": "T25-6",
		"unit": null,
		"topic": "T25",
		"en": "like",
		"ar": "يحب",
		"pos": "فعل",
		"ex_en": "I like this book.",
		"ex_ar": "أحب هذا الكتاب.",
		"src": "added"
	},
	{
		"id": "T25-7",
		"unit": null,
		"topic": "T25",
		"en": "love",
		"ar": "يحب بشدة",
		"pos": "فعل",
		"ex_en": "I love my family.",
		"ex_ar": "أحب عائلتي بشدة.",
		"src": "added"
	},
	{
		"id": "T25-8",
		"unit": null,
		"topic": "T25",
		"en": "miss",
		"ar": "يشتاق",
		"pos": "فعل",
		"ex_en": "I miss my friends.",
		"ex_ar": "أشتاق إلى أصدقائي.",
		"src": "added"
	},
	{
		"id": "T25-9",
		"unit": null,
		"topic": "T25",
		"en": "well",
		"ar": "بخير",
		"pos": "ظرف",
		"ex_en": "I am not well today.",
		"ex_ar": "لست بخير اليوم.",
		"src": "added"
	},
	{
		"id": "T26-1",
		"unit": null,
		"topic": "T26",
		"en": "bye",
		"ar": "وداعًا",
		"pos": "تحية",
		"ex_en": "Bye, see you tomorrow.",
		"ex_ar": "وداعًا، أراك غدًا.",
		"src": "added"
	},
	{
		"id": "T26-2",
		"unit": null,
		"topic": "T26",
		"en": "dear",
		"ar": "عزيز",
		"pos": "صفة",
		"ex_en": "Dear friend, thank you for your message.",
		"ex_ar": "عزيزي، شكرًا على رسالتك.",
		"src": "added"
	},
	{
		"id": "T26-3",
		"unit": null,
		"topic": "T26",
		"en": "no",
		"ar": "لا",
		"pos": "حرف جواب",
		"ex_en": "No, thank you.",
		"ex_ar": "لا، شكرًا.",
		"src": "added"
	},
	{
		"id": "T26-4",
		"unit": null,
		"topic": "T26",
		"en": "oh",
		"ar": "أوه",
		"pos": "تعجب",
		"ex_en": "Oh, I forgot my keys.",
		"ex_ar": "أوه، نسيت مفاتيحي.",
		"src": "added"
	},
	{
		"id": "T26-5",
		"unit": null,
		"topic": "T26",
		"en": "thanks",
		"ar": "شكرًا",
		"pos": "عبارة",
		"ex_en": "Thanks for your help.",
		"ex_ar": "شكرًا على مساعدتك.",
		"src": "added"
	},
	{
		"id": "T26-6",
		"unit": null,
		"topic": "T26",
		"en": "yes",
		"ar": "نعم",
		"pos": "حرف جواب",
		"ex_en": "Yes, I would like some tea.",
		"ex_ar": "نعم، أريد بعض الشاي.",
		"src": "added"
	},
	{
		"id": "T27-1",
		"unit": null,
		"topic": "T27",
		"en": "computer",
		"ar": "حاسوب",
		"pos": "اسم",
		"ex_en": "My computer is very slow.",
		"ex_ar": "حاسوبي بطيء جدًا.",
		"src": "added"
	},
	{
		"id": "T27-2",
		"unit": null,
		"topic": "T27",
		"en": "ask",
		"ar": "يسأل",
		"pos": "فعل",
		"ex_en": "Can I ask you something?",
		"ex_ar": "هل يمكنني أن أسألك شيئًا؟",
		"src": "added"
	},
	{
		"id": "T27-3",
		"unit": null,
		"topic": "T27",
		"en": "call",
		"ar": "مكالمة",
		"pos": "اسم",
		"ex_en": "I have a call at ten.",
		"ex_ar": "لدي مكالمة في العاشرة.",
		"src": "added"
	},
	{
		"id": "T27-4",
		"unit": null,
		"topic": "T27",
		"en": "conversation",
		"ar": "محادثة",
		"pos": "اسم",
		"ex_en": "We had a long conversation.",
		"ex_ar": "أجرينا محادثة طويلة.",
		"src": "added"
	},
	{
		"id": "T27-5",
		"unit": null,
		"topic": "T27",
		"en": "listen",
		"ar": "يستمع",
		"pos": "فعل",
		"ex_en": "I listen to English every morning.",
		"ex_ar": "أستمع إلى الإنجليزية كل صباح.",
		"src": "added"
	},
	{
		"id": "T27-6",
		"unit": null,
		"topic": "T27",
		"en": "say",
		"ar": "يقول",
		"pos": "فعل",
		"ex_en": "How do you say this in English?",
		"ex_ar": "كيف أقول هذا بالإنجليزية؟",
		"src": "added"
	},
	{
		"id": "T27-7",
		"unit": null,
		"topic": "T27",
		"en": "talk",
		"ar": "يتحدث",
		"pos": "فعل",
		"ex_en": "He talks to his mother every day.",
		"ex_ar": "يتحدث إلى أمه كل يوم.",
		"src": "added"
	},
	{
		"id": "T27-8",
		"unit": null,
		"topic": "T27",
		"en": "TV",
		"ar": "تلفاز",
		"pos": "اسم",
		"ex_en": "We watch the news on TV.",
		"ex_ar": "نشاهد الأخبار على التلفاز.",
		"src": "added"
	},
	{
		"id": "T28-1",
		"unit": null,
		"topic": "T28",
		"en": "clock",
		"ar": "ساعة",
		"pos": "اسم",
		"ex_en": "The clock on the wall is slow.",
		"ex_ar": "ساعة الحائط متأخرة.",
		"src": "added"
	},
	{
		"id": "T28-2",
		"unit": null,
		"topic": "T28",
		"en": "watch",
		"ar": "ساعة يد",
		"pos": "اسم",
		"ex_en": "My watch is five minutes fast.",
		"ex_ar": "ساعتي متقدمة خمس دقائق.",
		"src": "added"
	},
	{
		"id": "T28-3",
		"unit": null,
		"topic": "T28",
		"en": "date",
		"ar": "تاريخ",
		"pos": "اسم",
		"ex_en": "What is the date today?",
		"ex_ar": "ما تاريخ اليوم؟",
		"src": "added"
	},
	{
		"id": "T28-4",
		"unit": null,
		"topic": "T28",
		"en": "one",
		"ar": "واحد",
		"pos": "عدد",
		"ex_en": "I have one sister.",
		"ex_ar": "لدي أخت واحدة.",
		"src": "added"
	},
	{
		"id": "T28-5",
		"unit": null,
		"topic": "T28",
		"en": "two",
		"ar": "اثنان",
		"pos": "عدد",
		"ex_en": "I have two brothers.",
		"ex_ar": "لدي اثنان من الإخوة.",
		"src": "added"
	},
	{
		"id": "T28-6",
		"unit": null,
		"topic": "T28",
		"en": "three",
		"ar": "ثلاثة",
		"pos": "عدد",
		"ex_en": "We waited three hours.",
		"ex_ar": "انتظرنا ثلاث ساعات.",
		"src": "added"
	},
	{
		"id": "T28-7",
		"unit": null,
		"topic": "T28",
		"en": "four",
		"ar": "أربعة",
		"pos": "عدد",
		"ex_en": "The table has four chairs.",
		"ex_ar": "للطاولة أربعة كراسي.",
		"src": "added"
	},
	{
		"id": "T28-8",
		"unit": null,
		"topic": "T28",
		"en": "five",
		"ar": "خمسة",
		"pos": "عدد",
		"ex_en": "There are five people in the room.",
		"ex_ar": "في الغرفة خمسة أشخاص.",
		"src": "added"
	},
	{
		"id": "T28-9",
		"unit": null,
		"topic": "T28",
		"en": "six",
		"ar": "ستة",
		"pos": "عدد",
		"ex_en": "The class starts at six.",
		"ex_ar": "يبدأ الدرس في الساعة ستة.",
		"src": "added"
	},
	{
		"id": "T28-10",
		"unit": null,
		"topic": "T28",
		"en": "seven",
		"ar": "سبعة",
		"pos": "عدد",
		"ex_en": "I get up at seven.",
		"ex_ar": "أستيقظ في السابعة.",
		"src": "added"
	},
	{
		"id": "T28-11",
		"unit": null,
		"topic": "T28",
		"en": "eight",
		"ar": "ثمانية",
		"pos": "عدد",
		"ex_en": "We have eight students today.",
		"ex_ar": "لدينا ثمانية طلاب اليوم.",
		"src": "added"
	},
	{
		"id": "T28-12",
		"unit": null,
		"topic": "T28",
		"en": "nine",
		"ar": "تسعة",
		"pos": "عدد",
		"ex_en": "I start work at nine.",
		"ex_ar": "أبدأ العمل في التاسعة.",
		"src": "added"
	},
	{
		"id": "T28-13",
		"unit": null,
		"topic": "T28",
		"en": "eleven",
		"ar": "أحد عشر",
		"pos": "عدد",
		"ex_en": "Her son is eleven years old.",
		"ex_ar": "ابنها في الحادية عشرة.",
		"src": "added"
	},
	{
		"id": "T28-14",
		"unit": null,
		"topic": "T28",
		"en": "twelve",
		"ar": "اثنا عشر",
		"pos": "عدد",
		"ex_en": "There are twelve months in a year.",
		"ex_ar": "في السنة اثنا عشر شهرًا.",
		"src": "added"
	},
	{
		"id": "T28-15",
		"unit": null,
		"topic": "T28",
		"en": "thirteen",
		"ar": "ثلاثة عشر",
		"pos": "عدد",
		"ex_en": "She lives at number thirteen.",
		"ex_ar": "تسكن في الرقم ثلاثة عشر.",
		"src": "added"
	},
	{
		"id": "T28-16",
		"unit": null,
		"topic": "T28",
		"en": "fourteen",
		"ar": "أربعة عشر",
		"pos": "عدد",
		"ex_en": "Her brother is fourteen.",
		"ex_ar": "أخوه في الرابعة عشرة.",
		"src": "added"
	},
	{
		"id": "T28-17",
		"unit": null,
		"topic": "T28",
		"en": "fifteen",
		"ar": "خمسة عشر",
		"pos": "عدد",
		"ex_en": "I walk fifteen minutes to work.",
		"ex_ar": "أمشي خمس عشرة دقيقة إلى العمل.",
		"src": "added"
	},
	{
		"id": "T28-18",
		"unit": null,
		"topic": "T28",
		"en": "sixteen",
		"ar": "ستة عشر",
		"pos": "عدد",
		"ex_en": "He is sixteen years old.",
		"ex_ar": "هو في السادسة عشرة.",
		"src": "added"
	},
	{
		"id": "T28-19",
		"unit": null,
		"topic": "T28",
		"en": "seventeen",
		"ar": "سبعة عشر",
		"pos": "عدد",
		"ex_en": "We have seventeen new words today.",
		"ex_ar": "لدينا سبع عشرة كلمة جديدة اليوم.",
		"src": "added"
	},
	{
		"id": "T28-20",
		"unit": null,
		"topic": "T28",
		"en": "eighteen",
		"ar": "ثمانية عشر",
		"pos": "عدد",
		"ex_en": "She is eighteen now.",
		"ex_ar": "هي في الثامنة عشرة الآن.",
		"src": "added"
	},
	{
		"id": "T28-21",
		"unit": null,
		"topic": "T28",
		"en": "nineteen",
		"ar": "تسعة عشر",
		"pos": "عدد",
		"ex_en": "I was nineteen when I started university.",
		"ex_ar": "كان عمري تسعة عشر عامًا عندما بدأت الجامعة.",
		"src": "added"
	},
	{
		"id": "T28-22",
		"unit": null,
		"topic": "T28",
		"en": "twenty",
		"ar": "عشرون",
		"pos": "عدد",
		"ex_en": "I have twenty books.",
		"ex_ar": "لدي عشرون كتابًا.",
		"src": "added"
	},
	{
		"id": "T28-23",
		"unit": null,
		"topic": "T28",
		"en": "first",
		"ar": "الأول",
		"pos": "صفة",
		"ex_en": "This is my first day here.",
		"ex_ar": "هذا يومي الأول هنا.",
		"src": "added"
	},
	{
		"id": "T28-24",
		"unit": null,
		"topic": "T28",
		"en": "half",
		"ar": "نصف",
		"pos": "اسم",
		"ex_en": "I want half of it.",
		"ex_ar": "أريد نصفه.",
		"src": "added"
	},
	{
		"id": "T28-25",
		"unit": null,
		"topic": "T28",
		"en": "quarter",
		"ar": "ربع",
		"pos": "اسم",
		"ex_en": "It is a quarter past six.",
		"ex_ar": "الساعة السادسة والربع.",
		"src": "added"
	},
	{
		"id": "T28-26",
		"unit": null,
		"topic": "T28",
		"en": "past",
		"ar": "بعد",
		"pos": "حرف جر",
		"ex_en": "It is ten past seven.",
		"ex_ar": "الساعة السابعة وعشر دقائق.",
		"src": "added"
	},
	{
		"id": "T28-27",
		"unit": null,
		"topic": "T28",
		"en": "after",
		"ar": "بعد",
		"pos": "حرف جر",
		"ex_en": "I call you after dinner.",
		"ex_ar": "أهاتفك بعد العشاء.",
		"src": "added"
	},
	{
		"id": "T28-28",
		"unit": null,
		"topic": "T28",
		"en": "before",
		"ar": "قبل",
		"pos": "حرف جر",
		"ex_en": "I wash my hands before lunch.",
		"ex_ar": "أغسل يدي قبل الغداء.",
		"src": "added"
	},
	{
		"id": "T28-29",
		"unit": null,
		"topic": "T28",
		"en": "again",
		"ar": "مرة أخرى",
		"pos": "ظرف زمان",
		"ex_en": "Say that again, please.",
		"ex_ar": "قل ذلك مرة أخرى، من فضلك.",
		"src": "added"
	},
	{
		"id": "T28-30",
		"unit": null,
		"topic": "T28",
		"en": "always",
		"ar": "دائمًا",
		"pos": "ظرف زمان",
		"ex_en": "I always drink tea in the morning.",
		"ex_ar": "أشرب الشاي دائمًا في الصباح.",
		"src": "added"
	},
	{
		"id": "T28-31",
		"unit": null,
		"topic": "T28",
		"en": "never",
		"ar": "أبدًا",
		"pos": "ظرف زمان",
		"ex_en": "I never drink coffee at night.",
		"ex_ar": "لا أشرب القهوة أبدًا في الليل.",
		"src": "added"
	},
	{
		"id": "T28-32",
		"unit": null,
		"topic": "T28",
		"en": "now",
		"ar": "الآن",
		"pos": "ظرف زمان",
		"ex_en": "I am busy now.",
		"ex_ar": "أنا مشغول الآن.",
		"src": "added"
	},
	{
		"id": "T28-33",
		"unit": null,
		"topic": "T28",
		"en": "often",
		"ar": "غالبًا",
		"pos": "ظرف زمان",
		"ex_en": "I often walk to work.",
		"ex_ar": "أمشي إلى العمل غالبًا.",
		"src": "added"
	},
	{
		"id": "T28-34",
		"unit": null,
		"topic": "T28",
		"en": "sometimes",
		"ar": "أحيانًا",
		"pos": "ظرف زمان",
		"ex_en": "I sometimes study at night.",
		"ex_ar": "أدرس أحيانًا في الليل.",
		"src": "added"
	},
	{
		"id": "T28-35",
		"unit": null,
		"topic": "T28",
		"en": "soon",
		"ar": "قريبًا",
		"pos": "ظرف زمان",
		"ex_en": "I will see you soon.",
		"ex_ar": "سأراك قريبًا.",
		"src": "added"
	},
	{
		"id": "T28-36",
		"unit": null,
		"topic": "T28",
		"en": "late",
		"ar": "متأخر",
		"pos": "صفة",
		"ex_en": "I am late for work.",
		"ex_ar": "أنا متأخر عن العمل.",
		"src": "added"
	},
	{
		"id": "T28-37",
		"unit": null,
		"topic": "T28",
		"en": "later",
		"ar": "لاحقًا",
		"pos": "ظرف زمان",
		"ex_en": "I will call you later.",
		"ex_ar": "سأهاتفك لاحقًا.",
		"src": "added"
	},
	{
		"id": "T28-38",
		"unit": null,
		"topic": "T28",
		"en": "tonight",
		"ar": "هذه الليلة",
		"pos": "ظرف زمان",
		"ex_en": "I am free tonight.",
		"ex_ar": "أنا متفرغ هذه الليلة.",
		"src": "added"
	},
	{
		"id": "T28-39",
		"unit": null,
		"topic": "T28",
		"en": "weekend",
		"ar": "عطلة الأسبوع",
		"pos": "اسم",
		"ex_en": "I rest at the weekend.",
		"ex_ar": "أستريح في عطلة الأسبوع.",
		"src": "added"
	},
	{
		"id": "T28-40",
		"unit": null,
		"topic": "T28",
		"en": "summer",
		"ar": "الصيف",
		"pos": "اسم",
		"ex_en": "I swim every day in summer.",
		"ex_ar": "أسبح كل يوم في الصيف.",
		"src": "added"
	},
	{
		"id": "T28-41",
		"unit": null,
		"topic": "T28",
		"en": "winter",
		"ar": "الشتاء",
		"pos": "اسم",
		"ex_en": "It is cold here in winter.",
		"ex_ar": "الجو بارد هنا في الشتاء.",
		"src": "added"
	},
	{
		"id": "T28-42",
		"unit": null,
		"topic": "T28",
		"en": "number",
		"ar": "رقم",
		"pos": "اسم",
		"ex_en": "Can I have your number?",
		"ex_ar": "هل يمكنني الحصول على رقمك؟",
		"src": "added"
	},
	{
		"id": "T28-43",
		"unit": null,
		"topic": "T28",
		"en": "o'clock",
		"ar": "تمامًا",
		"pos": "ظرف زمان",
		"ex_en": "I leave at seven o'clock.",
		"ex_ar": "أغادر في السابعة تمامًا.",
		"src": "added"
	},
	{
		"id": "T28-44",
		"unit": null,
		"topic": "T28",
		"en": "pair",
		"ar": "زوج",
		"pos": "اسم",
		"ex_en": "I need a pair of shoes.",
		"ex_ar": "أحتاج زوجًا من الأحذية.",
		"src": "added"
	},
	{
		"id": "T28-45",
		"unit": null,
		"topic": "T28",
		"en": "Monday",
		"ar": "الاثنين",
		"pos": "اسم",
		"ex_en": "I have a meeting on Monday.",
		"ex_ar": "لدي اجتماع يوم الاثنين.",
		"src": "added"
	},
	{
		"id": "T28-46",
		"unit": null,
		"topic": "T28",
		"en": "Tuesday",
		"ar": "الثلاثاء",
		"pos": "اسم",
		"ex_en": "We meet on Tuesday.",
		"ex_ar": "نتقابل يوم الثلاثاء.",
		"src": "added"
	},
	{
		"id": "T28-47",
		"unit": null,
		"topic": "T28",
		"en": "Wednesday",
		"ar": "الأربعاء",
		"pos": "اسم",
		"ex_en": "The lesson is on Wednesday.",
		"ex_ar": "الدرس يوم الأربعاء.",
		"src": "added"
	},
	{
		"id": "T28-48",
		"unit": null,
		"topic": "T28",
		"en": "Thursday",
		"ar": "الخميس",
		"pos": "اسم",
		"ex_en": "I visit my family on Thursday.",
		"ex_ar": "أزور عائلتي يوم الخميس.",
		"src": "added"
	},
	{
		"id": "T28-49",
		"unit": null,
		"topic": "T28",
		"en": "Saturday",
		"ar": "السبت",
		"pos": "اسم",
		"ex_en": "I clean the house on Saturday.",
		"ex_ar": "أنظف البيت يوم السبت.",
		"src": "added"
	},
	{
		"id": "T28-50",
		"unit": null,
		"topic": "T28",
		"en": "Sunday",
		"ar": "الأحد",
		"pos": "اسم",
		"ex_en": "Sunday is a quiet day.",
		"ex_ar": "الأحد يوم هادئ.",
		"src": "added"
	},
	{
		"id": "T28-51",
		"unit": null,
		"topic": "T28",
		"en": "January",
		"ar": "يناير",
		"pos": "اسم",
		"ex_en": "My birthday is in January.",
		"ex_ar": "عيد ميلادي في يناير.",
		"src": "added"
	},
	{
		"id": "T28-52",
		"unit": null,
		"topic": "T28",
		"en": "February",
		"ar": "فبراير",
		"pos": "اسم",
		"ex_en": "February is a short month.",
		"ex_ar": "فبراير شهر قصير.",
		"src": "added"
	},
	{
		"id": "T28-53",
		"unit": null,
		"topic": "T28",
		"en": "March",
		"ar": "مارس",
		"pos": "اسم",
		"ex_en": "The weather changes in March.",
		"ex_ar": "يتغير الجو في مارس.",
		"src": "added"
	},
	{
		"id": "T28-54",
		"unit": null,
		"topic": "T28",
		"en": "April",
		"ar": "أبريل",
		"pos": "اسم",
		"ex_en": "It rains a lot in April.",
		"ex_ar": "تمطر كثيرًا في أبريل.",
		"src": "added"
	},
	{
		"id": "T28-55",
		"unit": null,
		"topic": "T28",
		"en": "May",
		"ar": "مايو",
		"pos": "اسم",
		"ex_en": "The days are long in May.",
		"ex_ar": "الأيام طويلة في مايو.",
		"src": "added"
	},
	{
		"id": "T28-56",
		"unit": null,
		"topic": "T28",
		"en": "June",
		"ar": "يونيو",
		"pos": "اسم",
		"ex_en": "We travel in June.",
		"ex_ar": "نسافر في يونيو.",
		"src": "added"
	},
	{
		"id": "T28-57",
		"unit": null,
		"topic": "T28",
		"en": "July",
		"ar": "يوليو",
		"pos": "اسم",
		"ex_en": "July is very hot here.",
		"ex_ar": "يوليو حار جدًا هنا.",
		"src": "added"
	},
	{
		"id": "T28-58",
		"unit": null,
		"topic": "T28",
		"en": "August",
		"ar": "أغسطس",
		"pos": "اسم",
		"ex_en": "I rest in August.",
		"ex_ar": "أستريح في أغسطس.",
		"src": "added"
	},
	{
		"id": "T28-59",
		"unit": null,
		"topic": "T28",
		"en": "September",
		"ar": "سبتمبر",
		"pos": "اسم",
		"ex_en": "School starts in September.",
		"ex_ar": "تبدأ المدرسة في سبتمبر.",
		"src": "added"
	},
	{
		"id": "T28-60",
		"unit": null,
		"topic": "T28",
		"en": "October",
		"ar": "أكتوبر",
		"pos": "اسم",
		"ex_en": "The evenings are cool in October.",
		"ex_ar": "الأمسيات باردة في أكتوبر.",
		"src": "added"
	},
	{
		"id": "T28-61",
		"unit": null,
		"topic": "T28",
		"en": "November",
		"ar": "نوفمبر",
		"pos": "اسم",
		"ex_en": "His sister was born in November.",
		"ex_ar": "ولدت أخته في نوفمبر.",
		"src": "added"
	},
	{
		"id": "T28-62",
		"unit": null,
		"topic": "T28",
		"en": "December",
		"ar": "ديسمبر",
		"pos": "اسم",
		"ex_en": "December is the last month.",
		"ex_ar": "ديسمبر هو الشهر الأخير.",
		"src": "added"
	},
	{
		"id": "T29-1",
		"unit": null,
		"topic": "T29",
		"en": "in",
		"ar": "في",
		"pos": "حرف جر",
		"ex_en": "My keys are in my bag.",
		"ex_ar": "مفاتيحي في حقيبتي.",
		"src": "added"
	},
	{
		"id": "T29-2",
		"unit": null,
		"topic": "T29",
		"en": "on",
		"ar": "على",
		"pos": "حرف جر",
		"ex_en": "The cup is on the table.",
		"ex_ar": "الكوب على الطاولة.",
		"src": "added"
	},
	{
		"id": "T29-3",
		"unit": null,
		"topic": "T29",
		"en": "under",
		"ar": "تحت",
		"pos": "حرف جر",
		"ex_en": "The cat is under the chair.",
		"ex_ar": "القطة تحت الكرسي.",
		"src": "added"
	},
	{
		"id": "T29-4",
		"unit": null,
		"topic": "T29",
		"en": "behind",
		"ar": "خلف",
		"pos": "حرف جر",
		"ex_en": "The garden is behind the house.",
		"ex_ar": "الحديقة خلف البيت.",
		"src": "added"
	},
	{
		"id": "T29-5",
		"unit": null,
		"topic": "T29",
		"en": "between",
		"ar": "بين",
		"pos": "حرف جر",
		"ex_en": "The bank is between the shop and the school.",
		"ex_ar": "المصرف بين المتجر والمدرسة.",
		"src": "added"
	},
	{
		"id": "T29-6",
		"unit": null,
		"topic": "T29",
		"en": "above",
		"ar": "فوق",
		"pos": "حرف جر",
		"ex_en": "The picture is above the door.",
		"ex_ar": "الصورة فوق الباب.",
		"src": "added"
	},
	{
		"id": "T29-7",
		"unit": null,
		"topic": "T29",
		"en": "below",
		"ar": "تحت",
		"pos": "حرف جر",
		"ex_en": "The flat is below ours.",
		"ex_ar": "الشقة تحت شقتنا.",
		"src": "added"
	},
	{
		"id": "T29-8",
		"unit": null,
		"topic": "T29",
		"en": "about",
		"ar": "عن",
		"pos": "حرف جر",
		"ex_en": "We talk about work.",
		"ex_ar": "نتحدث عن العمل.",
		"src": "added"
	},
	{
		"id": "T29-9",
		"unit": null,
		"topic": "T29",
		"en": "all",
		"ar": "كل",
		"pos": "صفة",
		"ex_en": "All my friends are here.",
		"ex_ar": "كل أصدقائي هنا.",
		"src": "added"
	},
	{
		"id": "T29-10",
		"unit": null,
		"topic": "T29",
		"en": "also",
		"ar": "أيضًا",
		"pos": "ظرف",
		"ex_en": "I also want some tea.",
		"ex_ar": "أريد بعض الشاي أيضًا.",
		"src": "added"
	},
	{
		"id": "T29-11",
		"unit": null,
		"topic": "T29",
		"en": "an",
		"ar": "أداة تنكير",
		"pos": "أداة تنكير",
		"ex_en": "I need an umbrella.",
		"ex_ar": "أحتاج مظلة.",
		"src": "added"
	},
	{
		"id": "T29-12",
		"unit": null,
		"topic": "T29",
		"en": "and",
		"ar": "و",
		"pos": "حرف عطف",
		"ex_en": "I like tea and coffee.",
		"ex_ar": "أحب الشاي والقهوة.",
		"src": "added"
	},
	{
		"id": "T29-13",
		"unit": null,
		"topic": "T29",
		"en": "any",
		"ar": "أي",
		"pos": "صفة",
		"ex_en": "Do you have any water?",
		"ex_ar": "هل لديك أي ماء؟",
		"src": "added"
	},
	{
		"id": "T29-14",
		"unit": null,
		"topic": "T29",
		"en": "as",
		"ar": "كـ",
		"pos": "حرف جر",
		"ex_en": "She works as a teacher.",
		"ex_ar": "تعمل كمدرسة.",
		"src": "added"
	},
	{
		"id": "T29-15",
		"unit": null,
		"topic": "T29",
		"en": "at",
		"ar": "في",
		"pos": "حرف جر",
		"ex_en": "I am at home now.",
		"ex_ar": "أنا في البيت الآن.",
		"src": "added"
	},
	{
		"id": "T29-16",
		"unit": null,
		"topic": "T29",
		"en": "because",
		"ar": "لأن",
		"pos": "حرف ربط",
		"ex_en": "I am late because the bus was slow.",
		"ex_ar": "أنا متأخر لأن الحافلة كانت بطيئة.",
		"src": "added"
	},
	{
		"id": "T29-17",
		"unit": null,
		"topic": "T29",
		"en": "both",
		"ar": "كلاهما",
		"pos": "صفة",
		"ex_en": "Both her brothers are doctors.",
		"ex_ar": "كلا أخويها طبيبان.",
		"src": "added"
	},
	{
		"id": "T29-18",
		"unit": null,
		"topic": "T29",
		"en": "but",
		"ar": "لكن",
		"pos": "حرف عطف",
		"ex_en": "I am tired but happy.",
		"ex_ar": "أنا متعب لكن سعيد.",
		"src": "added"
	},
	{
		"id": "T29-19",
		"unit": null,
		"topic": "T29",
		"en": "cannot",
		"ar": "لا يستطيع",
		"pos": "فعل",
		"ex_en": "I cannot come today.",
		"ex_ar": "لا أستطيع المجيء اليوم.",
		"src": "added"
	},
	{
		"id": "T29-20",
		"unit": null,
		"topic": "T29",
		"en": "down",
		"ar": "أسفل",
		"pos": "ظرف اتجاه",
		"ex_en": "The keys fell down.",
		"ex_ar": "سقطت المفاتيح إلى الأسفل.",
		"src": "added"
	},
	{
		"id": "T29-21",
		"unit": null,
		"topic": "T29",
		"en": "each",
		"ar": "كل واحد",
		"pos": "صفة",
		"ex_en": "Each student has a book.",
		"ex_ar": "كل طالب لديه كتاب.",
		"src": "added"
	},
	{
		"id": "T29-22",
		"unit": null,
		"topic": "T29",
		"en": "every",
		"ar": "كل",
		"pos": "صفة",
		"ex_en": "I drink water every day.",
		"ex_ar": "أشرب الماء كل يوم.",
		"src": "added"
	},
	{
		"id": "T29-23",
		"unit": null,
		"topic": "T29",
		"en": "for",
		"ar": "لـ",
		"pos": "حرف جر",
		"ex_en": "This gift is for you.",
		"ex_ar": "هذه الهدية لك.",
		"src": "added"
	},
	{
		"id": "T29-24",
		"unit": null,
		"topic": "T29",
		"en": "he",
		"ar": "هو",
		"pos": "ضمير",
		"ex_en": "He works in a bank.",
		"ex_ar": "هو يعمل في مصرف.",
		"src": "added"
	},
	{
		"id": "T29-25",
		"unit": null,
		"topic": "T29",
		"en": "her",
		"ar": "ـها",
		"pos": "ضمير",
		"ex_en": "I call her every evening.",
		"ex_ar": "أهاتفها كل مساء.",
		"src": "added"
	},
	{
		"id": "T29-26",
		"unit": null,
		"topic": "T29",
		"en": "him",
		"ar": "ـه",
		"pos": "ضمير",
		"ex_en": "I saw him yesterday.",
		"ex_ar": "رأيته أمس.",
		"src": "added"
	},
	{
		"id": "T29-27",
		"unit": null,
		"topic": "T29",
		"en": "his",
		"ar": "ـه",
		"pos": "ضمير",
		"ex_en": "His car is new.",
		"ex_ar": "سيارته جديدة.",
		"src": "added"
	},
	{
		"id": "T29-28",
		"unit": null,
		"topic": "T29",
		"en": "I",
		"ar": "أنا",
		"pos": "ضمير",
		"ex_en": "I live in Cairo.",
		"ex_ar": "أنا أسكن في القاهرة.",
		"src": "added"
	},
	{
		"id": "T29-29",
		"unit": null,
		"topic": "T29",
		"en": "into",
		"ar": "إلى داخل",
		"pos": "حرف جر",
		"ex_en": "I go into the kitchen.",
		"ex_ar": "أدخل إلى المطبخ.",
		"src": "added"
	},
	{
		"id": "T29-30",
		"unit": null,
		"topic": "T29",
		"en": "it",
		"ar": "ضمير يعود على شيء",
		"pos": "ضمير",
		"ex_en": "Where is my book? It is on the table.",
		"ex_ar": "أين كتابي؟ إنه على الطاولة.",
		"src": "added"
	},
	{
		"id": "T29-31",
		"unit": null,
		"topic": "T29",
		"en": "its",
		"ar": "ـه",
		"pos": "ضمير",
		"ex_en": "The hotel is famous for its garden.",
		"ex_ar": "الفندق مشهور بحديقته.",
		"src": "added"
	},
	{
		"id": "T29-32",
		"unit": null,
		"topic": "T29",
		"en": "many",
		"ar": "كثير",
		"pos": "صفة",
		"ex_en": "I have many books.",
		"ex_ar": "لدي كُتُب كثيرة.",
		"src": "added"
	},
	{
		"id": "T29-33",
		"unit": null,
		"topic": "T29",
		"en": "me",
		"ar": "ـني",
		"pos": "ضمير",
		"ex_en": "Can you help me?",
		"ex_ar": "هل يمكنك مساعدتي؟",
		"src": "added"
	},
	{
		"id": "T29-34",
		"unit": null,
		"topic": "T29",
		"en": "more",
		"ar": "أكثر",
		"pos": "ظرف",
		"ex_en": "I want more rice.",
		"ex_ar": "أريد أكثر من الأرز.",
		"src": "added"
	},
	{
		"id": "T29-35",
		"unit": null,
		"topic": "T29",
		"en": "much",
		"ar": "كثير",
		"pos": "صفة",
		"ex_en": "I do not have much time.",
		"ex_ar": "ليس لدي وقت كثير.",
		"src": "added"
	},
	{
		"id": "T29-36",
		"unit": null,
		"topic": "T29",
		"en": "my",
		"ar": "ـي",
		"pos": "ضمير",
		"ex_en": "My phone is new.",
		"ex_ar": "هاتفي جديد.",
		"src": "added"
	},
	{
		"id": "T29-37",
		"unit": null,
		"topic": "T29",
		"en": "next",
		"ar": "القادم",
		"pos": "صفة",
		"ex_en": "I will see you next week.",
		"ex_ar": "سأراك الأسبوع القادم.",
		"src": "added"
	},
	{
		"id": "T29-38",
		"unit": null,
		"topic": "T29",
		"en": "not",
		"ar": "لا",
		"pos": "حرف نفي",
		"ex_en": "I am not ready.",
		"ex_ar": "أنا لست مستعدًا.",
		"src": "added"
	},
	{
		"id": "T29-39",
		"unit": null,
		"topic": "T29",
		"en": "of",
		"ar": "من",
		"pos": "حرف جر",
		"ex_en": "This is a cup of tea.",
		"ex_ar": "هذا كوب من الشاي.",
		"src": "added"
	},
	{
		"id": "T29-40",
		"unit": null,
		"topic": "T29",
		"en": "or",
		"ar": "أو",
		"pos": "حرف عطف",
		"ex_en": "Do you want tea or coffee?",
		"ex_ar": "أتريد شايًا أم قهوة؟",
		"src": "added"
	},
	{
		"id": "T29-41",
		"unit": null,
		"topic": "T29",
		"en": "other",
		"ar": "آخر",
		"pos": "صفة",
		"ex_en": "The other shop is cheaper.",
		"ex_ar": "المتجر الآخر أرخص.",
		"src": "added"
	},
	{
		"id": "T29-42",
		"unit": null,
		"topic": "T29",
		"en": "our",
		"ar": "ـنا",
		"pos": "ضمير",
		"ex_en": "Our house is small.",
		"ex_ar": "بيتنا صغير.",
		"src": "added"
	},
	{
		"id": "T29-43",
		"unit": null,
		"topic": "T29",
		"en": "she",
		"ar": "هي",
		"pos": "ضمير",
		"ex_en": "She studies English.",
		"ex_ar": "هي تدرس الإنجليزية.",
		"src": "added"
	},
	{
		"id": "T29-44",
		"unit": null,
		"topic": "T29",
		"en": "some",
		"ar": "بعض",
		"pos": "صفة",
		"ex_en": "I need some water.",
		"ex_ar": "أحتاج بعض الماء.",
		"src": "added"
	},
	{
		"id": "T29-45",
		"unit": null,
		"topic": "T29",
		"en": "than",
		"ar": "من",
		"pos": "حرف جر",
		"ex_en": "Her brother is older than her.",
		"ex_ar": "أخوه أكبر منه.",
		"src": "added"
	},
	{
		"id": "T29-46",
		"unit": null,
		"topic": "T29",
		"en": "that",
		"ar": "ذلك",
		"pos": "ضمير",
		"ex_en": "That book is mine.",
		"ex_ar": "ذلك الكتاب لي.",
		"src": "added"
	},
	{
		"id": "T29-47",
		"unit": null,
		"topic": "T29",
		"en": "the",
		"ar": "أداة تعريف",
		"pos": "أداة تعريف",
		"ex_en": "The bus is late.",
		"ex_ar": "الحافلة متأخرة.",
		"src": "added"
	},
	{
		"id": "T29-48",
		"unit": null,
		"topic": "T29",
		"en": "their",
		"ar": "ـهم",
		"pos": "ضمير",
		"ex_en": "Their children are at school.",
		"ex_ar": "أطفالهم في المدرسة.",
		"src": "added"
	},
	{
		"id": "T29-49",
		"unit": null,
		"topic": "T29",
		"en": "them",
		"ar": "ـهم",
		"pos": "ضمير",
		"ex_en": "I know them well.",
		"ex_ar": "أعرفهم جيدًا.",
		"src": "added"
	},
	{
		"id": "T29-50",
		"unit": null,
		"topic": "T29",
		"en": "then",
		"ar": "ثم",
		"pos": "ظرف زمان",
		"ex_en": "I eat, then I study.",
		"ex_ar": "آكل، ثم أدرس.",
		"src": "added"
	},
	{
		"id": "T29-51",
		"unit": null,
		"topic": "T29",
		"en": "they",
		"ar": "هم",
		"pos": "ضمير",
		"ex_en": "They live near here.",
		"ex_ar": "هم يسكنون قريبًا من هنا.",
		"src": "added"
	},
	{
		"id": "T29-52",
		"unit": null,
		"topic": "T29",
		"en": "this",
		"ar": "هذا",
		"pos": "ضمير",
		"ex_en": "This is my friend.",
		"ex_ar": "هذا صديقي.",
		"src": "added"
	},
	{
		"id": "T29-53",
		"unit": null,
		"topic": "T29",
		"en": "to",
		"ar": "إلى",
		"pos": "حرف جر",
		"ex_en": "I go to work at eight.",
		"ex_ar": "أذهب إلى العمل في الثامنة.",
		"src": "added"
	},
	{
		"id": "T29-54",
		"unit": null,
		"topic": "T29",
		"en": "together",
		"ar": "معًا",
		"pos": "ظرف",
		"ex_en": "We study together.",
		"ex_ar": "ندرس معًا.",
		"src": "added"
	},
	{
		"id": "T29-55",
		"unit": null,
		"topic": "T29",
		"en": "up",
		"ar": "أعلى",
		"pos": "ظرف اتجاه",
		"ex_en": "I climb up the hill.",
		"ex_ar": "أصعد أعلى التل.",
		"src": "added"
	},
	{
		"id": "T29-56",
		"unit": null,
		"topic": "T29",
		"en": "us",
		"ar": "ـنا",
		"pos": "ضمير",
		"ex_en": "Come with us.",
		"ex_ar": "تعال معنا.",
		"src": "added"
	},
	{
		"id": "T29-57",
		"unit": null,
		"topic": "T29",
		"en": "we",
		"ar": "نحن",
		"pos": "ضمير",
		"ex_en": "We live in a flat.",
		"ex_ar": "نحن نسكن في شقة.",
		"src": "added"
	},
	{
		"id": "T29-58",
		"unit": null,
		"topic": "T29",
		"en": "what",
		"ar": "ماذا",
		"pos": "أداة سؤال",
		"ex_en": "What do you want?",
		"ex_ar": "ماذا تريد؟",
		"src": "added"
	},
	{
		"id": "T29-59",
		"unit": null,
		"topic": "T29",
		"en": "when",
		"ar": "متى",
		"pos": "أداة سؤال",
		"ex_en": "When do you get up?",
		"ex_ar": "متى تستيقظ؟",
		"src": "added"
	},
	{
		"id": "T29-60",
		"unit": null,
		"topic": "T29",
		"en": "which",
		"ar": "أي",
		"pos": "أداة سؤال",
		"ex_en": "Which bus goes to the centre?",
		"ex_ar": "أي حافلة تذهب إلى المركز؟",
		"src": "added"
	},
	{
		"id": "T29-61",
		"unit": null,
		"topic": "T29",
		"en": "who",
		"ar": "من",
		"pos": "أداة سؤال",
		"ex_en": "Who is that man?",
		"ex_ar": "من ذلك الرجل؟",
		"src": "added"
	},
	{
		"id": "T29-62",
		"unit": null,
		"topic": "T29",
		"en": "will",
		"ar": "سوف",
		"pos": "فعل مساعد",
		"ex_en": "I will call you tomorrow.",
		"ex_ar": "سوف أهاتفك غدًا.",
		"src": "added"
	},
	{
		"id": "T29-63",
		"unit": null,
		"topic": "T29",
		"en": "with",
		"ar": "مع",
		"pos": "حرف جر",
		"ex_en": "He goes with his sister.",
		"ex_ar": "يذهب مع أخته.",
		"src": "added"
	},
	{
		"id": "T29-64",
		"unit": null,
		"topic": "T29",
		"en": "would",
		"ar": "أداة طلب مهذب",
		"pos": "فعل مساعد",
		"ex_en": "Would you like some tea?",
		"ex_ar": "هل تريد بعض الشاي؟",
		"src": "added"
	},
	{
		"id": "T29-65",
		"unit": null,
		"topic": "T29",
		"en": "you",
		"ar": "أنت",
		"pos": "ضمير",
		"ex_en": "You speak English well.",
		"ex_ar": "أنت تتحدث الإنجليزية جيدًا.",
		"src": "added"
	},
	{
		"id": "T29-66",
		"unit": null,
		"topic": "T29",
		"en": "your",
		"ar": "ـك",
		"pos": "ضمير",
		"ex_en": "Your bag is here.",
		"ex_ar": "حقيبتك هنا.",
		"src": "added"
	},
	{
		"id": "T28-63",
		"unit": null,
		"en": "ten",
		"ar": "عشرة",
		"pos": "عدد",
		"ex_en": "There are ten people in my class.",
		"ex_ar": "في صفي عشرة طلاب.",
		"src": "book p7",
		"topic": "T28"
	},
	{
		"id": "T28-64",
		"unit": null,
		"en": "hundred",
		"ar": "مئة",
		"pos": "عدد",
		"ex_en": "Two hundred people came.",
		"ex_ar": "حضر مئتا شخص.",
		"src": "book p8",
		"topic": "T28"
	},
	{
		"id": "T28-65",
		"unit": null,
		"en": "thousand",
		"ar": "ألف",
		"pos": "عدد",
		"ex_en": "I have a thousand photos on my phone.",
		"ex_ar": "عندي ألف صورة على هاتفي.",
		"src": "book p8",
		"topic": "T28"
	},
	{
		"id": "T28-66",
		"unit": null,
		"en": "Friday",
		"ar": "الجمعة",
		"pos": "اسم",
		"ex_en": "Friday is my day off.",
		"ex_ar": "الجمعة يوم راحتي.",
		"src": "book p12",
		"topic": "T28"
	},
	{
		"id": "T29-67",
		"unit": null,
		"topic": "T29",
		"en": "so",
		"ar": "لذلك",
		"pos": "أداة ربط",
		"ex_en": "It was late, so I went home.",
		"ex_ar": "كان الوقت متأخرًا، لذلك عدت إلى البيت.",
		"src": "added"
	}
];
// src/data/u1.ts
var U1 = [
	{
		"id": "U1-1",
		"unit": "U1",
		"en": "hello",
		"ar": "مرحبًا",
		"pos": "تحية",
		"ex_en": "Hello. Nice to meet you.",
		"ex_ar": "مرحبًا. سعيد بلقائك.",
		"src": "book p91",
		"section": "U1S1"
	},
	{
		"id": "U1-2",
		"unit": "U1",
		"en": "hi",
		"ar": "أهلًا (غير رسمية)",
		"pos": "تحية",
		"ex_en": "Hi, how are you?",
		"ex_ar": "أهلًا سارة، كيف حالك؟",
		"src": "added",
		"section": "U1S1"
	},
	{
		"id": "U1-3",
		"unit": "U1",
		"en": "good morning",
		"ar": "صباح الخير",
		"pos": "تحية",
		"ex_en": "Good morning, sir.",
		"ex_ar": "صباح الخير يا أستاذ حسن.",
		"src": "book p91",
		"section": "U1S1"
	},
	{
		"id": "U1-4",
		"unit": "U1",
		"en": "good evening",
		"ar": "مساء الخير",
		"pos": "تحية",
		"ex_en": "Good evening. Welcome to our hotel.",
		"ex_ar": "مساء الخير. أهلًا بك في فندقنا.",
		"src": "book p95",
		"section": "U1S1"
	},
	{
		"id": "U1-5",
		"unit": "U1",
		"en": "goodbye",
		"ar": "مع السلامة",
		"pos": "تحية",
		"ex_en": "Goodbye, see you tomorrow.",
		"ex_ar": "مع السلامة، أراك غدًا.",
		"src": "added",
		"section": "U1S1"
	},
	{
		"id": "U1-6",
		"unit": "U1",
		"en": "please",
		"ar": "من فضلك",
		"pos": "عبارة",
		"ex_en": "A coffee, please.",
		"ex_ar": "قهوة، من فضلك.",
		"src": "book p96",
		"section": "U1S1"
	},
	{
		"id": "U1-7",
		"unit": "U1",
		"en": "thank you",
		"ar": "شكرًا لك",
		"pos": "عبارة",
		"ex_en": "Thank you very much.",
		"ex_ar": "شكرًا جزيلًا.",
		"src": "book p98",
		"section": "U1S1"
	},
	{
		"id": "U1-8",
		"unit": "U1",
		"en": "sorry",
		"ar": "آسف",
		"note_ar": "أيضًا معذرة، وتُقال للاعتذار.",
		"pos": "عبارة",
		"ex_en": "Sorry, I'm late.",
		"ex_ar": "آسف، لقد تأخرت.",
		"src": "book p97",
		"section": "U1S1"
	},
	{
		"id": "U1-9",
		"unit": "U1",
		"en": "excuse me",
		"ar": "لو سمحت (لجذب الانتباه)",
		"pos": "عبارة",
		"ex_en": "Excuse me, where is the station?",
		"ex_ar": "لو سمحت، أين المحطة؟",
		"src": "book p115",
		"section": "U1S1"
	},
	{
		"id": "U1-10",
		"unit": "U1",
		"en": "welcome",
		"ar": "أهلًا وسهلًا",
		"pos": "عبارة",
		"ex_en": "Welcome to my home!",
		"ex_ar": "أهلًا بك في القاهرة!",
		"src": "added",
		"section": "U1S1"
	},
	{
		"id": "U1-11",
		"unit": "U1",
		"en": "name",
		"ar": "اسم",
		"pos": "اسم",
		"ex_en": "What's your name?",
		"ex_ar": "ما اسمك؟",
		"src": "book p108",
		"section": "U1S2"
	},
	{
		"id": "U1-12",
		"unit": "U1",
		"en": "meet",
		"ar": "يقابل",
		"note_ar": "أيضًا يتعرّف على شخص للمرة الأولى.",
		"pos": "فعل",
		"ex_en": "Nice to meet you.",
		"ex_ar": "سعيد بأن أقابلك.",
		"src": "book p92",
		"section": "U1S2"
	},
	{
		"id": "U1-13",
		"unit": "U1",
		"en": "friend",
		"ar": "صديق",
		"pos": "اسم",
		"ex_en": "She is a friend of mine.",
		"ex_ar": "سارة من أصدقائي.",
		"src": "book p92",
		"section": "U1S2"
	},
	{
		"id": "U1-14",
		"unit": "U1",
		"en": "how are you",
		"ar": "كيف حالك",
		"pos": "عبارة",
		"ex_en": "Hello, how are you?",
		"ex_ar": "مرحبًا، كيف حالك؟",
		"src": "book p92",
		"section": "U1S2"
	},
	{
		"id": "U1-15",
		"unit": "U1",
		"en": "fine",
		"ar": "بخير",
		"pos": "صفة",
		"ex_en": "Fine, thank you.",
		"ex_ar": "بخير، شكرًا لك.",
		"src": "book p92",
		"section": "U1S2"
	},
	{
		"id": "U1-16",
		"unit": "U1",
		"en": "from",
		"ar": "من (بلد/مكان)",
		"pos": "حرف جر",
		"ex_en": "I'm from Canada.",
		"ex_ar": "أنا من مصر.",
		"src": "book p91",
		"section": "U1S2"
	},
	{
		"id": "U1-17",
		"unit": "U1",
		"en": "live",
		"ar": "يسكن",
		"note_ar": "أيضًا يعيش.",
		"pos": "فعل",
		"ex_en": "I live on a quiet street.",
		"ex_ar": "أنا أسكن في لندن.",
		"src": "book p94",
		"section": "U1S2"
	},
	{
		"id": "U1-18",
		"unit": "U1",
		"en": "work",
		"ar": "يعمل",
		"note_ar": "الاسم من الفعل هو عمل.",
		"pos": "فعل",
		"ex_en": "I work in a hotel.",
		"ex_ar": "أنا أعمل في فندق.",
		"src": "book p95",
		"section": "U1S2"
	},
	{
		"id": "U1-19",
		"unit": "U1",
		"en": "student",
		"ar": "طالب",
		"pos": "اسم",
		"ex_en": "I'm a student.",
		"ex_ar": "أنا طالب.",
		"src": "book p95",
		"section": "U1S2"
	},
	{
		"id": "U1-20",
		"unit": "U1",
		"en": "job",
		"ar": "وظيفة",
		"pos": "اسم",
		"ex_en": "What exactly is your job?",
		"ex_ar": "ما وظيفتك بالتحديد؟",
		"src": "book p95",
		"section": "U1S2"
	}
];
// src/data/u2.ts
var U2 = [
	{
		"id": "U2-1",
		"unit": "U2",
		"en": "mother",
		"ar": "أم",
		"pos": "اسم",
		"ex_en": "His mother is a teacher.",
		"ex_ar": "أمي مدرّسة.",
		"src": "book p18",
		"section": "U2S1"
	},
	{
		"id": "U2-2",
		"unit": "U2",
		"en": "father",
		"ar": "أب",
		"pos": "اسم",
		"ex_en": "Her father works in a bank.",
		"ex_ar": "أبي يعمل في بنك.",
		"src": "book p18",
		"section": "U2S1"
	},
	{
		"id": "U2-3",
		"unit": "U2",
		"en": "sister",
		"ar": "أخت",
		"pos": "اسم",
		"ex_en": "His sister is two years younger than him.",
		"ex_ar": "أختي أصغر مني بسنتين.",
		"src": "book p92",
		"section": "U2S1"
	},
	{
		"id": "U2-4",
		"unit": "U2",
		"en": "brother",
		"ar": "أخ",
		"pos": "اسم",
		"ex_en": "His brother shares a room with him.",
		"ex_ar": "أخي وأنا نتشارك غرفة.",
		"src": "book p92",
		"section": "U2S1"
	},
	{
		"id": "U2-5",
		"unit": "U2",
		"en": "son",
		"ar": "ابن",
		"pos": "اسم",
		"ex_en": "Her son is five years old.",
		"ex_ar": "ابني عمره خمس سنوات.",
		"src": "book p92",
		"section": "U2S1"
	},
	{
		"id": "U2-6",
		"unit": "U2",
		"en": "daughter",
		"ar": "ابنة",
		"pos": "اسم",
		"ex_en": "Their daughter is at school.",
		"ex_ar": "ابنتي في المدرسة.",
		"src": "book p18",
		"section": "U2S1"
	},
	{
		"id": "U2-7",
		"unit": "U2",
		"en": "wife",
		"ar": "زوجة",
		"pos": "اسم",
		"ex_en": "His wife works in a hospital.",
		"ex_ar": "زوجتي من إيطاليا.",
		"src": "book p18",
		"section": "U2S1"
	},
	{
		"id": "U2-8",
		"unit": "U2",
		"en": "husband",
		"ar": "زوج",
		"pos": "اسم",
		"ex_en": "Her husband cooks very well.",
		"ex_ar": "زوجي يطبخ جيدًا.",
		"src": "book p92",
		"section": "U2S1"
	},
	{
		"id": "U2-9",
		"unit": "U2",
		"en": "uncle",
		"ar": "عم أو خال",
		"note_ar": "الكلمة الإنجليزية واحدة للأقارب من جهة الأب والأم.",
		"pos": "اسم",
		"ex_en": "His uncle lives in another city.",
		"ex_ar": "عمي يعيش في الإسكندرية.",
		"src": "book p18",
		"section": "U2S2"
	},
	{
		"id": "U2-10",
		"unit": "U2",
		"en": "aunt",
		"ar": "عمة أو خالة",
		"note_ar": "الكلمة الإنجليزية واحدة للأقارب من جهة الأب والأم.",
		"pos": "اسم",
		"ex_en": "Her aunt has three children.",
		"ex_ar": "خالتي لديها ثلاثة أطفال.",
		"src": "book p18",
		"section": "U2S2"
	},
	{
		"id": "U2-11",
		"unit": "U2",
		"en": "grandfather",
		"ar": "جَدّ",
		"pos": "اسم",
		"ex_en": "His grandfather is eighty.",
		"ex_ar": "جدي عمره ثمانون سَنَة.",
		"src": "book p18",
		"section": "U2S2"
	},
	{
		"id": "U2-12",
		"unit": "U2",
		"en": "grandmother",
		"ar": "جدة",
		"pos": "اسم",
		"ex_en": "His grandmother lives with them.",
		"ex_ar": "جدتي تعيش معنا.",
		"src": "book p18",
		"section": "U2S2"
	},
	{
		"id": "U2-13",
		"unit": "U2",
		"en": "cousin",
		"ar": "ابن العم أو الخال",
		"note_ar": "وتشمل ابنة العم أو الخال، وأبناء العمة والخالة.",
		"pos": "اسم",
		"ex_en": "Her cousin is a doctor.",
		"ex_ar": "ابن عمي طبيب.",
		"src": "book p18",
		"section": "U2S2"
	},
	{
		"id": "U2-14",
		"unit": "U2",
		"en": "child",
		"ar": "طفل",
		"pos": "اسم",
		"ex_en": "Their child is three years old.",
		"ex_ar": "طفلي عمره ثلاث سنوات.",
		"src": "book p19",
		"section": "U2S2"
	},
	{
		"id": "U2-15",
		"unit": "U2",
		"en": "children",
		"ar": "أطفال",
		"pos": "اسم",
		"ex_en": "They have two children.",
		"ex_ar": "لدي طفلان.",
		"src": "book p19",
		"section": "U2S2"
	},
	{
		"id": "U2-16",
		"unit": "U2",
		"en": "parents",
		"ar": "الوالدان",
		"pos": "اسم",
		"ex_en": "Her parents live in another city.",
		"ex_ar": "والداي يعيشان في القاهرة.",
		"src": "book p19",
		"section": "U2S2"
	},
	{
		"id": "U2-17",
		"unit": "U2",
		"en": "siblings",
		"ar": "الإخوة والأخوات",
		"pos": "اسم",
		"ex_en": "Do you have siblings?",
		"ex_ar": "هل لديك إخوة وأخوات؟",
		"src": "book p19",
		"section": "U2S2"
	},
	{
		"id": "U2-18",
		"unit": "U2",
		"en": "family",
		"ar": "عائلة",
		"pos": "اسم",
		"ex_en": "How many people are in your family?",
		"ex_ar": "هذه عائلتي.",
		"src": "added",
		"section": "U2S2"
	},
	{
		"id": "U2-19",
		"unit": "U2",
		"en": "how old",
		"ar": "كم عمر",
		"pos": "عبارة",
		"ex_en": "How old are you?",
		"ex_ar": "كم عمرك؟",
		"src": "book p93",
		"section": "U2S2"
	},
	{
		"id": "U2-20",
		"unit": "U2",
		"en": "birthday",
		"ar": "عيد ميلاد",
		"pos": "اسم",
		"ex_en": "Happy birthday!",
		"ex_ar": "عيد ميلاد سعيد!",
		"src": "book p93",
		"section": "U2S2"
	}
];
// src/data/u3.ts
var U3 = [
	{
		"id": "U3-5",
		"unit": "U3",
		"en": "money",
		"ar": "نقود",
		"pos": "اسم",
		"ex_en": "I don't have enough money.",
		"ex_ar": "ليس لديّ نقود كافية.",
		"src": "book p68",
		"section": "U3S1"
	},
	{
		"id": "U3-6",
		"unit": "U3",
		"en": "price",
		"ar": "سعر",
		"pos": "اسم",
		"ex_en": "What's the price of this?",
		"ex_ar": "ما سعر هذا؟",
		"src": "added",
		"section": "U3S1"
	},
	{
		"id": "U3-7",
		"unit": "U3",
		"en": "time",
		"ar": "وقت",
		"pos": "اسم",
		"ex_en": "What time is it?",
		"ex_ar": "كم الوقت الآن؟",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-8",
		"unit": "U3",
		"en": "hour",
		"ar": "ساعة (مدة)",
		"pos": "اسم",
		"ex_en": "The film is two hours long.",
		"ex_ar": "الفيلم مدته ساعتان.",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-9",
		"unit": "U3",
		"en": "minute",
		"ar": "دقيقة",
		"pos": "اسم",
		"ex_en": "Wait a minute, please.",
		"ex_ar": "انتظر دقيقة، من فضلك.",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-10",
		"unit": "U3",
		"en": "day",
		"ar": "يوم",
		"pos": "اسم",
		"ex_en": "What day is it today?",
		"ex_ar": "ما هو اليوم؟",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-11",
		"unit": "U3",
		"en": "week",
		"ar": "أسبوع",
		"pos": "اسم",
		"ex_en": "I work five days a week.",
		"ex_ar": "أعمل خمسة أيام في الأسبوع.",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-12",
		"unit": "U3",
		"en": "month",
		"ar": "شهر",
		"pos": "اسم",
		"ex_en": "I will travel next month.",
		"ex_ar": "سأسافر الشهر القادم.",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-13",
		"unit": "U3",
		"en": "year",
		"ar": "سَنَة",
		"pos": "اسم",
		"ex_en": "We go to the sea every year.",
		"ex_ar": "نذهب إلى مصر كل سَنَة.",
		"src": "book p10",
		"section": "U3S2"
	},
	{
		"id": "U3-14",
		"unit": "U3",
		"en": "morning",
		"ar": "صباح",
		"pos": "اسم",
		"ex_en": "I study in the morning.",
		"ex_ar": "أدرس في الصباح.",
		"src": "book p11",
		"section": "U3S3"
	},
	{
		"id": "U3-15",
		"unit": "U3",
		"en": "afternoon",
		"ar": "بعد الظهر",
		"pos": "اسم",
		"ex_en": "We meet in the afternoon.",
		"ex_ar": "نتقابل بعد الظهر.",
		"src": "book p11",
		"section": "U3S3"
	},
	{
		"id": "U3-16",
		"unit": "U3",
		"en": "evening",
		"ar": "مساء",
		"pos": "اسم",
		"ex_en": "I watch TV in the evening.",
		"ex_ar": "أشاهد التلفاز في المساء.",
		"src": "book p11",
		"section": "U3S3"
	},
	{
		"id": "U3-17",
		"unit": "U3",
		"en": "night",
		"ar": "ليل",
		"pos": "اسم",
		"ex_en": "Good night, sleep well.",
		"ex_ar": "ليلة سعيدة، نم جيدًا.",
		"src": "book p11",
		"section": "U3S3"
	},
	{
		"id": "U3-18",
		"unit": "U3",
		"en": "today",
		"ar": "اليوم",
		"pos": "ظرف زمان",
		"ex_en": "Today is Sunday.",
		"ex_ar": "اليوم هو الأحد.",
		"src": "added",
		"section": "U3S3"
	},
	{
		"id": "U3-19",
		"unit": "U3",
		"en": "tomorrow",
		"ar": "غدًا",
		"pos": "ظرف زمان",
		"ex_en": "See you tomorrow.",
		"ex_ar": "أراك غدًا.",
		"src": "added",
		"section": "U3S3"
	},
	{
		"id": "U3-20",
		"unit": "U3",
		"en": "yesterday",
		"ar": "أمس",
		"pos": "ظرف زمان",
		"ex_en": "Yesterday I was at home.",
		"ex_ar": "أمس كنت في البيت.",
		"src": "added",
		"section": "U3S3"
	}
];
// src/data/u4.ts
var U4 = [
	{
		"id": "U4-1",
		"unit": "U4",
		"en": "bread",
		"ar": "خبز",
		"pos": "اسم",
		"ex_en": "I buy bread every morning.",
		"ex_ar": "أشتري الخبز كل صباح.",
		"src": "book p26",
		"section": "U4S1"
	},
	{
		"id": "U4-2",
		"unit": "U4",
		"en": "rice",
		"ar": "أرز",
		"pos": "اسم",
		"ex_en": "We eat rice with chicken.",
		"ex_ar": "نأكل الأرز مع الدجاج.",
		"src": "book p26",
		"section": "U4S1"
	},
	{
		"id": "U4-3",
		"unit": "U4",
		"en": "meat",
		"ar": "لحم",
		"pos": "اسم",
		"ex_en": "I don't eat meat.",
		"ex_ar": "أنا لا آكل اللحم.",
		"src": "book p26",
		"section": "U4S1"
	},
	{
		"id": "U4-4",
		"unit": "U4",
		"en": "chicken",
		"ar": "دجاج",
		"pos": "اسم",
		"ex_en": "I'd like the chicken, please.",
		"ex_ar": "أريد الدجاج، من فضلك.",
		"src": "added",
		"section": "U4S1"
	},
	{
		"id": "U4-5",
		"unit": "U4",
		"en": "fish",
		"ar": "سمك",
		"pos": "اسم",
		"ex_en": "I'm sorry, but I don't eat fish.",
		"ex_ar": "آسف، لكنني لا آكل السمك.",
		"src": "book p97",
		"section": "U4S1"
	},
	{
		"id": "U4-6",
		"unit": "U4",
		"en": "egg",
		"ar": "بيضة",
		"pos": "اسم",
		"ex_en": "I eat one egg every morning.",
		"ex_ar": "آكل بيضة كل صباح.",
		"src": "book p26",
		"section": "U4S1"
	},
	{
		"id": "U4-7",
		"unit": "U4",
		"en": "milk",
		"ar": "حليب",
		"pos": "اسم",
		"ex_en": "A glass of milk, please.",
		"ex_ar": "كوب حليب، من فضلك.",
		"src": "book p26",
		"section": "U4S1"
	},
	{
		"id": "U4-8",
		"unit": "U4",
		"en": "cheese",
		"ar": "جبن",
		"pos": "اسم",
		"ex_en": "There is some cheese in the fridge.",
		"ex_ar": "يوجد جبن في الثلاجة.",
		"src": "book p98",
		"section": "U4S1"
	},
	{
		"id": "U4-9",
		"unit": "U4",
		"en": "water",
		"ar": "ماء",
		"pos": "اسم",
		"ex_en": "I drink a lot of water in summer.",
		"ex_ar": "أشرب كثيرًا من الماء في الصيف.",
		"src": "added",
		"section": "U4S1"
	},
	{
		"id": "U4-10",
		"unit": "U4",
		"en": "tea",
		"ar": "شاي",
		"pos": "اسم",
		"ex_en": "I drink tea after dinner.",
		"ex_ar": "أشرب الشاي بعد العشاء.",
		"src": "book p96",
		"section": "U4S1"
	},
	{
		"id": "U4-11",
		"unit": "U4",
		"en": "coffee",
		"ar": "قهوة",
		"pos": "اسم",
		"ex_en": "Normally I drink coffee in the morning.",
		"ex_ar": "عادةً أشرب القهوة في الصباح.",
		"src": "book p112",
		"section": "U4S1"
	},
	{
		"id": "U4-12",
		"unit": "U4",
		"en": "juice",
		"ar": "عصير",
		"pos": "اسم",
		"ex_en": "Orange juice, please.",
		"ex_ar": "عصير برتقال، من فضلك.",
		"src": "book p23",
		"section": "U4S1"
	},
	{
		"id": "U4-13",
		"unit": "U4",
		"en": "apple",
		"ar": "تفاحة",
		"pos": "اسم",
		"ex_en": "I eat an apple every day.",
		"ex_ar": "آكل تفاحة كل يوم.",
		"src": "book p23",
		"section": "U4S1"
	},
	{
		"id": "U4-14",
		"unit": "U4",
		"en": "vegetables",
		"ar": "خضروات",
		"pos": "اسم",
		"ex_en": "I like vegetables.",
		"ex_ar": "أحب الخضروات.",
		"src": "book p97",
		"section": "U4S2"
	},
	{
		"id": "U4-15",
		"unit": "U4",
		"en": "soup",
		"ar": "حساء",
		"pos": "اسم",
		"ex_en": "The soup is delicious.",
		"ex_ar": "الحساء لذيذ.",
		"src": "book p26",
		"section": "U4S2"
	},
	{
		"id": "U4-16",
		"unit": "U4",
		"en": "menu",
		"ar": "قائمة الطعام",
		"pos": "اسم",
		"ex_en": "Can I see the menu, please?",
		"ex_ar": "هل يمكنني رؤية قائمة الطعام، من فضلك؟",
		"src": "book p96",
		"section": "U4S2"
	},
	{
		"id": "U4-17",
		"unit": "U4",
		"en": "order",
		"ar": "يطلب (في مطعم)",
		"pos": "فعل",
		"ex_en": "I'd like to order now.",
		"ex_ar": "أريد أن أطلب الآن.",
		"src": "added",
		"section": "U4S2"
	},
	{
		"id": "U4-18",
		"unit": "U4",
		"en": "eat",
		"ar": "يأكل",
		"pos": "فعل",
		"ex_en": "I eat breakfast at seven.",
		"ex_ar": "آكل الفطور في السابعة.",
		"src": "added",
		"section": "U4S2"
	},
	{
		"id": "U4-19",
		"unit": "U4",
		"en": "drink",
		"ar": "يشرب",
		"pos": "فعل",
		"ex_en": "I drink two cups of coffee a day.",
		"ex_ar": "أشرب فنجانين قهوة في اليوم.",
		"src": "book p112",
		"section": "U4S2"
	},
	{
		"id": "U4-20",
		"unit": "U4",
		"en": "hungry",
		"ar": "جائع",
		"note_ar": "للمؤنث: جائعة.",
		"pos": "صفة",
		"ex_en": "I'm hungry. Let's eat.",
		"ex_ar": "أنا جائع. هيا نأكل.",
		"src": "added",
		"section": "U4S2"
	},
	{
		"id": "U4-21",
		"unit": "U4",
		"en": "delicious",
		"ar": "لذيذ",
		"pos": "صفة",
		"ex_en": "This cake is delicious.",
		"ex_ar": "هذه الكعكة لذيذة.",
		"src": "added",
		"section": "U4S2"
	},
	{
		"id": "U4-22",
		"unit": "U4",
		"en": "bill",
		"ar": "فاتورة",
		"pos": "اسم",
		"ex_en": "Can we have the bill, please?",
		"ex_ar": "هل يمكننا الحصول على الفاتورة، من فضلك؟",
		"src": "added",
		"section": "U4S2"
	},
	{
		"id": "U4-23",
		"unit": "U4",
		"en": "hate",
		"ar": "يكره",
		"pos": "فعل",
		"ex_en": "She hates fish.",
		"ex_ar": "هي تكره السمك.",
		"src": "added",
		"section": "U4S1"
	}
];
// src/data/u5.ts
var U5 = [
	{
		"id": "U5-1",
		"unit": "U5",
		"en": "house",
		"ar": "منزل",
		"pos": "اسم",
		"ex_en": "My house is near the school.",
		"ex_ar": "منزلي قريب من المدرسة.",
		"src": "book p48",
		"section": "U5S1"
	},
	{
		"id": "U5-2",
		"unit": "U5",
		"en": "room",
		"ar": "غرفة",
		"pos": "اسم",
		"ex_en": "This room is very small.",
		"ex_ar": "هذه الغرفة صغيرة جدًا.",
		"src": "book p49",
		"section": "U5S1"
	},
	{
		"id": "U5-3",
		"unit": "U5",
		"en": "door",
		"ar": "باب",
		"pos": "اسم",
		"ex_en": "Please close the door.",
		"ex_ar": "أغلق الباب، من فضلك.",
		"src": "book p48",
		"section": "U5S1"
	},
	{
		"id": "U5-4",
		"unit": "U5",
		"en": "window",
		"ar": "نافذة",
		"pos": "اسم",
		"ex_en": "Open the window, please.",
		"ex_ar": "افتح النافذة، من فضلك.",
		"src": "book p48",
		"section": "U5S1"
	},
	{
		"id": "U5-5",
		"unit": "U5",
		"en": "bed",
		"ar": "سرير",
		"pos": "اسم",
		"ex_en": "The bed is in the bedroom.",
		"ex_ar": "السرير في غرفة النوم.",
		"src": "book p50",
		"section": "U5S1"
	},
	{
		"id": "U5-6",
		"unit": "U5",
		"en": "chair",
		"ar": "كرسي",
		"pos": "اسم",
		"ex_en": "Sit on the chair.",
		"ex_ar": "اجلس على الكرسي.",
		"src": "book p49",
		"section": "U5S1"
	},
	{
		"id": "U5-7",
		"unit": "U5",
		"en": "table",
		"ar": "طاولة",
		"pos": "اسم",
		"ex_en": "The keys are on the table.",
		"ex_ar": "المفاتيح على الطاولة.",
		"src": "book p51",
		"section": "U5S1"
	},
	{
		"id": "U5-8",
		"unit": "U5",
		"en": "kitchen",
		"ar": "مطبخ",
		"pos": "اسم",
		"ex_en": "Her mother is in the kitchen.",
		"ex_ar": "أمي في المطبخ.",
		"src": "book p53",
		"section": "U5S1"
	},
	{
		"id": "U5-9",
		"unit": "U5",
		"en": "bathroom",
		"ar": "حمّام",
		"pos": "اسم",
		"ex_en": "Where is the bathroom?",
		"ex_ar": "أين الحمّام؟",
		"src": "book p55",
		"section": "U5S1"
	},
	{
		"id": "U5-10",
		"unit": "U5",
		"en": "living room",
		"ar": "غرفة المعيشة",
		"pos": "اسم",
		"ex_en": "We watch TV in the living room.",
		"ex_ar": "نشاهد التلفاز في غرفة المعيشة.",
		"src": "book p49",
		"section": "U5S1"
	},
	{
		"id": "U5-11",
		"unit": "U5",
		"en": "bedroom",
		"ar": "غرفة النوم",
		"pos": "اسم",
		"ex_en": "The bedroom is upstairs.",
		"ex_ar": "غرفة النوم في الطابق العلوي.",
		"src": "book p50",
		"section": "U5S1"
	},
	{
		"id": "U5-12",
		"unit": "U5",
		"en": "key",
		"ar": "مفتاح",
		"pos": "اسم",
		"ex_en": "I lost my key.",
		"ex_ar": "أضعت مفتاحي.",
		"src": "book p69",
		"section": "U5S2"
	},
	{
		"id": "U5-13",
		"unit": "U5",
		"en": "phone",
		"ar": "هاتف",
		"pos": "اسم",
		"ex_en": "My phone is on the bed.",
		"ex_ar": "هاتفي على السرير.",
		"src": "book p79",
		"section": "U5S2"
	},
	{
		"id": "U5-14",
		"unit": "U5",
		"en": "light",
		"ar": "مصباح",
		"note_ar": "أيضًا ضوء.",
		"pos": "اسم",
		"ex_en": "Please turn on the light.",
		"ex_ar": "أضئ المصباح، من فضلك.",
		"src": "added",
		"section": "U5S2"
	},
	{
		"id": "U5-15",
		"unit": "U5",
		"en": "clean",
		"ar": "ينظّف",
		"pos": "فعل",
		"ex_en": "I clean my room on Friday.",
		"ex_ar": "أنظّف غرفتي يوم الجمعة.",
		"src": "book p57",
		"section": "U5S2"
	},
	{
		"id": "U5-16",
		"unit": "U5",
		"en": "open",
		"ar": "يفتح",
		"pos": "فعل",
		"ex_en": "Please open the window.",
		"ex_ar": "افتح النافذة، من فضلك.",
		"src": "added",
		"section": "U5S2"
	},
	{
		"id": "U5-17",
		"unit": "U5",
		"en": "close",
		"ar": "يغلق",
		"pos": "فعل",
		"ex_en": "Close the door, please.",
		"ex_ar": "أغلق الباب، من فضلك.",
		"src": "added",
		"section": "U5S2"
	},
	{
		"id": "U5-18",
		"unit": "U5",
		"en": "inside",
		"ar": "في الداخل",
		"pos": "حرف جر",
		"ex_en": "It's inside the bag.",
		"ex_ar": "إنه داخل الحقيبة.",
		"src": "book p147",
		"section": "U5S2"
	},
	{
		"id": "U5-19",
		"unit": "U5",
		"en": "outside",
		"ar": "في الخارج",
		"pos": "ظرف مكان",
		"ex_en": "The children are outside.",
		"ex_ar": "الأطفال في الخارج.",
		"src": "book p96",
		"section": "U5S2"
	},
	{
		"id": "U5-20",
		"unit": "U5",
		"en": "where",
		"ar": "أين",
		"pos": "أداة سؤال",
		"ex_en": "Where is my bag?",
		"ex_ar": "أين حقيبتي؟",
		"src": "book p115",
		"section": "U5S2"
	}
];
// src/data/u6.ts
var U6 = [
	{
		"id": "U6-1",
		"unit": "U6",
		"en": "shirt",
		"ar": "قميص",
		"pos": "اسم",
		"ex_en": "I'm looking for a white shirt.",
		"ex_ar": "أبحث عن قميص أبيض.",
		"src": "book p20",
		"section": "U6S1"
	},
	{
		"id": "U6-2",
		"unit": "U6",
		"en": "t-shirt",
		"ar": "تي شيرت",
		"pos": "اسم",
		"ex_en": "This t-shirt is too small.",
		"ex_ar": "هذا التي شيرت صغير جدًا.",
		"src": "book p20",
		"section": "U6S1"
	},
	{
		"id": "U6-3",
		"unit": "U6",
		"en": "trousers",
		"ar": "بنطال",
		"pos": "اسم",
		"ex_en": "These trousers are too long.",
		"ex_ar": "هذا البنطال طويل جدًا.",
		"src": "book p100",
		"section": "U6S1"
	},
	{
		"id": "U6-4",
		"unit": "U6",
		"en": "dress",
		"ar": "فستان",
		"pos": "اسم",
		"ex_en": "She likes that red dress.",
		"ex_ar": "تعجبها ذلك الفستان الأحمر.",
		"src": "book p22",
		"section": "U6S1"
	},
	{
		"id": "U6-5",
		"unit": "U6",
		"en": "shoes",
		"ar": "حذاء",
		"pos": "اسم",
		"ex_en": "These shoes are very nice.",
		"ex_ar": "هذا الحذاء جميل جدًا.",
		"src": "book p20",
		"section": "U6S1"
	},
	{
		"id": "U6-6",
		"unit": "U6",
		"en": "jacket",
		"ar": "جاكيت",
		"pos": "اسم",
		"ex_en": "I'm looking for a smart jacket.",
		"ex_ar": "أبحث عن جاكيت أنيق.",
		"src": "book p100",
		"section": "U6S1"
	},
	{
		"id": "U6-7",
		"unit": "U6",
		"en": "hat",
		"ar": "قبعة",
		"pos": "اسم",
		"ex_en": "Do you sell hats?",
		"ex_ar": "هل تبيعون قبعات؟",
		"src": "book p101",
		"section": "U6S1"
	},
	{
		"id": "U6-8",
		"unit": "U6",
		"en": "size",
		"ar": "مقاس",
		"pos": "اسم",
		"ex_en": "What size do you wear?",
		"ex_ar": "ما مقاسك؟",
		"src": "added",
		"section": "U6S1"
	},
	{
		"id": "U6-9",
		"unit": "U6",
		"en": "colour",
		"ar": "لون",
		"pos": "اسم",
		"ex_en": "I like this colour.",
		"ex_ar": "أحب هذا اللون.",
		"src": "book p101",
		"section": "U6S2"
	},
	{
		"id": "U6-10",
		"unit": "U6",
		"en": "red",
		"ar": "أحمر",
		"pos": "صفة",
		"ex_en": "I prefer the red one.",
		"ex_ar": "أفضّل الأحمر.",
		"src": "book p9",
		"section": "U6S2"
	},
	{
		"id": "U6-11",
		"unit": "U6",
		"en": "black",
		"ar": "أسود",
		"pos": "صفة",
		"ex_en": "Do you have it in black?",
		"ex_ar": "هل لديكم إياه بالأسود؟",
		"src": "book p9",
		"section": "U6S2"
	},
	{
		"id": "U6-12",
		"unit": "U6",
		"en": "white",
		"ar": "أبيض",
		"pos": "صفة",
		"ex_en": "The white one is nice.",
		"ex_ar": "الأبيض جميل.",
		"src": "book p9",
		"section": "U6S2"
	},
	{
		"id": "U6-13",
		"unit": "U6",
		"en": "cheap",
		"ar": "رخيص",
		"pos": "صفة",
		"ex_en": "Have you got a cheaper one?",
		"ex_ar": "هل لديكم واحد أرخص؟",
		"src": "book p103",
		"section": "U6S3"
	},
	{
		"id": "U6-14",
		"unit": "U6",
		"en": "expensive",
		"ar": "غالي",
		"pos": "صفة",
		"ex_en": "That's a bit expensive.",
		"ex_ar": "هذا غالٍ قليلًا.",
		"src": "book p102",
		"section": "U6S3"
	},
	{
		"id": "U6-15",
		"unit": "U6",
		"en": "buy",
		"ar": "يشتري",
		"pos": "فعل",
		"ex_en": "I want to buy this.",
		"ex_ar": "أريد أن أشتري هذا.",
		"src": "added",
		"section": "U6S3"
	},
	{
		"id": "U6-16",
		"unit": "U6",
		"en": "pay",
		"ar": "يدفع",
		"pos": "فعل",
		"ex_en": "Can I pay by card?",
		"ex_ar": "هل يمكنني الدفع بالبطاقة؟",
		"src": "book p68",
		"section": "U6S3"
	},
	{
		"id": "U6-17",
		"unit": "U6",
		"en": "cost",
		"ar": "يكلّف",
		"pos": "فعل",
		"ex_en": "How much does it cost?",
		"ex_ar": "كم يكلّف؟",
		"src": "book p102",
		"section": "U6S3"
	},
	{
		"id": "U6-18",
		"unit": "U6",
		"en": "shop",
		"ar": "محل",
		"pos": "اسم",
		"ex_en": "The shop opens at nine.",
		"ex_ar": "المحل يفتح في التاسعة.",
		"src": "added",
		"section": "U6S3"
	},
	{
		"id": "U6-19",
		"unit": "U6",
		"en": "try on",
		"ar": "يقيس (ملابس)",
		"pos": "فعل",
		"ex_en": "Can I try on this jacket?",
		"ex_ar": "هل يمكنني قياس هذا الجاكيت؟",
		"src": "added",
		"section": "U6S3"
	},
	{
		"id": "U6-20",
		"unit": "U6",
		"en": "change",
		"ar": "باقي النقود",
		"pos": "اسم",
		"ex_en": "Here's your change.",
		"ex_ar": "هذا باقي نقودك.",
		"src": "book p121",
		"section": "U6S3"
	}
];
// src/data/u7.ts
var U7 = [
	{
		"id": "U7-1",
		"unit": "U7",
		"en": "head",
		"ar": "رأس",
		"pos": "اسم",
		"ex_en": "My head hurts.",
		"ex_ar": "رأسي يؤلمني.",
		"src": "book p15",
		"section": "U7S1"
	},
	{
		"id": "U7-2",
		"unit": "U7",
		"en": "hand",
		"ar": "يد",
		"pos": "اسم",
		"ex_en": "Wash your hands, please.",
		"ex_ar": "اغسل يديك، من فضلك.",
		"src": "book p16",
		"section": "U7S1"
	},
	{
		"id": "U7-3",
		"unit": "U7",
		"en": "eye",
		"ar": "عين",
		"pos": "اسم",
		"ex_en": "My eyes are tired.",
		"ex_ar": "عيوني متعبة.",
		"src": "book p15",
		"section": "U7S1"
	},
	{
		"id": "U7-4",
		"unit": "U7",
		"en": "stomach",
		"ar": "معدة",
		"pos": "اسم",
		"ex_en": "My stomach hurts.",
		"ex_ar": "معدتي تؤلمني.",
		"src": "book p15",
		"section": "U7S1"
	},
	{
		"id": "U7-5",
		"unit": "U7",
		"en": "tooth",
		"ar": "سِنّ",
		"pos": "اسم",
		"ex_en": "My tooth hurts.",
		"ex_ar": "عندي ألم في الأسنان.",
		"src": "book p17",
		"section": "U7S1"
	},
	{
		"id": "U7-6",
		"unit": "U7",
		"en": "back",
		"ar": "ظَهْر",
		"pos": "اسم",
		"ex_en": "My back hurts after work.",
		"ex_ar": "ظهري يؤلمني بعد العمل.",
		"src": "book p15",
		"section": "U7S1"
	},
	{
		"id": "U7-7",
		"unit": "U7",
		"en": "sick",
		"ar": "مريض",
		"pos": "صفة",
		"ex_en": "I feel sick today.",
		"ex_ar": "أشعر بالمرض اليوم.",
		"src": "added",
		"section": "U7S2"
	},
	{
		"id": "U7-8",
		"unit": "U7",
		"en": "pain",
		"ar": "أَلَم",
		"pos": "اسم",
		"ex_en": "I have a pain in my leg.",
		"ex_ar": "عندي ألم في ساقي.",
		"src": "added",
		"section": "U7S2"
	},
	{
		"id": "U7-9",
		"unit": "U7",
		"en": "doctor",
		"ar": "طبيب",
		"pos": "اسم",
		"ex_en": "You should go to the doctor.",
		"ex_ar": "يجب أن تذهب إلى الطبيب.",
		"src": "book p104",
		"section": "U7S2"
	},
	{
		"id": "U7-10",
		"unit": "U7",
		"en": "medicine",
		"ar": "دواء",
		"pos": "اسم",
		"ex_en": "I take this medicine every morning.",
		"ex_ar": "آخذ هذا الدواء كل صباح.",
		"src": "book p104",
		"section": "U7S2"
	},
	{
		"id": "U7-11",
		"unit": "U7",
		"en": "pharmacy",
		"ar": "صيدلية",
		"pos": "اسم",
		"ex_en": "Is there a pharmacy near here?",
		"ex_ar": "هل هناك صيدلية قريبة؟",
		"src": "added",
		"section": "U7S2"
	},
	{
		"id": "U7-12",
		"unit": "U7",
		"en": "tired",
		"ar": "متعب",
		"pos": "صفة",
		"ex_en": "I'm very tired.",
		"ex_ar": "أنا متعب جدًا.",
		"src": "added",
		"section": "U7S2"
	},
	{
		"id": "U7-13",
		"unit": "U7",
		"en": "happy",
		"ar": "سعيد",
		"pos": "صفة",
		"ex_en": "I'm happy to meet you.",
		"ex_ar": "أنا سعيد بلقائك.",
		"src": "added",
		"section": "U7S3"
	},
	{
		"id": "U7-14",
		"unit": "U7",
		"en": "sad",
		"ar": "حزين",
		"pos": "صفة",
		"ex_en": "Why are you sad?",
		"ex_ar": "لماذا أنت حزين؟",
		"src": "added",
		"section": "U7S3"
	},
	{
		"id": "U7-15",
		"unit": "U7",
		"en": "angry",
		"ar": "غاضب",
		"pos": "صفة",
		"ex_en": "Please don't be angry.",
		"ex_ar": "من فضلك لا تغضب.",
		"src": "added",
		"section": "U7S3"
	},
	{
		"id": "U7-16",
		"unit": "U7",
		"en": "afraid",
		"ar": "خائف",
		"pos": "صفة",
		"ex_en": "I'm afraid of dogs.",
		"ex_ar": "أخاف من الكلاب.",
		"src": "added",
		"section": "U7S3"
	},
	{
		"id": "U7-17",
		"unit": "U7",
		"en": "help",
		"ar": "يساعد",
		"pos": "فعل",
		"ex_en": "Can you help me, please?",
		"ex_ar": "هل يمكنك مساعدتي، من فضلك؟",
		"src": "book p98",
		"section": "U7S3"
	},
	{
		"id": "U7-18",
		"unit": "U7",
		"en": "feel",
		"ar": "يشعر",
		"pos": "فعل",
		"ex_en": "How do you feel today?",
		"ex_ar": "كيف تشعر اليوم؟",
		"src": "added",
		"section": "U7S3"
	}
];
// src/data/u8.ts
var U8 = [
	{
		"id": "U8-1",
		"unit": "U8",
		"en": "teacher",
		"ar": "مدرّس",
		"note_ar": "للمؤنث: مدرّسة.",
		"pos": "اسم",
		"ex_en": "My teacher is very good.",
		"ex_ar": "مدرّسي جيد جدًا.",
		"src": "book p66",
		"section": "U8S1"
	},
	{
		"id": "U8-2",
		"unit": "U8",
		"en": "school",
		"ar": "مدرسة",
		"pos": "اسم",
		"ex_en": "The school is near my house.",
		"ex_ar": "المدرسة قريبة من منزلي.",
		"src": "book p66",
		"section": "U8S1"
	},
	{
		"id": "U8-3",
		"unit": "U8",
		"en": "book",
		"ar": "كتاب",
		"pos": "اسم",
		"ex_en": "I read a book every month.",
		"ex_ar": "أقرأ كتابًا كل شهر.",
		"src": "book p66",
		"section": "U8S1"
	},
	{
		"id": "U8-4",
		"unit": "U8",
		"en": "pen",
		"ar": "قلم",
		"pos": "اسم",
		"ex_en": "Can I borrow your pen?",
		"ex_ar": "هل يمكنني استعارة قلمك؟",
		"src": "book p66",
		"section": "U8S1"
	},
	{
		"id": "U8-5",
		"unit": "U8",
		"en": "learn",
		"ar": "يتعلم",
		"pos": "فعل",
		"ex_en": "I want to learn English.",
		"ex_ar": "أريد أن أتعلم الإنجليزية.",
		"src": "added",
		"section": "U8S1"
	},
	{
		"id": "U8-6",
		"unit": "U8",
		"en": "study",
		"ar": "يدرس",
		"pos": "فعل",
		"ex_en": "I study English every day.",
		"ex_ar": "أدرس الإنجليزية كل يوم.",
		"src": "book p95",
		"section": "U8S1"
	},
	{
		"id": "U8-8",
		"unit": "U8",
		"en": "office",
		"ar": "مكتب",
		"pos": "اسم",
		"ex_en": "My office is in the city centre.",
		"ex_ar": "مكتبي في وسط المدينة.",
		"src": "added",
		"section": "U8S1"
	},
	{
		"id": "U8-9",
		"unit": "U8",
		"en": "bus",
		"ar": "حافلة",
		"pos": "اسم",
		"ex_en": "Which bus goes to the airport?",
		"ex_ar": "أي حافلة تذهب إلى المطار؟",
		"src": "book p122",
		"section": "U8S2"
	},
	{
		"id": "U8-10",
		"unit": "U8",
		"en": "train",
		"ar": "قطار",
		"pos": "اسم",
		"ex_en": "The train leaves at six.",
		"ex_ar": "القطار يغادر في السادسة.",
		"src": "book p116",
		"section": "U8S2"
	},
	{
		"id": "U8-11",
		"unit": "U8",
		"en": "ticket",
		"ar": "تذكرة",
		"pos": "اسم",
		"ex_en": "I'd like a ticket, please.",
		"ex_ar": "أريد تذكرة، من فضلك.",
		"src": "book p116",
		"section": "U8S2"
	},
	{
		"id": "U8-12",
		"unit": "U8",
		"en": "car",
		"ar": "سيارة",
		"pos": "اسم",
		"ex_en": "I need a car for two days.",
		"ex_ar": "أحتاج سيارة ليومين.",
		"src": "book p124",
		"section": "U8S2"
	},
	{
		"id": "U8-13",
		"unit": "U8",
		"en": "taxi",
		"ar": "سيارة أجرة",
		"pos": "اسم",
		"ex_en": "I need a taxi to the airport.",
		"ex_ar": "أحتاج سيارة أجرة إلى المطار.",
		"src": "book p121",
		"section": "U8S2"
	},
	{
		"id": "U8-14",
		"unit": "U8",
		"en": "street",
		"ar": "شارع",
		"pos": "اسم",
		"ex_en": "I live on a quiet street.",
		"ex_ar": "أعيش في شارع هادئ.",
		"src": "book p120",
		"section": "U8S2"
	},
	{
		"id": "U8-15",
		"unit": "U8",
		"en": "left",
		"ar": "يسار",
		"pos": "ظرف اتجاه",
		"ex_en": "Turn left at the lights.",
		"ex_ar": "انعطف يسارًا عند الإشارة.",
		"src": "book p120",
		"section": "U8S2"
	},
	{
		"id": "U8-16",
		"unit": "U8",
		"en": "right",
		"ar": "يمين",
		"pos": "ظرف اتجاه",
		"ex_en": "The bank is on the right.",
		"ex_ar": "البنك على اليمين.",
		"src": "added",
		"section": "U8S2"
	},
	{
		"id": "U8-17",
		"unit": "U8",
		"en": "near",
		"ar": "قريب",
		"pos": "صفة",
		"ex_en": "There is a supermarket near the school.",
		"ex_ar": "يوجد سوبر ماركت قريب من المدرسة.",
		"src": "book p129",
		"section": "U8S2"
	},
	{
		"id": "U8-18",
		"unit": "U8",
		"en": "far",
		"ar": "بعيد",
		"pos": "صفة",
		"ex_en": "The airport is far from the city.",
		"ex_ar": "المطار بعيد عن المدينة.",
		"src": "added",
		"section": "U8S2"
	},
	{
		"id": "U8-19",
		"unit": "U8",
		"en": "go",
		"ar": "يذهب",
		"pos": "فعل",
		"ex_en": "I go to school by bus.",
		"ex_ar": "أذهب إلى المدرسة بالحافلة.",
		"src": "added",
		"section": "U8S2"
	},
	{
		"id": "U8-20",
		"unit": "U8",
		"en": "come",
		"ar": "يأتي",
		"pos": "فعل",
		"ex_en": "Please come at seven.",
		"ex_ar": "أرجو أن تأتي في السابعة.",
		"src": "added",
		"section": "U8S2"
	},
	{
		"id": "U8-21",
		"unit": "U8",
		"en": "travel",
		"ar": "يسافر",
		"pos": "فعل",
		"ex_en": "I travel to the sea every summer.",
		"ex_ar": "أسافر إلى الإسكندرية كل صيف.",
		"src": "book p94",
		"section": "U8S2"
	},
	{
		"id": "U8-22",
		"unit": "U8",
		"en": "airport",
		"ar": "مطار",
		"pos": "اسم",
		"ex_en": "We arrived at the airport early.",
		"ex_ar": "وصلنا إلى المطار مبكرًا.",
		"src": "book p115",
		"section": "U8S2"
	},
	{
		"id": "U8-23",
		"unit": "U8",
		"en": "every day",
		"ar": "كل يوم",
		"pos": "ظرف زمان",
		"ex_en": "I study English at home every day.",
		"ex_ar": "أدرس الإنجليزية كل يوم.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-24",
		"unit": "U8",
		"en": "at the moment",
		"ar": "في هذه اللحظة",
		"pos": "ظرف زمان",
		"ex_en": "I am working at the moment.",
		"ex_ar": "أعمل في هذه اللحظة.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-25",
		"unit": "U8",
		"en": "last night",
		"ar": "ليلة أمس",
		"pos": "ظرف زمان",
		"ex_en": "I was at home last night.",
		"ex_ar": "كنت في البيت ليلة أمس.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-26",
		"unit": "U8",
		"en": "last week",
		"ar": "الأسبوع الماضي",
		"pos": "ظرف زمان",
		"ex_en": "We were at the museum last week.",
		"ex_ar": "كنا في المتحف الأسبوع الماضي.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-27",
		"unit": "U8",
		"en": "next week",
		"ar": "الأسبوع القادم",
		"pos": "ظرف زمان",
		"ex_en": "I will travel next week.",
		"ex_ar": "سأسافر الأسبوع القادم.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-28",
		"unit": "U8",
		"en": "next month",
		"ar": "الشهر القادم",
		"pos": "ظرف زمان",
		"ex_en": "She will start next month.",
		"ex_ar": "ستبدأ الشهر القادم.",
		"src": "added",
		"section": "U8S3"
	},
	{
		"id": "U8-29",
		"unit": "U8",
		"en": "arrive",
		"ar": "يصل",
		"pos": "فعل",
		"ex_en": "We arrive at the station at nine.",
		"ex_ar": "نصل إلى المحطة في التاسعة.",
		"src": "added",
		"section": "U8S2"
	}
];
// src/data/u9.ts
var U9 = [
	{
		"id": "U9-1",
		"unit": "U9",
		"en": "have",
		"ar": "يملك",
		"pos": "فعل",
		"ex_en": "I had a small car last year.",
		"ex_ar": "كنت أملك سيارة صغيرة العام الماضي.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-2",
		"unit": "U9",
		"en": "know",
		"ar": "يعرف",
		"pos": "فعل",
		"ex_en": "I knew his name.",
		"ex_ar": "عرفت اسمه.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-3",
		"unit": "U9",
		"en": "see",
		"ar": "يرى",
		"pos": "فعل",
		"ex_en": "I saw my friend at the station.",
		"ex_ar": "رأيت صديقي في المحطة.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-4",
		"unit": "U9",
		"en": "speak",
		"ar": "يتحدث",
		"pos": "فعل",
		"ex_en": "She spoke to me in English.",
		"ex_ar": "تحدثت معي بالإنجليزية.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-5",
		"unit": "U9",
		"en": "tell",
		"ar": "يخبر",
		"pos": "فعل",
		"ex_en": "She told me her name.",
		"ex_ar": "أخبرتني باسمها.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-6",
		"unit": "U9",
		"en": "write",
		"ar": "يكتب",
		"pos": "فعل",
		"ex_en": "I wrote a message yesterday.",
		"ex_ar": "كتبت رسالة أمس.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-7",
		"unit": "U9",
		"en": "sit",
		"ar": "يجلس",
		"pos": "فعل",
		"ex_en": "We sat in the garden.",
		"ex_ar": "جلسنا في الحديقة.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-8",
		"unit": "U9",
		"en": "born",
		"ar": "وُلد",
		"pos": "فعل",
		"ex_en": "I was born in a small city.",
		"ex_ar": "وُلدت في مدينة صغيرة.",
		"src": "added",
		"section": "U9S1"
	},
	{
		"id": "U9-11",
		"unit": "U9",
		"en": "nothing",
		"ar": "لا شيء",
		"pos": "ضمير",
		"ex_en": "There is nothing in the box.",
		"ex_ar": "لا شيء في الصندوق.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-12",
		"unit": "U9",
		"en": "everything",
		"ar": "كل شيء",
		"pos": "ضمير",
		"ex_en": "Everything is ready.",
		"ex_ar": "كل شيء جاهز.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-13",
		"unit": "U9",
		"en": "someone",
		"ar": "شخص ما",
		"pos": "ضمير",
		"ex_en": "Someone is at the door.",
		"ex_ar": "هناك شخص ما عند الباب.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-14",
		"unit": "U9",
		"en": "anyone",
		"ar": "أي شخص",
		"pos": "ضمير",
		"ex_en": "Is anyone at home?",
		"ex_ar": "هل أي شخص في البيت؟",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-15",
		"unit": "U9",
		"en": "everyone",
		"ar": "كل شخص",
		"pos": "ضمير",
		"ex_en": "Everyone is here.",
		"ex_ar": "كل الناس هنا.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-16",
		"unit": "U9",
		"en": "nobody",
		"ar": "لا أحد",
		"pos": "ضمير",
		"ex_en": "Nobody is in the office.",
		"ex_ar": "لا أحد في المكتب.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-17",
		"unit": "U9",
		"en": "somebody",
		"ar": "شخص ما",
		"pos": "ضمير",
		"ex_en": "Somebody called you.",
		"ex_ar": "اتصل بك شخص ما.",
		"src": "added",
		"section": "U9S2"
	},
	{
		"id": "U9-18",
		"unit": "U9",
		"en": "whose",
		"ar": "لمن",
		"pos": "أداة سؤال",
		"ex_en": "Whose bag is this?",
		"ex_ar": "لمن هذه الحقيبة؟",
		"src": "added",
		"section": "U9S3"
	},
	{
		"id": "U9-19",
		"unit": "U9",
		"en": "how many",
		"ar": "كم (للمعدود)",
		"pos": "أداة سؤال",
		"ex_en": "How many brothers do you have?",
		"ex_ar": "كم أخًا لديك؟",
		"src": "added",
		"section": "U9S3"
	},
	{
		"id": "U9-20",
		"unit": "U9",
		"en": "how much",
		"ar": "كم (لغير المعدود)",
		"pos": "أداة سؤال",
		"ex_en": "How much is this shirt?",
		"ex_ar": "بكم هذا القميص؟",
		"src": "added",
		"section": "U9S3"
	},
	{
		"id": "U9-21",
		"unit": "U9",
		"en": "how often",
		"ar": "كم مرة",
		"pos": "أداة سؤال",
		"ex_en": "How often do you study English?",
		"ex_ar": "كم مرة تدرس الإنجليزية؟",
		"src": "added",
		"section": "U9S3"
	},
	{
		"id": "U9-22",
		"unit": "U9",
		"en": "a lot of",
		"ar": "كثير من",
		"pos": "تعبير كمي",
		"ex_en": "I have a lot of work today.",
		"ex_ar": "لديّ عمل كثير اليوم.",
		"src": "added",
		"section": "U9S3"
	},
	{
		"id": "U9-23",
		"unit": "U9",
		"en": "have to",
		"ar": "يجب أن",
		"pos": "تعبير",
		"ex_en": "I have to study tonight.",
		"ex_ar": "يجب أن أدرس الليلة.",
		"src": "added",
		"section": "U9S3"
	}
];
// src/data/a2u1.ts
var A2U1 = [
	{
		"id": "A2U1-1",
		"unit": "A2U1",
		"en": "colleague",
		"ar": "زميل في العمل",
		"pos": "اسم",
		"ex_en": "Are you our new colleague?",
		"ex_ar": "هل أنت زميلنا الجديد؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-2",
		"unit": "A2U1",
		"en": "manager",
		"ar": "مدير",
		"pos": "اسم",
		"ex_en": "Could I speak to the manager, please?",
		"ex_ar": "هل يمكنني التحدث إلى المدير من فضلك؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-3",
		"unit": "A2U1",
		"en": "boss",
		"ar": "رئيس في العمل",
		"pos": "اسم",
		"ex_en": "My boss is in a meeting now.",
		"ex_ar": "رئيسي في اجتماع الآن.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-4",
		"unit": "A2U1",
		"en": "team",
		"ar": "فريق",
		"pos": "اسم",
		"ex_en": "Our team has five people.",
		"ex_ar": "فريقنا يضم خمسة أشخاص.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-5",
		"unit": "A2U1",
		"en": "meeting",
		"ar": "اجتماع",
		"pos": "اسم",
		"ex_en": "The meeting starts at ten.",
		"ex_ar": "الاجتماع يبدأ في العاشرة.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-6",
		"unit": "A2U1",
		"en": "entrance",
		"ar": "مدخل",
		"pos": "اسم",
		"ex_en": "The entrance is next to the lift.",
		"ex_ar": "المدخل بجانب المصعد.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-7",
		"unit": "A2U1",
		"en": "badge",
		"ar": "بطاقة تعريف",
		"pos": "اسم",
		"ex_en": "Could I have my badge, please?",
		"ex_ar": "هل يمكنني الحصول على بطاقتي من فضلك؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-8",
		"unit": "A2U1",
		"en": "visitor",
		"ar": "زائر",
		"pos": "اسم",
		"ex_en": "A visitor is waiting at the entrance.",
		"ex_ar": "زائر ينتظر عند المدخل.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-9",
		"unit": "A2U1",
		"en": "customer",
		"ar": "عميل",
		"pos": "اسم",
		"ex_en": "The customer is waiting for an answer.",
		"ex_ar": "العميل ينتظر جوابًا.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-10",
		"unit": "A2U1",
		"en": "staff",
		"ar": "الطاقم",
		"pos": "اسم",
		"ex_en": "The staff have a meeting every Monday.",
		"ex_ar": "الطاقم لديه اجتماع كل يوم اثنين.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-11",
		"unit": "A2U1",
		"en": "glad",
		"ar": "مسرور",
		"pos": "صفة",
		"ex_en": "I'm glad to meet you.",
		"ex_ar": "أنا مسرور بلقائك.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-12",
		"unit": "A2U1",
		"en": "introduce",
		"ar": "يُقدّم شخصًا لآخر",
		"pos": "فعل",
		"ex_en": "Could you introduce me to the team?",
		"ex_ar": "هل يمكنك أن تقدّمني إلى الفريق؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-13",
		"unit": "A2U1",
		"en": "sure",
		"ar": "بالتأكيد",
		"pos": "عبارة",
		"ex_en": "Sure, no problem at all.",
		"ex_ar": "بالتأكيد، لا مشكلة على الإطلاق.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-14",
		"unit": "A2U1",
		"en": "favour",
		"ar": "خدمة",
		"pos": "اسم",
		"ex_en": "Could you do me a favour?",
		"ex_ar": "هل يمكنك أن تسدي لي خدمة؟",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S1"
	},
	{
		"id": "A2U1-15",
		"unit": "A2U1",
		"en": "form",
		"ar": "نموذج",
		"pos": "اسم",
		"ex_en": "Could you help me with this form?",
		"ex_ar": "هل يمكنك مساعدتي في هذا النموذج؟",
		"note_ar": "في العيادة أو المصلحة الحكومية يسمّونها استمارة.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-16",
		"unit": "A2U1",
		"en": "document",
		"ar": "مستند",
		"pos": "اسم",
		"ex_en": "I have the document on my phone.",
		"ex_ar": "المستند على هاتفي.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-17",
		"unit": "A2U1",
		"en": "signature",
		"ar": "توقيع",
		"pos": "اسم",
		"ex_en": "Could I have your signature here?",
		"ex_ar": "هل يمكنني الحصول على توقيعك هنا؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-18",
		"unit": "A2U1",
		"en": "sign",
		"ar": "يوقّع",
		"pos": "فعل",
		"ex_en": "Please sign here.",
		"ex_ar": "من فضلك وقّع هنا.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-19",
		"unit": "A2U1",
		"en": "printer",
		"ar": "طابعة",
		"pos": "اسم",
		"ex_en": "The printer is not working today.",
		"ex_ar": "الطابعة لا تعمل اليوم.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-20",
		"unit": "A2U1",
		"en": "email",
		"ar": "بريد إلكتروني",
		"pos": "اسم",
		"ex_en": "I sent you an email this morning.",
		"ex_ar": "أرسلت لك بريدًا إلكترونيًا هذا الصباح.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-21",
		"unit": "A2U1",
		"en": "repeat",
		"ar": "يعيد",
		"pos": "فعل",
		"ex_en": "Could you repeat that, please?",
		"ex_ar": "هل يمكنك أن تعيد ذلك من فضلك؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-22",
		"unit": "A2U1",
		"en": "slowly",
		"ar": "ببطء",
		"pos": "ظرف",
		"ex_en": "Could you speak slowly, please?",
		"ex_ar": "هل يمكنك أن تتحدث ببطء من فضلك؟",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-23",
		"unit": "A2U1",
		"en": "borrow",
		"ar": "يستعير",
		"pos": "فعل",
		"ex_en": "Could I borrow your pen?",
		"ex_ar": "هل يمكنني استعارة قلمك؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-24",
		"unit": "A2U1",
		"en": "lend",
		"ar": "يُعير",
		"pos": "فعل",
		"ex_en": "Could you lend me your phone?",
		"ex_ar": "هل يمكنك أن تعيرني هاتفك؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-25",
		"unit": "A2U1",
		"en": "explain",
		"ar": "يشرح",
		"pos": "فعل",
		"ex_en": "Could you explain that again?",
		"ex_ar": "هل يمكنك شرح ذلك مرة أخرى؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-26",
		"unit": "A2U1",
		"en": "understand",
		"ar": "يفهم",
		"pos": "فعل",
		"ex_en": "I don't understand this word.",
		"ex_ar": "لا أفهم هذه الكلمة.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-27",
		"unit": "A2U1",
		"en": "mean",
		"ar": "يعني",
		"pos": "فعل",
		"ex_en": "What does this word mean?",
		"ex_ar": "ماذا تعني هذه الكلمة؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-28",
		"unit": "A2U1",
		"en": "spell",
		"ar": "يتهجّى",
		"pos": "فعل",
		"ex_en": "How do you spell your name?",
		"ex_ar": "كيف تتهجّى اسمك؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-29",
		"unit": "A2U1",
		"en": "hear",
		"ar": "يسمع",
		"pos": "فعل",
		"ex_en": "I can't hear you well.",
		"ex_ar": "لا أسمعك جيدًا.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S2"
	},
	{
		"id": "A2U1-30",
		"unit": "A2U1",
		"en": "else",
		"ar": "آخر",
		"pos": "ظرف",
		"ex_en": "Anything else?",
		"ex_ar": "أي شيء آخر؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-31",
		"unit": "A2U1",
		"en": "myself",
		"ar": "نفسي",
		"pos": "ضمير",
		"ex_en": "I introduced myself to the staff this morning.",
		"ex_ar": "عرّفت نفسي على الطاقم هذا الصباح.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-32",
		"unit": "A2U1",
		"en": "yourself",
		"ar": "نفسك",
		"pos": "ضمير",
		"ex_en": "Please help yourself to coffee.",
		"ex_ar": "تفضّل، اسكب القهوة بنفسك.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-33",
		"unit": "A2U1",
		"en": "worry",
		"ar": "يقلق",
		"pos": "فعل",
		"ex_en": "Don't worry about it.",
		"ex_ar": "لا تقلق بشأن ذلك.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-34",
		"unit": "A2U1",
		"en": "mistake",
		"ar": "خطأ",
		"pos": "اسم",
		"ex_en": "Sorry, that was my mistake.",
		"ex_ar": "عذرًا، كان ذلك خطئي.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-35",
		"unit": "A2U1",
		"en": "quiet",
		"ar": "هادئ",
		"pos": "صفة",
		"ex_en": "The office is quiet in the morning.",
		"ex_ar": "المكتب هادئ في الصباح.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-36",
		"unit": "A2U1",
		"en": "loud",
		"ar": "مرتفع",
		"pos": "صفة",
		"ex_en": "The music is too loud.",
		"ex_ar": "صوت الموسيقى مرتفع جدًا.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-37",
		"unit": "A2U1",
		"en": "busy",
		"ar": "مشغول",
		"pos": "صفة",
		"ex_en": "I'm busy this morning.",
		"ex_ar": "أنا مشغول هذا الصباح.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-38",
		"unit": "A2U1",
		"en": "free",
		"ar": "متفرّغ",
		"note_ar": "أيضًا مجاني: free of charge.",
		"pos": "صفة",
		"ex_en": "Are you free after lunch?",
		"ex_ar": "هل أنت متفرّغ بعد الغداء؟",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-39",
		"unit": "A2U1",
		"en": "early",
		"ar": "مبكّر",
		"pos": "صفة",
		"ex_en": "I came early on my first day.",
		"ex_ar": "جئت مبكرًا في يومي الأول.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-40",
		"unit": "A2U1",
		"en": "break",
		"ar": "استراحة",
		"pos": "اسم",
		"ex_en": "We have a break at eleven.",
		"ex_ar": "لدينا استراحة في الحادية عشرة.",
		"text": "D46",
		"group": "الاستراحة والفريق",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-41",
		"unit": "A2U1",
		"en": "photocopy",
		"ar": "نسخة مصوّرة",
		"pos": "اسم",
		"ex_en": "Could I have a photocopy, please?",
		"ex_ar": "هل يمكنني الحصول على نسخة مصوّرة من فضلك؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-42",
		"unit": "A2U1",
		"en": "reception",
		"ar": "الاستقبال",
		"pos": "اسم",
		"ex_en": "Reception is on the ground floor.",
		"ex_ar": "الاستقبال في الطابق الأرضي.",
		"text": "D45",
		"group": "الوصول والتعريف",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-43",
		"unit": "A2U1",
		"en": "notice",
		"ar": "يلاحظ",
		"pos": "فعل",
		"ex_en": "I didn't notice the sign.",
		"ex_ar": "لم ألاحظ اللافتة.",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S3"
	},
	{
		"id": "A2U1-44",
		"unit": "A2U1",
		"en": "clear",
		"ar": "واضح",
		"pos": "صفة",
		"ex_en": "Is that clear?",
		"ex_ar": "هل هذا واضح؟",
		"text": "D46",
		"group": "النموذج والتوقيع",
		"src": "added",
		"section": "A2U1S3"
	}
];
var A2U1_PATTERNS = [
	{
		"id": "A2U1-P1",
		"unit": "A2U1",
		"en": "Could you help me with this form?",
		"ar": "هل يمكنك مساعدتي في هذا النموذج؟",
		"when_ar": "تطلب مساعدة بلطف من زميل أو موظف",
		"src": "added"
	},
	{
		"id": "A2U1-P2",
		"unit": "A2U1",
		"en": "Let me introduce you to the team.",
		"ar": "دعني أعرّفك على الفريق.",
		"when_ar": "تقدّم شخصًا إلى آخرين",
		"src": "added"
	},
	{
		"id": "A2U1-P3",
		"unit": "A2U1",
		"en": "I'm here for my first day.",
		"ar": "أنا هنا من أجل يومي الأول.",
		"when_ar": "تشرح سبب وجودك في مكان جديد",
		"src": "added"
	},
	{
		"id": "A2U1-P4",
		"unit": "A2U1",
		"en": "Sorry, could you say that again?",
		"ar": "عذرًا، هل يمكنك أن تقول ذلك مرة أخرى؟",
		"when_ar": "لم تسمع ما قيل لك",
		"src": "added"
	},
	{
		"id": "A2U1-P5",
		"unit": "A2U1",
		"en": "Help yourself to coffee.",
		"ar": "تفضل وخذ قهوة بنفسك.",
		"when_ar": "تدعو أحدًا ليأخذ ما يريد بنفسه",
		"src": "added"
	},
	{
		"id": "A2U1-P6",
		"unit": "A2U1",
		"en": "How do you spell that?",
		"ar": "كيف تتهجّى ذلك؟",
		"when_ar": "تسأل عن كتابة اسم أو كلمة",
		"src": "added"
	},
	{
		"id": "A2U1-P7",
		"unit": "A2U1",
		"en": "Could I borrow your pen?",
		"ar": "هل يمكنني استعارة قلمك؟",
		"when_ar": "تطلب شيئًا لنفسك بلطف",
		"src": "added"
	},
	{
		"id": "A2U1-P8",
		"unit": "A2U1",
		"en": "I don't understand.",
		"ar": "لا أفهم.",
		"when_ar": "تقولها حين لا تفهم ما قيل",
		"src": "added"
	},
	{
		"id": "A2U1-P9",
		"unit": "A2U1",
		"en": "What does this word mean?",
		"ar": "ماذا تعني هذه الكلمة؟",
		"when_ar": "تسأل عن معنى كلمة",
		"src": "added"
	},
	{
		"id": "A2U1-P10",
		"unit": "A2U1",
		"en": "Could you speak slowly, please?",
		"ar": "هل يمكنك أن تتحدث ببطء من فضلك؟",
		"when_ar": "تطلب من محدّثك أن يبطئ",
		"src": "added"
	}
];
var A2U1_UNIT = {
	"id": "A2U1",
	"level": "A2",
	"title_ar": "أول لقاء في العمل",
	"title_en": "A first day at work",
	"goal_ar": "تعرّف بنفسك، وتطلب ما تحتاجه بلطف، وتفهم ما يقوله زميل جديد.",
	"book_ref": "",
	"vocab_ids": A2U1.map((w) => w.id),
	"sections": [
		{
			"id": "A2U1S1",
			"title_ar": "الوصول والتعريف",
			"vocab_ids": A2U1.filter((w) => w.group === "الوصول والتعريف").map((w) => w.id)
		},
		{
			"id": "A2U1S2",
			"title_ar": "النموذج والتوقيع",
			"vocab_ids": A2U1.filter((w) => w.group === "النموذج والتوقيع").map((w) => w.id)
		},
		{
			"id": "A2U1S3",
			"title_ar": "الاستراحة والفريق",
			"vocab_ids": A2U1.filter((w) => w.group === "الاستراحة والفريق").map((w) => w.id)
		}
	]
};
// src/data/a2u1grammar.ts
var A2U1_GRAMMAR = [{
	"id": "A2G1",
	"order": 62,
	"level": "A2",
	"unit": "A2U1",
	"block": "E",
	"family": "G8",
	"title_ar": "Could: الطلب المؤدب",
	"title_en": "could for polite requests",
	"book_ref": "",
	"rule_ar": "للطلب بلطف نستخدم Could بدل Can: Could you help me? ولطلب شيء لنفسك: Could I borrow your pen? و Could أهدأ من Can، فنستخدمها مع من لا نعرفه أو مع المدير، و can تبقى مع الأصدقاء. وبعد Could يأتي الفعل في المصدر بلا to.",
	"forms": [
		{
			"label": "طلب من شخص",
			"example": "Could you help me? / Could you say that again?"
		},
		{
			"label": "طلب شيء لنفسك",
			"example": "Could I borrow your pen? / Could I have a glass of water?"
		},
		{
			"label": "موافقة",
			"example": "Sure. / Of course. / Yes, here you are."
		},
		{
			"label": "رفض مؤدب",
			"example": "Sorry, I can't. / Sorry, not now."
		}
	],
	"common_mistake_ar": "الخطأ|Could you to help me?\nالصواب|Could you help me?",
	"example": "Could you help me with this form? / Could I borrow your pen? / Sorry, I can't right now.",
	"examples": [
		"Could you help me with this form?",
		"Could I borrow your pen?",
		"Sorry, I can't right now."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "___ you open the window, please?",
			"options": [
				"Could",
				"Do",
				"Are",
				"Is"
			],
			"answer": 0,
			"why": "الطلب المؤدب يبدأ بـ Could you."
		},
		{
			"kind": "choice",
			"q": "___ I use your phone for a minute?",
			"options": [
				"Could",
				"Am",
				"Do",
				"Have"
			],
			"answer": 0,
			"why": "لطلب شيء لنفسك: Could I."
		},
		{
			"kind": "fix",
			"wrong": "Could you to repeat that?",
			"accept": ["Could you repeat that?", "Could you repeat that, please?"],
			"why": "بعد Could يأتي الفعل بلا to."
		},
		{
			"kind": "order",
			"tokens": [
				"lend",
				"me",
				"?",
				"your",
				"you",
				"pen",
				"Could"
			],
			"answer": "Could you lend me your pen?",
			"why": "Could ثم you ثم الفعل ثم me ثم الشيء."
		},
		{
			"kind": "choice",
			"q": "Could you say that again? — ___.",
			"options": [
				"Of course",
				"Not at all",
				"You're welcome",
				"Yes, I am"
			],
			"answer": 0,
			"why": "الموافقة على الطلب: Of course."
		},
		{
			"kind": "say",
			"prompt_ar": "تطلب من زميلك أن يعيد ما قاله بلطف.",
			"accept": [
				"Could you repeat that?",
				"Could you repeat that, please?",
				"Could you say that again?",
				"Could you say that again, please?"
			],
			"why": "Could you repeat that, please?"
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G2",
	"order": 63,
	"level": "A2",
	"unit": "A2U1",
	"block": "B",
	"family": "G1",
	"title_ar": "الضمائر الانعكاسية: myself و yourself",
	"title_en": "reflexive pronouns",
	"book_ref": "",
	"rule_ar": "نستخدم الضمير الانعكاسي حين يكون الفاعل والمفعول شخصًا واحدًا: I introduced myself. وبعد by تعني أنك فعلت الشيء وحدك بلا مساعدة: I did it by myself. ولا نضيفها بعد فعل لا يحتاج مفعولًا، فنقول I woke up وليس I woke up myself.",
	"forms": [
		{
			"label": "أنا",
			"example": "I introduced myself. / I did it by myself."
		},
		{
			"label": "أنت",
			"example": "Help yourself to coffee. / Did you paint it by yourself?"
		},
		{
			"label": "هو وهي",
			"example": "He hurt himself. / She introduced herself."
		},
		{
			"label": "نحن وهم",
			"example": "We enjoyed ourselves. / They introduced themselves."
		}
	],
	"common_mistake_ar": "الخطأ|I introduced me to the team.\nالصواب|I introduced myself to the team.",
	"example": "I introduced myself to the team. / She introduced herself to the manager. / Did you do it by yourself?",
	"examples": [
		"I introduced myself to the team.",
		"She introduced herself to the manager.",
		"Did you do it by yourself?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "She introduced ___ to the new manager.",
			"options": [
				"herself",
				"her",
				"hers",
				"she"
			],
			"answer": 0,
			"why": "الفاعل والمفعول شخص واحد، فنستخدم herself."
		},
		{
			"kind": "choice",
			"q": "We enjoyed ___ at the party.",
			"options": [
				"ourselves",
				"our",
				"us",
				"we"
			],
			"answer": 0,
			"why": "مع we نستخدم ourselves."
		},
		{
			"kind": "fix",
			"wrong": "He hurt him when he fell.",
			"accept": ["He hurt himself when he fell."],
			"why": "هو نفسه من وقع، فنستخدم himself."
		},
		{
			"kind": "order",
			"tokens": [
				"the",
				".",
				"introduced",
				"myself",
				"to",
				"I",
				"team"
			],
			"answer": "I introduced myself to the team.",
			"why": "الفعل ثم الضمير الانعكاسي ثم to."
		},
		{
			"kind": "choice",
			"q": "Did you paint the room by ___?",
			"options": [
				"yourself",
				"you",
				"your",
				"myself"
			],
			"answer": 0,
			"why": "by + الضمير الانعكاسي تعني وحدك."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك فعلت شيئًا وحدك بلا مساعدة.",
			"accept": ["I did it by myself.", "I did it myself."],
			"why": "I did it by myself."
		}
	],
	"quiz_ids": []
}];
var A2U1_DIALOGUES = [
	{
		"id": "D45",
		"title_ar": "الوصول والتعريف بالنفس",
		"title_en": "Arriving and meeting a colleague",
		"scene_ar": "أول يوم لك في عمل جديد. زميل يستقبلك عند المدخل ويعرّفك على المكان.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. Are you our new colleague?",
				"ar": "صباح الخير. هل أنت زميلنا الجديد؟"
			},
			{
				"who": "A",
				"en": "Yes. It is my first day. Here is my badge.",
				"ar": "نعم. إنه يومي الأول. هذه بطاقتي."
			},
			{
				"who": "B",
				"en": "Welcome. I am Omar, from your team. Nice to meet you.",
				"ar": "أهلًا بك. أنا عمر، من فريقك. سعيد بلقائك."
			},
			{
				"who": "A",
				"en": "I am glad to meet you. Is the manager here?",
				"ar": "أنا مسرور بلقائك. هل المدير موجود؟"
			},
			{
				"who": "B",
				"en": "He is in a meeting until eleven.",
				"ar": "هو في اجتماع حتى الحادية عشرة."
			},
			{
				"who": "A",
				"en": "Sorry, I cannot hear you well. Could you repeat that?",
				"ar": "عذرًا، لا أسمعك جيدًا. هل يمكنك إعادة ذلك؟"
			},
			{
				"who": "B",
				"en": "Of course. He is in a meeting until eleven.",
				"ar": "طبعًا. هو في اجتماع حتى الحادية عشرة."
			},
			{
				"who": "A",
				"en": "I understand. Could you introduce me to the team later?",
				"ar": "فهمت. هل يمكنك أن تعرّفني على الفريق لاحقًا؟"
			},
			{
				"who": "B",
				"en": "Of course. The entrance is behind you, and reception is on the first floor.",
				"ar": "طبعًا. المدخل خلفك، والاستقبال في الطابق الأول."
			},
			{
				"who": "A",
				"en": "Thank you. Could you speak slowly, please? I want to understand everything.",
				"ar": "شكرًا. هل يمكنك أن تتحدث ببطء من فضلك؟ أريد أن أفهم كل شيء."
			},
			{
				"who": "B",
				"en": "Sure. Come with me and I will show you the office.",
				"ar": "بالتأكيد. تعال معي وسأريك المكتب."
			}
		]
	},
	{
		"id": "D46",
		"title_ar": "نفس اللقاء، بسرعة طبيعية",
		"title_en": "The same exchange, at natural speed",
		"scene_ar": "نفس الصباح ونفس اللقاء، لكن بسرعة الكلام العادية، وفيه النموذج والتوقيع والطابعة.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. Are you our new colleague? I am Omar, from your team.",
				"ar": "صباح الخير. هل أنت زميلنا الجديد؟ أنا عمر، من فريقك."
			},
			{
				"who": "A",
				"en": "Yes, it is my first day. Here is my badge. I am glad to meet you.",
				"ar": "نعم، إنه يومي الأول. هذه بطاقتي. أنا مسرور بلقائك."
			},
			{
				"who": "B",
				"en": "Welcome. The manager is in a meeting with the boss until eleven, and the whole team is with him.",
				"ar": "أهلًا بك. المدير في اجتماع مع الرئيس حتى الحادية عشرة، والفريق كله معه."
			},
			{
				"who": "A",
				"en": "I understand. Could you introduce me to the team later?",
				"ar": "فهمت. هل يمكنك أن تعرّفني على الفريق لاحقًا؟"
			},
			{
				"who": "B",
				"en": "Of course. First, this is the form for your first day. Please sign here and write your signature there.",
				"ar": "طبعًا. أولًا، هذا نموذج يومك الأول. من فضلك وقّع هنا واكتب توقيعك هناك."
			},
			{
				"who": "A",
				"en": "Could I borrow a pen? I have nothing to write with.",
				"ar": "هل يمكنني استعارة قلم؟ لا يوجد شيء أكتب به."
			},
			{
				"who": "B",
				"en": "Sure. Here you are. And I can lend you a folder for the document.",
				"ar": "بالتأكيد. تفضل. وأستطيع أن أعيرك ملفًا للمستند."
			},
			{
				"who": "A",
				"en": "Thank you. Could you explain this word? I do not understand what it means.",
				"ar": "شكرًا. هل يمكنك شرح هذه الكلمة؟ لا أفهم ماذا تعني."
			},
			{
				"who": "B",
				"en": "It means the day you start. How do you spell your name?",
				"ar": "تعني اليوم الذي تبدأ فيه. كيف تتهجّى اسمك؟"
			},
			{
				"who": "A",
				"en": "Sorry, could you repeat that slowly? I cannot hear you well over the printer.",
				"ar": "عذرًا، هل يمكنك إعادة ذلك ببطء؟ لا أسمعك جيدًا بسبب الطابعة."
			},
			{
				"who": "B",
				"en": "Of course. The printer is loud, but reception can make a photocopy for you.",
				"ar": "طبعًا. الطابعة عالية الصوت، لكن الاستقبال يستطيع أن يصنع لك نسخة."
			},
			{
				"who": "A",
				"en": "Good. Is there anything else I should do this morning?",
				"ar": "جيد. هل هناك شيء آخر عليّ فعله هذا الصباح؟"
			},
			{
				"who": "B",
				"en": "Could you send an email to the customer? The visitor from yesterday is waiting for an answer too.",
				"ar": "هل يمكنك إرسال بريد إلكتروني إلى العميل؟ الزائر من الأمس ينتظر جوابًا أيضًا."
			},
			{
				"who": "A",
				"en": "Sure. I introduced myself to the staff at reception, and I did not notice the sign at the entrance.",
				"ar": "بالتأكيد. عرّفت نفسي على الطاقم عند الاستقبال، ولم ألاحظ اللافتة عند المدخل."
			},
			{
				"who": "B",
				"en": "Do not worry about that. It was a small mistake, and the office is quiet in the morning.",
				"ar": "لا تقلق بشأن ذلك. كان خطأ صغيرًا، والمكتب هادئ في الصباح."
			},
			{
				"who": "A",
				"en": "Are you busy this afternoon? I would like to ask you a favour.",
				"ar": "هل أنت مشغول بعد الظهر؟ أريد أن أطلب منك معروفًا."
			},
			{
				"who": "B",
				"en": "No, I am free after lunch. We have a break at eleven, so help yourself to coffee.",
				"ar": "لا، أنا متفرّغ بعد الغداء. لدينا استراحة في الحادية عشرة، فتفضّل وخذ قهوة بنفسك."
			},
			{
				"who": "A",
				"en": "Thank you. Is that clear for tomorrow? Should I come early?",
				"ar": "شكرًا. هل هذا واضح للغد؟ هل أجيء مبكرًا؟"
			},
			{
				"who": "B",
				"en": "Yes, come early at eight, and everything will be clear.",
				"ar": "نعم، تعال مبكرًا في الثامنة، وسيكون كل شيء واضحًا."
			},
			{
				"who": "A",
				"en": "Good. I am glad I asked. Thank you for your help.",
				"ar": "جيد. أنا مسرور لأني سألت. شكرًا على مساعدتك."
			}
		]
	},
	{
		"id": "D47",
		"title_ar": "في الصباح التالي: البريد والنسخة",
		"title_en": "The next morning: the email and the photocopy",
		"scene_ar": "في الصباح التالي. تسأل زميلك عن البريد والنسخة والنموذج قبل اجتماع الفريق.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good morning. I am early today.",
				"ar": "صباح الخير. أنا مبكر اليوم."
			},
			{
				"who": "B",
				"en": "Good. Are you busy this morning?",
				"ar": "جيد. هل أنت مشغول هذا الصباح؟"
			},
			{
				"who": "A",
				"en": "No, I am free until the meeting at ten.",
				"ar": "لا، أنا متفرّغ حتى الاجتماع في العاشرة."
			},
			{
				"who": "B",
				"en": "Could you send the email to the customer before the meeting?",
				"ar": "هل يمكنك إرسال البريد إلى العميل قبل الاجتماع؟"
			},
			{
				"who": "A",
				"en": "I sent it yesterday. Did you notice the sign on the door? Do you want a photocopy of the document for the visitor?",
				"ar": "أرسلته أمس. هل لاحظت اللافتة على الباب؟ هل تريد نسخة من المستند للزائر؟"
			},
			{
				"who": "B",
				"en": "Yes, please. The printer is quiet today, so it is a good time.",
				"ar": "نعم، من فضلك. الطابعة هادئة اليوم، فالوقت مناسب."
			},
			{
				"who": "A",
				"en": "I also have the form with my signature. Where should I sign?",
				"ar": "لدي أيضًا النموذج مع توقيعي. أين يجب أن أوقّع؟"
			},
			{
				"who": "B",
				"en": "Sign here, and give it to reception. The boss wants it today.",
				"ar": "وقّع هنا، وأعطه للاستقبال. الرئيس يريده اليوم."
			},
			{
				"who": "A",
				"en": "Could I borrow your pen? I can lend you mine tomorrow.",
				"ar": "هل يمكنني استعارة قلمك؟ أستطيع أن أعيرك قلمي غدًا."
			},
			{
				"who": "B",
				"en": "Sure. Is everything clear in the form, or is there anything else?",
				"ar": "بالتأكيد. هل كل شيء واضح في النموذج، أم هناك شيء آخر؟"
			},
			{
				"who": "A",
				"en": "I do not understand this word. Could you explain what it means?",
				"ar": "لا أفهم هذه الكلمة. هل يمكنك شرح ماذا تعني؟"
			},
			{
				"who": "B",
				"en": "It means the day you finish. How do you spell it?",
				"ar": "تعني اليوم الذي تنتهي فيه. كيف تتهجّاها؟"
			},
			{
				"who": "A",
				"en": "I introduced myself to the staff yesterday, but I did not hear the question.",
				"ar": "عرّفت نفسي على الطاقم أمس، لكني لم أسمع السؤال."
			},
			{
				"who": "B",
				"en": "Do not worry about the mistake. Help yourself to coffee at the break, and ask reception for a favour if the printer is loud.",
				"ar": "لا تقلق بشأن الخطأ. تفضّل بقهوة في الاستراحة، واطلب من الاستقبال معروفًا إذا كانت الطابعة عالية الصوت."
			}
		]
	}
];
// src/data/a2u2.ts
var A2U2 = [
	{
		"id": "A2U2-1",
		"unit": "A2U2",
		"en": "medium",
		"ar": "مقاس وسط",
		"pos": "اسم",
		"ex_en": "Do you have this in a medium?",
		"ex_ar": "هل لديكم هذا بمقاس وسط؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-2",
		"unit": "A2U2",
		"en": "large",
		"ar": "مقاس كبير",
		"pos": "اسم",
		"ex_en": "Do you have this in a large?",
		"ex_ar": "هل لديكم هذا بمقاس كبير؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-3",
		"unit": "A2U2",
		"en": "tight",
		"ar": "ضيّق",
		"pos": "صفة",
		"ex_en": "It's too tight around the shoulders.",
		"ex_ar": "إنه ضيّق جدًا عند الكتفين.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-4",
		"unit": "A2U2",
		"en": "loose",
		"ar": "واسع",
		"pos": "صفة",
		"ex_en": "This one is loose, but I like it.",
		"ex_ar": "هذا واسع، لكنه يعجبني.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-5",
		"unit": "A2U2",
		"en": "fit",
		"ar": "يناسب المقاس",
		"pos": "فعل",
		"ex_en": "Does it fit well?",
		"ex_ar": "هل يناسبك المقاس؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-6",
		"unit": "A2U2",
		"en": "try",
		"ar": "يجرّب",
		"pos": "فعل",
		"ex_en": "Could I try it on?",
		"ex_ar": "هل يمكنني تجربته؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-7",
		"unit": "A2U2",
		"en": "mirror",
		"ar": "مرآة",
		"pos": "اسم",
		"ex_en": "The mirror is over there.",
		"ex_ar": "المرآة هناك.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-8",
		"unit": "A2U2",
		"en": "fitting",
		"ar": "غرفة القياس",
		"pos": "اسم",
		"ex_en": "The fitting room is next to the mirror.",
		"ex_ar": "غرفة القياس بجانب المرآة.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-9",
		"unit": "A2U2",
		"en": "assistant",
		"ar": "موظف في المتجر",
		"pos": "اسم",
		"ex_en": "The assistant is very helpful.",
		"ex_ar": "موظف المتجر متعاون جدًا.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-10",
		"unit": "A2U2",
		"en": "shelf",
		"ar": "رف",
		"pos": "اسم",
		"ex_en": "The socks are on the top shelf.",
		"ex_ar": "الجوارب على الرف العلوي.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-11",
		"unit": "A2U2",
		"en": "label",
		"ar": "بطاقة",
		"pos": "اسم",
		"ex_en": "The label says medium.",
		"ex_ar": "مكتوب على البطاقة مقاس وسط.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-12",
		"unit": "A2U2",
		"en": "tag",
		"ar": "بطاقة معلّقة",
		"pos": "اسم",
		"ex_en": "Could you take the tag off?",
		"ex_ar": "هل يمكنك إزالة البطاقة؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-13",
		"unit": "A2U2",
		"en": "boots",
		"ar": "حذاء طويل",
		"pos": "اسم",
		"ex_en": "These boots are for winter.",
		"ex_ar": "هذا الحذاء الطويل للشتاء.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-14",
		"unit": "A2U2",
		"en": "socks",
		"ar": "جوارب",
		"pos": "اسم",
		"ex_en": "I need two pairs of socks.",
		"ex_ar": "أحتاج جوربين.",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-15",
		"unit": "A2U2",
		"en": "belt",
		"ar": "حزام",
		"pos": "اسم",
		"ex_en": "Could I see that brown belt?",
		"ex_ar": "هل يمكنني رؤية ذلك الحزام البني؟",
		"text": "D48",
		"src": "added",
		"group": "في المتجر: المقاس",
		"section": "A2U2S1"
	},
	{
		"id": "A2U2-16",
		"unit": "A2U2",
		"en": "receipt",
		"ar": "إيصال",
		"pos": "اسم",
		"ex_en": "Could I have a receipt, please?",
		"ex_ar": "هل يمكنني الحصول على إيصال من فضلك؟",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-17",
		"unit": "A2U2",
		"en": "cash",
		"ar": "نقد",
		"pos": "اسم",
		"ex_en": "Can I pay in cash?",
		"ex_ar": "هل يمكنني الدفع نقدًا؟",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-18",
		"unit": "A2U2",
		"en": "card",
		"ar": "بطاقة دفع",
		"pos": "اسم",
		"ex_en": "Can I pay by card?",
		"ex_ar": "هل يمكنني الدفع بالبطاقة؟",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-19",
		"unit": "A2U2",
		"en": "cashier",
		"ar": "أمين الصندوق",
		"pos": "اسم",
		"ex_en": "The cashier is at the counter.",
		"ex_ar": "أمين الصندوق عند منضدة الدفع.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-20",
		"unit": "A2U2",
		"en": "counter",
		"ar": "منضدة الدفع",
		"pos": "اسم",
		"ex_en": "Please pay at the counter.",
		"ex_ar": "ادفع من فضلك عند منضدة الدفع.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-21",
		"unit": "A2U2",
		"en": "queue",
		"ar": "طابور",
		"pos": "اسم",
		"ex_en": "There is a long queue today.",
		"ex_ar": "هناك طابور طويل اليوم.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-22",
		"unit": "A2U2",
		"en": "total",
		"ar": "المجموع",
		"pos": "اسم",
		"ex_en": "The total is forty pounds.",
		"ex_ar": "المجموع أربعون جنيهًا.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-23",
		"unit": "A2U2",
		"en": "sale",
		"ar": "تخفيضات",
		"pos": "اسم",
		"ex_en": "Is this on sale?",
		"ex_ar": "هل هذا في التخفيضات؟",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-24",
		"unit": "A2U2",
		"en": "discount",
		"ar": "خصم",
		"pos": "اسم",
		"ex_en": "There is a discount on the second one.",
		"ex_ar": "هناك خصم على الثاني.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-25",
		"unit": "A2U2",
		"en": "wallet",
		"ar": "محفظة",
		"pos": "اسم",
		"ex_en": "I left my wallet at home.",
		"ex_ar": "تركت محفظتي في المنزل.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-26",
		"unit": "A2U2",
		"en": "basket",
		"ar": "سلّة",
		"pos": "اسم",
		"ex_en": "Take a basket near the door.",
		"ex_ar": "خذ سلّة قرب الباب.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-27",
		"unit": "A2U2",
		"en": "trolley",
		"ar": "عربة تسوّق",
		"pos": "اسم",
		"ex_en": "The trolley is too heavy.",
		"ex_ar": "عربة التسوّق ثقيلة جدًا.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-28",
		"unit": "A2U2",
		"en": "store",
		"ar": "متجر",
		"pos": "اسم",
		"ex_en": "The store closes at nine.",
		"ex_ar": "المتجر يغلق في التاسعة.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-29",
		"unit": "A2U2",
		"en": "mall",
		"ar": "مركز تجاري",
		"pos": "اسم",
		"ex_en": "The mall is full on Friday.",
		"ex_ar": "المركز التجاري مزدحم يوم الجمعة.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-30",
		"unit": "A2U2",
		"en": "spend",
		"ar": "يصرف",
		"pos": "فعل",
		"ex_en": "I don't want to spend too much.",
		"ex_ar": "لا أريد أن أصرف كثيرًا.",
		"text": "D49",
		"src": "added",
		"group": "عند الصندوق: الدفع",
		"section": "A2U2S2"
	},
	{
		"id": "A2U2-31",
		"unit": "A2U2",
		"en": "refund",
		"ar": "استرداد المال",
		"pos": "اسم",
		"ex_en": "Could I have a refund, please?",
		"ex_ar": "هل يمكنني استرداد المال من فضلك؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-32",
		"unit": "A2U2",
		"en": "return",
		"ar": "يُرجع",
		"pos": "فعل",
		"ex_en": "I'd like to return this shirt.",
		"ex_ar": "أريد إرجاع هذا القميص.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-33",
		"unit": "A2U2",
		"en": "exchange",
		"ar": "يستبدل",
		"pos": "فعل",
		"ex_en": "Can I exchange it for a larger one?",
		"ex_ar": "هل يمكنني استبداله بواحد أكبر؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-34",
		"unit": "A2U2",
		"en": "warranty",
		"ar": "ضمان",
		"pos": "اسم",
		"ex_en": "Is there a warranty with it?",
		"ex_ar": "هل معه ضمان؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-35",
		"unit": "A2U2",
		"en": "service",
		"ar": "خدمة",
		"pos": "اسم",
		"ex_en": "The service here is good.",
		"ex_ar": "الخدمة هنا جيدة.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-36",
		"unit": "A2U2",
		"en": "offer",
		"ar": "عرض",
		"pos": "اسم",
		"ex_en": "There is an offer on these.",
		"ex_ar": "هناك عرض على هذه.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-37",
		"unit": "A2U2",
		"en": "sell",
		"ar": "يبيع",
		"pos": "فعل",
		"ex_en": "Do you sell winter coats?",
		"ex_ar": "هل تبيعون معاطف شتوية؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-38",
		"unit": "A2U2",
		"en": "choose",
		"ar": "يختار",
		"pos": "فعل",
		"ex_en": "I can't choose between the two.",
		"ex_ar": "لا أستطيع الاختيار بين الاثنين.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-39",
		"unit": "A2U2",
		"en": "pick",
		"ar": "يختار",
		"pos": "فعل",
		"ex_en": "Could you pick a smaller one for me?",
		"ex_ar": "هل يمكنك أن تختار لي واحدًا أصغر؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-40",
		"unit": "A2U2",
		"en": "brand",
		"ar": "ماركة",
		"pos": "اسم",
		"ex_en": "Do you have this brand?",
		"ex_ar": "هل لديكم هذه الماركة؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-41",
		"unit": "A2U2",
		"en": "quality",
		"ar": "جودة",
		"pos": "اسم",
		"ex_en": "The quality is good for the price.",
		"ex_ar": "الجودة جيدة مقابل السعر.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-42",
		"unit": "A2U2",
		"en": "cotton",
		"ar": "قطن",
		"pos": "اسم",
		"ex_en": "Is this cotton?",
		"ex_ar": "هل هذا قطن؟",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-43",
		"unit": "A2U2",
		"en": "wool",
		"ar": "صوف",
		"pos": "اسم",
		"ex_en": "This jacket is wool.",
		"ex_ar": "هذه السترة صوف.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	},
	{
		"id": "A2U2-44",
		"unit": "A2U2",
		"en": "leather",
		"ar": "جلد",
		"pos": "اسم",
		"ex_en": "These shoes are real leather.",
		"ex_ar": "هذا الحذاء جلد طبيعي.",
		"text": "D49",
		"src": "added",
		"group": "الإرجاع والاستبدال",
		"section": "A2U2S3"
	}
];
var A2U2_PATTERNS = [
	{
		"id": "A2U2-P1",
		"unit": "A2U2",
		"en": "Do you have this in a larger size?",
		"ar": "هل لديكم هذا بمقاس أكبر؟",
		"when_ar": "تسأل عن مقاس آخر",
		"src": "added"
	},
	{
		"id": "A2U2-P2",
		"unit": "A2U2",
		"en": "Could I try it on?",
		"ar": "هل يمكنني تجربته؟",
		"when_ar": "تطلب تجربة ملابس قبل الشراء",
		"src": "added"
	},
	{
		"id": "A2U2-P3",
		"unit": "A2U2",
		"en": "It's too tight.",
		"ar": "إنه ضيّق جدًا.",
		"when_ar": "تقول إن المقاس لا يناسبك",
		"src": "added"
	},
	{
		"id": "A2U2-P4",
		"unit": "A2U2",
		"en": "I'll take it.",
		"ar": "سآخذه.",
		"when_ar": "تقرر الشراء",
		"src": "added"
	},
	{
		"id": "A2U2-P5",
		"unit": "A2U2",
		"en": "Can I pay by card?",
		"ar": "هل يمكنني الدفع بالبطاقة؟",
		"when_ar": "تسأل عن طريقة الدفع",
		"src": "added"
	},
	{
		"id": "A2U2-P6",
		"unit": "A2U2",
		"en": "Could I have a receipt, please?",
		"ar": "هل يمكنني الحصول على إيصال من فضلك؟",
		"when_ar": "تطلب إيصالًا بعد الدفع",
		"src": "added"
	},
	{
		"id": "A2U2-P7",
		"unit": "A2U2",
		"en": "I'd like to return this.",
		"ar": "أريد إرجاع هذا.",
		"when_ar": "ترجع شيئًا اشتريته",
		"src": "added"
	},
	{
		"id": "A2U2-P8",
		"unit": "A2U2",
		"en": "Can I exchange it for a larger one?",
		"ar": "هل يمكنني استبداله بواحد أكبر؟",
		"when_ar": "تستبدل مقاسًا بمقاس",
		"src": "added"
	},
	{
		"id": "A2U2-P9",
		"unit": "A2U2",
		"en": "How much is it altogether?",
		"ar": "كم المجموع كله؟",
		"when_ar": "تسأل عن الثمن النهائي",
		"src": "added"
	},
	{
		"id": "A2U2-P10",
		"unit": "A2U2",
		"en": "Is this on sale?",
		"ar": "هل هذا في التخفيضات؟",
		"when_ar": "تسأل عن وجود خصم",
		"src": "added"
	}
];
var A2U2_UNIT = {
	"id": "A2U2",
	"level": "A2",
	"title_ar": "الشراء",
	"title_en": "Shopping",
	"goal_ar": "تسأل عن مقاس، وتدفع، وترجع ما لا يناسبك، بلغة واضحة ومهذبة.",
	"book_ref": "",
	"vocab_ids": A2U2.map((w) => w.id),
	"sections": [
		{
			"id": "A2U2S1",
			"title_ar": "في المتجر: المقاس",
			"vocab_ids": A2U2.slice(0, 15).map((w) => w.id)
		},
		{
			"id": "A2U2S2",
			"title_ar": "عند الصندوق: الدفع",
			"vocab_ids": A2U2.slice(15, 30).map((w) => w.id)
		},
		{
			"id": "A2U2S3",
			"title_ar": "الإرجاع والاستبدال",
			"vocab_ids": A2U2.slice(30).map((w) => w.id)
		}
	]
};
// src/data/a2u3.ts
var A2U3 = [
	{
		"id": "A2U3-1",
		"unit": "A2U3",
		"en": "appointment",
		"ar": "موعد",
		"pos": "اسم",
		"ex_en": "I'd like to make an appointment.",
		"ex_ar": "أريد حجز موعد.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-3",
		"unit": "A2U3",
		"en": "nurse",
		"ar": "ممرض",
		"pos": "اسم",
		"ex_en": "The nurse is very kind.",
		"ex_ar": "الممرض لطيف جدًا.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-4",
		"unit": "A2U3",
		"en": "patient",
		"ar": "مريض",
		"pos": "اسم",
		"ex_en": "There is one patient before me.",
		"ex_ar": "هناك مريض واحد قبلي في الدور.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-7",
		"unit": "A2U3",
		"en": "insurance",
		"ar": "تأمين",
		"pos": "اسم",
		"ex_en": "I have insurance.",
		"ex_ar": "لدي تأمين.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-8",
		"unit": "A2U3",
		"en": "symptom",
		"ar": "عَرَض مرضي",
		"pos": "اسم",
		"ex_en": "I have one more symptom.",
		"ex_ar": "لدي عَرَض آخر.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-10",
		"unit": "A2U3",
		"en": "hurt",
		"ar": "يؤلم",
		"pos": "فعل",
		"ex_en": "My back hurts.",
		"ex_ar": "ظهري يؤلمني.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-11",
		"unit": "A2U3",
		"en": "headache",
		"ar": "صداع",
		"pos": "اسم",
		"ex_en": "I have a headache.",
		"ex_ar": "عندي صداع.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-12",
		"unit": "A2U3",
		"en": "sore throat",
		"ar": "التهاب الحلق",
		"pos": "اسم",
		"ex_en": "I have a sore throat.",
		"ex_ar": "عندي التهاب في الحلق.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-13",
		"unit": "A2U3",
		"en": "throat",
		"ar": "حلق",
		"pos": "اسم",
		"ex_en": "My throat hurts.",
		"ex_ar": "حلقي يؤلمني.",
		"text": "D51",
		"src": "added",
		"group": "في العيادة: الموعد",
		"section": "A2U3S1"
	},
	{
		"id": "A2U3-16",
		"unit": "A2U3",
		"en": "cough",
		"ar": "سعال",
		"pos": "اسم",
		"ex_en": "I have a cough at night.",
		"ex_ar": "عندي سعال في الليل.",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-17",
		"unit": "A2U3",
		"en": "fever",
		"ar": "حُمّى",
		"pos": "اسم",
		"ex_en": "Do I have a fever?",
		"ex_ar": "هل لديّ حُمّى؟",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-19",
		"unit": "A2U3",
		"en": "examine",
		"ar": "يفحص",
		"pos": "فعل",
		"ex_en": "Could you examine my throat?",
		"ex_ar": "هل يمكنك فحص حلقي؟",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-20",
		"unit": "A2U3",
		"en": "lie down",
		"ar": "يستلقي",
		"pos": "فعل",
		"ex_en": "Should I lie down?",
		"ex_ar": "هل يجب أن أستلقي؟",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-21",
		"unit": "A2U3",
		"en": "breathe",
		"ar": "يتنفس",
		"pos": "فعل",
		"ex_en": "It hurts when I breathe.",
		"ex_ar": "يؤلمني عندما أتنفس.",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-22",
		"unit": "A2U3",
		"en": "chest",
		"ar": "صدر",
		"pos": "اسم",
		"ex_en": "My chest hurts at night.",
		"ex_ar": "صدري يؤلمني في الليل.",
		"text": "D51",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-23",
		"unit": "A2U3",
		"en": "temperature",
		"ar": "درجة الحرارة",
		"pos": "اسم",
		"ex_en": "My temperature is high.",
		"ex_ar": "درجة حرارتي مرتفعة.",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-24",
		"unit": "A2U3",
		"en": "blood pressure",
		"ar": "ضغط الدم",
		"pos": "اسم",
		"ex_en": "The nurse checked my blood pressure.",
		"ex_ar": "الممرض قاس ضغط دمي.",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-26",
		"unit": "A2U3",
		"en": "allergy",
		"ar": "حساسية",
		"pos": "اسم",
		"ex_en": "I have an allergy to aspirin.",
		"ex_ar": "لدي حساسية من الأسبرين.",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-27",
		"unit": "A2U3",
		"en": "prescription",
		"ar": "وصفة طبية",
		"pos": "اسم",
		"ex_en": "Could I have the prescription, please?",
		"ex_ar": "هل يمكنني الحصول على الوصفة من فضلك؟",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-28",
		"unit": "A2U3",
		"en": "tablet",
		"ar": "حبة دواء",
		"pos": "اسم",
		"ex_en": "How many tablets a day?",
		"ex_ar": "كم حبة في اليوم؟",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-29",
		"unit": "A2U3",
		"en": "dose",
		"ar": "جرعة",
		"pos": "اسم",
		"ex_en": "What is the dose?",
		"ex_ar": "ما هي الجرعة؟",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-30",
		"unit": "A2U3",
		"en": "twice",
		"ar": "مرتين",
		"pos": "ظرف",
		"ex_en": "I take it twice a day.",
		"ex_ar": "آخذه مرتين في اليوم.",
		"text": "D52",
		"src": "added",
		"group": "عند الطبيب: الفحص",
		"section": "A2U3S2"
	},
	{
		"id": "A2U3-32",
		"unit": "A2U3",
		"en": "rest",
		"ar": "يرتاح",
		"pos": "فعل",
		"ex_en": "I should rest today.",
		"ex_ar": "يجب أن أرتاح اليوم.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-36",
		"unit": "A2U3",
		"en": "worse",
		"ar": "أسوأ",
		"pos": "صفة",
		"ex_en": "It is worse at night.",
		"ex_ar": "إنه أسوأ في الليل.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-37",
		"unit": "A2U3",
		"en": "avoid",
		"ar": "يتجنب",
		"pos": "فعل",
		"ex_en": "I avoid sugar.",
		"ex_ar": "أتجنب السكر.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-38",
		"unit": "A2U3",
		"en": "heavy",
		"ar": "ثقيل",
		"pos": "صفة",
		"ex_en": "I don't carry heavy bags.",
		"ex_ar": "لا أحمل حقائب ثقيلة.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-40",
		"unit": "A2U3",
		"en": "exercise",
		"ar": "رياضة",
		"pos": "اسم",
		"ex_en": "I do light exercise.",
		"ex_ar": "أمارس رياضة خفيفة.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-42",
		"unit": "A2U3",
		"en": "clinic",
		"ar": "عيادة",
		"pos": "اسم",
		"ex_en": "The clinic opens at nine.",
		"ex_ar": "العيادة تفتح في التاسعة.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-43",
		"unit": "A2U3",
		"en": "healthy",
		"ar": "صحي",
		"pos": "صفة",
		"ex_en": "Vegetables are healthy.",
		"ex_ar": "الخضروات صحية.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	},
	{
		"id": "A2U3-44",
		"unit": "A2U3",
		"en": "advice",
		"ar": "نصيحة",
		"pos": "اسم",
		"ex_en": "Thank you for your advice.",
		"ex_ar": "شكرًا على نصيحتك.",
		"text": "D52",
		"src": "added",
		"group": "بعد أسبوع: النصيحة",
		"section": "A2U3S3"
	}
];
var A2U3_PATTERNS = [
	{
		"id": "A2U3-P1",
		"unit": "A2U3",
		"en": "I'd like to make an appointment.",
		"ar": "أريد حجز موعد.",
		"when_ar": "تطلب موعدًا في عيادة أو مكتب",
		"src": "added"
	},
	{
		"id": "A2U3-P2",
		"unit": "A2U3",
		"en": "I have a pain in my back.",
		"ar": "عندي ألم في ظهري.",
		"when_ar": "تصف مكان الألم",
		"src": "added"
	},
	{
		"id": "A2U3-P3",
		"unit": "A2U3",
		"en": "It hurts when I breathe.",
		"ar": "يؤلمني عندما أتنفس.",
		"when_ar": "تصف متى يظهر الألم",
		"src": "added"
	},
	{
		"id": "A2U3-P4",
		"unit": "A2U3",
		"en": "Do I have a fever?",
		"ar": "هل عندي حُمّى؟",
		"when_ar": "تسأل الطبيب عن الحرارة",
		"src": "added"
	},
	{
		"id": "A2U3-P5",
		"unit": "A2U3",
		"en": "You should rest for two days.",
		"ar": "يجب أن ترتاح يومين.",
		"when_ar": "تقول نصيحة لمن يعمل كثيرًا",
		"src": "added"
	},
	{
		"id": "A2U3-P6",
		"unit": "A2U3",
		"en": "You shouldn't drink coffee.",
		"ar": "لا يجب أن تشرب القهوة.",
		"when_ar": "تنهى عن شيء مؤقتًا",
		"src": "added"
	},
	{
		"id": "A2U3-P7",
		"unit": "A2U3",
		"en": "Do you have any allergies?",
		"ar": "هل لديك أي حساسية؟",
		"when_ar": "تسأل عن الحساسية",
		"src": "added"
	},
	{
		"id": "A2U3-P8",
		"unit": "A2U3",
		"en": "I'll write you a prescription.",
		"ar": "سأكتب لك وصفة طبية.",
		"when_ar": "يعد الطبيب بالوصفة",
		"src": "added"
	},
	{
		"id": "A2U3-P9",
		"unit": "A2U3",
		"en": "Take it twice a day.",
		"ar": "خذه مرتين في اليوم.",
		"when_ar": "تشرح طريقة الدواء",
		"src": "added"
	},
	{
		"id": "A2U3-P10",
		"unit": "A2U3",
		"en": "Come back if it gets worse.",
		"ar": "عُد إذا ساءت الحالة.",
		"when_ar": "تحدد متى يعود",
		"src": "added"
	}
];
var A2U3_UNIT = {
	"id": "A2U3",
	"level": "A2",
	"title_ar": "عند الطبيب",
	"title_en": "At the doctor",
	"goal_ar": "تحجز موعدًا، وتصف ما يؤلمك، وتفهم ما يجب أن تفعله بعد الزيارة.",
	"book_ref": "",
	"vocab_ids": A2U3.map((w) => w.id),
	"sections": [
		{
			"id": "A2U3S1",
			"title_ar": "في العيادة: الموعد",
			"vocab_ids": A2U3.slice(0, 10).map((w) => w.id)
		},
		{
			"id": "A2U3S2",
			"title_ar": "عند الطبيب: الفحص",
			"vocab_ids": A2U3.slice(10, 20).map((w) => w.id)
		},
		{
			"id": "A2U3S3",
			"title_ar": "بعد أسبوع: النصيحة",
			"vocab_ids": A2U3.slice(20).map((w) => w.id)
		}
	]
};
// src/data/a2u4.ts
var A2U4 = [
	{
		"id": "A2U4-1",
		"unit": "A2U4",
		"en": "reservation",
		"ar": "حجز",
		"pos": "اسم",
		"ex_en": "I have a reservation for tonight.",
		"ex_ar": "لدي حجز لليلة.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-2",
		"unit": "A2U4",
		"en": "guest",
		"ar": "ضيف",
		"pos": "اسم",
		"ex_en": "I am a guest at this hotel.",
		"ex_ar": "أنا ضيف في هذا الفندق.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-3",
		"unit": "A2U4",
		"en": "passport",
		"ar": "جواز سفر",
		"pos": "اسم",
		"ex_en": "Here is my passport.",
		"ex_ar": "هذا جواز سفري.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-4",
		"unit": "A2U4",
		"en": "single",
		"ar": "فردي",
		"pos": "صفة",
		"ex_en": "I would like a single room.",
		"ex_ar": "أريد غرفة فردية.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-5",
		"unit": "A2U4",
		"en": "double",
		"ar": "مزدوج",
		"pos": "صفة",
		"ex_en": "A double room is better for us.",
		"ex_ar": "الغرفة المزدوجة أفضل لنا.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-6",
		"unit": "A2U4",
		"en": "available",
		"ar": "متاح",
		"pos": "صفة",
		"ex_en": "Is a room available tonight?",
		"ex_ar": "هل توجد غرفة متاحة الليلة؟",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-7",
		"unit": "A2U4",
		"en": "full",
		"ar": "ممتلئ",
		"pos": "صفة",
		"ex_en": "The hotel is full this week.",
		"ex_ar": "الفندق ممتلئ هذا الأسبوع.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-8",
		"unit": "A2U4",
		"en": "confirm",
		"ar": "يؤكد",
		"pos": "فعل",
		"ex_en": "Could you confirm my booking?",
		"ex_ar": "هل يمكنك تأكيد حجزي؟",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-9",
		"unit": "A2U4",
		"en": "check in",
		"ar": "يسجل الوصول",
		"pos": "فعل",
		"ex_en": "I would like to check in now.",
		"ex_ar": "أريد أن أسجّل الوصول الآن.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-10",
		"unit": "A2U4",
		"en": "receptionist",
		"ar": "موظف الاستقبال",
		"pos": "اسم",
		"ex_en": "The receptionist gave me the key.",
		"ex_ar": "موظف الاستقبال أعطاني المفتاح.",
		"text": "D54",
		"src": "added",
		"group": "عند الاستقبال: الحجز",
		"section": "A2U4S1"
	},
	{
		"id": "A2U4-11",
		"unit": "A2U4",
		"en": "lift",
		"ar": "مصعد",
		"pos": "اسم",
		"ex_en": "The lift is next to the stairs.",
		"ex_ar": "المصعد بجانب السلالم.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-12",
		"unit": "A2U4",
		"en": "stairs",
		"ar": "سلالم",
		"pos": "اسم",
		"ex_en": "I take the stairs to the second floor.",
		"ex_ar": "أصعد السلالم إلى الطابق الثاني.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-13",
		"unit": "A2U4",
		"en": "luggage",
		"ar": "أمتعة",
		"pos": "اسم",
		"ex_en": "My luggage is in the room.",
		"ex_ar": "أمتعتي في الغرفة.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-14",
		"unit": "A2U4",
		"en": "suitcase",
		"ar": "حقيبة سفر",
		"pos": "اسم",
		"ex_en": "This suitcase is heavy.",
		"ex_ar": "حقيبة السفر هذه ثقيلة.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-15",
		"unit": "A2U4",
		"en": "towel",
		"ar": "منشفة",
		"pos": "اسم",
		"ex_en": "Could I have a clean towel?",
		"ex_ar": "هل يمكنني الحصول على منشفة نظيفة؟",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-16",
		"unit": "A2U4",
		"en": "soap",
		"ar": "صابون",
		"pos": "اسم",
		"ex_en": "There is no soap in the bathroom.",
		"ex_ar": "لا يوجد صابون في الحمام.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-17",
		"unit": "A2U4",
		"en": "pillow",
		"ar": "وسادة",
		"pos": "اسم",
		"ex_en": "The pillow is too soft.",
		"ex_ar": "الوسادة طرية جدًا.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-18",
		"unit": "A2U4",
		"en": "blanket",
		"ar": "بطانية",
		"pos": "اسم",
		"ex_en": "I need one more blanket.",
		"ex_ar": "أحتاج بطانية أخرى.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-19",
		"unit": "A2U4",
		"en": "sheet",
		"ar": "ملاءة",
		"pos": "اسم",
		"ex_en": "The sheet is not clean.",
		"ex_ar": "الملاءة غير نظيفة.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-20",
		"unit": "A2U4",
		"en": "safe",
		"ar": "خزنة",
		"pos": "اسم",
		"ex_en": "My money is in the safe.",
		"ex_ar": "مالي في الخزنة.",
		"text": "D54",
		"src": "added",
		"group": "الغرفة: ما فيها",
		"section": "A2U4S2"
	},
	{
		"id": "A2U4-21",
		"unit": "A2U4",
		"en": "balcony",
		"ar": "شرفة",
		"pos": "اسم",
		"ex_en": "The room has a small balcony.",
		"ex_ar": "الغرفة لها شرفة صغيرة.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-22",
		"unit": "A2U4",
		"en": "view",
		"ar": "منظر",
		"pos": "اسم",
		"ex_en": "The view from the window is nice.",
		"ex_ar": "المنظر من النافذة جميل.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-23",
		"unit": "A2U4",
		"en": "noisy",
		"ar": "صاخب",
		"pos": "صفة",
		"ex_en": "The street is noisy at night.",
		"ex_ar": "الشارع صاخب في الليل.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-24",
		"unit": "A2U4",
		"en": "wifi",
		"ar": "واي فاي",
		"pos": "اسم",
		"ex_en": "Is the wifi free?",
		"ex_ar": "هل الواي فاي مجاني؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-25",
		"unit": "A2U4",
		"en": "password",
		"ar": "كلمة المرور",
		"pos": "اسم",
		"ex_en": "What is the wifi password?",
		"ex_ar": "ما كلمة مرور الواي فاي؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-26",
		"unit": "A2U4",
		"en": "laundry",
		"ar": "غسيل",
		"pos": "اسم",
		"ex_en": "Could you take my laundry, please?",
		"ex_ar": "هل يمكنك أن تأخذ الغسيل من فضلك؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-27",
		"unit": "A2U4",
		"en": "iron",
		"ar": "مكواة",
		"pos": "اسم",
		"ex_en": "Could I borrow an iron?",
		"ex_ar": "هل يمكنني استعارة مكواة؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-28",
		"unit": "A2U4",
		"en": "garage",
		"ar": "مرآب",
		"pos": "اسم",
		"ex_en": "Is there a garage for the car?",
		"ex_ar": "هل يوجد مرآب للسيارة؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-29",
		"unit": "A2U4",
		"en": "corridor",
		"ar": "ممر",
		"pos": "اسم",
		"ex_en": "The corridor is quiet after ten.",
		"ex_ar": "الممر هادئ بعد العاشرة.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-31",
		"unit": "A2U4",
		"en": "hanger",
		"ar": "شمّاعة",
		"pos": "اسم",
		"ex_en": "There is no hanger in the cupboard.",
		"ex_ar": "لا توجد شمّاعة في الخزانة.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-32",
		"unit": "A2U4",
		"en": "broken",
		"ar": "معطل",
		"pos": "صفة",
		"ex_en": "The heater is broken.",
		"ex_ar": "المدفأة معطلة.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-33",
		"unit": "A2U4",
		"en": "fix",
		"ar": "يُصلح",
		"pos": "فعل",
		"ex_en": "Could you fix the lamp today?",
		"ex_ar": "هل يمكنك إصلاح المصباح اليوم؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-34",
		"unit": "A2U4",
		"en": "check out",
		"ar": "يسجل المغادرة",
		"pos": "فعل",
		"ex_en": "What time do I check out?",
		"ex_ar": "في أي ساعة أسجل المغادرة؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-35",
		"unit": "A2U4",
		"en": "heater",
		"ar": "مدفأة",
		"pos": "اسم",
		"ex_en": "The heater does not work.",
		"ex_ar": "المدفأة لا تعمل.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-36",
		"unit": "A2U4",
		"en": "remote",
		"ar": "جهاز التحكم",
		"pos": "اسم",
		"ex_en": "Where is the remote?",
		"ex_ar": "أين جهاز التحكم؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-37",
		"unit": "A2U4",
		"en": "lamp",
		"ar": "مصباح",
		"pos": "اسم",
		"ex_en": "The lamp is next to the bed.",
		"ex_ar": "المصباح بجانب السرير.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-38",
		"unit": "A2U4",
		"en": "curtain",
		"ar": "ستارة",
		"pos": "اسم",
		"ex_en": "The curtain does not close.",
		"ex_ar": "الستارة لا تُغلق.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-39",
		"unit": "A2U4",
		"en": "adaptor",
		"ar": "محول كهرباء",
		"pos": "اسم",
		"ex_en": "I need an adaptor for my phone.",
		"ex_ar": "أحتاج محولًا لهاتفي.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-40",
		"unit": "A2U4",
		"en": "cancel",
		"ar": "يلغي",
		"pos": "فعل",
		"ex_en": "I would like to cancel the extra night.",
		"ex_ar": "أريد إلغاء الليلة الإضافية.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-41",
		"unit": "A2U4",
		"en": "extra",
		"ar": "إضافي",
		"pos": "صفة",
		"ex_en": "Is there an extra charge?",
		"ex_ar": "هل هناك رسوم إضافية؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-42",
		"unit": "A2U4",
		"en": "include",
		"ar": "يشمل",
		"pos": "فعل",
		"ex_en": "Is breakfast included?",
		"ex_ar": "هل الفطور مشمول؟",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-43",
		"unit": "A2U4",
		"en": "charge",
		"ar": "رسم",
		"pos": "اسم",
		"ex_en": "There is no charge for the garage.",
		"ex_ar": "لا توجد رسوم للمرآب.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	},
	{
		"id": "A2U4-44",
		"unit": "A2U4",
		"en": "complaint",
		"ar": "شكوى",
		"pos": "اسم",
		"ex_en": "I have a complaint about my room.",
		"ex_ar": "لدي شكوى عن غرفتي.",
		"text": "D56",
		"src": "added",
		"group": "المشكلة والحل",
		"section": "A2U4S3"
	}
];
var A2U4_PATTERNS = [
	{
		"id": "A2U4-P1",
		"unit": "A2U4",
		"en": "Do you have a reservation?",
		"ar": "هل لديك حجز؟",
		"when_ar": "تسأل في مكتب الاستقبال",
		"src": "added"
	},
	{
		"id": "A2U4-P2",
		"unit": "A2U4",
		"en": "I have a reservation for two nights.",
		"ar": "لدي حجز لليلتين.",
		"when_ar": "تقول إنك حجزت",
		"src": "added"
	},
	{
		"id": "A2U4-P3",
		"unit": "A2U4",
		"en": "Is breakfast included?",
		"ar": "هل الفطور مشمول؟",
		"when_ar": "تسأل عما يشمله السعر",
		"src": "added"
	},
	{
		"id": "A2U4-P4",
		"unit": "A2U4",
		"en": "Could I have another towel?",
		"ar": "هل يمكنني الحصول على منشفة أخرى؟",
		"when_ar": "تطلب شيئًا ناقصًا",
		"src": "added"
	},
	{
		"id": "A2U4-P5",
		"unit": "A2U4",
		"en": "The heater is broken.",
		"ar": "المدفأة معطلة.",
		"when_ar": "تشتكي من عطل",
		"src": "added"
	},
	{
		"id": "A2U4-P6",
		"unit": "A2U4",
		"en": "Could you fix it today?",
		"ar": "هل يمكنك إصلاحه اليوم؟",
		"when_ar": "تطلب إصلاحًا",
		"src": "added"
	},
	{
		"id": "A2U4-P7",
		"unit": "A2U4",
		"en": "What is the wifi password?",
		"ar": "ما كلمة مرور الواي فاي؟",
		"when_ar": "تسأل عن الإنترنت",
		"src": "added"
	},
	{
		"id": "A2U4-P8",
		"unit": "A2U4",
		"en": "What time do I check out?",
		"ar": "في أي ساعة أسجل المغادرة؟",
		"when_ar": "تسأل عن وقت المغادرة",
		"src": "added"
	},
	{
		"id": "A2U4-P9",
		"unit": "A2U4",
		"en": "I would like to speak to the manager.",
		"ar": "أريد أن أتكلم مع المدير.",
		"when_ar": "تطلب المدير عند الشكوى",
		"src": "added"
	},
	{
		"id": "A2U4-P10",
		"unit": "A2U4",
		"en": "Is there an extra charge?",
		"ar": "هل هناك رسوم إضافية؟",
		"when_ar": "تسأل عن مبلغ إضافي",
		"src": "added"
	}
];
var A2U4_UNIT = {
	"id": "A2U4",
	"level": "A2",
	"title_ar": "في الفندق",
	"title_en": "At the hotel",
	"goal_ar": "تحجز غرفة، وتطلب ما ينقص، وتشتكي من عطل بلغة واضحة.",
	"book_ref": "",
	"vocab_ids": A2U4.map((w) => w.id),
	"sections": [
		{
			"id": "A2U4S1",
			"title_ar": "عند الاستقبال: الحجز",
			"vocab_ids": A2U4.slice(0, 10).map((w) => w.id)
		},
		{
			"id": "A2U4S2",
			"title_ar": "الغرفة: ما فيها",
			"vocab_ids": A2U4.slice(10, 20).map((w) => w.id)
		},
		{
			"id": "A2U4S3",
			"title_ar": "المشكلة والحل",
			"vocab_ids": A2U4.slice(20).map((w) => w.id)
		}
	]
};
// src/data/a2u5.ts
var A2U5 = [
	{
		"id": "A2U5-1",
		"unit": "A2U5",
		"en": "starter",
		"ar": "مقبلات",
		"pos": "اسم",
		"ex_en": "I would like the soup as a starter.",
		"ex_ar": "أريد الشوربة مقبلات.",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-2",
		"unit": "A2U5",
		"en": "main",
		"ar": "الطبق الرئيسي",
		"pos": "اسم",
		"ex_en": "What is the main today?",
		"ex_ar": "ما هو الطبق الرئيسي اليوم؟",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-3",
		"unit": "A2U5",
		"en": "dessert",
		"ar": "حلوى",
		"pos": "اسم",
		"ex_en": "We would like a dessert after the main.",
		"ex_ar": "نريد حلوى بعد الطبق الرئيسي.",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-4",
		"unit": "A2U5",
		"en": "dish",
		"ar": "طبق",
		"pos": "اسم",
		"ex_en": "Is this dish spicy?",
		"ex_ar": "هل هذا الطبق حار؟",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-5",
		"unit": "A2U5",
		"en": "special",
		"ar": "طبق اليوم",
		"pos": "اسم",
		"ex_en": "What is the special today?",
		"ex_ar": "ما هو طبق اليوم؟",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-6",
		"unit": "A2U5",
		"en": "recommend",
		"ar": "ينصح بشيء",
		"pos": "فعل",
		"ex_en": "What do you recommend?",
		"ex_ar": "بماذا تنصح؟",
		"text": "D58",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-7",
		"unit": "A2U5",
		"en": "portion",
		"ar": "حصة",
		"pos": "اسم",
		"ex_en": "The portion is big.",
		"ex_ar": "الحصة كبيرة.",
		"text": "D57",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-8",
		"unit": "A2U5",
		"en": "taste",
		"ar": "يتذوق",
		"pos": "فعل",
		"ex_en": "Can I taste the soup?",
		"ex_ar": "هل يمكنني أن أتذوق الشوربة؟",
		"text": "D58",
		"group": "الطلب من القائمة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-9",
		"unit": "A2U5",
		"en": "still",
		"ar": "بلا غاز",
		"pos": "صفة",
		"ex_en": "A bottle of still water, please.",
		"ex_ar": "زجاجة ماء بلا غاز من فضلك.",
		"text": "D57",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-10",
		"unit": "A2U5",
		"en": "sparkling",
		"ar": "فوار",
		"pos": "صفة",
		"ex_en": "Do you have sparkling water?",
		"ex_ar": "هل عندكم ماء فوار؟",
		"text": "D57",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-11",
		"unit": "A2U5",
		"en": "bottle",
		"ar": "زجاجة",
		"pos": "اسم",
		"ex_en": "A bottle of water, please.",
		"ex_ar": "زجاجة ماء من فضلك.",
		"text": "D57",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-12",
		"unit": "A2U5",
		"en": "seat",
		"ar": "مقعد",
		"pos": "اسم",
		"ex_en": "Is this seat free?",
		"ex_ar": "هل هذا المقعد فارغ؟",
		"text": "D59",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-13",
		"unit": "A2U5",
		"en": "napkin",
		"ar": "منديل",
		"pos": "اسم",
		"ex_en": "Could I have a napkin, please?",
		"ex_ar": "هل يمكنني الحصول على منديل من فضلك؟",
		"text": "D58",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-14",
		"unit": "A2U5",
		"en": "plate",
		"ar": "طبق مسطح",
		"pos": "اسم",
		"ex_en": "Could I have a clean plate?",
		"ex_ar": "هل يمكنني الحصول على طبق نظيف؟",
		"text": "D58",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-15",
		"unit": "A2U5",
		"en": "bowl",
		"ar": "سلطانية",
		"pos": "اسم",
		"ex_en": "Is there a bowl for the soup?",
		"ex_ar": "هل هناك سلطانية للشوربة؟",
		"text": "D57",
		"group": "الماء والطاولة",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-16",
		"unit": "A2U5",
		"en": "grilled",
		"ar": "مشوي",
		"pos": "صفة",
		"ex_en": "Is the chicken grilled or fried?",
		"ex_ar": "هل الدجاج مشوي أم مقلي؟",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-17",
		"unit": "A2U5",
		"en": "fried",
		"ar": "مقلي",
		"pos": "صفة",
		"ex_en": "I do not want fried food.",
		"ex_ar": "لا أريد طعامًا مقليًا.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-18",
		"unit": "A2U5",
		"en": "rare",
		"ar": "غير مكتمل النضج",
		"pos": "صفة",
		"ex_en": "I like my meat rare.",
		"ex_ar": "أحب اللحم غير مكتمل النضج.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-19",
		"unit": "A2U5",
		"en": "fresh",
		"ar": "طازج",
		"pos": "صفة",
		"ex_en": "Is the fish fresh today?",
		"ex_ar": "هل السمك طازج اليوم؟",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-20",
		"unit": "A2U5",
		"en": "spicy",
		"ar": "حار",
		"pos": "صفة",
		"ex_en": "This sauce is very spicy.",
		"ex_ar": "هذه الصلصة حارة جدًا.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-21",
		"unit": "A2U5",
		"en": "sweet",
		"ar": "حلو",
		"pos": "صفة",
		"ex_en": "The cake is too sweet.",
		"ex_ar": "الكعكة حلوة أكثر من اللازم.",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-22",
		"unit": "A2U5",
		"en": "chef",
		"ar": "الطاهي",
		"pos": "اسم",
		"ex_en": "Could I speak to the chef?",
		"ex_ar": "هل يمكنني التحدث إلى الطاهي؟",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S1"
	},
	{
		"id": "A2U5-23",
		"unit": "A2U5",
		"en": "sauce",
		"ar": "صلصة",
		"pos": "اسم",
		"ex_en": "Could I have the sauce in a small bowl?",
		"ex_ar": "هل يمكنني الحصول على الصلصة في سلطانية صغيرة؟",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-24",
		"unit": "A2U5",
		"en": "pepper",
		"ar": "فلفل",
		"pos": "اسم",
		"ex_en": "No pepper on the salad, please.",
		"ex_ar": "بلا فلفل على السلطة من فضلك.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-25",
		"unit": "A2U5",
		"en": "onion",
		"ar": "بصل",
		"pos": "اسم",
		"ex_en": "I do not eat onion.",
		"ex_ar": "أنا لا آكل البصل.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-26",
		"unit": "A2U5",
		"en": "tomato",
		"ar": "طماطم",
		"pos": "اسم",
		"ex_en": "I would like the tomato soup.",
		"ex_ar": "أريد شوربة الطماطم.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-27",
		"unit": "A2U5",
		"en": "potato",
		"ar": "بطاطس",
		"pos": "اسم",
		"ex_en": "I would like the potato, not the rice.",
		"ex_ar": "أريد البطاطس لا الأرز.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-28",
		"unit": "A2U5",
		"en": "lemon",
		"ar": "ليمون",
		"pos": "اسم",
		"ex_en": "Could I have a slice of lemon?",
		"ex_ar": "هل يمكنني الحصول على شريحة ليمون؟",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-29",
		"unit": "A2U5",
		"en": "salad",
		"ar": "سلطة",
		"pos": "اسم",
		"ex_en": "A small salad, please.",
		"ex_ar": "سلطة صغيرة من فضلك.",
		"text": "D57",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-30",
		"unit": "A2U5",
		"en": "pasta",
		"ar": "معكرونة",
		"pos": "اسم",
		"ex_en": "Do you have pasta with tomato sauce?",
		"ex_ar": "هل عندكم معكرونة بصلصة الطماطم؟",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-31",
		"unit": "A2U5",
		"en": "vegetarian",
		"ar": "نباتي",
		"pos": "صفة",
		"ex_en": "I am vegetarian.",
		"ex_ar": "أنا نباتي.",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-32",
		"unit": "A2U5",
		"en": "nuts",
		"ar": "مكسرات",
		"pos": "اسم",
		"ex_en": "Are there nuts in this dish?",
		"ex_ar": "هل يوجد مكسرات في هذا الطبق؟",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-33",
		"unit": "A2U5",
		"en": "allergic",
		"ar": "عنده حساسية",
		"pos": "صفة",
		"ex_en": "I am allergic to nuts.",
		"ex_ar": "لديّ حساسية من المكسرات.",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-34",
		"unit": "A2U5",
		"en": "ice",
		"ar": "ثلج",
		"pos": "اسم",
		"ex_en": "Could I have some ice in my water?",
		"ex_ar": "هل يمكنني الحصول على بعض الثلج في الماء؟",
		"text": "D58",
		"group": "الطعام وكيف يُحضَّر",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-35",
		"unit": "A2U5",
		"en": "tip",
		"ar": "بقشيش",
		"pos": "اسم",
		"ex_en": "Is the tip in the bill?",
		"ex_ar": "هل البقشيش في الحساب؟",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-36",
		"unit": "A2U5",
		"en": "takeaway",
		"ar": "طلب خارجي",
		"pos": "اسم",
		"ex_en": "Can I have a takeaway box?",
		"ex_ar": "هل يمكنني الحصول على علبة للطلب الخارجي؟",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-37",
		"unit": "A2U5",
		"en": "refill",
		"ar": "إعادة تعبئة",
		"pos": "اسم",
		"ex_en": "Can I have a refill, please?",
		"ex_ar": "هل يمكنني الحصول على إعادة تعبئة من فضلك؟",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-38",
		"unit": "A2U5",
		"en": "snack",
		"ar": "وجبة خفيفة",
		"pos": "اسم",
		"ex_en": "I only want a small snack.",
		"ex_ar": "أريد وجبة خفيفة صغيرة فقط.",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-39",
		"unit": "A2U5",
		"en": "reserve",
		"ar": "يحجز مسبقًا",
		"pos": "فعل",
		"ex_en": "I would like to reserve a table for two.",
		"ex_ar": "أريد حجز طاولة لشخصين.",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-40",
		"unit": "A2U5",
		"en": "slice",
		"ar": "شريحة",
		"pos": "اسم",
		"ex_en": "A slice of cake, please.",
		"ex_ar": "شريحة كعكة من فضلك.",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-41",
		"unit": "A2U5",
		"en": "fork",
		"ar": "شوكة",
		"pos": "اسم",
		"ex_en": "Could I have a fork, please?",
		"ex_ar": "هل يمكنني الحصول على شوكة من فضلك؟",
		"text": "D58",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-42",
		"unit": "A2U5",
		"en": "knife",
		"ar": "سكين",
		"pos": "اسم",
		"ex_en": "This knife is not clean.",
		"ex_ar": "هذا السكين غير نظيف.",
		"text": "D58",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-43",
		"unit": "A2U5",
		"en": "spoon",
		"ar": "ملعقة",
		"pos": "اسم",
		"ex_en": "I need a spoon for the soup.",
		"ex_ar": "أحتاج ملعقة للشوربة.",
		"text": "D58",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	},
	{
		"id": "A2U5-44",
		"unit": "A2U5",
		"en": "thirsty",
		"ar": "عطشان",
		"pos": "صفة",
		"ex_en": "I am thirsty.",
		"ex_ar": "أنا عطشان.",
		"text": "D59",
		"group": "الحساب والخروج",
		"src": "added",
		"section": "A2U5S2"
	}
];
var A2U5_PATTERNS = [
	{
		"id": "A2U5-P1",
		"unit": "A2U5",
		"en": "Can I have the soup, please?",
		"ar": "هل يمكنني الحصول على الشوربة من فضلك؟",
		"when_ar": "تطلب طبقًا",
		"src": "added"
	},
	{
		"id": "A2U5-P2",
		"unit": "A2U5",
		"en": "Anything else?",
		"ar": "أي شيء آخر؟",
		"when_ar": "تسأل هل يريد شيئًا آخر",
		"src": "added"
	},
	{
		"id": "A2U5-P3",
		"unit": "A2U5",
		"en": "What is in this dish?",
		"ar": "ماذا في هذا الطبق؟",
		"when_ar": "تسأل عن مكونات الطبق",
		"src": "added"
	},
	{
		"id": "A2U5-P4",
		"unit": "A2U5",
		"en": "Could we have the bill, please?",
		"ar": "هل يمكننا الحصول على الحساب من فضلك؟",
		"when_ar": "تطلب الحساب",
		"src": "added"
	},
	{
		"id": "A2U5-P5",
		"unit": "A2U5",
		"en": "That is all, thanks.",
		"ar": "هذا كل شيء، شكرًا.",
		"when_ar": "تنهي طلبك",
		"src": "added"
	},
	{
		"id": "A2U5-P6",
		"unit": "A2U5",
		"en": "A table for two, please.",
		"ar": "طاولة لشخصين من فضلك.",
		"when_ar": "تطلب طاولة",
		"src": "added"
	},
	{
		"id": "A2U5-P7",
		"unit": "A2U5",
		"en": "What do you recommend?",
		"ar": "بماذا تنصح؟",
		"when_ar": "تسأل عن اقتراح",
		"src": "added"
	},
	{
		"id": "A2U5-P8",
		"unit": "A2U5",
		"en": "Is it spicy?",
		"ar": "هل هو حار؟",
		"when_ar": "تسأل عن طعم الطبق",
		"src": "added"
	},
	{
		"id": "A2U5-P9",
		"unit": "A2U5",
		"en": "Can I have this as a takeaway?",
		"ar": "هل يمكنني أخذ هذا طلبًا خارجيًا؟",
		"when_ar": "تطلب ما تبقى في علبة",
		"src": "added"
	},
	{
		"id": "A2U5-P10",
		"unit": "A2U5",
		"en": "I am allergic to nuts.",
		"ar": "لديّ حساسية من المكسرات.",
		"when_ar": "تحذر النادل قبل الطلب",
		"src": "added"
	}
];
var A2U5_UNIT = {
	"id": "A2U5",
	"level": "A2",
	"title_ar": "المطعم والقهوة",
	"title_en": "The restaurant and the coffee",
	"goal_ar": "تطلب طعامًا وشرابًا، وتسأل عما في الطبق، وتنهي الحساب بلغة واضحة.",
	"book_ref": "",
	"vocab_ids": A2U5.map((w) => w.id),
	"sections": [{
		"id": "A2U5S1",
		"title_ar": "الطلب من القائمة",
		"vocab_ids": A2U5.slice(0, 22).map((w) => w.id)
	}, {
		"id": "A2U5S2",
		"title_ar": "الحساب والخروج",
		"vocab_ids": A2U5.slice(22).map((w) => w.id)
	}]
};
// src/data/a2u6.ts
var A2U6 = [
	{
		"id": "A2U6-1",
		"unit": "A2U6",
		"en": "way",
		"ar": "طريق",
		"pos": "اسم",
		"ex_en": "Could you tell me the way to the station?",
		"ex_ar": "هل يمكنك أن تدلني على طريق المحطة؟",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-2",
		"unit": "A2U6",
		"en": "direction",
		"ar": "اتجاه",
		"pos": "اسم",
		"ex_en": "The directions were not clear.",
		"ex_ar": "لم تكن الاتجاهات واضحة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-3",
		"unit": "A2U6",
		"en": "map",
		"ar": "خريطة",
		"pos": "اسم",
		"ex_en": "I have a map on my phone.",
		"ex_ar": "لديّ خريطة على هاتفي.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-4",
		"unit": "A2U6",
		"en": "straight",
		"ar": "على طول",
		"pos": "ظرف",
		"ex_en": "Go straight along this street.",
		"ex_ar": "امشِ على طول هذا الشارع.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-5",
		"unit": "A2U6",
		"en": "turn",
		"ar": "ينعطف",
		"pos": "فعل",
		"ex_en": "Turn left at the lights.",
		"ex_ar": "انعطف يسارًا عند الإشارة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-6",
		"unit": "A2U6",
		"en": "corner",
		"ar": "ناصية",
		"pos": "اسم",
		"ex_en": "The shop is on the corner.",
		"ex_ar": "المتجر على الناصية.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-7",
		"unit": "A2U6",
		"en": "crossing",
		"ar": "معبر",
		"pos": "اسم",
		"ex_en": "Cross at the crossing.",
		"ex_ar": "اعبر من المعبر.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-8",
		"unit": "A2U6",
		"en": "traffic",
		"ar": "حركة المرور",
		"pos": "اسم",
		"ex_en": "The traffic is heavy now.",
		"ex_ar": "حركة المرور كثيفة الآن.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-9",
		"unit": "A2U6",
		"en": "roundabout",
		"ar": "دوّار",
		"pos": "اسم",
		"ex_en": "Go past the roundabout.",
		"ex_ar": "امضِ بعد الدوّار.",
		"text": "D61",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-10",
		"unit": "A2U6",
		"en": "bridge",
		"ar": "جسر",
		"pos": "اسم",
		"ex_en": "The bus goes over the bridge.",
		"ex_ar": "الأتوبيس يعبر فوق الجسر.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-11",
		"unit": "A2U6",
		"en": "square",
		"ar": "ميدان",
		"pos": "اسم",
		"ex_en": "The station is opposite the square.",
		"ex_ar": "المحطة مقابل الميدان.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-12",
		"unit": "A2U6",
		"en": "tunnel",
		"ar": "نفق",
		"pos": "اسم",
		"ex_en": "Go through the tunnel under the bridge.",
		"ex_ar": "امشِ عبر النفق تحت الجسر.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-13",
		"unit": "A2U6",
		"en": "exit",
		"ar": "مخرج",
		"pos": "اسم",
		"ex_en": "The exit is on the left.",
		"ex_ar": "المخرج على اليسار.",
		"text": "D62",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-14",
		"unit": "A2U6",
		"en": "opposite",
		"ar": "مقابل",
		"pos": "حرف جر",
		"ex_en": "The bank is opposite the station.",
		"ex_ar": "البنك مقابل المحطة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-15",
		"unit": "A2U6",
		"en": "along",
		"ar": "على امتداد",
		"pos": "حرف جر",
		"ex_en": "Walk along the pavement.",
		"ex_ar": "امشِ على امتداد الرصيف.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-16",
		"unit": "A2U6",
		"en": "through",
		"ar": "عبر",
		"pos": "حرف جر",
		"ex_en": "The metro goes through the tunnel.",
		"ex_ar": "المترو يمر عبر النفق.",
		"text": "D61",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-17",
		"unit": "A2U6",
		"en": "cross",
		"ar": "يعبر",
		"pos": "فعل",
		"ex_en": "Cross the street at the lights.",
		"ex_ar": "اعبر الشارع عند الإشارة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-18",
		"unit": "A2U6",
		"en": "pavement",
		"ar": "رصيف",
		"pos": "اسم",
		"ex_en": "The pavement is good here.",
		"ex_ar": "الرصيف جيد هنا.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-19",
		"unit": "A2U6",
		"en": "junction",
		"ar": "تقاطع",
		"pos": "اسم",
		"ex_en": "Turn left at the junction.",
		"ex_ar": "انعطف يسارًا عند التقاطع.",
		"text": "D61",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-20",
		"unit": "A2U6",
		"en": "lane",
		"ar": "حارة مرورية",
		"pos": "اسم",
		"ex_en": "Do not walk in the lane.",
		"ex_ar": "لا تمشِ في الحارة المرورية.",
		"text": "D61",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-21",
		"unit": "A2U6",
		"en": "distance",
		"ar": "مسافة",
		"pos": "اسم",
		"ex_en": "What is the distance from here?",
		"ex_ar": "ما المسافة من هنا؟",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-22",
		"unit": "A2U6",
		"en": "kilometre",
		"ar": "كيلومتر",
		"pos": "اسم",
		"ex_en": "It is one kilometre from here.",
		"ex_ar": "إنها على بعد كيلومتر من هنا.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-23",
		"unit": "A2U6",
		"en": "metre",
		"ar": "متر",
		"pos": "اسم",
		"ex_en": "The station is two hundred metres away.",
		"ex_ar": "المحطة على بعد مئتي متر.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-24",
		"unit": "A2U6",
		"en": "block",
		"ar": "عمارة",
		"pos": "اسم",
		"ex_en": "The station is three blocks from here.",
		"ex_ar": "المحطة على بعد ثلاث عمارات من هنا.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-25",
		"unit": "A2U6",
		"en": "hurry",
		"ar": "عجلة",
		"pos": "اسم",
		"ex_en": "I am in a hurry.",
		"ex_ar": "أنا في عجلة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-26",
		"unit": "A2U6",
		"en": "park",
		"ar": "حديقة عامة",
		"pos": "اسم",
		"ex_en": "There is a park next to the station.",
		"ex_ar": "هناك حديقة عامة بجوار المحطة.",
		"text": "D60",
		"group": "السؤال عن الطريق",
		"src": "added",
		"section": "A2U6S1"
	},
	{
		"id": "A2U6-27",
		"unit": "A2U6",
		"en": "platform",
		"ar": "رصيف المحطة",
		"pos": "اسم",
		"ex_en": "The platform is downstairs.",
		"ex_ar": "رصيف المحطة في الأسفل.",
		"text": "D61",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-28",
		"unit": "A2U6",
		"en": "timetable",
		"ar": "جدول المواعيد",
		"pos": "اسم",
		"ex_en": "The timetable is on the wall.",
		"ex_ar": "جدول المواعيد على الحائط.",
		"text": "D61",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-29",
		"unit": "A2U6",
		"en": "route",
		"ar": "خط سير",
		"pos": "اسم",
		"ex_en": "Which route goes to the centre?",
		"ex_ar": "أي خط سير يذهب إلى المركز؟",
		"text": "D61",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-30",
		"unit": "A2U6",
		"en": "metro",
		"ar": "مترو الأنفاق",
		"pos": "اسم",
		"ex_en": "The metro is faster than the bus.",
		"ex_ar": "المترو أسرع من الأتوبيس.",
		"text": "D60",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-31",
		"unit": "A2U6",
		"en": "fare",
		"ar": "أجرة",
		"pos": "اسم",
		"ex_en": "How much is the fare?",
		"ex_ar": "كم الأجرة؟",
		"text": "D62",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-32",
		"unit": "A2U6",
		"en": "trip",
		"ar": "رحلة قصيرة",
		"pos": "اسم",
		"ex_en": "Have a good trip.",
		"ex_ar": "أتمنى لك رحلة سعيدة.",
		"text": "D62",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-33",
		"unit": "A2U6",
		"en": "centre",
		"ar": "المركز",
		"pos": "اسم",
		"ex_en": "The bus goes to the centre.",
		"ex_ar": "الأتوبيس يذهب إلى المركز.",
		"text": "D61",
		"group": "المواصلات والتذاكر",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-34",
		"unit": "A2U6",
		"en": "north",
		"ar": "شمال",
		"pos": "اسم",
		"ex_en": "The port is north of the centre.",
		"ex_ar": "الميناء شمال المركز.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-35",
		"unit": "A2U6",
		"en": "port",
		"ar": "ميناء",
		"pos": "اسم",
		"ex_en": "The ferry leaves from the port.",
		"ex_ar": "المعدية تنطلق من الميناء.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-36",
		"unit": "A2U6",
		"en": "ferry",
		"ar": "معدية",
		"pos": "اسم",
		"ex_en": "The ferry goes to the island.",
		"ex_ar": "المعدية تذهب إلى الجزيرة.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-37",
		"unit": "A2U6",
		"en": "bicycle",
		"ar": "دراجة",
		"pos": "اسم",
		"ex_en": "I want to hire a bicycle.",
		"ex_ar": "أريد استئجار دراجة.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-38",
		"unit": "A2U6",
		"en": "hire",
		"ar": "يستأجر",
		"pos": "فعل",
		"ex_en": "Where can I hire a bicycle?",
		"ex_ar": "من أين أستأجر دراجة؟",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-39",
		"unit": "A2U6",
		"en": "petrol",
		"ar": "بنزين",
		"pos": "اسم",
		"ex_en": "The shop is next to the petrol station.",
		"ex_ar": "المتجر بجوار محطة البنزين.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-40",
		"unit": "A2U6",
		"en": "motorway",
		"ar": "طريق سريع",
		"pos": "اسم",
		"ex_en": "The motorway is faster.",
		"ex_ar": "الطريق السريع أسرع.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-41",
		"unit": "A2U6",
		"en": "tour",
		"ar": "جولة",
		"pos": "اسم",
		"ex_en": "We took a tour of the old town.",
		"ex_ar": "أخذنا جولة في المدينة القديمة.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	},
	{
		"id": "A2U6-42",
		"unit": "A2U6",
		"en": "guide",
		"ar": "مرشد",
		"pos": "اسم",
		"ex_en": "The guide speaks English.",
		"ex_ar": "المرشد يتحدث الإنجليزية.",
		"text": "D62",
		"group": "الميناء والرحلة",
		"src": "added",
		"section": "A2U6S2"
	}
];
var A2U6_PATTERNS = [
	{
		"id": "A2U6-P1",
		"unit": "A2U6",
		"en": "Could you tell me the way to the station?",
		"ar": "هل يمكنك أن تدلني على طريق المحطة؟",
		"when_ar": "تسأل عن الطريق",
		"src": "added"
	},
	{
		"id": "A2U6-P2",
		"unit": "A2U6",
		"en": "Is it far?",
		"ar": "هل هي بعيدة؟",
		"when_ar": "تسأل عن المسافة",
		"src": "added"
	},
	{
		"id": "A2U6-P3",
		"unit": "A2U6",
		"en": "Go straight and turn left.",
		"ar": "امشِ على طول ثم انعطف يسارًا.",
		"when_ar": "تعطي الاتجاه",
		"src": "added"
	},
	{
		"id": "A2U6-P4",
		"unit": "A2U6",
		"en": "Where is the bus stop?",
		"ar": "أين مَوْقِف الأتوبيس؟",
		"when_ar": "تسأل عن الْمَوْقِف",
		"src": "added"
	},
	{
		"id": "A2U6-P5",
		"unit": "A2U6",
		"en": "Which bus goes to the centre?",
		"ar": "أي أتوبيس يذهب إلى المركز؟",
		"when_ar": "تسأل عن خط السير",
		"src": "added"
	},
	{
		"id": "A2U6-P6",
		"unit": "A2U6",
		"en": "How much is the fare?",
		"ar": "كم الأجرة؟",
		"when_ar": "تسأل عن السعر",
		"src": "added"
	},
	{
		"id": "A2U6-P7",
		"unit": "A2U6",
		"en": "Do I need a ticket?",
		"ar": "هل أحتاج تذكرة؟",
		"when_ar": "تسأل عن التذكرة",
		"src": "added"
	},
	{
		"id": "A2U6-P8",
		"unit": "A2U6",
		"en": "Get off at the next stop.",
		"ar": "انزل عند الموقف التالي.",
		"when_ar": "تقول متى تنزل",
		"src": "added"
	},
	{
		"id": "A2U6-P9",
		"unit": "A2U6",
		"en": "What time does the ferry leave?",
		"ar": "في أي ساعة تنطلق المعدية؟",
		"when_ar": "تسأل عن الموعد",
		"src": "added"
	},
	{
		"id": "A2U6-P10",
		"unit": "A2U6",
		"en": "I am in a hurry.",
		"ar": "أنا في عجلة.",
		"when_ar": "تقول إنك مستعجل",
		"src": "added"
	}
];
var A2U6_UNIT = {
	"id": "A2U6",
	"level": "A2",
	"title_ar": "الطريق والمواصلات",
	"title_en": "The way and transport",
	"goal_ar": "تسأل عن الطريق، وتفهم الاتجاهات، وتأخذ أتوبيسًا أو مترو وتدفع الأجرة.",
	"book_ref": "",
	"vocab_ids": A2U6.map((w) => w.id),
	"sections": [{
		"id": "A2U6S1",
		"title_ar": "السؤال عن الطريق",
		"vocab_ids": A2U6.slice(0, 26).map((w) => w.id)
	}, {
		"id": "A2U6S2",
		"title_ar": "المواصلات والميناء",
		"vocab_ids": A2U6.slice(26).map((w) => w.id)
	}]
};
// src/data/a2u7.ts
var A2U7 = [
	{
		"id": "A2U7-1",
		"unit": "A2U7",
		"en": "while",
		"ar": "بينما",
		"pos": "حرف ربط",
		"ex_en": "I was cooking while the radio was on.",
		"ex_ar": "كنت أطبخ بينما المذياع يعمل.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-2",
		"unit": "A2U7",
		"en": "during",
		"ar": "خلال",
		"pos": "حرف جر",
		"ex_en": "I slept during the storm.",
		"ex_ar": "نمت خلال العاصفة.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-3",
		"unit": "A2U7",
		"en": "suddenly",
		"ar": "فجأة",
		"pos": "ظرف",
		"ex_en": "Suddenly the lights went off.",
		"ex_ar": "فجأة انطفأت الأنوار.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-4",
		"unit": "A2U7",
		"en": "happen",
		"ar": "يحدث",
		"pos": "فعل",
		"ex_en": "What happened last night?",
		"ex_ar": "ماذا حدث ليلة أمس؟",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-5",
		"unit": "A2U7",
		"en": "ago",
		"ar": "قبل",
		"pos": "ظرف",
		"ex_en": "The storm finished an hour ago.",
		"ex_ar": "انتهت العاصفة قبل ساعة.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-6",
		"unit": "A2U7",
		"en": "almost",
		"ar": "تقريبًا",
		"pos": "ظرف",
		"ex_en": "I was almost asleep.",
		"ex_ar": "كنت تقريبًا نائمًا.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-7",
		"unit": "A2U7",
		"en": "nearly",
		"ar": "يكاد",
		"pos": "ظرف",
		"ex_en": "I nearly fell on the wet floor.",
		"ex_ar": "كدت أسقط على الأرض المبللة.",
		"text": "D65",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-8",
		"unit": "A2U7",
		"en": "alone",
		"ar": "وحدك",
		"pos": "ظرف",
		"ex_en": "I was alone at home.",
		"ex_ar": "كنت وحدي في البيت.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-9",
		"unit": "A2U7",
		"en": "instead",
		"ar": "بدلًا من ذلك",
		"pos": "ظرف",
		"ex_en": "I walked to work instead.",
		"ex_ar": "مشيت إلى العمل بدلًا من ذلك.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-10",
		"unit": "A2U7",
		"en": "lucky",
		"ar": "محظوظ",
		"pos": "صفة",
		"ex_en": "You were lucky he came.",
		"ex_ar": "كنت محظوظًا لأنه جاء.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-11",
		"unit": "A2U7",
		"en": "midnight",
		"ar": "منتصف الليل",
		"pos": "اسم",
		"ex_en": "He came at midnight.",
		"ex_ar": "جاء في منتصف الليل.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-12",
		"unit": "A2U7",
		"en": "whole",
		"ar": "كامل",
		"pos": "صفة",
		"ex_en": "He worked for a whole hour.",
		"ex_ar": "عمل ساعة كاملة.",
		"text": "D64",
		"group": "ماذا كنت تفعل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-13",
		"unit": "A2U7",
		"en": "leak",
		"ar": "تسريب",
		"pos": "اسم",
		"ex_en": "There is a leak under the tap.",
		"ex_ar": "هناك تسريب تحت الصنبور.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-14",
		"unit": "A2U7",
		"en": "tap",
		"ar": "صنبور",
		"pos": "اسم",
		"ex_en": "Please turn off the tap.",
		"ex_ar": "من فضلك أغلق الصنبور.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-15",
		"unit": "A2U7",
		"en": "flood",
		"ar": "فيضان",
		"pos": "اسم",
		"ex_en": "We had a small flood in the kitchen.",
		"ex_ar": "حدث فيضان صغير في المطبخ.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-16",
		"unit": "A2U7",
		"en": "wet",
		"ar": "مبلل",
		"pos": "صفة",
		"ex_en": "The floor is wet.",
		"ex_ar": "الأرض مبللة.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S1"
	},
	{
		"id": "A2U7-17",
		"unit": "A2U7",
		"en": "dry",
		"ar": "جاف",
		"pos": "صفة",
		"ex_en": "Now the tap is dry.",
		"ex_ar": "الآن الصنبور جاف.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-18",
		"unit": "A2U7",
		"en": "repair",
		"ar": "يصلح",
		"pos": "فعل",
		"ex_en": "Did he repair the leak?",
		"ex_ar": "هل أصلح التسريب؟",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-19",
		"unit": "A2U7",
		"en": "switch",
		"ar": "يُطفئ",
		"pos": "فعل",
		"ex_en": "I switched off the electricity.",
		"ex_ar": "أطفأت الكهرباء.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-20",
		"unit": "A2U7",
		"en": "power",
		"ar": "كهرباء",
		"pos": "اسم",
		"ex_en": "The power went off at eight.",
		"ex_ar": "انقطعت الكهرباء في الثامنة.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-21",
		"unit": "A2U7",
		"en": "electricity",
		"ar": "تيار الكهرباء",
		"pos": "اسم",
		"ex_en": "Water and electricity are dangerous together.",
		"ex_ar": "الماء والكهرباء خطران معًا.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-22",
		"unit": "A2U7",
		"en": "cut",
		"ar": "يقطع",
		"pos": "فعل",
		"ex_en": "They cut the electricity at eight.",
		"ex_ar": "قطعوا الكهرباء في الثامنة.",
		"text": "D65",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-23",
		"unit": "A2U7",
		"en": "torch",
		"ar": "مصباح يدوي",
		"pos": "اسم",
		"ex_en": "My torch was in the car.",
		"ex_ar": "كان مصباحي اليدوي في السيارة.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-24",
		"unit": "A2U7",
		"en": "candle",
		"ar": "شمعة",
		"pos": "اسم",
		"ex_en": "I lit a candle.",
		"ex_ar": "أشعلت شمعة.",
		"text": "D64",
		"group": "البيت والعطل",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-25",
		"unit": "A2U7",
		"en": "asleep",
		"ar": "نائم",
		"pos": "صفة",
		"ex_en": "I was almost asleep on the chair.",
		"ex_ar": "كنت على وشك النوم على الكرسي.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-26",
		"unit": "A2U7",
		"en": "awake",
		"ar": "مستيقظ",
		"pos": "صفة",
		"ex_en": "I was awake until two.",
		"ex_ar": "بقيت مستيقظًا حتى الثانية.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-27",
		"unit": "A2U7",
		"en": "dream",
		"ar": "يحلم",
		"pos": "فعل",
		"ex_en": "I dreamt about water all night.",
		"ex_ar": "حلمت بالماء طوال الليل.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-28",
		"unit": "A2U7",
		"en": "ring",
		"ar": "يرن",
		"pos": "فعل",
		"ex_en": "The phone rang while I was cooking.",
		"ex_ar": "رن الهاتف بينما كنت أطبخ.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-29",
		"unit": "A2U7",
		"en": "knock",
		"ar": "يقرع الباب",
		"pos": "فعل",
		"ex_en": "Someone knocked at the door.",
		"ex_ar": "أحدهم قرع الباب.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-30",
		"unit": "A2U7",
		"en": "doorbell",
		"ar": "جرس الباب",
		"pos": "اسم",
		"ex_en": "The doorbell rang at midnight.",
		"ex_ar": "رن جرس الباب في منتصف الليل.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-31",
		"unit": "A2U7",
		"en": "noise",
		"ar": "ضوضاء",
		"pos": "اسم",
		"ex_en": "I could not hear her over the noise.",
		"ex_ar": "لم أستطع سماعها من الضوضاء.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-32",
		"unit": "A2U7",
		"en": "shout",
		"ar": "يصيح",
		"pos": "فعل",
		"ex_en": "She was shouting on the phone.",
		"ex_ar": "كانت تصيح في الهاتف.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-33",
		"unit": "A2U7",
		"en": "laugh",
		"ar": "يضحك",
		"pos": "فعل",
		"ex_en": "The children were laughing outside.",
		"ex_ar": "كان الأطفال يضحكون في الخارج.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-34",
		"unit": "A2U7",
		"en": "cry",
		"ar": "يبكي",
		"pos": "فعل",
		"ex_en": "My daughter was crying about the water.",
		"ex_ar": "كانت ابنتي تبكي بسبب الماء.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-35",
		"unit": "A2U7",
		"en": "fall",
		"ar": "يسقط",
		"pos": "فعل",
		"ex_en": "I nearly fell on the wet floor.",
		"ex_ar": "كدت أسقط على الأرض المبللة.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-36",
		"unit": "A2U7",
		"en": "burn",
		"ar": "يحرق",
		"pos": "فعل",
		"ex_en": "Be careful not to burn your hand.",
		"ex_ar": "احترس ألا تحرق يدك.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-37",
		"unit": "A2U7",
		"en": "spill",
		"ar": "يسكب",
		"pos": "فعل",
		"ex_en": "I spilled water on the floor.",
		"ex_ar": "سكبت ماءً على الأرض.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-38",
		"unit": "A2U7",
		"en": "catch",
		"ar": "يلحق بـ",
		"pos": "فعل",
		"ex_en": "I did not catch the bus this morning.",
		"ex_ar": "لم ألحق بالأتوبيس هذا الصباح.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-39",
		"unit": "A2U7",
		"en": "lock",
		"ar": "يقفل",
		"pos": "فعل",
		"ex_en": "I locked the door.",
		"ex_ar": "أقفلت الباب.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-40",
		"unit": "A2U7",
		"en": "storm",
		"ar": "عاصفة",
		"pos": "اسم",
		"ex_en": "The storm woke me up.",
		"ex_ar": "أيقظتني العاصفة.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-41",
		"unit": "A2U7",
		"en": "wind",
		"ar": "ريح",
		"pos": "اسم",
		"ex_en": "The wind was very strong.",
		"ex_ar": "كانت الريح قوية جدًا.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-42",
		"unit": "A2U7",
		"en": "umbrella",
		"ar": "مظلة",
		"pos": "اسم",
		"ex_en": "My umbrella is broken.",
		"ex_ar": "مظلتي مكسورة.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-43",
		"unit": "A2U7",
		"en": "neighbour",
		"ar": "جار",
		"pos": "اسم",
		"ex_en": "My neighbour called me.",
		"ex_ar": "اتصل بي جاري.",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	},
	{
		"id": "A2U7-44",
		"unit": "A2U7",
		"en": "accident",
		"ar": "حادث",
		"pos": "اسم",
		"ex_en": "Was it an accident?",
		"ex_ar": "هل كان حادثًا؟",
		"text": "D64",
		"group": "الليل والنوم",
		"src": "added",
		"section": "A2U7S2"
	}
];
var A2U7_PATTERNS = [
	{
		"id": "A2U7-P1",
		"unit": "A2U7",
		"en": "What happened?",
		"ar": "ماذا حدث؟",
		"when_ar": "تسأل عن شيء وقع",
		"src": "added"
	},
	{
		"id": "A2U7-P2",
		"unit": "A2U7",
		"en": "I was cooking when the phone rang.",
		"ar": "كنت أطبخ حين رنّ الهاتف.",
		"when_ar": "تحكي ما كنت تفعله",
		"src": "added"
	},
	{
		"id": "A2U7-P3",
		"unit": "A2U7",
		"en": "What were you doing?",
		"ar": "ماذا كنت تفعل؟",
		"when_ar": "تسأل عن حدث ماضٍ",
		"src": "added"
	},
	{
		"id": "A2U7-P4",
		"unit": "A2U7",
		"en": "I was almost asleep.",
		"ar": "كنت على وشك النوم.",
		"when_ar": "تصف حالتك",
		"src": "added"
	},
	{
		"id": "A2U7-P5",
		"unit": "A2U7",
		"en": "While I was cooking, the phone rang.",
		"ar": "بينما كنت أطبخ، رنّ الهاتف.",
		"when_ar": "تربط حدثين",
		"src": "added"
	},
	{
		"id": "A2U7-P6",
		"unit": "A2U7",
		"en": "There was a leak under the tap.",
		"ar": "كان هناك تسريب تحت الصنبور.",
		"when_ar": "تشرح عطلًا",
		"src": "added"
	},
	{
		"id": "A2U7-P7",
		"unit": "A2U7",
		"en": "The electricity was cut.",
		"ar": "انقطع التيار.",
		"when_ar": "تصف انقطاعًا",
		"src": "added"
	},
	{
		"id": "A2U7-P8",
		"unit": "A2U7",
		"en": "I called a repair man.",
		"ar": "اتصلت برجل إصلاح.",
		"when_ar": "تقول ماذا فعلت",
		"src": "added"
	},
	{
		"id": "A2U7-P9",
		"unit": "A2U7",
		"en": "I nearly fell on the wet floor.",
		"ar": "كدت أسقط على الأرض المبللة.",
		"when_ar": "تحكي ما كاد يحدث",
		"src": "added"
	},
	{
		"id": "A2U7-P10",
		"unit": "A2U7",
		"en": "I was awake until two.",
		"ar": "بقيت مستيقظًا حتى الثانية.",
		"when_ar": "تصف ليلة صعبة",
		"src": "added"
	}
];
var A2U7_UNIT = {
	"id": "A2U7",
	"level": "A2",
	"title_ar": "الأمس",
	"title_en": "Yesterday",
	"goal_ar": "تحكي ما كنت تفعله حين حدث شيء، وتشرح عطلًا في البيت بلغة واضحة.",
	"book_ref": "",
	"vocab_ids": A2U7.map((w) => w.id),
	"sections": [{
		"id": "A2U7S1",
		"title_ar": "ماذا كنت تفعل",
		"vocab_ids": A2U7.slice(0, 16).map((w) => w.id)
	}, {
		"id": "A2U7S2",
		"title_ar": "الليل والعطل",
		"vocab_ids": A2U7.slice(16).map((w) => w.id)
	}]
};
// src/data/a2u8.ts
var A2U8 = [
	{
		"id": "A2U8-1",
		"unit": "A2U8",
		"en": "arrange",
		"ar": "يرتّب موعدًا",
		"pos": "فعل",
		"ex_en": "I would like to arrange an appointment.",
		"ex_ar": "أريد أن أرتّب موعدًا.",
		"text": "D66",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-2",
		"unit": "A2U8",
		"en": "plan",
		"ar": "يخطّط",
		"pos": "فعل",
		"ex_en": "I need to plan my week.",
		"ex_ar": "أحتاج أن أخطّط لأسبوعي.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-3",
		"unit": "A2U8",
		"en": "decide",
		"ar": "يقرّر",
		"pos": "فعل",
		"ex_en": "I have to decide which one to attend.",
		"ex_ar": "عليّ أن أقرّر أيّهما أحضر.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-4",
		"unit": "A2U8",
		"en": "spare",
		"ar": "يتيح وقتًا",
		"pos": "فعل",
		"ex_en": "Can you spare an hour on Thursday?",
		"ex_ar": "هل يمكنك أن تتيح ساعة يوم الخميس؟",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-5",
		"unit": "A2U8",
		"en": "weekday",
		"ar": "يوم عمل",
		"pos": "اسم",
		"ex_en": "Tuesday is a weekday, so I am at work.",
		"ex_ar": "الثلاثاء يوم عمل، فأنا في العمل.",
		"text": "D66",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-6",
		"unit": "A2U8",
		"en": "fortnight",
		"ar": "أسبوعان",
		"pos": "اسم",
		"ex_en": "The wedding is a fortnight from now.",
		"ex_ar": "الزفاف بعد أسبوعين من الآن.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-7",
		"unit": "A2U8",
		"en": "diary",
		"ar": "مفكّرة المواعيد",
		"pos": "اسم",
		"ex_en": "Shall I write it in the diary?",
		"ex_ar": "هل أكتبه في مفكّرة المواعيد؟",
		"text": "D66",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-8",
		"unit": "A2U8",
		"en": "calendar",
		"ar": "تقويم",
		"pos": "اسم",
		"ex_en": "I have the calendar open.",
		"ex_ar": "التقويم مفتوح أمامي.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-9",
		"unit": "A2U8",
		"en": "schedule",
		"ar": "جدول أعمال",
		"pos": "اسم",
		"ex_en": "I will make a schedule for you.",
		"ex_ar": "سأضع لك جدول أعمال.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-10",
		"unit": "A2U8",
		"en": "slot",
		"ar": "موعد متاح",
		"pos": "اسم",
		"ex_en": "Is there a slot after six?",
		"ex_ar": "هل هناك موعد متاح بعد السادسة؟",
		"text": "D66",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-11",
		"unit": "A2U8",
		"en": "advance",
		"ar": "مسبقًا",
		"pos": "اسم",
		"ex_en": "Do you want to pay in advance?",
		"ex_ar": "هل تريد الدفع مسبقًا؟",
		"text": "D66",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-12",
		"unit": "A2U8",
		"en": "noon",
		"ar": "الظهر",
		"pos": "اسم",
		"ex_en": "Thursday at noon is free.",
		"ex_ar": "الخميس عند الظهر متاح.",
		"text": "D67",
		"group": "الخطة والموعد",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-13",
		"unit": "A2U8",
		"en": "postpone",
		"ar": "يؤجّل",
		"pos": "فعل",
		"ex_en": "Can you postpone the haircut to Friday?",
		"ex_ar": "هل يمكنك تأجيل الحلاقة إلى الجمعة؟",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-14",
		"unit": "A2U8",
		"en": "reschedule",
		"ar": "يعيد تحديد الموعد",
		"pos": "فعل",
		"ex_en": "I need to reschedule the interview.",
		"ex_ar": "أحتاج أن أعيد تحديد موعد المقابلة.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-15",
		"unit": "A2U8",
		"en": "delay",
		"ar": "تأخير",
		"pos": "اسم",
		"ex_en": "There is a delay on the train.",
		"ex_ar": "هناك تأخير في القطار.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-16",
		"unit": "A2U8",
		"en": "refuse",
		"ar": "يرفض",
		"pos": "فعل",
		"ex_en": "I will refuse the concert ticket.",
		"ex_ar": "سأرفض تذكرة الحفل.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-17",
		"unit": "A2U8",
		"en": "accept",
		"ar": "يقبل",
		"pos": "فعل",
		"ex_en": "I will accept the wedding invitation.",
		"ex_ar": "سأقبل دعوة الزفاف.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-18",
		"unit": "A2U8",
		"en": "remind",
		"ar": "يُذكّر",
		"pos": "فعل",
		"ex_en": "Please remind me on Wednesday.",
		"ex_ar": "من فضلك ذكّرني يوم الأربعاء.",
		"text": "D66",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-19",
		"unit": "A2U8",
		"en": "forget",
		"ar": "ينسى",
		"pos": "فعل",
		"ex_en": "I always forget the date.",
		"ex_ar": "أنسى التاريخ دائمًا.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-20",
		"unit": "A2U8",
		"en": "reply",
		"ar": "يردّ",
		"pos": "فعل",
		"ex_en": "I will reply to your message today.",
		"ex_ar": "سأردّ على رسالتك اليوم.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-21",
		"unit": "A2U8",
		"en": "voicemail",
		"ar": "رسالة صوتية",
		"pos": "اسم",
		"ex_en": "I will leave a voicemail.",
		"ex_ar": "سأترك رسالة صوتية.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-22",
		"unit": "A2U8",
		"en": "clash",
		"ar": "يتعارض",
		"pos": "فعل",
		"ex_en": "The two appointments clash.",
		"ex_ar": "الموعدان يتعارضان.",
		"text": "D67",
		"group": "التغيير والإلغاء",
		"src": "added",
		"section": "A2U8S1"
	},
	{
		"id": "A2U8-23",
		"unit": "A2U8",
		"en": "invite",
		"ar": "يدعو",
		"pos": "فعل",
		"ex_en": "I will invite a friend instead.",
		"ex_ar": "سأدعو صديقًا بدلًا من ذلك.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-24",
		"unit": "A2U8",
		"en": "wedding",
		"ar": "زفاف",
		"pos": "اسم",
		"ex_en": "My sister's wedding is on Saturday.",
		"ex_ar": "زفاف أختي يوم السبت.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-25",
		"unit": "A2U8",
		"en": "anniversary",
		"ar": "ذكرى سنوية",
		"pos": "اسم",
		"ex_en": "The anniversary is on Sunday.",
		"ex_ar": "الذكرى السنوية يوم الأحد.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-26",
		"unit": "A2U8",
		"en": "ceremony",
		"ar": "مراسم",
		"pos": "اسم",
		"ex_en": "The ceremony starts at five.",
		"ex_ar": "المراسم تبدأ في الخامسة.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-27",
		"unit": "A2U8",
		"en": "concert",
		"ar": "حفل موسيقي",
		"pos": "اسم",
		"ex_en": "The concert is the same day.",
		"ex_ar": "الحفل الموسيقي في اليوم نفسه.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-28",
		"unit": "A2U8",
		"en": "theatre",
		"ar": "مسرح",
		"pos": "اسم",
		"ex_en": "We are going to the theatre on Wednesday.",
		"ex_ar": "سنذهب إلى المسرح يوم الأربعاء.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-29",
		"unit": "A2U8",
		"en": "match",
		"ar": "مباراة",
		"pos": "اسم",
		"ex_en": "The match is on Thursday.",
		"ex_ar": "المباراة يوم الخميس.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-30",
		"unit": "A2U8",
		"en": "gallery",
		"ar": "صالة عرض",
		"pos": "اسم",
		"ex_en": "The gallery is open on Friday.",
		"ex_ar": "صالة العرض مفتوحة يوم الجمعة.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-31",
		"unit": "A2U8",
		"en": "venue",
		"ar": "مكان إقامة المناسبة",
		"pos": "اسم",
		"ex_en": "The venue is far from here.",
		"ex_ar": "مكان المناسبة بعيد من هنا.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-32",
		"unit": "A2U8",
		"en": "attend",
		"ar": "يحضر",
		"pos": "فعل",
		"ex_en": "Which one will you attend?",
		"ex_ar": "أيّهما ستحضر؟",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-33",
		"unit": "A2U8",
		"en": "host",
		"ar": "يستضيف",
		"pos": "فعل",
		"ex_en": "My aunt will host the lunch.",
		"ex_ar": "خالتي ستستضيف الغداء.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-34",
		"unit": "A2U8",
		"en": "abroad",
		"ar": "في الخارج",
		"pos": "ظرف",
		"ex_en": "The flight abroad is at four.",
		"ex_ar": "الرحلة إلى الخارج في الرابعة.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-35",
		"unit": "A2U8",
		"en": "flight",
		"ar": "رحلة جوية",
		"pos": "اسم",
		"ex_en": "My flight is on Monday.",
		"ex_ar": "رحلتي الجوية يوم الاثنين.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-36",
		"unit": "A2U8",
		"en": "booking",
		"ar": "حجز",
		"pos": "اسم",
		"ex_en": "I will check every booking.",
		"ex_ar": "سأراجع كل حجز.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-37",
		"unit": "A2U8",
		"en": "row",
		"ar": "صفّ",
		"pos": "اسم",
		"ex_en": "I want a seat in the front row.",
		"ex_ar": "أريد مقعدًا في الصف الأول.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-38",
		"unit": "A2U8",
		"en": "sharp",
		"ar": "بالضبط",
		"pos": "ظرف",
		"ex_en": "The interview is at nine sharp.",
		"ex_ar": "المقابلة في التاسعة بالضبط.",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-39",
		"unit": "A2U8",
		"en": "hold",
		"ar": "يحتفظ بالحجز",
		"pos": "فعل",
		"ex_en": "Could you hold a seat for me?",
		"ex_ar": "هل يمكنك أن تحتفظ لي بمقعد؟",
		"text": "D67",
		"group": "المناسبات والزيارات",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-40",
		"unit": "A2U8",
		"en": "dentist",
		"ar": "طبيب أسنان",
		"pos": "اسم",
		"ex_en": "I have an appointment with the dentist.",
		"ex_ar": "لديّ موعد مع طبيب الأسنان.",
		"text": "D66",
		"group": "المواعيد الشخصية",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-41",
		"unit": "A2U8",
		"en": "haircut",
		"ar": "حلاقة",
		"pos": "اسم",
		"ex_en": "I need a haircut before the wedding.",
		"ex_ar": "أحتاج حلاقة قبل الزفاف.",
		"text": "D67",
		"group": "المواعيد الشخصية",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-42",
		"unit": "A2U8",
		"en": "interview",
		"ar": "مقابلة",
		"pos": "اسم",
		"ex_en": "My interview is on Monday.",
		"ex_ar": "مقابلتي يوم الاثنين.",
		"text": "D67",
		"group": "المواعيد الشخصية",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-43",
		"unit": "A2U8",
		"en": "gym",
		"ar": "صالة رياضة",
		"pos": "اسم",
		"ex_en": "The gym class is weekly.",
		"ex_ar": "دَرْس الصالة الرياضية أسبوعي.",
		"text": "D67",
		"group": "المواعيد الشخصية",
		"src": "added",
		"section": "A2U8S2"
	},
	{
		"id": "A2U8-44",
		"unit": "A2U8",
		"en": "weekly",
		"ar": "أسبوعي",
		"pos": "صفة",
		"ex_en": "I have a weekly class.",
		"ex_ar": "لديّ دَرْس أسبوعي.",
		"text": "D67",
		"group": "المواعيد الشخصية",
		"src": "added",
		"section": "A2U8S2"
	}
];
var A2U8_PATTERNS = [
	{
		"id": "A2U8-P1",
		"unit": "A2U8",
		"en": "I would like to arrange an appointment.",
		"ar": "أريد أن أرتّب موعدًا.",
		"when_ar": "تحجز موعدًا بالهاتف",
		"src": "added"
	},
	{
		"id": "A2U8-P2",
		"unit": "A2U8",
		"en": "Are you free on Tuesday?",
		"ar": "هل أنت متفرّغ الثلاثاء؟",
		"when_ar": "تسأل عن يوم يناسب شخصًا",
		"src": "added"
	},
	{
		"id": "A2U8-P3",
		"unit": "A2U8",
		"en": "Can you spare an hour on Thursday?",
		"ar": "هل يمكنك أن تتيح ساعة الخميس؟",
		"when_ar": "تطلب وقتًا محددًا",
		"src": "added"
	},
	{
		"id": "A2U8-P4",
		"unit": "A2U8",
		"en": "Thursday at noon is free.",
		"ar": "الخميس عند الظهر متاح.",
		"when_ar": "تعرض موعدًا متاحًا",
		"src": "added"
	},
	{
		"id": "A2U8-P5",
		"unit": "A2U8",
		"en": "Please remind me the day before.",
		"ar": "من فضلك ذكّرني قبل الموعد بيوم.",
		"when_ar": "تطلب تذكيرًا",
		"src": "added"
	},
	{
		"id": "A2U8-P6",
		"unit": "A2U8",
		"en": "Can you postpone it to Friday?",
		"ar": "هل يمكنك تأجيله إلى الجمعة؟",
		"when_ar": "تؤجّل موعدًا",
		"src": "added"
	},
	{
		"id": "A2U8-P7",
		"unit": "A2U8",
		"en": "I need to reschedule the interview.",
		"ar": "أحتاج أن أعيد تحديد موعد المقابلة.",
		"when_ar": "تغيّر موعدًا قائمًا",
		"src": "added"
	},
	{
		"id": "A2U8-P8",
		"unit": "A2U8",
		"en": "The two appointments clash.",
		"ar": "الموعدان يتعارضان.",
		"when_ar": "تشرح تعارضًا في الجدول",
		"src": "added"
	},
	{
		"id": "A2U8-P9",
		"unit": "A2U8",
		"en": "My sister's wedding is on Saturday.",
		"ar": "زفاف أختي يوم السبت.",
		"when_ar": "تخبر بموعد مناسبة",
		"src": "added"
	},
	{
		"id": "A2U8-P10",
		"unit": "A2U8",
		"en": "I am meeting the dentist at six.",
		"ar": "أقابل طبيب الأسنان في السادسة.",
		"when_ar": "تخبر بموعد متفق عليه",
		"src": "added"
	}
];
var A2U8_UNIT = {
	"id": "A2U8",
	"level": "A2",
	"title_ar": "الأسبوع القادم",
	"title_en": "Next week",
	"goal_ar": "ترتّب موعدًا، وتغيّر موعدًا، وتحكي أسبوعك القادم بلغة واضحة.",
	"book_ref": "",
	"vocab_ids": A2U8.map((w) => w.id),
	"sections": [{
		"id": "A2U8S1",
		"title_ar": "الخطة والموعد",
		"vocab_ids": A2U8.slice(0, 22).map((w) => w.id)
	}, {
		"id": "A2U8S2",
		"title_ar": "المناسبات والزيارات",
		"vocab_ids": A2U8.slice(22).map((w) => w.id)
	}]
};
// src/data/a2u3grammar.ts
var A2U3_GRAMMAR = [{
	"id": "A2G5",
	"order": 66,
	"level": "A2",
	"block": "A",
	"family": "",
	"unit": "A2U3",
	"title_ar": "should: النصيحة",
	"title_en": "should: advice",
	"rule_ar": "should تأتي مع كل الضمائر بلا تغيير، وبعدها الفعل في المصدر بلا to. للإيجاب: You should rest. وللنفي: You shouldn't work. وللسؤال: Should I take it? ولا نضيف s مع he أو she.",
	"forms": [
		{
			"label": "إيجاب",
			"example": "You should rest."
		},
		{
			"label": "نفي",
			"example": "You shouldn't work."
		},
		{
			"label": "سؤال",
			"example": "Should I take it?"
		}
	],
	"common_mistake_ar": "بعد should يأتي المصدر بلا to.\nالخطأ|You should to rest.\nالصواب|You should rest.",
	"example": "You should rest, and you shouldn't carry heavy bags. Should I take the tablets?",
	"examples": [
		"You should rest.",
		"You shouldn't work.",
		"Should I take it?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "You ___ rest for two days.",
			"options": [
				"should",
				"should to",
				"are should",
				"shoulds"
			],
			"answer": 0,
			"why": "should ثم المصدر بلا to."
		},
		{
			"kind": "choice",
			"q": "You ___ work today. You are ill.",
			"options": [
				"shouldn't",
				"don't should",
				"not should",
				"shouldn't to"
			],
			"answer": 0,
			"why": "النفي بـ shouldn't ثم المصدر."
		},
		{
			"kind": "fix",
			"wrong": "You should to drink water.",
			"accept": ["You should drink water."],
			"why": "بعد should المصدر بلا to."
		},
		{
			"kind": "order",
			"tokens": [
				"rest",
				"You",
				"should",
				"today"
			],
			"answer": "You should rest today.",
			"why": "should بعد الفاعل ثم المصدر."
		},
		{
			"kind": "choice",
			"q": "___ I take this medicine after food?",
			"options": [
				"Should",
				"Do should",
				"Am",
				"Have"
			],
			"answer": 0,
			"why": "السؤال يبدأ بـ Should."
		},
		{
			"kind": "say",
			"prompt_ar": "تنصح صديقك بأن ينام مبكرًا.",
			"accept": ["You should sleep early.", "You should go to bed early."],
			"why": "You should sleep early."
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G6",
	"order": 67,
	"level": "A2",
	"block": "A",
	"family": "",
	"unit": "A2U3",
	"title_ar": "to و because و so: الغرض والسبب والنتيجة",
	"title_en": "to, because and so",
	"rule_ar": "to تأتي قبل الفعل لتقول الغرض: I came to see the doctor. و because تشرح السبب وتأتي بعدها جملة كاملة: I am here because I have a pain. و so تقول النتيجة وتأتي بعدها جملة كاملة: I was tired, so I went home.",
	"forms": [
		{
			"label": "الغرض",
			"example": "I came to see the doctor."
		},
		{
			"label": "السبب",
			"example": "I am here because I have a pain."
		},
		{
			"label": "النتيجة",
			"example": "I was tired, so I went home."
		}
	],
	"common_mistake_ar": "بعد to يأتي فعل بلا فاعل.\nالخطأ|I came to I see the doctor.\nالصواب|I came to see the doctor.",
	"example": "I came to see the doctor because my back hurts, so I took the morning off.",
	"examples": [
		"I came to see the doctor.",
		"I am here because I have a pain.",
		"I was tired, so I went home."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I came ___ see the doctor.",
			"options": [
				"to",
				"for",
				"because",
				"so"
			],
			"answer": 0,
			"why": "to قبل الفعل للغرض."
		},
		{
			"kind": "choice",
			"q": "I am here ___ my back hurts.",
			"options": [
				"because",
				"to",
				"so",
				"for"
			],
			"answer": 0,
			"why": "because ثم جملة كاملة."
		},
		{
			"kind": "choice",
			"q": "I was tired, ___ I went home.",
			"options": [
				"so",
				"because",
				"to",
				"for"
			],
			"answer": 0,
			"why": "so تقول النتيجة."
		},
		{
			"kind": "fix",
			"wrong": "I came to I see the doctor.",
			"accept": ["I came to see the doctor."],
			"why": "بعد to فعل بلا فاعل."
		},
		{
			"kind": "order",
			"tokens": [
				"to",
				"came",
				"I",
				"you",
				"see"
			],
			"answer": "I came to see you.",
			"why": "to ثم الفعل."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول لماذا جئت إلى العيادة.",
			"accept": ["I came to see the doctor.", "I am here to see the doctor."],
			"why": "I came to see the doctor."
		}
	],
	"quiz_ids": []
}];
var A2U3_DIALOGUES = [
	{
		"id": "D51",
		"title_ar": "في العيادة: الموعد",
		"title_en": "At the clinic: the appointment",
		"scene_ar": "في العيادة. تريد أن يفحصك الطبيب، وموظف الاستقبال يسألك.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. Do you have an appointment?",
				"ar": "صباح الخير. هل لديك موعد؟"
			},
			{
				"who": "A",
				"en": "Yes, at ten.",
				"ar": "نعم، في العاشرة."
			},
			{
				"who": "B",
				"en": "Please wait in reception. The nurse will call you.",
				"ar": "انتظر في الاستقبال من فضلك. الممرض سيناديك."
			},
			{
				"who": "A",
				"en": "Thank you. I have a headache and a sore throat.",
				"ar": "شكرًا. عندي صداع والتهاب في الحلق."
			},
			{
				"who": "B",
				"en": "Do you have a fever?",
				"ar": "هل عندك حُمّى؟"
			},
			{
				"who": "A",
				"en": "Yes. And my stomach hurts.",
				"ar": "نعم. ومعدتي تؤلمني."
			},
			{
				"who": "B",
				"en": "Please fill in this form. What are your symptoms?",
				"ar": "املأ هذه الاستمارة من فضلك. ما أعراضك؟"
			},
			{
				"who": "A",
				"en": "My back hurts and I have a cough. Do you have my insurance?",
				"ar": "ظهري يؤلمني وعندي سعال. هل لديك تأميني؟"
			},
			{
				"who": "B",
				"en": "Yes. One patient is before you.",
				"ar": "نعم. هناك مريض واحد قبلك."
			},
			{
				"who": "B",
				"en": "The doctor will examine you now. Please lie down and breathe slowly.",
				"ar": "الطبيب سيفحصك الآن. استلق وتنفس ببطء من فضلك."
			},
			{
				"who": "A",
				"en": "Thank you. I have a pain in my chest too.",
				"ar": "شكرًا. عندي ألم في صدري أيضًا."
			}
		]
	},
	{
		"id": "D52",
		"title_ar": "نفس الحوار، بسرعة طبيعية",
		"title_en": "The same exchange, at natural speed",
		"scene_ar": "نفس العيادة ونفس الحوار، لكن بسرعة الكلام العادية.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. Do you have an appointment?",
				"ar": "صباح الخير. هل لديك موعد؟"
			},
			{
				"who": "A",
				"en": "Yes, at ten. I called the clinic yesterday.",
				"ar": "نعم، في العاشرة. اتصلت بالعيادة أمس."
			},
			{
				"who": "B",
				"en": "Please wait in reception. The nurse needs your form and your insurance, and she will call you after the patient before you.",
				"ar": "انتظر في الاستقبال من فضلك. الممرض يحتاج استمارتك وتأمينك، وسيناديك بعد المريض الذي قبلك."
			},
			{
				"who": "A",
				"en": "Here is the form. I have a headache, a sore throat and a bad cough.",
				"ar": "هذه الاستمارة. عندي صداع والتهاب في الحلق وسعال شديد."
			},
			{
				"who": "B",
				"en": "Do you have a fever? What are your symptoms?",
				"ar": "هل عندك حُمّى؟ ما أعراضك؟"
			},
			{
				"who": "A",
				"en": "My stomach hurts, my back hurts, and I have a pain in my chest.",
				"ar": "معدتي تؤلمني، وظهري يؤلمني، وعندي ألم في صدري."
			},
			{
				"who": "B",
				"en": "The doctor will examine you now. Please lie down and breathe slowly.",
				"ar": "الطبيب سيفحصك الآن. استلق وتنفس ببطء من فضلك."
			},
			{
				"who": "B",
				"en": "Your temperature is high, but your blood pressure is fine.",
				"ar": "درجة حرارتك مرتفعة، لكن ضغط دمك جيد."
			},
			{
				"who": "A",
				"en": "Is it serious? I have to work this week.",
				"ar": "هل الأمر خطير؟ يجب أن أعمل هذا الأسبوع."
			},
			{
				"who": "B",
				"en": "You should rest for two days, drink a lot of water and sleep early.",
				"ar": "يجب أن ترتاح يومين، وتشرب كثيرًا من الماء، وتنام مبكرًا."
			},
			{
				"who": "A",
				"en": "Do I need medicine? I have an allergy to aspirin.",
				"ar": "هل أحتاج دواء؟ لدي حساسية من الأسبرين."
			},
			{
				"who": "B",
				"en": "I will write you a prescription. Take one tablet twice a day, and the dose is on the box.",
				"ar": "سأكتب لك وصفة. خذ حبة مرتين في اليوم، والجرعة مكتوبة على العلبة."
			},
			{
				"who": "A",
				"en": "Where is the pharmacy?",
				"ar": "أين الصيدلية؟"
			},
			{
				"who": "B",
				"en": "Next to the clinic. Avoid sugar and heavy bags, and light exercise is healthy. Come back in a week if it gets worse.",
				"ar": "بجانب العيادة. تجنب السكر والحقائب الثقيلة، والرياضة الخفيفة صحية. عُد بعد أسبوع إذا ساءت الحالة."
			},
			{
				"who": "A",
				"en": "Thank you for your advice. I hope I feel better soon.",
				"ar": "شكرًا على نصيحتك. أرجو أن أشعر بتحسن قريبًا."
			}
		]
	},
	{
		"id": "D53",
		"title_ar": "بعد أسبوع: التحسن",
		"title_en": "A week later: getting better",
		"scene_ar": "بعد أسبوع. تعود إلى العيادة لتقول إنك تحسنت، والطبيب يراجع ما فعلته.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good morning. I have an appointment at nine.",
				"ar": "صباح الخير. لدي موعد في التاسعة."
			},
			{
				"who": "B",
				"en": "Come in. How do you feel today?",
				"ar": "تفضل. كيف تشعر اليوم؟"
			},
			{
				"who": "A",
				"en": "Much better, thank you. The medicine helped.",
				"ar": "أفضل بكثير، شكرًا. الدواء ساعدني."
			},
			{
				"who": "B",
				"en": "Are you taking the tablets twice a day?",
				"ar": "هل تأخذ الحبوب مرتين في اليوم؟"
			},
			{
				"who": "A",
				"en": "Yes. I got them from the pharmacy, and the dose is the same.",
				"ar": "نعم. أخذتها من الصيدلية، والجرعة نفسها."
			},
			{
				"who": "B",
				"en": "Good. Is your blood pressure still high?",
				"ar": "جيد. هل ضغط دمك ما زال مرتفعًا؟"
			},
			{
				"who": "A",
				"en": "No, it is normal. My temperature is normal too.",
				"ar": "لا، إنه طبيعي. ودرجة حرارتي طبيعية أيضًا."
			},
			{
				"who": "B",
				"en": "Keep the rest for one more week, and sleep eight hours.",
				"ar": "استمر في الراحة أسبوعًا آخر، ونم ثماني ساعات."
			},
			{
				"who": "A",
				"en": "I do. I drink water all day, and I finished the prescription.",
				"ar": "أفعل. أشرب الماء طوال اليوم، وأنهيت الوصفة."
			},
			{
				"who": "B",
				"en": "That is healthy. Avoid sugar and heavy bags, and do light exercise every day.",
				"ar": "هذا صحي. تجنب السكر والحقائب الثقيلة، ومارس رياضة خفيفة كل يوم."
			},
			{
				"who": "A",
				"en": "Thank you for your advice. I have no allergy to the tablets.",
				"ar": "شكرًا على نصيحتك. ليس لدي حساسية من الحبوب."
			},
			{
				"who": "B",
				"en": "Good. Come back to the clinic only if it gets worse.",
				"ar": "جيد. عُد إلى العيادة فقط إذا ساءت الحالة."
			}
		]
	}
];
// src/data/a2u4grammar.ts
var A2U4_GRAMMAR = [{
	"id": "A2G7",
	"order": 68,
	"level": "A2",
	"block": "A",
	"family": "",
	"unit": "A2U4",
	"title_ar": "المضارع المستمر: ما يحدث الآن",
	"title_en": "Present continuous: happening now",
	"rule_ar": "المضارع المستمر يُبنى من am أو is أو are ثم الفعل مع ing، ويصف ما يحدث الآن أو ترتيبًا مؤقتًا: I am staying in this hotel for two nights. والنفي: I am not staying tonight. والسؤال: Are you staying tonight?",
	"forms": [
		{
			"label": "إيجاب",
			"example": "I am staying for two nights."
		},
		{
			"label": "نفي",
			"example": "I am not staying tonight."
		},
		{
			"label": "سؤال",
			"example": "Are you staying tonight?"
		}
	],
	"common_mistake_ar": "بعد am أو is أو are يأتي الفعل مع ing.\nالخطأ|I am stay in room twelve.\nالصواب|I am staying in room twelve.",
	"example": "I am staying in this hotel for two nights, and my friend is waiting in the room.",
	"examples": [
		"I am staying for two nights.",
		"I am not staying tonight.",
		"Are you staying tonight?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ staying in room twelve.",
			"options": [
				"am",
				"is",
				"are",
				"be"
			],
			"answer": 0,
			"why": "مع I نستخدم am."
		},
		{
			"kind": "choice",
			"q": "He ___ waiting in the room.",
			"options": [
				"is",
				"am",
				"are",
				"be"
			],
			"answer": 0,
			"why": "مع he نستخدم is."
		},
		{
			"kind": "fix",
			"wrong": "I am stay for two nights.",
			"accept": ["I am staying for two nights."],
			"why": "بعد am يأتي الفعل مع ing."
		},
		{
			"kind": "order",
			"tokens": [
				"staying",
				"I",
				"am",
				"tonight"
			],
			"answer": "I am staying tonight.",
			"why": "am ثم الفعل مع ing."
		},
		{
			"kind": "choice",
			"q": "___ you staying for two nights?",
			"options": [
				"Are",
				"Do",
				"Is",
				"Am"
			],
			"answer": 0,
			"why": "السؤال يبدأ بـ Are مع you."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك تقيم في الفندق لليلتين.",
			"accept": ["I am staying for two nights.", "I'm staying for two nights."],
			"why": "I am staying for two nights."
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G8",
	"order": 69,
	"level": "A2",
	"block": "A",
	"family": "",
	"unit": "A2U4",
	"title_ar": "there is و there are",
	"title_en": "there is and there are",
	"rule_ar": "there is مع المفرد وغير المعدود: There is a towel. There is a lot of luggage. و there are مع الجمع: There are two towels. والنفي: There isn't و There aren't. والسؤال: Is there...? و Are there...?",
	"forms": [
		{
			"label": "مفرد",
			"example": "There is a towel in the room."
		},
		{
			"label": "جمع",
			"example": "There are two towels in the room."
		},
		{
			"label": "سؤال",
			"example": "Is there a garage?"
		}
	],
	"common_mistake_ar": "مع الجمع نستخدم there are.\nالخطأ|There is two towels in the room.\nالصواب|There are two towels in the room.",
	"example": "There is a lot of luggage in the car, and there are two towels in the room.",
	"examples": [
		"There is a towel in the room.",
		"There are two towels in the room.",
		"Is there a garage?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "___ a garage under the hotel.",
			"options": [
				"There is",
				"There are",
				"It is",
				"They are"
			],
			"answer": 0,
			"why": "المفرد: There is."
		},
		{
			"kind": "choice",
			"q": "___ two towels in the bathroom.",
			"options": [
				"There are",
				"There is",
				"It is",
				"There be"
			],
			"answer": 0,
			"why": "الجمع: There are."
		},
		{
			"kind": "fix",
			"wrong": "There is two towels in the room.",
			"accept": ["There are two towels in the room."],
			"why": "مع الجمع there are."
		},
		{
			"kind": "order",
			"tokens": [
				"a",
				"is",
				"There",
				"garage"
			],
			"answer": "There is a garage.",
			"why": "There is ثم المفرد."
		},
		{
			"kind": "choice",
			"q": "___ a lot of luggage in the car?",
			"options": [
				"Is there",
				"Are there",
				"There is",
				"Has there"
			],
			"answer": 0,
			"why": "luggage غير معدود: Is there."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إن في الغرفة منشفتين.",
			"accept": ["There are two towels in the room."],
			"why": "There are two towels in the room."
		}
	],
	"quiz_ids": []
}];
var A2U4_DIALOGUES = [
	{
		"id": "D54",
		"title_ar": "عند الاستقبال: الحجز",
		"title_en": "At the desk: the booking",
		"scene_ar": "في الفندق عند مكتب الاستقبال. تصل مساءً وتريد غرفة.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. I am the receptionist. Do you have a reservation?",
				"ar": "صباح الخير. أنا موظف الاستقبال. هل لديك حجز؟"
			},
			{
				"who": "A",
				"en": "Yes. Here is my passport.",
				"ar": "نعم. هذا جواز سفري."
			},
			{
				"who": "B",
				"en": "Thank you. A single room or a double?",
				"ar": "شكرًا. غرفة مفردة أم مزدوجة؟"
			},
			{
				"who": "A",
				"en": "A double, please. Is one available tonight?",
				"ar": "مزدوجة من فضلك. هل توجد واحدة متاحة الليلة؟"
			},
			{
				"who": "B",
				"en": "Yes, one room is free. The hotel is not full.",
				"ar": "نعم، غرفة واحدة متاحة. الفندق ليس ممتلئًا."
			},
			{
				"who": "A",
				"en": "Good. I am the guest with the small suitcase.",
				"ar": "جيد. أنا الضيف صاحب حقيبة السفر الصغيرة."
			},
			{
				"who": "B",
				"en": "I can confirm it now. Please check in here.",
				"ar": "أستطيع تأكيده الآن. سجّل الوصول هنا من فضلك."
			},
			{
				"who": "A",
				"en": "Thank you. Where is the lift? I have a lot of luggage.",
				"ar": "شكرًا. أين المصعد؟ لدي أمتعة كثيرة."
			},
			{
				"who": "B",
				"en": "Behind you, next to the stairs.",
				"ar": "خلفك، بجانب السلالم."
			},
			{
				"who": "A",
				"en": "Good. Are there towels and soap in the room?",
				"ar": "جيد. هل توجد مناشف وصابون في الغرفة؟"
			},
			{
				"who": "B",
				"en": "Yes, and a pillow, a blanket and a clean sheet. Your safe is in the cupboard.",
				"ar": "نعم، ووسادة وبطانية وملاءة نظيفة. خزنتك في الخزانة."
			}
		]
	},
	{
		"id": "D55",
		"title_ar": "نفس الحوار، بسرعة طبيعية",
		"title_en": "The same exchange, at natural speed",
		"scene_ar": "نفس الفندق ونفس الحوار، لكن بسرعة الكلام العادية.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good morning. I am the receptionist. Do you have a reservation?",
				"ar": "صباح الخير. أنا موظف الاستقبال. هل لديك حجز؟"
			},
			{
				"who": "A",
				"en": "Yes, for two nights. Here is my passport.",
				"ar": "نعم، لليلتين. هذا جواز سفري."
			},
			{
				"who": "B",
				"en": "Thank you. A single room or a double? And is your luggage in the car?",
				"ar": "شكرًا. غرفة مفردة أم مزدوجة؟ وهل أمتعتك في السيارة؟"
			},
			{
				"who": "A",
				"en": "A double, please. Is one available? The hotel was full last week.",
				"ar": "مزدوجة من فضلك. هل توجد واحدة متاحة؟ الفندق كان ممتلئًا الأسبوع الماضي."
			},
			{
				"who": "B",
				"en": "It is free tonight. I can confirm it now, and you can check in here.",
				"ar": "إنها متاحة الليلة. أستطيع تأكيدها الآن، ويمكنك تسجيل الوصول هنا."
			},
			{
				"who": "A",
				"en": "Good. I am the guest with the small suitcase. Where is the lift?",
				"ar": "جيد. أنا الضيف صاحب حقيبة السفر الصغيرة. أين المصعد؟"
			},
			{
				"who": "B",
				"en": "Behind you, next to the stairs. The room is on the third floor.",
				"ar": "خلفك، بجانب السلالم. الغرفة في الطابق الثالث."
			},
			{
				"who": "A",
				"en": "Thank you. Are there towels and soap in the bathroom?",
				"ar": "شكرًا. هل توجد مناشف وصابون في الحمام؟"
			},
			{
				"who": "B",
				"en": "Yes, and a pillow, a blanket and a clean sheet. There is also a safe in the cupboard.",
				"ar": "نعم، ووسادة وبطانية وملاءة نظيفة. وهناك خزنة في الخزانة أيضًا."
			},
			{
				"who": "A",
				"en": "Good. Does the room have a balcony and a view?",
				"ar": "جيد. هل في الغرفة شرفة ومنظر؟"
			},
			{
				"who": "B",
				"en": "Yes, a small balcony with a view of the garden. The corridor is quiet, and the street is not noisy.",
				"ar": "نعم، شرفة صغيرة تطل على الحديقة. الممر هادئ، والشارع ليس صاخبًا."
			},
			{
				"who": "A",
				"en": "Is the wifi free? What is the password?",
				"ar": "هل الواي فاي مجاني؟ ما كلمة المرور؟"
			},
			{
				"who": "B",
				"en": "It is included, and the password is on the card. There is a garage under the hotel, with no charge.",
				"ar": "إنه مشمول، وكلمة المرور على البطاقة. وهناك مرآب تحت الفندق بلا رسوم."
			},
			{
				"who": "A",
				"en": "Thank you. I have laundry and an iron, and I need an adaptor and a hanger.",
				"ar": "شكرًا. لدي غسيل ومكواة، وأحتاج محولًا وعلاقة ملابس."
			},
			{
				"who": "B",
				"en": "I will send them up. If the heater or the lamp is broken, call me and we will fix it. The manager is here until six.",
				"ar": "سأرسلها إلى الأعلى. إذا كانت المدفأة أو المصباح معطلًا، اتصل بي وسنصلحه. المدير هنا حتى السادسة."
			},
			{
				"who": "A",
				"en": "One more thing: where is the remote, and does the curtain close?",
				"ar": "شيء آخر: أين جهاز التحكم، وهل تُغلق الستارة؟"
			},
			{
				"who": "B",
				"en": "The remote is next to the lamp. If you want to cancel the extra night, tell me before noon, and I will note your complaint.",
				"ar": "جهاز التحكم بجانب المصباح. إذا أردت إلغاء الليلة الإضافية، أخبرني قبل الظهر، وسأسجل شكواك."
			},
			{
				"who": "A",
				"en": "Good. What time do I check out?",
				"ar": "جيد. في أي ساعة أسجل المغادرة؟"
			},
			{
				"who": "B",
				"en": "Check out is at noon, and the next bus to the airport is at one. Look at the board in reception: the last bus is at nine.",
				"ar": "تسجيل المغادرة عند الظهر، والحافلة القادمة إلى المطار في الواحدة. انظر إلى اللوحة عند الاستقبال: الحافلة الأخيرة في التاسعة."
			},
			{
				"who": "A",
				"en": "Thank you. I go to the airport at two, and I leave on Friday. Could you help me with my bag? It is heavy, and my back hurts.",
				"ar": "شكرًا. أذهب إلى المطار في الثانية، وأغادر يوم الجمعة. هل يمكنك مساعدتي في حقيبتي؟ إنها ثقيلة، وظهري يؤلمني."
			}
		]
	},
	{
		"id": "D56",
		"title_ar": "المشكلة والحل",
		"title_en": "The problem and the fix",
		"scene_ar": "في الصباح. شيء في الغرفة لا يعمل، وتذهب إلى الاستقبال لتشتكي.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Hello. I have a complaint about my room. It is noisy at night, and the heater is broken.",
				"ar": "مرحبًا. لدي شكوى عن غرفتي. إنها صاخبة في الليل، والمدفأة معطلة."
			},
			{
				"who": "B",
				"en": "I am sorry. I will send the manager.",
				"ar": "أنا آسف. سأرسل المدير."
			},
			{
				"who": "A",
				"en": "Thank you. The lamp and the remote do not work either.",
				"ar": "شكرًا. المصباح وجهاز التحكم لا يعملان أيضًا."
			},
			{
				"who": "B",
				"en": "We can fix the lamp today.",
				"ar": "يمكننا إصلاح المصباح اليوم."
			},
			{
				"who": "A",
				"en": "And the curtain does not close, so the light comes in.",
				"ar": "والستارة لا تُغلق، فيدخل الضوء."
			},
			{
				"who": "B",
				"en": "I can change your room. It has a balcony and a view of the garden.",
				"ar": "أستطيع تغيير غرفتك. لها شرفة ومنظر على الحديقة."
			},
			{
				"who": "A",
				"en": "Good. Is the wifi free? What is the password?",
				"ar": "جيد. هل الواي فاي مجاني؟ ما كلمة المرور؟"
			},
			{
				"who": "B",
				"en": "Yes, it is included. The password is on the card in the room.",
				"ar": "نعم، إنه مشمول. كلمة المرور على البطاقة في الغرفة."
			},
			{
				"who": "A",
				"en": "I also need an adaptor and a hanger.",
				"ar": "أحتاج أيضًا محولًا وعلاقة ملابس."
			},
			{
				"who": "B",
				"en": "The adaptor is at the desk, and the hanger is in the cupboard. Is there a car in the garage?",
				"ar": "المحول عند المكتب، وعلاقة الملابس في الخزانة. هل هناك سيارة في المرآب؟"
			},
			{
				"who": "A",
				"en": "Yes. I have laundry and an iron in my bag.",
				"ar": "نعم. لدي غسيل ومكواة في حقيبتي."
			},
			{
				"who": "B",
				"en": "The corridor is quiet after ten. If you want to cancel the extra night, tell me before noon, and there is no charge.",
				"ar": "الممر هادئ بعد العاشرة. إذا أردت إلغاء الليلة الإضافية، أخبرني قبل الظهر، ولا توجد رسوم."
			},
			{
				"who": "A",
				"en": "Good. And what time do I check out?",
				"ar": "جيد. وفي أي ساعة أسجل المغادرة؟"
			},
			{
				"who": "B",
				"en": "At noon. We clean the room after that, and the cleaner comes at nine. I will write a note for the manager about the heater.",
				"ar": "في الظهر. ننظف الغرفة بعد ذلك، وعامل النظافة يأتي في التاسعة. سأكتب ملاحظة للمدير عن المدفأة."
			}
		]
	}
];
// src/data/a2u2grammar.ts
var A2U2_GRAMMAR = [{
	"id": "A2G3",
	"order": 64,
	"level": "A2",
	"unit": "A2U2",
	"block": "A",
	"family": "G4",
	"title_ar": "one و ones بدل تكرار الاسم",
	"title_en": "one and ones instead of repeating the noun",
	"book_ref": "",
	"rule_ar": "نستخدم one بدل الاسم المفرد الذي ذكرناه من قبل، و ones بدل الجمع: I'd like the blue one. وبعد الصفة أو بعد this و that و the نضع one ولا نكرر الاسم: the small one، these ones. وفي السؤال عن الاختيار نقول which one؟",
	"forms": [
		{
			"label": "مفرد",
			"example": "the blue one / a small one / this one"
		},
		{
			"label": "جمع",
			"example": "the blue ones / larger ones / these ones"
		},
		{
			"label": "سؤال",
			"example": "Which one? / Which ones do you want?"
		},
		{
			"label": "بعد صفة",
			"example": "I'd like a larger one. / Do you have cheaper ones?"
		}
	],
	"common_mistake_ar": "الخطأ|I'd like the blue.\nالصواب|I'd like the blue one.",
	"example": "I'd like the blue one. / These are too small. Do you have larger ones? / Which one do you prefer?",
	"examples": [
		"I'd like the blue one.",
		"Do you have larger ones?",
		"Which one do you prefer?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I'd like the blue ___.",
			"options": [
				"one",
				"ones",
				"it",
				"them"
			],
			"answer": 0,
			"why": "المفرد المذكور سابقًا يعود بـ one."
		},
		{
			"kind": "choice",
			"q": "These shoes are small. Do you have larger ___?",
			"options": [
				"ones",
				"one",
				"them",
				"some"
			],
			"answer": 0,
			"why": "الجمع يعود بـ ones."
		},
		{
			"kind": "fix",
			"wrong": "I'd like the black.",
			"accept": ["I'd like the black one.", "I'd like the black one"],
			"why": "بعد الصفة نضع one بدل تكرار الاسم."
		},
		{
			"kind": "order",
			"tokens": [
				"do",
				"you",
				"one",
				"Which",
				"?",
				"prefer"
			],
			"answer": "Which one do you prefer?",
			"why": "السؤال عن الاختيار: Which one."
		},
		{
			"kind": "choice",
			"q": "This shirt is too big. Could I see a smaller ___?",
			"options": [
				"one",
				"ones",
				"it",
				"this"
			],
			"answer": 0,
			"why": "المفرد يعود بـ one."
		},
		{
			"kind": "say",
			"prompt_ar": "تطلب من البائع مقاسًا أكبر من دون تكرار كلمة القميص.",
			"accept": [
				"Do you have a larger one?",
				"Could I have a larger one?",
				"Do you have larger ones?"
			],
			"why": "Do you have a larger one?"
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G4",
	"order": 65,
	"level": "A2",
	"unit": "A2U2",
	"block": "E",
	"family": "G48",
	"title_ar": "too و enough",
	"title_en": "too and enough",
	"book_ref": "",
	"rule_ar": "too تعني أكثر من اللازم، فتقول إن الشيء لا يناسبك: It's too tight. و enough تعني بالقدر الكافي، وتأتي بعد الصفة: It's not big enough. ولا نستخدم very مكان too، لأن very تصف ولا تشكو.",
	"forms": [
		{
			"label": "أكثر من اللازم",
			"example": "It's too tight. / These are too small."
		},
		{
			"label": "ليس بالقدر الكافي",
			"example": "It's not big enough. / The queue is not short enough."
		},
		{
			"label": "كمية",
			"example": "too much money / too many people"
		},
		{
			"label": "بعدها",
			"example": "too + صفة / صفة + enough"
		}
	],
	"common_mistake_ar": "الخطأ|It's very tight for me.\nالصواب|It's too tight for me.",
	"example": "It's too tight. / It's not big enough. / These shoes are too small for me.",
	"examples": [
		"It's too tight.",
		"It's not big enough.",
		"These shoes are too small for me."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "This jacket is ___ small. I need a larger size.",
			"options": [
				"too",
				"very",
				"enough",
				"much"
			],
			"answer": 0,
			"why": "الشكوى من المقاس تكون بـ too."
		},
		{
			"kind": "choice",
			"q": "The shirt is not big ___.",
			"options": [
				"enough",
				"too",
				"very",
				"much"
			],
			"answer": 0,
			"why": "enough تأتي بعد الصفة."
		},
		{
			"kind": "fix",
			"wrong": "It's very expensive for me.",
			"accept": ["It's too expensive for me."],
			"why": "الشكوى من السعر تكون بـ too لا very."
		},
		{
			"kind": "order",
			"tokens": [
				"enough",
				"not",
				"It's",
				"big"
			],
			"answer": "It's not big enough.",
			"why": "not ثم الصفة ثم enough."
		},
		{
			"kind": "choice",
			"q": "There are ___ people in the queue today.",
			"options": [
				"too many",
				"too much",
				"enough many",
				"very much"
			],
			"answer": 0,
			"why": "مع الجمع المعدود نستخدم too many."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول للبائع إن المقاس ضيّق جدًا.",
			"accept": [
				"It's too tight.",
				"This one is too tight.",
				"It is too tight."
			],
			"why": "It's too tight."
		}
	],
	"quiz_ids": []
}];
var A2U2_DIALOGUES = [
	{
		"id": "D48",
		"title_ar": "في المتجر: المقاس",
		"title_en": "In the shop: the size",
		"scene_ar": "أنت في متجر ملابس. تريد قميصًا بمقاسك، والموظف يساعدك.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Hello. The assistant is busy, but I can help you.",
				"ar": "مرحبًا. الموظف مشغول، لكنني أستطيع مساعدتك."
			},
			{
				"who": "A",
				"en": "Thank you. Do you have this shirt in a medium?",
				"ar": "شكرًا. هل لديكم هذا القميص بمقاس وسط؟"
			},
			{
				"who": "B",
				"en": "Let me check the label and the tag. This one is a large.",
				"ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير."
			},
			{
				"who": "A",
				"en": "It's too tight. Do you have a larger one?",
				"ar": "إنه ضيّق جدًا. هل لديكم واحد أكبر؟"
			},
			{
				"who": "B",
				"en": "Yes. The fitting room is next to the mirror.",
				"ar": "نعم. غرفة القياس بجانب المرآة."
			},
			{
				"who": "A",
				"en": "Thank you. Could I try it on?",
				"ar": "شكرًا. هل يمكنني تجربته؟"
			},
			{
				"who": "B",
				"en": "Of course. How does it fit?",
				"ar": "طبعًا. كيف يناسبك المقاس؟"
			},
			{
				"who": "A",
				"en": "It's a little loose. And where are the boots and the socks?",
				"ar": "إنه واسع قليلًا. وأين الأحذية الطويلة والجوارب؟"
			},
			{
				"who": "B",
				"en": "On the shelf, next to the belts.",
				"ar": "على الرف، بجانب الأحزمة."
			}
		]
	},
	{
		"id": "D49",
		"title_ar": "نفس الحوار، بسرعة طبيعية",
		"title_en": "The same exchange, at natural speed",
		"scene_ar": "نفس المتجر ونفس الحوار، لكن بسرعة الكلام العادية.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Hello. The assistant at the door said you were looking for a shirt.",
				"ar": "مرحبًا. قال الموظف عند الباب إنك تبحث عن قميص."
			},
			{
				"who": "A",
				"en": "Yes. Do you have this one in a medium?",
				"ar": "نعم. هل لديكم هذا بمقاس وسط؟"
			},
			{
				"who": "B",
				"en": "Let me check the label and the tag. This one is a large.",
				"ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير."
			},
			{
				"who": "A",
				"en": "It's too tight around the shoulders. Do you have a larger size?",
				"ar": "إنه ضيّق جدًا عند الكتفين. هل لديكم مقاس أكبر؟"
			},
			{
				"who": "B",
				"en": "Here is a large. The boots and the belts are on the shelf behind you, and the fitting room is next to the mirror.",
				"ar": "هذا مقاس كبير. الأحذية الطويلة والأحزمة على الرف خلفك، وغرفة القياس بجانب المرآة."
			},
			{
				"who": "A",
				"en": "Thank you. Could I try it on?",
				"ar": "شكرًا. هل يمكنني تجربته؟"
			},
			{
				"who": "B",
				"en": "Of course. How does it fit?",
				"ar": "طبعًا. كيف يناسبك المقاس؟"
			},
			{
				"who": "A",
				"en": "It's a little loose, but the quality is good. Is it cotton or wool?",
				"ar": "إنه واسع قليلًا، لكن الجودة جيدة. هل هو قطن أم صوف؟"
			},
			{
				"who": "B",
				"en": "That one is cotton. We sell the wool ones too, and the leather jackets are near the door. Which brand do you want?",
				"ar": "هذا قطن. نحن نبيع الصوف أيضًا، والسترات الجلدية قرب الباب. أي ماركة تريد؟"
			},
			{
				"who": "A",
				"en": "I can't choose. Could you pick one for me?",
				"ar": "لا أستطيع الاختيار. هل يمكنك أن تنتقي واحدة لي؟"
			},
			{
				"who": "B",
				"en": "Take it to the counter. The cashier will tell you the total, and there is a discount on the second one. The socks are on sale today.",
				"ar": "خذه إلى الطاولة. أمين الصندوق سيخبرك بالمجموع، وهناك خصم على الثاني. الجوارب في التخفيضات اليوم."
			},
			{
				"who": "A",
				"en": "Is the queue long? Can I pay by card, or do I need cash?",
				"ar": "هل الطابور طويل؟ هل يمكنني الدفع بالبطاقة، أم أحتاج نقدًا؟"
			},
			{
				"who": "B",
				"en": "Card or cash, both are fine. Keep the receipt, because you can return it, get a refund, or exchange it, and every coat has a warranty.",
				"ar": "البطاقة أو النقد، كلاهما مناسب. احتفظ بالإيصال، لأنك تستطيع إرجاعه أو استرداد المال أو استبداله، ولكل معطف ضمان."
			},
			{
				"who": "A",
				"en": "Good. I don't want to spend too much today, and I left my wallet at home. And the basket and the trolley are by the door?",
				"ar": "جيد. لا أريد أن أصرف كثيرًا اليوم، وتركت محفظتي في البيت. والسلّة وعربة التسوّق قرب الباب؟"
			},
			{
				"who": "B",
				"en": "Yes. The service here is slow, but the offer lasts all week, and this store is bigger than the one in the mall.",
				"ar": "نعم. الخدمة هنا بطيئة، لكن العرض مستمر طوال الأسبوع، وهذا المتجر أكبر من الذي في المركز التجاري."
			}
		]
	},
	{
		"id": "D50",
		"title_ar": "الإرجاع والاستبدال",
		"title_en": "Returning and exchanging",
		"scene_ar": "بعد يومين. تعود إلى المتجر لإرجاع سترة لم تناسبك.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Hello. I'd like to return this jacket.",
				"ar": "مرحبًا. أريد إرجاع هذه السترة."
			},
			{
				"who": "B",
				"en": "Do you have the receipt?",
				"ar": "هل معك الإيصال؟"
			},
			{
				"who": "A",
				"en": "Yes, here it is. Can I exchange it for a larger one?",
				"ar": "نعم، تفضل. هل يمكنني استبدالها بواحدة أكبر؟"
			},
			{
				"who": "B",
				"en": "Of course, or a refund in cash if you prefer. The total is on the receipt.",
				"ar": "طبعًا، أو استرداد المال نقدًا إن فضّلت. المجموع مكتوب على الإيصال."
			},
			{
				"who": "A",
				"en": "I'd like the same one in wool. Is this one wool?",
				"ar": "أريد نفسها من الصوف. هل هذه صوف؟"
			},
			{
				"who": "B",
				"en": "That one is cotton. We only sell the wool ones in this store, and they are better quality. The leather jackets are near the door.",
				"ar": "تلك قطن. نحن نبيع الصوف فقط في هذا المتجر، وجودته أفضل. السترات الجلدية قرب الباب."
			},
			{
				"who": "A",
				"en": "Could you pick a medium for me? I can't choose between the two brands.",
				"ar": "هل يمكنك أن تنتقي لي مقاس وسط؟ لا أستطيع الاختيار بين الماركتين."
			},
			{
				"who": "B",
				"en": "Take your time. The offer lasts all week, there is a discount on the second one, and every coat has a warranty.",
				"ar": "خذ وقتك. العرض مستمر طوال الأسبوع، وهناك خصم على الثاني، ولكل معطف ضمان."
			},
			{
				"who": "A",
				"en": "I paid by card last time. Do I get the money back on the card?",
				"ar": "دفعت بالبطاقة آخر مرة. هل يعود المال إلى البطاقة؟"
			},
			{
				"who": "B",
				"en": "Yes. The cashier at the counter will do it, and the queue is short now.",
				"ar": "نعم. أمين الصندوق عند الطاولة سيفعل ذلك، والطابور قصير الآن."
			},
			{
				"who": "A",
				"en": "Thank you. I don't want to spend more today, and I forgot my wallet.",
				"ar": "شكرًا. لا أريد أن أصرف أكثر اليوم، وقد نسيت محفظتي."
			},
			{
				"who": "B",
				"en": "No problem. The basket and the trolley go by the door, the sale items are at the back, and the service desk is there. This store is bigger than the one in the mall.",
				"ar": "لا مشكلة. السلّة وعربة التسوّق عند الباب، وسلع التخفيضات في الخلف، ومكتب الخدمة هناك. هذا المتجر أكبر من الذي في المركز التجاري."
			}
		]
	}
];
// src/data/a2u5grammar.ts
var A2U5_GRAMMAR = [{
	"id": "A2G9",
	"order": 70,
	"level": "A2",
	"unit": "A2U5",
	"block": "A",
	"family": "G42",
	"title_ar": "المعدود وغير المعدود: much و many",
	"title_en": "countable and uncountable in negatives and questions",
	"book_ref": "",
	"rule_ar": "الأسماء غير المعدودة مثل water و bread و rice و sugar لا تُجمع ولا نضع قبلها a، ونسأل عنها بـ How much. والأسماء المعدودة مثل egg و plate لها جمع، ونسأل عنها بـ How many. وفي النفي نقول I don't want much rice و I don't want many eggs. و How much وحدها تسأل عن السعر أيضًا: How much is the soup؟",
	"forms": [
		{
			"label": "غير معدود",
			"example": "How much water? / Not much. / I don't want much sugar."
		},
		{
			"label": "معدود",
			"example": "How many eggs? / Not many. / There aren't many plates."
		},
		{
			"label": "المثبت",
			"example": "I want a lot of rice. / There are a lot of eggs."
		},
		{
			"label": "السعر",
			"example": "How much is the soup? / How much are the eggs?"
		}
	],
	"common_mistake_ar": "الخطأ|How much eggs do you want?\nالصواب|How many eggs do you want?",
	"example": "How much water do you want? / How many eggs are there? / I don't want much sugar.",
	"examples": [
		"How much water do you want?",
		"How many eggs are there?",
		"I don't want much sugar."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "___ water do you want?",
			"options": [
				"How much",
				"How many",
				"How long",
				"How often"
			],
			"answer": 0,
			"why": "water غير معدود، فنسأل عنه بـ How much."
		},
		{
			"kind": "choice",
			"q": "How ___ eggs are there in the kitchen?",
			"options": [
				"many",
				"much",
				"long",
				"old"
			],
			"answer": 0,
			"why": "eggs جمع معدود، فنسأل عنه بـ How many."
		},
		{
			"kind": "fix",
			"wrong": "I don't want many sugar in my tea.",
			"accept": ["I don't want much sugar in my tea."],
			"why": "sugar غير معدود، فنقول much لا many."
		},
		{
			"kind": "order",
			"tokens": [
				"much",
				"don't",
				"rice",
				"I",
				"want"
			],
			"answer": "I don't want much rice.",
			"why": "النفي ثم الفاعل ثم الفعل ثم much ثم الاسم غير المعدود."
		},
		{
			"kind": "choice",
			"q": "How ___ is the soup? Twelve pounds.",
			"options": [
				"much",
				"many",
				"long",
				"far"
			],
			"answer": 0,
			"why": "السعر نسأل عنه بـ How much."
		},
		{
			"kind": "say",
			"prompt_ar": "تسأل صديقك عن كمية الماء التي يريدها.",
			"accept": ["How much water do you want?", "How much water would you like?"],
			"why": "How much water do you want?"
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G10",
	"order": 71,
	"level": "A2",
	"unit": "A2U5",
	"block": "A",
	"family": "G30",
	"title_ar": "some و any: العرض والطلب",
	"title_en": "some and any in offers and requests",
	"book_ref": "",
	"rule_ar": "نستخدم some في العرض والطلب حين نتوقع أن الجواب نعم: Would you like some bread؟ و Can I have some water؟ ونستخدم any في النفي والسؤال الذي لا نعرف جوابه: I don't want any sugar. و Is there any ice؟ فالفرق ليس في الجملة بل في نيتك: some حين تريد أن يُقبل الطلب، و any حين تسأل ولا تدري.",
	"forms": [
		{
			"label": "عرض",
			"example": "Would you like some coffee? / Would you like some bread?"
		},
		{
			"label": "طلب",
			"example": "Can I have some water, please? / Could I have some sauce?"
		},
		{
			"label": "نفي",
			"example": "I don't want any sugar. / There isn't any ice."
		},
		{
			"label": "سؤال",
			"example": "Is there any milk? / Are there any nuts in this dish?"
		}
	],
	"common_mistake_ar": "الخطأ|I don't want some pepper.\nالصواب|I don't want any pepper.",
	"example": "Would you like some bread? / Can I have some water, please? / I don't want any sugar.",
	"examples": [
		"Would you like some bread?",
		"Can I have some water, please?",
		"I don't want any sugar."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "Would you like ___ bread?",
			"options": [
				"some",
				"any",
				"many",
				"much"
			],
			"answer": 0,
			"why": "هذا عرض نتوقع له نعم، فنستخدم some."
		},
		{
			"kind": "choice",
			"q": "Is there ___ ice in the water?",
			"options": [
				"any",
				"many",
				"an",
				"a"
			],
			"answer": 0,
			"why": "سؤال لا نعرف جوابه، فنستخدم any."
		},
		{
			"kind": "fix",
			"wrong": "I don't want some pepper on the salad.",
			"accept": ["I don't want any pepper on the salad."],
			"why": "في النفي نستخدم any لا some."
		},
		{
			"kind": "order",
			"tokens": [
				"any",
				"nuts",
				"there",
				"the",
				"Are",
				"sauce",
				"?",
				"in"
			],
			"answer": "Are there any nuts in the sauce?",
			"why": "السؤال يبدأ بـ Are there ثم any ثم الاسم."
		},
		{
			"kind": "choice",
			"q": "Can I have ___ water, please?",
			"options": [
				"some",
				"any",
				"many",
				"a"
			],
			"answer": 0,
			"why": "طلب نتوقع له نعم، فنستخدم some."
		},
		{
			"kind": "say",
			"prompt_ar": "تعرض على ضيفك بعض الخبز.",
			"accept": ["Would you like some bread?", "Would you like some bread, please?"],
			"why": "Would you like some bread?"
		}
	],
	"quiz_ids": []
}];
var A2U5_DIALOGUES = [
	{
		"id": "D57",
		"title_ar": "في المطعم: الطاولة والطلب",
		"title_en": "In the restaurant: the table and the order",
		"scene_ar": "مساء في مطعم صغير. تسأل عن طاولة، وتطلب الماء والشوربة والطبق الرئيسي.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good evening. A table for two?",
				"ar": "مساء الخير. طاولة لشخصين؟"
			},
			{
				"who": "A",
				"en": "Yes, please. Can we sit near the window?",
				"ar": "نعم من فضلك. هل يمكننا الجلوس قرب النافذة؟"
			},
			{
				"who": "B",
				"en": "Of course. Here is the menu. Would you like still or sparkling water?",
				"ar": "بالتأكيد. هذه قائمة الطعام. تريد ماءً بلا غاز أم ماءً فوارًا؟"
			},
			{
				"who": "A",
				"en": "Still water, please. A bottle, not a glass.",
				"ar": "ماء بلا غاز من فضلك. زجاجة لا كوبًا."
			},
			{
				"who": "B",
				"en": "Are you ready to order?",
				"ar": "هل أنت مستعد للطلب؟"
			},
			{
				"who": "A",
				"en": "Not yet. What is the soup today? Do you have a pasta dish?",
				"ar": "ليس بعد. ما هي الشوربة اليوم؟ هل عندكم طبق معكرونة؟"
			},
			{
				"who": "B",
				"en": "Tomato soup, in a bowl, a little spicy, with fresh bread. And we have pasta with tomato sauce.",
				"ar": "شوربة طماطم، في سلطانية، حارة قليلًا، مع خبز طازج. وعندنا معكرونة بصلصة الطماطم."
			},
			{
				"who": "A",
				"en": "Good. I would like the soup as a starter, and the meat, rare, as a main. Is the meat grilled or fried?",
				"ar": "جيد. أريد الشوربة مقبلات، واللحم غير مكتمل النضج طبقًا رئيسيًا. هل اللحم مشوي أم مقلي؟"
			},
			{
				"who": "B",
				"en": "It is grilled, not fried. The chef grills the chicken too.",
				"ar": "إنه مشوي. الطاهي لا يقليه، والدجاج مشوي أيضًا."
			},
			{
				"who": "A",
				"en": "My friend is vegetarian, so she wants the pasta. A salad for her, please, with no onion and no pepper, and the sauce in a small bowl. What is the dessert today?",
				"ar": "صديقتي نباتية، فهي تريد المعكرونة. سلطة لها من فضلك، بلا بصل وبلا فلفل، والصلصة على الجانب. ما هي الحلوى اليوم؟"
			},
			{
				"who": "B",
				"en": "The special today is a lemon cake, and the main comes with potato or rice. The portion is big, so one dish is enough for two.",
				"ar": "طبق اليوم كعكة ليمون، والطبق الرئيسي يأتي مع بطاطس أو أرز. الحصة كبيرة، فالطبق الواحد يكفي لشخصين."
			},
			{
				"who": "A",
				"en": "Then one cake for us, please.",
				"ar": "إذن كعكة واحدة لنا من فضلك."
			}
		]
	},
	{
		"id": "D58",
		"title_ar": "نفس الطلب، بسرعة طبيعية",
		"title_en": "The same order, at natural speed",
		"scene_ar": "نفس المساء ونفس المطعم، بسرعة الكلام العادية، وفيه كل ما يحتاجه الطلب: الحساسية، وأدوات المائدة، والحجز.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "Good evening. A table for two, or would you like to sit outside?",
				"ar": "مساء الخير. طاولة لشخصين، أم تفضلان الجلوس في الخارج؟"
			},
			{
				"who": "A",
				"en": "Inside, please, near the window, if you have a free seat there.",
				"ar": "في الداخل من فضلك، قرب النافذة، إن كان لديكم مقعد فارغ هناك."
			},
			{
				"who": "B",
				"en": "Of course. Here is the menu. Would you like still or sparkling water to start?",
				"ar": "بالتأكيد. هذه قائمة الطعام. تريد ماءً بلا غاز أم ماءً فوارًا للبداية؟"
			},
			{
				"who": "A",
				"en": "A bottle of still water, please, and two glasses.",
				"ar": "زجاجة ماء بلا غاز من فضلك، وكوبان."
			},
			{
				"who": "B",
				"en": "Are you ready to order, or do you need a few minutes?",
				"ar": "هل أنت مستعد للطلب، أم تحتاج بضع دقائق؟"
			},
			{
				"who": "A",
				"en": "A few minutes, please. What do you recommend tonight?",
				"ar": "بضع دقائق من فضلك. بماذا تنصح الليلة؟"
			},
			{
				"who": "B",
				"en": "Would you like to taste the soup? It is fresh today, and the chef's special is grilled meat with lemon.",
				"ar": "تريد أن تتذوق الشوربة؟ إنها طازجة اليوم، وطبق الطاهي المميز لحم مشوي مع ليمون."
			},
			{
				"who": "A",
				"en": "I am thirsty, so the soup first. I will have it as a starter, and the special as a main, rare.",
				"ar": "أنا عطشان، فالشوربة أولًا. سآخذها مقبلات، والطبق المميز رئيسيًا، غير مكتمل النضج."
			},
			{
				"who": "B",
				"en": "The main comes with potato, rice, or a small salad. The salad has onion and pepper in it.",
				"ar": "الطبق الرئيسي يأتي مع بطاطس أو أرز أو سلطة صغيرة. السلطة فيها بصل وفلفل."
			},
			{
				"who": "A",
				"en": "Potato, please, and the salad with no onion. I am allergic to nuts, so are there nuts in the sauce?",
				"ar": "بطاطس من فضلك، والسلطة بلا بصل. لديّ حساسية من المكسرات، فهل في الصلصة مكسرات؟"
			},
			{
				"who": "B",
				"en": "No, the sauce has no nuts. It is a little spicy, not sweet.",
				"ar": "لا، الصلصة بلا مكسرات. إنها حارة قليلًا وليست حلوة."
			},
			{
				"who": "A",
				"en": "That is fine. I like spicy food. Could I have a fork, a knife, and a spoon, with a napkin?",
				"ar": "هذا حسن. أحب الطعام الحار. هل يمكنني الحصول على شوكة وسكين وملعقة، مع منديل؟"
			},
			{
				"who": "B",
				"en": "Of course. Here is a plate for the bread, and a bowl for the soup.",
				"ar": "بالتأكيد. هذا طبق للخبز، وسلطانية للشوربة."
			},
			{
				"who": "A",
				"en": "Thank you. Is the pasta fresh? My friend is vegetarian, and she wants a dish with no meat.",
				"ar": "شكرًا. هل المعكرونة طازجة؟ صديقتي نباتية، وتريد طبقًا بلا لحم."
			},
			{
				"who": "B",
				"en": "It is fresh. The vegetarian dish is pasta with tomato sauce, and the potato is fried, not grilled.",
				"ar": "إنها طازجة. الطبق النباتي معكرونة بصلصة طماطم، والبطاطس مقلية لا مشوية."
			},
			{
				"who": "A",
				"en": "Good. Could we have a slice of lemon with the meat? And some ice in the water?",
				"ar": "جيد. هل يمكننا الحصول على شريحة ليمون مع اللحم؟ وبعض الثلج في الماء؟"
			},
			{
				"who": "B",
				"en": "Yes. Would you like a snack first? The portion is big, so one dish is enough for two.",
				"ar": "نعم. تريد وجبة خفيفة أثناء الانتظار؟ الحصة كبيرة، فالطبق الواحد يكفي لشخصين."
			},
			{
				"who": "A",
				"en": "A small snack, please. And after the main we would like a dessert. What is sweet and cold?",
				"ar": "وجبة خفيفة صغيرة من فضلك. وبعد الرئيسي نريد حلوى. ما الحلو والبارد؟"
			},
			{
				"who": "B",
				"en": "The lemon cake is very good. There is a takeaway box if you cannot finish.",
				"ar": "كعكة الليمون جيدة جدًا. وهناك علبة للطلب الخارجي إن لم تستطع أن تُنهي."
			},
			{
				"who": "A",
				"en": "Thank you. Is the tip in the bill? And could we reserve a table for Friday? A refill of the water too, please.",
				"ar": "ممتاز. هل البقشيش مشمول في الحساب؟ وهل يمكننا حجز طاولة للجمعة؟ وإعادة تعبئة للماء أيضًا من فضلك."
			}
		]
	},
	{
		"id": "D59",
		"title_ar": "في الصباح التالي: القهوة والحساب",
		"title_en": "The next morning: the coffee and the bill",
		"scene_ar": "في الصباح التالي، في مقهى صغير. قهوة وكعكة، وسؤال عن الحساب والبقشيش.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good morning. Is this seat free?",
				"ar": "صباح الخير. هل هذا المقعد فارغ؟"
			},
			{
				"who": "B",
				"en": "Yes. What would you like today?",
				"ar": "نعم. ماذا تريد اليوم؟"
			},
			{
				"who": "A",
				"en": "What do you recommend for breakfast? I am thirsty, so a coffee first.",
				"ar": "بماذا تنصح للفطور؟ أنا عطشان، فقهوة أولًا."
			},
			{
				"who": "B",
				"en": "The special today is a lemon cake, and we have fresh bread with cheese.",
				"ar": "طبق اليوم كعكة ليمون، وعندنا خبز طازج مع جبن."
			},
			{
				"who": "A",
				"en": "I am vegetarian and allergic to nuts. Is there meat or nuts in the cake?",
				"ar": "أنا نباتي ولديّ حساسية من المكسرات. هل في الكعكة لحم أو مكسرات؟"
			},
			{
				"who": "B",
				"en": "No meat and no nuts. The cake is sweet, with a slice of lemon on it.",
				"ar": "لا لحم ولا مكسرات. الكعكة حلوة، وفوقها شريحة ليمون."
			},
			{
				"who": "A",
				"en": "Good. A small portion, please. And can I have a fork, a knife, and a spoon?",
				"ar": "جيد. حصة صغيرة من فضلك. وهل يمكنني الحصول على شوكة وسكين وملعقة؟"
			},
			{
				"who": "B",
				"en": "Of course. Here is a napkin and a plate for the cake.",
				"ar": "بالتأكيد. هذا منديل وطبق للكعكة."
			},
			{
				"who": "A",
				"en": "Thank you. Is the coffee hot? And do you have ice?",
				"ar": "شكرًا. هل القهوة ساخنة؟ وهل عندكم ثلج؟"
			},
			{
				"who": "B",
				"en": "Yes. Would you like a snack with the coffee? A takeaway box is free if you want one.",
				"ar": "نعم. تريد وجبة خفيفة مع القهوة؟ علبة الطلب الخارجي مجانية إن أردت واحدة."
			},
			{
				"who": "A",
				"en": "No snack, thank you. Can I have a refill of the coffee later?",
				"ar": "لا وجبة خفيفة، شكرًا. هل يمكنني الحصول على إعادة تعبئة للقهوة لاحقًا؟"
			},
			{
				"who": "B",
				"en": "Yes. Is this table for one? You can reserve it for tomorrow too.",
				"ar": "نعم. هل هذه الطاولة لشخص واحد؟ يمكنك حجزها للغد أيضًا."
			},
			{
				"who": "A",
				"en": "Good. The cake tastes very good. What is the bill?",
				"ar": "جيد. الكعكة طعمها جيد جدًا. كم الحساب؟"
			},
			{
				"who": "B",
				"en": "Twelve dollars, and the tip is in the bill.",
				"ar": "اثنا عشر دولارًا، والبقشيش في الحساب."
			}
		]
	}
];
// src/data/a2u6grammar.ts
var A2U6_GRAMMAR = [{
	"id": "A2G11",
	"order": 72,
	"level": "A2",
	"unit": "A2U6",
	"block": "A",
	"family": "G38",
	"title_ar": "حروف الجر للحركة: through و across و along",
	"title_en": "prepositions of movement",
	"book_ref": "",
	"rule_ar": "حروف الجر للمكان تقول أين أنت، وحروف الحركة تقول من أين إلى أين تمشي. نقول go to the station و go into the tunnel و come out of the station. و through تعني داخل شيء ثم خارجه: through the tunnel. و across تعني على سطح تعبره: across the road. و along تعني بمحاذاة: along the street. و past تعني تمر بشيء وتتركه: past the roundabout. و over و under فوق وتحت.",
	"forms": [
		{
			"label": "إلى داخل",
			"example": "Go into the station. / Come out of the tunnel."
		},
		{
			"label": "عبر",
			"example": "Walk through the tunnel. / Cross across the road."
		},
		{
			"label": "بمحاذاة",
			"example": "Go along this street."
		},
		{
			"label": "بعد شيء",
			"example": "Go past the roundabout. / The bank is past the square."
		},
		{
			"label": "فوق وتحت",
			"example": "The bus goes over the bridge. / The metro goes under it."
		}
	],
	"common_mistake_ar": "الخطأ|Go across the tunnel.\nالصواب|Go through the tunnel.",
	"example": "Go through the tunnel and along the street. / The bus goes over the bridge. / Walk past the roundabout.",
	"examples": [
		"Go through the tunnel and along the street.",
		"The bus goes over the bridge.",
		"Walk past the roundabout."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "Go ___ the tunnel and you will see the station.",
			"options": [
				"through",
				"across",
				"on",
				"at"
			],
			"answer": 0,
			"why": "النفق شيء تدخل فيه ثم تخرج، فنستخدم through."
		},
		{
			"kind": "choice",
			"q": "The bus goes ___ the bridge.",
			"options": [
				"over",
				"at",
				"of",
				"into"
			],
			"answer": 0,
			"why": "الأتوبيس يمر فوق الجسر، فنستخدم over."
		},
		{
			"kind": "fix",
			"wrong": "Walk across the street to the corner.",
			"accept": ["Walk along the street to the corner."],
			"why": "المشي بمحاذاة الشارع حتى الناصية، فنستخدم along."
		},
		{
			"kind": "order",
			"tokens": [
				"Go",
				"the",
				"past",
				"roundabout",
				"."
			],
			"answer": "Go past the roundabout.",
			"why": "الفعل ثم past ثم الشيء الذي تمر به."
		},
		{
			"kind": "choice",
			"q": "Come ___ of the station and turn left.",
			"options": [
				"out",
				"over",
				"along",
				"past"
			],
			"answer": 0,
			"why": "الخروج من المحطة: out of."
		},
		{
			"kind": "say",
			"prompt_ar": "تشرح لصديقك أنه يمشي في النفق ثم على طول الشارع.",
			"accept": ["Go through the tunnel and along the street.", "Walk through the tunnel and along the street."],
			"why": "Go through the tunnel and along the street."
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G12",
	"order": 73,
	"level": "A2",
	"unit": "A2U6",
	"block": "H",
	"family": "G9",
	"title_ar": "when و before و after: الجملة الزمنية",
	"title_en": "when, before and after",
	"book_ref": "",
	"rule_ar": "الجملة الزمنية تقول متى يحدث الشيء: when تحدد الوقت، و before تعني قبل، و after تعني بعد. وبعد when و before و after يأتي فعل في المضارع حتى لو كان الكلام عن الغد: When I arrive, I will call you، ولا نقول When I will arrive. ويمكن أن يأتي بعدها اسم فقط: before lunch و after work.",
	"forms": [
		{
			"label": "when",
			"example": "When you arrive, call me. / When I am late, I take the metro."
		},
		{
			"label": "before",
			"example": "Call me before you leave. / before lunch"
		},
		{
			"label": "after",
			"example": "After I eat, I go back to work. / after work"
		},
		{
			"label": "مع اسم فقط",
			"example": "before the meeting / after the film"
		}
	],
	"common_mistake_ar": "الخطأ|When I will arrive, I will call you.\nالصواب|When I arrive, I will call you.",
	"example": "When you reach the square, turn left. / Call me before you leave. / After work, I go home.",
	"examples": [
		"When you reach the square, turn left.",
		"Call me before you leave.",
		"After work, I go home."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "___ you arrive at the station, call me.",
			"options": [
				"When",
				"Although",
				"During",
				"Despite"
			],
			"answer": 0,
			"why": "الوقت الذي تصل فيه: When."
		},
		{
			"kind": "choice",
			"q": "I will call you ___ I leave the office.",
			"options": [
				"before",
				"although",
				"despite",
				"past"
			],
			"answer": 0,
			"why": "المكالمة قبل الخروج، فنستخدم before."
		},
		{
			"kind": "fix",
			"wrong": "When I will arrive, I will call you.",
			"accept": ["When I arrive, I will call you."],
			"why": "بعد when نستخدم المضارع لا will."
		},
		{
			"kind": "order",
			"tokens": [
				"lunch",
				"call",
				"me",
				"before"
			],
			"answer": "Call me before lunch.",
			"why": "before ثم الاسم مباشرة."
		},
		{
			"kind": "choice",
			"q": "___ work, I go home and eat.",
			"options": [
				"After",
				"Past",
				"When",
				"Along"
			],
			"answer": 0,
			"why": "بعد العمل: After work."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك ستتصل بصديقك حين تصل إلى المحطة.",
			"accept": ["When I arrive at the station, I will call you.", "I will call you when I arrive at the station."],
			"why": "When I arrive at the station, I will call you."
		}
	],
	"quiz_ids": []
}];
var A2U6_DIALOGUES = [
	{
		"id": "D60",
		"title_ar": "السؤال عن الطريق إلى المترو",
		"title_en": "Asking the way to the metro",
		"scene_ar": "في الشارع. تسأل رجلًا عن طريق محطة المترو، فيشرح لك الاتجاهات والمسافة.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Excuse me. Could you tell me the way to the metro station?",
				"ar": "عفوًا. هل يمكنك أن تدلني على طريق محطة المترو؟"
			},
			{
				"who": "B",
				"en": "Yes. Go straight along this street, then turn left at the traffic lights.",
				"ar": "نعم. امشِ على طول هذا الشارع، ثم انعطف يسارًا عند إشارة المرور."
			},
			{
				"who": "A",
				"en": "Straight, then left at the lights. Is it far?",
				"ar": "على طول، ثم يسارًا عند الإشارة. هل هي بعيدة؟"
			},
			{
				"who": "B",
				"en": "Not far. Three blocks, about five hundred metres. The station is opposite the square.",
				"ar": "ليست بعيدة. ثلاث عمارات، نحو خمس مئة متر. المحطة مقابل الميدان."
			},
			{
				"who": "A",
				"en": "Is there a crossing before the square?",
				"ar": "هل هناك معبر قبل الميدان؟"
			},
			{
				"who": "B",
				"en": "Yes, after the bridge. Cross there, not at the corner, and never in the lane.",
				"ar": "نعم، بعد الجسر. اعبر هناك، لا عند الناصية، ولا في الحارة المرورية أبدًا."
			},
			{
				"who": "A",
				"en": "And after the crossing?",
				"ar": "وبعد المعبر؟"
			},
			{
				"who": "B",
				"en": "Go through the tunnel under the bridge, and the entrance is on your right, after the junction. The platform is on the ground floor.",
				"ar": "امشِ عبر النفق تحت الجسر، والمدخل على يمينك بعد التقاطع. رصيف المحطة في الأسفل."
			},
			{
				"who": "A",
				"en": "Through the tunnel. What is the distance from here?",
				"ar": "عبر النفق. ما المسافة من هنا؟"
			},
			{
				"who": "B",
				"en": "About one kilometre. If you are in a hurry, take the bus. The stop is on the other side, past the roundabout.",
				"ar": "نحو كيلومتر. إن كنت في عجلة، خذ الأتوبيس. الموقف على الجانب الآخر، بعد الدوّار."
			},
			{
				"who": "A",
				"en": "I have a map, but the directions are not clear. The pavement is good, so I will walk.",
				"ar": "لديّ خريطة، لكن الاتجاهات غير واضحة. الرصيف جيد، فسأمشي."
			},
			{
				"who": "B",
				"en": "Good. There is a park next to the station, and the traffic is heavy now.",
				"ar": "جيد. هناك حديقة عامة بجوار المحطة، وحركة المرور كثيفة الآن."
			}
		]
	},
	{
		"id": "D61",
		"title_ar": "نفس الطريق، بسرعة طبيعية",
		"title_en": "The same way, at natural speed",
		"scene_ar": "نفس الشارع ونفس السؤال، بسرعة الكلام العادية، وفيه الأتوبيس والتذكرة والأجرة والرصيف.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Excuse me. Could you tell me the way to the metro station?",
				"ar": "عفوًا. هل يمكنك أن تدلني على طريق محطة المترو؟"
			},
			{
				"who": "B",
				"en": "Of course. Go straight along this street until you reach the square.",
				"ar": "بالتأكيد. امشِ على طول هذا الشارع حتى تصل إلى الميدان."
			},
			{
				"who": "A",
				"en": "Straight to the square. Is the station on the left or the right?",
				"ar": "على طول حتى الميدان. هل المحطة على اليسار أم اليمين؟"
			},
			{
				"who": "B",
				"en": "Turn left at the junction after the tunnel, and the station is opposite the square, next to a park.",
				"ar": "انعطف يسارًا عند التقاطع بعد النفق، والمحطة مقابل الميدان، بجوار حديقة عامة."
			},
			{
				"who": "A",
				"en": "Turn left after the tunnel. Is there a crossing near the corner?",
				"ar": "يسارًا بعد النفق. هل هناك معبر قريب من الناصية؟"
			},
			{
				"who": "B",
				"en": "Yes, there is a crossing and traffic lights at the corner. Cross there, not in the middle of the lane.",
				"ar": "نعم، هناك معبر وإشارة مرور عند الناصية. اعبر هناك، لا في وسط الحارة المرورية."
			},
			{
				"who": "A",
				"en": "Good. I have a map, but the directions are not clear. What is the distance?",
				"ar": "جيد. لديّ خريطة، لكن الاتجاهات غير واضحة. ما المسافة؟"
			},
			{
				"who": "B",
				"en": "It is about six blocks, one kilometre, and there is a crossing every two hundred metres. The pavement is good all the way.",
				"ar": "إنها نحو ست عمارات، كيلومتر واحد، وهناك معبر كل مئتي متر. الرصيف جيد على الطول كله."
			},
			{
				"who": "A",
				"en": "I am in a hurry, so I will take the bus. Where is the stop?",
				"ar": "أنا في عجلة، فسآخذ الأتوبيس. أين الموقف؟"
			},
			{
				"who": "B",
				"en": "On the other side, past the roundabout. The route number is twelve, and the bus goes through the centre.",
				"ar": "على الجانب الآخر، بعد الدوّار. رقم خط السير اثنا عشر، والأتوبيس يمر بالمركز."
			},
			{
				"who": "A",
				"en": "Do I need a ticket from the driver?",
				"ar": "هل أحتاج تذكرة من السائق؟"
			},
			{
				"who": "B",
				"en": "Yes, or you can pay at the stop. The fare is ten dollars.",
				"ar": "نعم، أو يمكنك الدفع عند الموقف. الأجرة عشرة دولارات."
			},
			{
				"who": "A",
				"en": "And where is the platform for the metro?",
				"ar": "وأين رصيف المترو؟"
			},
			{
				"who": "B",
				"en": "On the ground floor, on the left. The timetable is on the wall, and the last train leaves late in the evening.",
				"ar": "في الأسفل، على اليسار. جدول المواعيد على الحائط، وآخر قطار يغادر في وقت متأخر من المساء."
			},
			{
				"who": "A",
				"en": "Is the metro faster than the bus to the centre?",
				"ar": "هل المترو أسرع من الأتوبيس إلى المركز؟"
			},
			{
				"who": "B",
				"en": "Yes, but the bus goes over the bridge, and the metro goes through it. The trip is ten minutes.",
				"ar": "نعم، لكن الأتوبيس يعبر فوق الجسر، والمترو يمر عبره. الرحلة عشر دقائق."
			},
			{
				"who": "A",
				"en": "Tomorrow I want to go to the port. It is a long trip, so is there a ferry?",
				"ar": "غدًا أريد الذهاب إلى الميناء. إنها رحلة طويلة، فهل هناك معدية؟"
			},
			{
				"who": "B",
				"en": "Yes, and the port is north of the centre, near the motorway exit.",
				"ar": "نعم، والميناء شمال المركز، قريبًا من مخرج الطريق السريع."
			},
			{
				"who": "A",
				"en": "Good. Where can I hire a bicycle? I do not want a car.",
				"ar": "جيد. من أين أستأجر دراجة؟ لا أريد أن أقود سيارة."
			},
			{
				"who": "B",
				"en": "There is a shop next to the petrol station. The guide at the port gives a tour of the old town, and a bicycle is cheap for one day.",
				"ar": "هناك متجر بجوار محطة البنزين. المرشد في الميناء يعطي جولة في المدينة القديمة، والدراجة رخيصة ليوم واحد."
			}
		]
	},
	{
		"id": "D62",
		"title_ar": "في الصباح التالي: الميناء والمعدية",
		"title_en": "The next morning: the port and the ferry",
		"scene_ar": "في الصباح التالي عند الميناء. تسأل عن الأجرة والمواعيد وتستأجر دراجة.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good morning. Is this the port?",
				"ar": "صباح الخير. هل هذا الميناء؟"
			},
			{
				"who": "B",
				"en": "Yes. The ferry to the island leaves at nine, and the bus to the centre leaves at eight.",
				"ar": "نعم. المعدية إلى الجزيرة تنطلق في التاسعة، والأتوبيس إلى المركز في الثامنة."
			},
			{
				"who": "A",
				"en": "How much is the fare?",
				"ar": "كم الأجرة؟"
			},
			{
				"who": "B",
				"en": "Twenty dollars for one person, and a bicycle is five more.",
				"ar": "عشرون دولارًا للشخص الواحد، والدراجة بخمسة دولارات إضافية."
			},
			{
				"who": "A",
				"en": "Good. I want to hire a bicycle for the day. Is there a shop near here?",
				"ar": "جيد. أريد استئجار دراجة لليوم. هل هناك متجر قريب من هنا؟"
			},
			{
				"who": "B",
				"en": "Yes, next to the petrol station, north of the port.",
				"ar": "نعم، بجوار محطة البنزين، شمال الميناء."
			},
			{
				"who": "A",
				"en": "And the motorway, is it far?",
				"ar": "والطريق السريع، هل هو بعيد؟"
			},
			{
				"who": "B",
				"en": "About two kilometres. Take the bus from the stop outside. The route number is four.",
				"ar": "نحو كيلومترين. خذ الأتوبيس من الموقف في الخارج. رقم خط السير أربعة."
			},
			{
				"who": "A",
				"en": "I have a map, but I do not see the island on it.",
				"ar": "لديّ خريطة، لكني لا أرى الجزيرة عليها."
			},
			{
				"who": "B",
				"en": "It is small. The ferry goes through the centre first, and the trip takes forty minutes.",
				"ar": "إنها صغيرة. المعدية تمر بالمركز أولًا، والرحلة تستغرق أربعين دقيقة."
			},
			{
				"who": "A",
				"en": "Is there a guide on the ferry?",
				"ar": "هل هناك مرشد على المعدية؟"
			},
			{
				"who": "B",
				"en": "Yes, and a tour of the island in the afternoon.",
				"ar": "نعم، وجولة في الجزيرة بعد الظهر."
			},
			{
				"who": "A",
				"en": "Good. I will take the bicycle and the tour. What time does the ferry come back?",
				"ar": "جيد. سآخذ الدراجة والجولة. في أي ساعة تعود المعدية؟"
			},
			{
				"who": "B",
				"en": "At six. The timetable is at the exit, and the trip back is faster.",
				"ar": "في السادسة. جدول المواعيد عند المخرج، والرحلة في العودة أسرع."
			}
		]
	}
];
// src/data/a2u7grammar.ts
var A2U7_GRAMMAR = [{
	"id": "A2G13",
	"order": 74,
	"level": "A2",
	"unit": "A2U7",
	"block": "F",
	"family": "G45",
	"title_ar": "الماضي المستمر: ما كنت أفعله",
	"title_en": "the past continuous",
	"book_ref": "",
	"rule_ar": "الماضي المستمر يصف شيئًا كان جاريًا في وقت مضى: I was cooking. يُبنى من was أو were ثم الفعل مع ing، ويُستخدم حين يقطع حدث قصير ما كنت تفعله: I was cooking when the phone rang. والنفي: I was not cooking. والسؤال: Were you cooking?",
	"forms": [
		{
			"label": "مثبت",
			"example": "I was cooking. / They were waiting outside."
		},
		{
			"label": "نفي",
			"example": "I was not cooking. / We were not asleep."
		},
		{
			"label": "سؤال",
			"example": "Were you cooking? / Was she awake?"
		},
		{
			"label": "مع when",
			"example": "I was cooking when the phone rang."
		}
	],
	"common_mistake_ar": "الخطأ|I was cook when the phone rang.\nالصواب|I was cooking when the phone rang.",
	"example": "I was cooking when the phone rang. / They were waiting outside. / Was she awake at midnight?",
	"examples": [
		"I was cooking when the phone rang.",
		"They were waiting outside.",
		"Was she awake at midnight?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ cooking when the phone rang.",
			"options": [
				"was",
				"were",
				"am",
				"did"
			],
			"answer": 0,
			"why": "مع I نستخدم was ثم الفعل مع ing."
		},
		{
			"kind": "choice",
			"q": "They ___ waiting outside the door.",
			"options": [
				"were",
				"was",
				"are",
				"did"
			],
			"answer": 0,
			"why": "مع they نستخدم were."
		},
		{
			"kind": "fix",
			"wrong": "She was cook when I arrived.",
			"accept": ["She was cooking when I arrived."],
			"why": "بعد was يأتي الفعل مع ing."
		},
		{
			"kind": "order",
			"tokens": [
				"cooking",
				"the",
				"rang",
				"phone",
				"when",
				".",
				"was",
				"I"
			],
			"answer": "I was cooking when the phone rang.",
			"why": "الفاعل ثم was ثم الفعل مع ing ثم when والحدث القصير."
		},
		{
			"kind": "choice",
			"q": "___ you sleeping at midnight?",
			"options": [
				"Were",
				"Was",
				"Did",
				"Are"
			],
			"answer": 0,
			"why": "السؤال يبدأ بـ Were مع you."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك كنت تطبخ حين رنّ الهاتف.",
			"accept": ["I was cooking when the phone rang.", "I was cooking when the phone rang at midnight."],
			"why": "I was cooking when the phone rang."
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G14",
	"order": 75,
	"level": "A2",
	"unit": "A2U7",
	"block": "F",
	"family": "G52",
	"title_ar": "الماضي البسيط أم المستمر: while و when",
	"title_en": "past simple against past continuous",
	"book_ref": "",
	"rule_ar": "الحدث الطويل الذي كان جاريًا يأخذ الماضي المستمر، والحدث القصير الذي قطعه يأخذ الماضي البسيط: I was cooking when the phone rang. ومع while نستخدم عادةً الماضي المستمر: While I was cooking, the phone rang. ومع when نستخدم الماضي البسيط للحدث القصير: When the phone rang, I was cooking.",
	"forms": [
		{
			"label": "الحدث الطويل",
			"example": "I was cooking. / They were sleeping."
		},
		{
			"label": "الحدث القصير",
			"example": "The phone rang. / She knocked at the door."
		},
		{
			"label": "while",
			"example": "While I was cooking, the phone rang."
		},
		{
			"label": "when",
			"example": "When the phone rang, I was cooking."
		}
	],
	"common_mistake_ar": "الخطأ|While I cooked, the phone rang.\nالصواب|While I was cooking, the phone rang.",
	"example": "While I was cooking, the phone rang. / When she arrived, we were eating. / I was asleep when he knocked.",
	"examples": [
		"While I was cooking, the phone rang.",
		"When she arrived, we were eating.",
		"I was asleep when he knocked."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "While I ___ dinner, the phone rang.",
			"options": [
				"was cooking",
				"cooked",
				"cook",
				"am cooking"
			],
			"answer": 0,
			"why": "بعد while يأتي الحدث الطويل في الماضي المستمر."
		},
		{
			"kind": "choice",
			"q": "When she arrived, we ___ dinner.",
			"options": [
				"were eating",
				"ate",
				"eat",
				"are eating"
			],
			"answer": 0,
			"why": "الحدث الجاري وقت وصولها: were eating."
		},
		{
			"kind": "fix",
			"wrong": "While I cooked, the phone rang.",
			"accept": ["While I was cooking, the phone rang."],
			"why": "بعد while نستخدم الماضي المستمر."
		},
		{
			"kind": "order",
			"tokens": [
				"I",
				"knocked",
				"he",
				".",
				"asleep",
				"was",
				"when"
			],
			"answer": "I was asleep when he knocked.",
			"why": "الحالة الطويلة ثم when ثم الحدث القصير."
		},
		{
			"kind": "choice",
			"q": "I was walking home when it ___ to rain.",
			"options": [
				"started",
				"will start",
				"starts",
				"start"
			],
			"answer": 0,
			"why": "الحدث القصير الذي قطع المشي: started."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك كنت نائمًا حين قرع الباب.",
			"accept": ["I was asleep when he knocked.", "I was sleeping when he knocked at the door."],
			"why": "I was asleep when he knocked."
		}
	],
	"quiz_ids": []
}];
var A2U7_DIALOGUES = [
	{
		"id": "D63",
		"title_ar": "في المطبخ: الهاتف يرن",
		"title_en": "In the kitchen: the phone rings",
		"scene_ar": "في المساء. تطبخ وحدك في البيت حين يرن الهاتف، فيحكي لك جارك عن تسريب.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "You look tired. What happened?",
				"ar": "تبدو متعبًا. ماذا حدث؟"
			},
			{
				"who": "A",
				"en": "I was alone at home and cooking when the phone rang.",
				"ar": "كنت وحدي في البيت وأطبخ حين رن الهاتف."
			},
			{
				"who": "B",
				"en": "Who was it?",
				"ar": "من كان؟"
			},
			{
				"who": "A",
				"en": "My neighbour. She was shouting, and the noise was terrible.",
				"ar": "جاري. كانت تصيح، والضوضاء كانت فظيعة."
			},
			{
				"who": "B",
				"en": "What was the problem?",
				"ar": "ما كانت المشكلة؟"
			},
			{
				"who": "A",
				"en": "There was a leak under her tap, and suddenly water was coming into my kitchen. Was it an accident?",
				"ar": "كان هناك تسريب تحت الصنبور، وفجأة صار الماء يدخل مطبخي. هل كان حادثًا؟"
			},
			{
				"who": "B",
				"en": "What did you do?",
				"ar": "ماذا فعلت؟"
			},
			{
				"who": "A",
				"en": "I switched off the electricity and put a bowl under the leak, because I spilled some water on the floor.",
				"ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب، لأني سكبت بعض الماء على الأرض."
			},
			{
				"who": "B",
				"en": "And then?",
				"ar": "ثم ماذا؟"
			},
			{
				"who": "A",
				"en": "I lit a candle, and I was careful not to burn my hand.",
				"ar": "أشعلت شمعة، وكنت حريصًا ألا أحرق يدي."
			},
			{
				"who": "A",
				"en": "I called a repair man, and he came at midnight. I was almost asleep when he knocked.",
				"ar": "اتصلت برجل إصلاح، وجاء في منتصف الليل. كنت على وشك النوم حين قرع الباب."
			},
			{
				"who": "B",
				"en": "You were lucky he came.",
				"ar": "كنت محظوظًا لأنه جاء."
			},
			{
				"who": "A",
				"en": "Yes. Now the floor is dry, and I am tired.",
				"ar": "نعم. الآن الأرض جافة، وأنا متعب."
			}
		]
	},
	{
		"id": "D64",
		"title_ar": "نفس الليلة، بسرعة طبيعية",
		"title_en": "The same night, at natural speed",
		"scene_ar": "نفس المساء ونفس المكالمة، بسرعة الكلام العادية، وفيه انقطاع الكهرباء والعاصفة ووصول رجل الإصلاح.",
		"book_ref": "",
		"lines": [
			{
				"who": "B",
				"en": "You look tired this morning. What happened last night?",
				"ar": "تبدو متعبًا هذا الصباح. ماذا حدث ليلة أمس؟"
			},
			{
				"who": "A",
				"en": "I was cooking dinner while the radio was on. Then the phone rang, and after that everything happened at once.",
				"ar": "كنت أطبخ العشاء بينما المذياع يعمل. ثم رن الهاتف، وبعد ذلك حدث كل شيء في وقت واحد."
			},
			{
				"who": "B",
				"en": "Who called you?",
				"ar": "من اتصل بك؟"
			},
			{
				"who": "A",
				"en": "My neighbour from the flat above. She was shouting over the noise of the water.",
				"ar": "جاري من الشقة العليا. كانت تصيح فوق ضوضاء الماء."
			},
			{
				"who": "B",
				"en": "What was she saying?",
				"ar": "ماذا كانت تقول؟"
			},
			{
				"who": "A",
				"en": "There was a leak under her kitchen tap, and suddenly water was coming through the ceiling into my kitchen.",
				"ar": "كان هناك تسريب تحت صنبور مطبخها، وفجأة صار الماء ينزل من السقف إلى مطبخي."
			},
			{
				"who": "B",
				"en": "So you had a flood too. Was it an accident?",
				"ar": "إذن حدث عندك فيضان أيضًا. هل كان حادثًا؟"
			},
			{
				"who": "A",
				"en": "A small one. I put a bowl under the leak and a towel where the water spilled, and I nearly fell on the wet floor.",
				"ar": "فيضان صغير. وضعت وعاءً تحت التسريب ومنشفة حيث انسكب الماء، وكدت أسقط على الأرض المبللة."
			},
			{
				"who": "B",
				"en": "What did you do next?",
				"ar": "ماذا فعلت بعد ذلك؟"
			},
			{
				"who": "A",
				"en": "I switched off the electricity during the storm, because water and power together are dangerous, and I lit a candle.",
				"ar": "أطفأت الكهرباء خلال العاصفة، لأن الماء والكهرباء خطران معًا، وأشعلت شمعة."
			},
			{
				"who": "B",
				"en": "Was the light still working?",
				"ar": "هل كان النور ما زال يعمل؟"
			},
			{
				"who": "A",
				"en": "No, the electricity was cut at eight, and my torch was in the car. I was looking for the candle when the doorbell rang, and then someone knocked at the door.",
				"ar": "لا، قُطع التيار في الثامنة، وكان مصباحي اليدوي في السيارة. كنت أبحث عن الشمعة حين رن جرس الباب، ثم قرع أحدهم الباب."
			},
			{
				"who": "B",
				"en": "Who was it?",
				"ar": "من كان؟"
			},
			{
				"who": "A",
				"en": "The repair man. He was almost an hour late, and he came at midnight.",
				"ar": "رجل الإصلاح. كان متأخرًا نحو ساعة، وجاء في منتصف الليل."
			},
			{
				"who": "B",
				"en": "Did he repair the leak?",
				"ar": "هل أصلح التسريب؟"
			},
			{
				"who": "A",
				"en": "Yes, he did. He worked for a whole hour, and now the tap is dry. My daughter was crying about the water, and I was afraid she would burn her hand on the candle.",
				"ar": "نعم. عمل ساعة كاملة، والآن الصنبور جاف. كانت ابنتي تبكي بسبب الماء، وكنت خائفًا أن تحرق يدها بالشمعة."
			},
			{
				"who": "B",
				"en": "You were lucky he came.",
				"ar": "كنت محظوظًا لأنه جاء."
			},
			{
				"who": "A",
				"en": "I was nearly asleep on the chair when he finished, and then I was awake until two. I dreamt about water all night.",
				"ar": "كنت على وشك النوم على الكرسي حين انتهى، ثم بقيت مستيقظًا حتى الثانية. حلمت بالماء طوال الليل."
			},
			{
				"who": "B",
				"en": "And the storm? The wind was very strong, and the children were laughing outside.",
				"ar": "والعاصفة؟ كانت الريح قوية جدًا، وكان الأطفال يضحكون في الخارج."
			},
			{
				"who": "A",
				"en": "I know. I locked the door, my umbrella is broken, and I walked alone to work this morning instead of taking the bus, because I did not catch it. The storm finished an hour ago.",
				"ar": "أعرف. أقفلت الباب، ومظلتي مكسورة، ومشيت وحدي إلى العمل هذا الصباح بدلًا من أن آخذ الأتوبيس، لأني لم ألحق به. انتهت العاصفة قبل ساعة."
			}
		]
	},
	{
		"id": "D65",
		"title_ar": "في الصباح التالي: عند جارك",
		"title_en": "The next morning: at your neighbour's door",
		"scene_ar": "في الصباح التالي. تحكي لجارك ما حدث في الليل، وتسأله عن انقطاع الكهرباء.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good morning. Did you sleep well?",
				"ar": "صباح الخير. هل نمت جيدًا؟"
			},
			{
				"who": "B",
				"en": "Not really. I was awake until two.",
				"ar": "ليس حقًا. بقيت مستيقظًا حتى الثانية."
			},
			{
				"who": "A",
				"en": "What happened?",
				"ar": "ماذا حدث؟"
			},
			{
				"who": "B",
				"en": "The storm last night. The wind was very strong during the night, and the electricity was cut at eight.",
				"ar": "عاصفة أمس. كانت الريح قوية جدًا خلال الليل، وقُطع التيار في الثامنة."
			},
			{
				"who": "A",
				"en": "Was it a power cut in the whole street?",
				"ar": "هل كان انقطاعًا للكهرباء في الشارع كله؟"
			},
			{
				"who": "B",
				"en": "Yes. I was looking for a torch when the doorbell rang.",
				"ar": "نعم. كنت أبحث عن مصباح يدوي حين رن جرس الباب."
			},
			{
				"who": "A",
				"en": "Who was it?",
				"ar": "من كان؟"
			},
			{
				"who": "B",
				"en": "My neighbour. She had a leak under the tap, and water was coming into my kitchen. It was an accident, not a fault in the building.",
				"ar": "جاري. كان عندها تسريب تحت الصنبور، وكان الماء يدخل مطبخي. كان حادثًا، لا عيبًا في المبنى."
			},
			{
				"who": "A",
				"en": "What did you do?",
				"ar": "ماذا فعلت؟"
			},
			{
				"who": "B",
				"en": "I switched off the electricity and put a bowl under the leak. It was a small flood, not a big one. Then I called a repair man.",
				"ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب. كان فيضانًا صغيرًا لا كبيرًا. ثم اتصلت برجل إصلاح."
			},
			{
				"who": "A",
				"en": "Did he come?",
				"ar": "هل جاء؟"
			},
			{
				"who": "B",
				"en": "He came at midnight. He worked for a whole hour, and now the tap is dry. I nearly fell on the wet floor while he was working, and my daughter was crying about the water. I locked the door after him.",
				"ar": "جاء في منتصف الليل. عمل ساعة كاملة، والآن الصنبور جاف. كدت أسقط على الأرض المبللة وهو يعمل، وكانت ابنتي تبكي بسبب الماء. أقفلت الباب بعده."
			},
			{
				"who": "A",
				"en": "You were lucky. We were laughing about it this morning.",
				"ar": "كنت محظوظًا. كنا نضحك على الأمر هذا الصباح."
			},
			{
				"who": "B",
				"en": "I was almost asleep when he finished, and I dreamt about water all night. I did not catch the bus this morning, so I walked instead. My umbrella is broken too, and the storm finished an hour ago.",
				"ar": "كنت على وشك النوم حين انتهى، وحلمت بالماء طوال الليل. لم ألحق بالأتوبيس هذا الصباح، فمشيت بدلًا من ذلك. مظلتي مكسورة أيضًا، وانتهت العاصفة قبل ساعة."
			}
		]
	}
];
// src/data/a2u8grammar.ts
var A2U8_GRAMMAR = [{
	"id": "A2G15",
	"order": 76,
	"level": "A2",
	"unit": "A2U8",
	"block": "H",
	"family": "A2-56",
	"title_ar": "going to: الخطة التي قرّرتها",
	"title_en": "be going to: plans and intentions",
	"book_ref": "",
	"rule_ar": "نستخدم going to للخطة التي قرّرتها قبل أن تتكلم، وللشيء الذي تراه واضحًا أمامك: I am going to book the ticket. ويُبنى من am أو is أو are ثم going to ثم المصدر. والنفي: I am not going to attend. والسؤال: Are you going to attend? ولا نستخدم will هنا، لأن will قرار اللحظة.",
	"forms": [
		{
			"label": "مثبت",
			"example": "I am going to arrange an appointment."
		},
		{
			"label": "نفي",
			"example": "I am not going to attend the concert."
		},
		{
			"label": "سؤال",
			"example": "Are you going to accept the invitation?"
		},
		{
			"label": "مع الغائب",
			"example": "She is going to postpone the interview."
		}
	],
	"common_mistake_ar": "الخطأ|I going to book the ticket.\nالصواب|I am going to book the ticket.",
	"example": "I am going to arrange an appointment. / We are not going to attend. / Is she going to accept?",
	"examples": [
		"I am going to arrange an appointment.",
		"We are not going to attend the concert.",
		"Is she going to accept the invitation?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ going to book the ticket tonight.",
			"options": [
				"am",
				"is",
				"are",
				"be"
			],
			"answer": 0,
			"why": "مع I نستخدم am ثم going to ثم المصدر."
		},
		{
			"kind": "choice",
			"q": "She ___ going to postpone the interview.",
			"options": [
				"is",
				"am",
				"are",
				"be"
			],
			"answer": 0,
			"why": "مع she نستخدم is."
		},
		{
			"kind": "fix",
			"wrong": "I going to arrange an appointment.",
			"accept": ["I am going to arrange an appointment."],
			"why": "going to لا تأتي وحدها، بل تحتاج am أو is أو are قبلها."
		},
		{
			"kind": "order",
			"tokens": [
				"I",
				"plan",
				"to",
				".",
				"going",
				"am",
				"week",
				"my"
			],
			"answer": "I am going to plan my week.",
			"why": "الفاعل ثم am ثم going to ثم المصدر."
		},
		{
			"kind": "choice",
			"q": "___ they going to accept the invitation?",
			"options": [
				"Are",
				"Is",
				"Am",
				"Do"
			],
			"answer": 0,
			"why": "السؤال يبدأ بـ Are مع they."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك ستخطّط أسبوعك الليلة.",
			"accept": ["I am going to plan my week tonight.", "I am going to plan my week."],
			"why": "I am going to plan my week tonight."
		}
	],
	"quiz_ids": []
}, {
	"id": "A2G16",
	"order": 77,
	"level": "A2",
	"unit": "A2U8",
	"block": "H",
	"family": "A2-57",
	"title_ar": "المضارع المستمر للموعد المتفق عليه",
	"title_en": "present continuous for future arrangements",
	"book_ref": "",
	"rule_ar": "المضارع المستمر يصف موعدًا اتُّفق عليه مع شخص آخر في وقت محدد: I am meeting the dentist at six. الفرق أنه ليس خطة في رأسك وحدك، بل شيء ثبت في التقويم. ويُبنى من am أو is أو are ثم الفعل مع ing، ويأتي معه وقت أو يوم: on Tuesday, at noon. وللخطة وحدها نستخدم going to: I am going to plan my week. والسؤال: Are you meeting him at noon?",
	"forms": [
		{
			"label": "موعد",
			"example": "I am meeting the dentist at six."
		},
		{
			"label": "نفي",
			"example": "She is not coming to the concert."
		},
		{
			"label": "سؤال",
			"example": "Are you meeting him at noon?"
		},
		{
			"label": "الفرق",
			"example": "I am going to plan it. (خطة) / I am meeting him at six. (موعد)"
		}
	],
	"common_mistake_ar": "الخطأ|I meeting the dentist on Tuesday.\nالصواب|I am meeting the dentist on Tuesday.",
	"example": "I am meeting the dentist at six. / She is not coming to the concert. / Are you meeting him at noon?",
	"examples": [
		"I am meeting the dentist at six.",
		"She is not coming to the concert.",
		"Are you meeting him at noon?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ meeting the dentist at six.",
			"options": [
				"am",
				"is",
				"are",
				"be"
			],
			"answer": 0,
			"why": "مع I نستخدم am ثم الفعل مع ing."
		},
		{
			"kind": "choice",
			"q": "We ___ having lunch with my aunt on Friday.",
			"options": [
				"are",
				"am",
				"is",
				"be"
			],
			"answer": 0,
			"why": "مع we نستخدم are."
		},
		{
			"kind": "fix",
			"wrong": "She meeting the dentist on Tuesday.",
			"accept": ["She is meeting the dentist on Tuesday."],
			"why": "المضارع المستمر يحتاج is قبل الفعل مع ing."
		},
		{
			"kind": "order",
			"tokens": [
				"noon",
				"the",
				"meeting",
				"at",
				"dentist",
				".",
				"I",
				"am"
			],
			"answer": "I am meeting the dentist at noon.",
			"why": "الفاعل ثم am ثم الفعل مع ing ثم الموعد."
		},
		{
			"kind": "choice",
			"q": "___ you coming to the wedding on Saturday?",
			"options": [
				"Are",
				"Is",
				"Am",
				"Do"
			],
			"answer": 0,
			"why": "السؤال يبدأ بـ Are مع you."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك تقابل طبيب الأسنان عند الظهر.",
			"accept": ["I am meeting the dentist at noon.", "I'm meeting the dentist at noon."],
			"why": "I am meeting the dentist at noon."
		}
	],
	"quiz_ids": []
}];
// src/data/a2u8dialogues.ts
var A2U8_DIALOGUES = [
	{
		"id": "D66",
		"title_ar": "على الهاتف: موعد عند طبيب الأسنان",
		"title_en": "On the phone: an appointment with the dentist",
		"scene_ar": "تتصل بعيادة أسنان لتحدد موعدًا في الأسبوع القادم.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Hello. I would like to arrange an appointment with the dentist.",
				"ar": "أهلًا. أريد أن أرتّب موعدًا مع طبيب الأسنان."
			},
			{
				"who": "B",
				"en": "Of course. Are you free on Tuesday?",
				"ar": "بالتأكيد. هل أنت متفرّغ الثلاثاء؟"
			},
			{
				"who": "A",
				"en": "Tuesday is a weekday, so I am at work. Can you spare a slot after six?",
				"ar": "الثلاثاء يوم عمل، فأنا في العمل. هل يمكنك أن تتيح موعدًا بعد السادسة؟"
			},
			{
				"who": "B",
				"en": "Yes, at six sharp. Shall I write it in the diary?",
				"ar": "نعم، في السادسة بالضبط. هل أكتبه في مفكّرة المواعيد؟"
			},
			{
				"who": "A",
				"en": "Please do. Can I book the same day next week?",
				"ar": "من فضلك. هل يمكنني الحجز في اليوم نفسه الأسبوع القادم؟"
			},
			{
				"who": "B",
				"en": "Yes. I will put it in the calendar and remind you the day before.",
				"ar": "نعم. سأضعه في التقويم وأذكّرك قبل الموعد بيوم."
			},
			{
				"who": "A",
				"en": "Thank you. How much is it?",
				"ar": "شكرًا. كم تكلفته؟"
			},
			{
				"who": "B",
				"en": "Fifty dollars. Do you want to pay in advance?",
				"ar": "خمسون دولارًا. هل تريد الدفع مسبقًا؟"
			},
			{
				"who": "A",
				"en": "No, I will pay at the desk. I do not want to forget.",
				"ar": "لا، سأدفع عند المكتب. لا أريد أن أنسى."
			},
			{
				"who": "B",
				"en": "Fine. Please do not be late, the dentist is busy.",
				"ar": "حسن. من فضلك لا تتأخر، فطبيب الأسنان مشغول."
			},
			{
				"who": "A",
				"en": "I will be on time. Thank you.",
				"ar": "سأكون في الموعد. شكرًا."
			},
			{
				"who": "B",
				"en": "You are welcome. See you on Tuesday at six.",
				"ar": "على الرحب والسعة. أراك الثلاثاء في السادسة."
			}
		]
	},
	{
		"id": "D67",
		"title_ar": "نفس الأسبوع، بسرعة طبيعية",
		"title_en": "The same week, at natural speed",
		"scene_ar": "نفس المكالمة ونفس الأسبوع، بسرعة الكلام العادية، وفيه الزفاف والحفل والمقابلة والرحلة.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Hello, it is about next week. I want to arrange two things.",
				"ar": "أهلًا، الأمر بخصوص الأسبوع القادم. أريد أن أرتّب أمرين."
			},
			{
				"who": "B",
				"en": "Go ahead. I have the calendar open.",
				"ar": "تفضّل. التقويم مفتوح أمامي."
			},
			{
				"who": "A",
				"en": "First, the dentist. I need an appointment, and I would like a slot in the morning if you have one.",
				"ar": "أولًا، طبيب الأسنان. أحتاج موعدًا، وأريد موعدًا متاحًا في الصباح إن كان عندك."
			},
			{
				"who": "B",
				"en": "Tuesday is full, but Thursday at noon is free. Is that a weekday you can spare?",
				"ar": "الثلاثاء مكتمل، لكن الخميس عند الظهر متاح. هل هذا يوم عمل تستطيع أن تتيحه؟"
			},
			{
				"who": "A",
				"en": "Thursday is fine. Please book it and send me a reminder, because I always forget.",
				"ar": "الخميس مناسب. من فضلك احجزه وأرسل لي تذكيرًا، لأني أنسى دائمًا."
			},
			{
				"who": "B",
				"en": "Done. I will leave a voicemail to remind you, and reply to your message today.",
				"ar": "تم. سأترك رسالة صوتية لأذكّرك، وأردّ على رسالتك اليوم."
			},
			{
				"who": "A",
				"en": "Thank you. Second, my sister's wedding is on the Saturday after next, and my aunt will host it.",
				"ar": "شكرًا. ثانيًا، زفاف أختي في السبت بعد القادم، وخالتي ستستضيفه."
			},
			{
				"who": "B",
				"en": "A fortnight from now? That is the same day as the concert.",
				"ar": "بعد أسبوعين من الآن؟ هذا هو اليوم نفسه الذي فيه الحفل الموسيقي."
			},
			{
				"who": "A",
				"en": "I know, and the two clash. I have to decide which one to attend.",
				"ar": "أعرف، والاثنان يتعارضان. عليّ أن أقرّر أيّهما أحضر."
			},
			{
				"who": "B",
				"en": "Which is more important?",
				"ar": "أيّهما أهم؟"
			},
			{
				"who": "A",
				"en": "The wedding. I will accept the invitation and refuse the concert ticket, and invite a friend instead.",
				"ar": "الزفاف. سأقبل الدعوة وأرفض تذكرة الحفل، وأدعو صديقًا بدلًا من ذلك."
			},
			{
				"who": "B",
				"en": "Good. Do you want me to postpone the haircut to the Friday?",
				"ar": "جيد. تريد أن أؤجّل الحلاقة إلى الجمعة؟"
			},
			{
				"who": "A",
				"en": "Yes, please. And reschedule the interview? No, that one I cannot move.",
				"ar": "نعم من فضلك. وأعيد تحديد موعد المقابلة؟ لا، هذا لا أستطيع تحريكه."
			},
			{
				"who": "B",
				"en": "Right. The interview is at nine sharp on Monday, and the flight abroad is at four.",
				"ar": "صحيح. المقابلة في التاسعة بالضبط يوم الاثنين، والرحلة إلى الخارج في الرابعة."
			},
			{
				"who": "A",
				"en": "Then I need to plan the week carefully. My diary is a mess.",
				"ar": "إذن أحتاج أن أخطّط الأسبوع بعناية. مفكّرة مواعيدي فوضى."
			},
			{
				"who": "B",
				"en": "Let me help. I will make a schedule for you and check every booking.",
				"ar": "دعني أساعدك. سأضع لك جدول أعمال وأراجع كل حجز."
			},
			{
				"who": "A",
				"en": "Good. The theatre on Wednesday, the match on Thursday, and the gym on Friday.",
				"ar": "جيد. المسرح الأربعاء، والمباراة الخميس، والصالة الرياضية الجمعة."
			},
			{
				"who": "B",
				"en": "That is a lot, and the venue is far. The gym class is weekly, the gallery visit is monthly, and the concert is annual, so this week is unusual.",
				"ar": "هذا كثير، والمكان بعيد. دَرْس الصالة أسبوعي، وزيارة صالة العرض شهرية، والحفل الموسيقي سنوي، فهذا الأسبوع غير معتاد."
			},
			{
				"who": "A",
				"en": "I know. And the ceremony on Saturday is the important one. If there is a delay on the train, I will be late for the theatre.",
				"ar": "أعرف. والمراسم يوم السبت هي المهمة. إن كان هناك تأخير في القطار، سأتأخر على المسرح."
			},
			{
				"who": "B",
				"en": "Then travel in advance and hold a seat in the front row. And do not forget the anniversary on Sunday.",
				"ar": "إذن سافر مسبقًا واحتفظ بمقعد في الصف الأول. ولا تنسَ الذكرى السنوية يوم الأحد."
			}
		]
	},
	{
		"id": "D68",
		"title_ar": "في الصباح التالي: الأسبوع يتعارض",
		"title_en": "The next morning: the week clashes",
		"scene_ar": "في الصباح التالي. تحكي لصديقك ما رتّبته، وأين تعارضت المواعيد.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Did you arrange the dentist and the haircut, and did the clinic reply?",
				"ar": "هل رتّبت موعد طبيب الأسنان والحلاقة، وهل ردّت العيادة؟"
			},
			{
				"who": "B",
				"en": "Yes, on Thursday at noon, and they will remind me the day before. The venue is near my office.",
				"ar": "نعم، الخميس عند الظهر، وسيذكّرونني قبل الموعد بيوم. المكان قريب من مكتبي."
			},
			{
				"who": "A",
				"en": "And the wedding? Is it still a fortnight away?",
				"ar": "والزفاف؟ هل ما زال بعد أسبوعين؟"
			},
			{
				"who": "B",
				"en": "Yes. I will accept the invitation. My aunt will host it, and the ceremony starts at five sharp.",
				"ar": "نعم. سأقبل الدعوة. خالتي ستستضيفه، والمراسم تبدأ في الخامسة بالضبط."
			},
			{
				"who": "A",
				"en": "Are you free on the Friday after?",
				"ar": "هل أنت متفرّغ الجمعة التالية؟"
			},
			{
				"who": "B",
				"en": "No, I have an interview. I cannot postpone it.",
				"ar": "لا، لديّ مقابلة. لا أستطيع تأجيلها."
			},
			{
				"who": "A",
				"en": "What about the concert and the match? Will you attend either of them?",
				"ar": "وماذا عن الحفل الموسيقي والمباراة؟ هل ستحضر أحدهما؟"
			},
			{
				"who": "B",
				"en": "I decided to refuse the ticket, because it clashes with the wedding.",
				"ar": "قرّرت أن أرفض التذكرة، لأنها تتعارض مع الزفاف."
			},
			{
				"who": "A",
				"en": "Good. Do you want to invite a friend instead?",
				"ar": "جيد. تريد أن تدعو صديقًا بدلًا من ذلك؟"
			},
			{
				"who": "B",
				"en": "Yes. I will leave a voicemail and offer the ticket to Omar.",
				"ar": "نعم. سأترك رسالة صوتية وأعرض التذكرة على عمر."
			},
			{
				"who": "A",
				"en": "And your diary? Is the week full?",
				"ar": "ومفكّرة مواعيدك؟ هل الأسبوع مكتمل؟"
			},
			{
				"who": "B",
				"en": "Very full. I made a schedule: the gym is weekly, the gallery is monthly, the theatre is on Wednesday, and the flight abroad is on Sunday.",
				"ar": "مكتمل جدًا. وضعت جدولًا: الصالة الرياضية أسبوعية، وصالة العرض شهرية، والمسرح يوم الأربعاء، والرحلة إلى الخارج يوم الأحد."
			},
			{
				"who": "A",
				"en": "Then plan carefully, reschedule what you can, expect a delay, and do not be late.",
				"ar": "إذن خطّط بعناية، وأعد تحديد ما تستطيع، وتوقّع تأخيرًا، ولا تتأخر."
			},
			{
				"who": "B",
				"en": "I will check the booking, leave in advance, hold a seat in the front row, and not forget the anniversary.",
				"ar": "سأراجع الحجز، وأخرج مسبقًا، وأحتفظ بمقعد في الصف الأول، ولن أنسى الذكرى السنوية."
			}
		]
	}
];
// src/data/b1u1.ts
var B1U1 = [
	{
		"id": "B1U1-1",
		"unit": "B1U1",
		"en": "amazed",
		"ar": "مذهول",
		"pos": "صفة",
		"ex_en": "I have never been so amazed.",
		"ex_ar": "لم أكن مذهولًا هكذا من قبل.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-2",
		"unit": "B1U1",
		"en": "disappointed",
		"ar": "خائب الأمل",
		"pos": "صفة",
		"ex_en": "I have been disappointed more than once.",
		"ex_ar": "كنت خائب الأمل أكثر من مرة.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-3",
		"unit": "B1U1",
		"en": "embarrassed",
		"ar": "محرَج",
		"pos": "صفة",
		"ex_en": "I have never felt so embarrassed.",
		"ex_ar": "لم أشعر يومًا أنني محرَج هكذا.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-4",
		"unit": "B1U1",
		"en": "proud",
		"ar": "فخور",
		"pos": "صفة",
		"ex_en": "I have been proud of this for years.",
		"ex_ar": "أنا فخور بهذا منذ سنوات.",
		"text": "D70",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-5",
		"unit": "B1U1",
		"en": "relieved",
		"ar": "مرتاح",
		"pos": "صفة",
		"ex_en": "I have felt relieved since the exam ended.",
		"ex_ar": "كنت مرتاحًا بعد أن عرفت النتيجة.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-6",
		"unit": "B1U1",
		"en": "nervous",
		"ar": "متوتر",
		"pos": "صفة",
		"ex_en": "I have been nervous all week.",
		"ex_ar": "كنت متوترًا طوال الأسبوع.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-7",
		"unit": "B1U1",
		"en": "confident",
		"ar": "واثق",
		"pos": "صفة",
		"ex_en": "I have become more confident this year.",
		"ex_ar": "أصبحت واثقًا أكثر هذا العام.",
		"text": "D69",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-8",
		"unit": "B1U1",
		"en": "curious",
		"ar": "فضولي",
		"pos": "صفة",
		"ex_en": "I have always been curious about that.",
		"ex_ar": "كنت فضوليًا تجاه ذلك دائمًا.",
		"text": "D69",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-9",
		"unit": "B1U1",
		"en": "impressed",
		"ar": "معجب",
		"pos": "صفة",
		"ex_en": "I have been impressed by her work.",
		"ex_ar": "كنت معجبًا بعملها.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-10",
		"unit": "B1U1",
		"en": "satisfied",
		"ar": "راضٍ",
		"pos": "صفة",
		"ex_en": "I have not been satisfied with my answer.",
		"ex_ar": "لم أكن راضيًا عن جوابي.",
		"text": "D70",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-11",
		"unit": "B1U1",
		"en": "jealous",
		"ar": "غيران",
		"pos": "صفة",
		"ex_en": "I have never been jealous of anyone.",
		"ex_ar": "لم أكن غيران من أحد قط.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-12",
		"unit": "B1U1",
		"en": "delighted",
		"ar": "مسرور",
		"pos": "صفة",
		"ex_en": "I have been delighted with the news.",
		"ex_ar": "كنت مسرورًا بالخبر.",
		"text": "D71",
		"group": "الشعور بعد التجربة",
		"src": "added",
		"section": "B1U1S1"
	},
	{
		"id": "B1U1-13",
		"unit": "B1U1",
		"en": "achievement",
		"ar": "إنجاز",
		"pos": "اسم",
		"ex_en": "Finishing the course has been my biggest achievement.",
		"ex_ar": "كان إتمام الدورة أكبر إنجاز لي.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-14",
		"unit": "B1U1",
		"en": "achieve",
		"ar": "يحقّق",
		"pos": "فعل",
		"ex_en": "I have achieved more than I expected.",
		"ex_ar": "حقّقت أكثر مما توقّعت.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-15",
		"unit": "B1U1",
		"en": "succeed",
		"ar": "ينجح",
		"pos": "فعل",
		"ex_en": "I have tried, but I have not succeeded yet.",
		"ex_ar": "حاولت، لكنني لم أنجح بعد.",
		"text": "D69",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-16",
		"unit": "B1U1",
		"en": "success",
		"ar": "نجاح",
		"pos": "اسم",
		"ex_en": "The evening has been a success.",
		"ex_ar": "كانت الأمسية نجاحًا.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-17",
		"unit": "B1U1",
		"en": "fail",
		"ar": "يفشل",
		"pos": "فعل",
		"ex_en": "I have failed an exam before.",
		"ex_ar": "فشلت في امتحان من قبل.",
		"text": "D69",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-18",
		"unit": "B1U1",
		"en": "result",
		"ar": "نتيجة",
		"pos": "اسم",
		"ex_en": "I have not heard the result yet.",
		"ex_ar": "لم أسمع النتيجة بعد.",
		"text": "D69",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-19",
		"unit": "B1U1",
		"en": "improve",
		"ar": "يتحسّن",
		"pos": "فعل",
		"ex_en": "My English has improved since I started.",
		"ex_ar": "تحسّنت لغتي الإنجليزية منذ أن بدأت.",
		"text": "D69",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-20",
		"unit": "B1U1",
		"en": "realise",
		"ar": "يدرك",
		"pos": "فعل",
		"ex_en": "I have just realised what happened.",
		"ex_ar": "أدركت للتو ما حدث.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-21",
		"unit": "B1U1",
		"en": "opportunity",
		"ar": "فرصة",
		"pos": "اسم",
		"ex_en": "I have never had an opportunity like this.",
		"ex_ar": "لم تتح لي فرصة كهذه.",
		"text": "D69",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-22",
		"unit": "B1U1",
		"en": "decision",
		"ar": "قرار",
		"pos": "اسم",
		"ex_en": "I have made my decision.",
		"ex_ar": "اتخذت قراري.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-23",
		"unit": "B1U1",
		"en": "challenge",
		"ar": "تحدٍّ",
		"pos": "اسم",
		"ex_en": "The new job has been a real challenge.",
		"ex_ar": "كان العمل الجديد تحدّيًا حقيقيًا.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-24",
		"unit": "B1U1",
		"en": "experience",
		"ar": "خبرة",
		"pos": "اسم",
		"ex_en": "I have gained a lot of experience this year.",
		"ex_ar": "اكتسبت خبرة كبيرة هذا العام.",
		"text": "D70",
		"group": "ما تحقّق وما لم يتحقّق",
		"src": "added",
		"section": "B1U1S2"
	},
	{
		"id": "B1U1-25",
		"unit": "B1U1",
		"en": "recently",
		"ar": "مؤخرًا",
		"pos": "ظرف",
		"ex_en": "I have recently changed my routine.",
		"ex_ar": "غيّرت روتيني مؤخرًا.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-26",
		"unit": "B1U1",
		"en": "immediately",
		"ar": "فورًا",
		"pos": "ظرف",
		"ex_en": "I have answered every message immediately.",
		"ex_ar": "أجبت عن كل رسالة فورًا.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-27",
		"unit": "B1U1",
		"en": "moment",
		"ar": "لحظة",
		"pos": "اسم",
		"ex_en": "I have waited for this moment for years.",
		"ex_ar": "انتظرت هذه اللحظة سنوات.",
		"text": "D70",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-28",
		"unit": "B1U1",
		"en": "ages",
		"ar": "سنوات طويلة",
		"pos": "اسم",
		"ex_en": "I have known him for ages.",
		"ex_ar": "أعرفه منذ سنوات طويلة.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-29",
		"unit": "B1U1",
		"en": "journey",
		"ar": "رحلة",
		"pos": "اسم",
		"ex_en": "The journey has taken four hours.",
		"ex_ar": "استغرقت الرحلة أربع ساعات.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-30",
		"unit": "B1U1",
		"en": "competition",
		"ar": "مسابقة",
		"pos": "اسم",
		"ex_en": "I have entered a competition once.",
		"ex_ar": "شاركت في مسابقة مرة واحدة.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-31",
		"unit": "B1U1",
		"en": "prize",
		"ar": "جائزة",
		"pos": "اسم",
		"ex_en": "I have never won a prize.",
		"ex_ar": "لم أفز بجائزة قط.",
		"text": "D71",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-32",
		"unit": "B1U1",
		"en": "discover",
		"ar": "يكتشف",
		"pos": "فعل",
		"ex_en": "I have discovered a new way to study.",
		"ex_ar": "اكتشفت طريقة جديدة للدراسة.",
		"text": "D70",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-33",
		"unit": "B1U1",
		"en": "wonder",
		"ar": "يتساءل",
		"pos": "فعل",
		"ex_en": "I have often wondered about that.",
		"ex_ar": "كثيرًا ما تساءلت عن ذلك.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-34",
		"unit": "B1U1",
		"en": "occasion",
		"ar": "مناسبة",
		"pos": "اسم",
		"ex_en": "I have only worn this on one occasion.",
		"ex_ar": "لبست هذا في مناسبة واحدة فقط.",
		"text": "D69",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-35",
		"unit": "B1U1",
		"en": "memory",
		"ar": "ذكرى",
		"pos": "اسم",
		"ex_en": "I have kept that as a happy memory.",
		"ex_ar": "احتفظت بذلك كذكرى سعيدة.",
		"text": "D70",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	},
	{
		"id": "B1U1-36",
		"unit": "B1U1",
		"en": "luck",
		"ar": "حظ",
		"pos": "اسم",
		"ex_en": "I have had good luck with this teacher.",
		"ex_ar": "كان حظي جيدًا مع هذا المعلّم.",
		"text": "D70",
		"group": "الوقت والتجربة",
		"src": "added",
		"section": "B1U1S3"
	}
];
var B1U1_PATTERNS = [
	{
		"id": "B1U1-P1",
		"unit": "B1U1",
		"frame": "Have you ever + past participle?",
		"en": "Have you ever tried something like this?",
		"ar": "هل جرّبت شيئًا كهذا من قبل؟",
		"when_ar": "تسأل عن تجربة في العمر كله",
		"src": "added"
	},
	{
		"id": "B1U1-P2",
		"unit": "B1U1",
		"frame": "I have never + past participle.",
		"en": "I have never won a prize.",
		"ar": "لم أفز بجائزة قط.",
		"when_ar": "تنفي تجربة كاملة",
		"src": "added"
	},
	{
		"id": "B1U1-P3",
		"unit": "B1U1",
		"frame": "I have just + past participle.",
		"en": "I have just finished the course.",
		"ar": "أنهيت الدورة الآن.",
		"when_ar": "تخبر بشيء انتهى قبل لحظة",
		"src": "added"
	},
	{
		"id": "B1U1-P4",
		"unit": "B1U1",
		"frame": "I have already + past participle.",
		"en": "I have already made my decision.",
		"ar": "اتخذت قراري بالفعل.",
		"when_ar": "تخبر أن الأمر سبق وانتهى",
		"src": "added"
	},
	{
		"id": "B1U1-P5",
		"unit": "B1U1",
		"frame": "I have not + past participle + yet.",
		"en": "I have not heard the result yet.",
		"ar": "لم أسمع النتيجة بعد.",
		"when_ar": "تقول إن الأمر لم يحدث حتى الآن",
		"src": "added"
	},
	{
		"id": "B1U1-P6",
		"unit": "B1U1",
		"frame": "I have + past participle + for + period.",
		"en": "I have known him for ages.",
		"ar": "أعرفه منذ سنوات طويلة.",
		"when_ar": "تذكر مدة مستمرة",
		"src": "added"
	},
	{
		"id": "B1U1-P7",
		"unit": "B1U1",
		"frame": "I have + past participle + since + point in time.",
		"en": "I have worked here since 2019.",
		"ar": "أعمل هنا منذ عَام ٢٠١٩.",
		"when_ar": "تذكر بداية ممتدة إلى الآن",
		"src": "added"
	},
	{
		"id": "B1U1-P8",
		"unit": "B1U1",
		"frame": "How long have you + past participle?",
		"en": "How long have you lived here?",
		"ar": "منذ متى تسكن هنا؟",
		"when_ar": "تسأل عن مدة",
		"src": "added"
	},
	{
		"id": "B1U1-P9",
		"unit": "B1U1",
		"frame": "Have you + past participle + yet?",
		"en": "Have you finished the exercise yet?",
		"ar": "هل أنهيت التمرين بعد؟",
		"when_ar": "تسأل هل انتهى الأمر",
		"src": "added"
	},
	{
		"id": "B1U1-P10",
		"unit": "B1U1",
		"frame": "It is the first time I have + past participle.",
		"en": "It is the first time I have felt so confident.",
		"ar": "هذه أول مرة أشعر بهذه الثقة.",
		"when_ar": "تعلّق على تجربة أولى",
		"src": "added"
	}
];
var B1U1_UNIT = {
	"id": "B1U1",
	"level": "B1",
	"title_ar": "الحاضر التام: الخبرة",
	"title_en": "The present perfect: experience",
	"goal_ar": "تتحدث عن تجاربك: ما فعلته في حياتك، وما لم تفعله بعد، ومنذ متى، وكيف شعرت.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U1.map((w) => w.id),
	"sections": [
		{
			"id": "B1U1S1",
			"title_ar": "الشعور بعد التجربة",
			"vocab_ids": B1U1.filter((w) => w.section === "B1U1S1").map((w) => w.id)
		},
		{
			"id": "B1U1S2",
			"title_ar": "ما تحقّق وما لم يتحقّق",
			"vocab_ids": B1U1.filter((w) => w.section === "B1U1S2").map((w) => w.id)
		},
		{
			"id": "B1U1S3",
			"title_ar": "الوقت والتجربة",
			"vocab_ids": B1U1.filter((w) => w.section === "B1U1S3").map((w) => w.id)
		}
	]
};
// src/data/b1u1grammar.ts
var B1U1_GRAMMAR = [{
	"id": "B1G1",
	"order": 78,
	"level": "B1",
	"unit": "B1U1",
	"block": "H",
	"family": "A2-59",
	"title_ar": "الحاضر التام: ما هو ومتى نستخدمه",
	"title_en": "the present perfect: what it is and when",
	"book_ref": "book B1 unit 1, p29",
	"rule_ar": "الحاضر التام يربط الماضي بالآن: عمل حدث في وقت غير محدد، أو بدأ في الماضي وما زال، أو انتهى الآن وأثره أمامنا. يُبنى من have أو has ثم التصريف الثالث للفعل: I have watched the match. والنفي: I have not watched it. والسؤال: Have you watched it? ولا نذكر وقتًا منتهيًا معه: لا نقول yesterday مع الحاضر التام.",
	"forms": [
		{
			"label": "مثبت",
			"example": "I have watched the match. / She has eaten lunch."
		},
		{
			"label": "نفي",
			"example": "I have not watched it. / He has not finished."
		},
		{
			"label": "سؤال",
			"example": "Have you watched it? / Has she eaten?"
		},
		{
			"label": "التصريف الثالث",
			"example": "watched / eaten / been / gone / written"
		}
	],
	"common_mistake_ar": "الخطأ|I have watched the match yesterday.\nالصواب|I watched the match yesterday.",
	"example": "I have watched the match. / She has eaten lunch. / Have you finished your homework?",
	"examples": [
		"I have watched the match.",
		"She has eaten lunch.",
		"Have you finished your homework?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ watched the match.",
			"options": [
				"have",
				"has",
				"am",
				"do"
			],
			"answer": 0,
			"why": "مع I نستخدم have ثم التصريف الثالث."
		},
		{
			"kind": "choice",
			"q": "She ___ eaten lunch.",
			"options": [
				"has",
				"have",
				"is",
				"does"
			],
			"answer": 0,
			"why": "مع she نستخدم has."
		},
		{
			"kind": "fix",
			"wrong": "I have watched the match yesterday.",
			"accept": ["I watched the match yesterday."],
			"why": "مع وقت منتهٍ مثل yesterday نستخدم الماضي البسيط، لا الحاضر التام."
		},
		{
			"kind": "order",
			"tokens": [
				"homework",
				"my",
				".",
				"I",
				"have",
				"finished"
			],
			"answer": "I have finished my homework.",
			"why": "الفاعل ثم have ثم التصريف الثالث ثم المفعول."
		},
		{
			"kind": "answer",
			"q": "Have you finished your homework?",
			"options": [
				"Yes, I have.",
				"Yes, I do.",
				"Yes, I am.",
				"Yes, I did."
			],
			"answer": 0,
			"why": "الجواب القصير يعيد have نفسها: Yes, I have."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك شاهدت المباراة، دون ذكر وقت.",
			"accept": ["I have watched the match.", "I have watched the match already."],
			"why": "I have watched the match."
		}
	],
	"quiz_ids": []
}, {
	"id": "B1G2",
	"order": 79,
	"level": "B1",
	"unit": "B1U1",
	"block": "H",
	"family": "A2-60",
	"title_ar": "for و since و just و already و yet",
	"title_en": "for, since, just, already and yet",
	"book_ref": "book B1 unit 1, keyword pages",
	"rule_ar": "for تأخذ مدة: for two hours, for ten years. وsince تأخذ نقطة بداية: since 2016, since Sunday, since I was five. وjust و already يقفان بين have و التصريف الثالث: I have just eaten. وalready يمكن أن تأتي في آخر الجملة للتأكيد، وفي السؤال للتعبير عن الدهشة: Have you finished already? وyet تأتي في آخر النفي والسؤال: I have not finished yet. / Has he arrived yet?",
	"forms": [
		{
			"label": "for",
			"example": "I have lived here for ten years."
		},
		{
			"label": "since",
			"example": "I have lived here since 2016."
		},
		{
			"label": "just / already",
			"example": "I have just eaten. / I have already eaten."
		},
		{
			"label": "yet",
			"example": "I have not eaten yet. / Have you eaten yet?"
		}
	],
	"common_mistake_ar": "الخطأ|I have lived here since ten years.\nالصواب|I have lived here for ten years.",
	"example": "I have lived here for ten years. / I have lived here since 2016. / Have you eaten yet?",
	"examples": [
		"I have lived here for ten years.",
		"I have lived here since 2016.",
		"Have you eaten yet?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I have lived here ___ ten years.",
			"options": [
				"for",
				"since",
				"from",
				"during"
			],
			"answer": 0,
			"why": "ten years مدة، فتأخذ for."
		},
		{
			"kind": "choice",
			"q": "I have lived here ___ 2016.",
			"options": [
				"since",
				"for",
				"in",
				"at"
			],
			"answer": 0,
			"why": "2016 نقطة بداية، فتأخذ since."
		},
		{
			"kind": "fix",
			"wrong": "I have lived here since ten years.",
			"accept": ["I have lived here for ten years."],
			"why": "المدة تأخذ for، والنقطة الزمنية تأخذ since."
		},
		{
			"kind": "order",
			"tokens": [
				"eaten",
				"have",
				"I",
				"already"
			],
			"answer": "I have already eaten.",
			"why": "already بين have والتصريف الثالث."
		},
		{
			"kind": "choice",
			"q": "He has not finished his homework ___.",
			"options": [
				"yet",
				"already",
				"just",
				"since"
			],
			"answer": 0,
			"why": "في النفي تأتي yet في آخر الجملة."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك تسكن هنا منذ عَام ٢٠١٦.",
			"accept": ["I have lived here since 2016.", "I have lived here since two thousand and sixteen."],
			"why": "I have lived here since 2016."
		}
	],
	"quiz_ids": []
}];
// src/data/b1u1dialogues.ts
var B1U1_DIALOGUES = [
	{
		"id": "D69",
		"title_ar": "بعد يوم التدريب",
		"title_en": "After a training day",
		"scene_ar": "شخصان يخرجان من يوم تدريب: واحد نجح وواحد رسب، وكل منهما يحكي بطريقته.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "How was the test?",
				"ar": "كيف كان الاختبار؟"
			},
			{
				"who": "B",
				"en": "Hard. I finished at four and I am still tired.",
				"ar": "صعب. انتهيت في الرابعة وما زلت متعبًا."
			},
			{
				"who": "A",
				"en": "I passed. I have just seen the result on the board.",
				"ar": "نجحت. رأيت النتيجة على اللوحة الآن."
			},
			{
				"who": "B",
				"en": "I failed. I had bad luck with the last two questions.",
				"ar": "أنا رسبت. لم يكن حظي جيدًا مع السؤالين الأخيرين."
			},
			{
				"who": "A",
				"en": "I am sorry. I was delighted when I passed, but I know how you feel.",
				"ar": "أنا آسف. كنت مسرورًا عندما نجحت، لكنني أعرف شعورك."
			},
			{
				"who": "B",
				"en": "Thank you. My brother is going to help me next week.",
				"ar": "شكرًا لك. أخي سيساعدني الأسبوع القادم."
			},
			{
				"who": "A",
				"en": "This course has been a real challenge for me too.",
				"ar": "كانت هذه الدورة تحدّيًا حقيقيًا لي أيضًا."
			},
			{
				"who": "B",
				"en": "I studied every evening for a month. It was not enough.",
				"ar": "درست كل مساء لمدة شهر. لم يكن كافيًا."
			},
			{
				"who": "A",
				"en": "What are you doing now?",
				"ar": "ماذا تفعل الآن؟"
			},
			{
				"who": "B",
				"en": "I am waiting for the teacher. I want to ask for another opportunity.",
				"ar": "أنتظر المعلّمة. أريد أن أطلب فرصة أخرى."
			},
			{
				"who": "A",
				"en": "That is a good decision. I asked for one last year.",
				"ar": "هذا قرار جيد. أنا طلبت واحدة العام الماضي."
			},
			{
				"who": "B",
				"en": "I have never failed a test before.",
				"ar": "لم أرسب في اختبار من قبل."
			},
			{
				"who": "A",
				"en": "You have improved since Monday. I saw your first paper.",
				"ar": "تحسّنت منذ الاثنين. رأيت ورقتك الأولى."
			},
			{
				"who": "B",
				"en": "I was nervous this morning. I could not sleep.",
				"ar": "كنت متوترًا هذا الصباح. لم أستطع النوم."
			},
			{
				"who": "A",
				"en": "The room was very quiet. Were the others from the competition there?",
				"ar": "كانت القاعة هادئة جدًا. هل كان الآخرون من المسابقة هناك؟"
			},
			{
				"who": "B",
				"en": "Yes, two of them. They left immediately after the test.",
				"ar": "نعم، اثنان منهم. خرجا فورًا بعد الاختبار."
			},
			{
				"who": "A",
				"en": "One of them won a prize last year. She is very confident.",
				"ar": "واحدة منهم فازت بجائزة العام الماضي. هي واثقة جدًا."
			},
			{
				"who": "B",
				"en": "I am curious about how she prepares. I am a little jealous. I have wondered about her results.",
				"ar": "أنا فضولي بشأن كيف تستعد. أنا غيران قليلًا. تساءلت عن نتائجها."
			},
			{
				"who": "A",
				"en": "I have known the teacher for ages. She will help you.",
				"ar": "أعرف المعلّمة منذ سنوات طويلة. ستساعدك."
			},
			{
				"who": "B",
				"en": "She has had a good year with this group. I have had a bad one.",
				"ar": "كان عامها جيدًا مع هذه المجموعة. وعامي كان سيئًا."
			},
			{
				"who": "A",
				"en": "You will succeed next time. Passing it will be a real achievement.",
				"ar": "ستنجح المرة القادمة. النجاح فيه سيكون إنجازًا حقيقيًا."
			},
			{
				"who": "B",
				"en": "I have just realised something. I have no experience of tests like this.",
				"ar": "أدركت شيئًا للتو. ليست لديّ خبرة باختبارات كهذه."
			},
			{
				"who": "A",
				"en": "The journey home takes two hours. I answered my messages on the train.",
				"ar": "رحلة العودة تستغرق ساعتين. أجبت عن رسائلي في القطار."
			},
			{
				"who": "B",
				"en": "I will keep this moment as a memory. I have recently discovered that I like tests.",
				"ar": "سأحتفظ بهذه اللحظة. اكتشفت مؤخرًا أنني أحب الاختبارات."
			}
		]
	},
	{
		"id": "D70",
		"title_ar": "حكاية صاحب متجرين",
		"title_en": "The story of a shopkeeper",
		"scene_ar": "حوار عن سنوات العمل: البداية، والفرصة الأولى، والفشل، وما بقي حتى اليوم.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "When did you start here?",
				"ar": "متى بدأت هنا؟"
			},
			{
				"who": "B",
				"en": "I started in 2019. I have known this street for ages.",
				"ar": "بدأت عَام ٢٠١٩. أعرف هذا الشارع منذ سنوات طويلة."
			},
			{
				"who": "A",
				"en": "Did you always live in this city?",
				"ar": "هل سكنت هذه المدينة دائمًا؟"
			},
			{
				"who": "B",
				"en": "I moved here twelve years ago. Before that I lived in the south.",
				"ar": "انتقلت إلى هنا قبل اثني عشر عامًا. قبل ذلك سكنت في الجنوب."
			},
			{
				"who": "A",
				"en": "Did anyone give you an opportunity at the start?",
				"ar": "هل أعطاك أحد فرصة في البداية؟"
			},
			{
				"who": "B",
				"en": "A neighbour gave me the first one. I have recently thanked him for it.",
				"ar": "أعطاني الجار أول فرصة. شكرته عليها مؤخرًا."
			},
			{
				"who": "A",
				"en": "What was your biggest achievement in that time?",
				"ar": "ما أكبر إنجاز لك في هذه المدة؟"
			},
			{
				"who": "B",
				"en": "I opened two small shops. That was my best achievement.",
				"ar": "فتحت متجرين صغيرين. كان هذا أفضل إنجاز لي."
			},
			{
				"who": "A",
				"en": "Did you have any failures?",
				"ar": "هل مررت بأي فشل؟"
			},
			{
				"who": "B",
				"en": "I failed twice. I was disappointed with myself.",
				"ar": "فشلت مرتين. كنت خائب الأمل من نفسي."
			},
			{
				"who": "A",
				"en": "What did you discover about yourself?",
				"ar": "ماذا اكتشفت عن نفسك؟"
			},
			{
				"who": "B",
				"en": "I discovered that I work better with people.",
				"ar": "اكتشفت أنني أعمل بشكل أفضل مع الناس."
			},
			{
				"who": "A",
				"en": "Was there a lucky moment?",
				"ar": "هل كانت هناك لحظة حظ؟"
			},
			{
				"who": "B",
				"en": "I have had a lot of luck. I have never forgotten one occasion.",
				"ar": "كان حظي كبيرًا. لم أنسَ مناسبة واحدة."
			},
			{
				"who": "A",
				"en": "Was the journey difficult?",
				"ar": "هل كانت الرحلة صعبة؟"
			},
			{
				"who": "B",
				"en": "It was a long journey. I enjoyed every moment.",
				"ar": "كانت رحلة طويلة. استمتعت بكل لحظة."
			},
			{
				"who": "A",
				"en": "Are you proud of the second shop?",
				"ar": "هل أنت فخور بالمتجر الثاني؟"
			},
			{
				"who": "B",
				"en": "I am proud of it, but I am not confident about the design.",
				"ar": "أنا فخور به، لكنني لست واثقًا من التصميم."
			},
			{
				"who": "A",
				"en": "What changed?",
				"ar": "ما الذي تغيّر؟"
			},
			{
				"who": "B",
				"en": "I have just realised it. I did not have the experience to plan well.",
				"ar": "أدركته للتو. لم تكن لديّ الخبرة للتخطيط الجيد."
			},
			{
				"who": "A",
				"en": "Did you get the success you wanted?",
				"ar": "هل حقّقت النجاح الذي أردته؟"
			},
			{
				"who": "B",
				"en": "I have had some success. I am satisfied with what I have achieved.",
				"ar": "حقّقت بعض النجاح. أنا راضٍ بما حقّقت."
			},
			{
				"who": "A",
				"en": "Were you amazed by your own start?",
				"ar": "هل كنت مذهولًا من بدايتك؟"
			},
			{
				"who": "B",
				"en": "I was amazed by the first month. I was embarrassed by my mistakes too.",
				"ar": "كنت مذهولًا من الشهر الأول. وكنت محرَجًا من أخطائي أيضًا."
			},
			{
				"who": "A",
				"en": "Did the result change your decision?",
				"ar": "هل غيّرت النتيجة قرارك؟"
			},
			{
				"who": "B",
				"en": "It did. I saw the result. I improved after that.",
				"ar": "نعم. رأيت النتيجة. تحسّنت بعد ذلك."
			},
			{
				"who": "A",
				"en": "What was the hardest part?",
				"ar": "ما أصعب جزء؟"
			},
			{
				"who": "B",
				"en": "The money was the challenge. I did not succeed at first.",
				"ar": "كان المال هو التحدي. لم أنجح في البداية."
			},
			{
				"who": "A",
				"en": "Do you still feel the same about the work?",
				"ar": "هل ما زلت تشعر نفس الشعور تجاه العمل؟"
			},
			{
				"who": "B",
				"en": "I feel relieved now. I was worried for two years.",
				"ar": "أشعر بالارتياح الآن. كنت قلقًا لمدة عامين."
			},
			{
				"who": "A",
				"en": "Who impressed you most in those years?",
				"ar": "من أعجبك أكثر في تلك السنوات؟"
			},
			{
				"who": "B",
				"en": "My wife. She was there every morning.",
				"ar": "زوجتي. كانت هناك كل صباح."
			}
		]
	},
	{
		"id": "D71",
		"title_ar": "بعد النتيجة",
		"title_en": "After the result",
		"scene_ar": "صديقان يتحدثان عن جائزة وصل خبرها للتوّ، وعن مشاعر كل منهما.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Did you hear the news?",
				"ar": "هل سمعت الخبر؟"
			},
			{
				"who": "B",
				"en": "I heard it an hour ago. I am still amazed.",
				"ar": "سمعته قبل ساعة. ما زلت مذهولًا."
			},
			{
				"who": "A",
				"en": "Have you won a prize before?",
				"ar": "هل فزت بجائزة من قبل؟"
			},
			{
				"who": "B",
				"en": "Never. This is the first time, and it is a big success for me.",
				"ar": "أبدًا. هذه أول مرة، وهو نجاح كبير لي."
			},
			{
				"who": "A",
				"en": "I was delighted when I read it.",
				"ar": "كنت مسرورًا عندما قرأته."
			},
			{
				"who": "B",
				"en": "I feel relieved now. I did not sleep well this week.",
				"ar": "أشعر بالارتياح الآن. لم أنم جيدًا هذا الأسبوع."
			},
			{
				"who": "A",
				"en": "Did you tell your family?",
				"ar": "هل أخبرت أهلك؟"
			},
			{
				"who": "B",
				"en": "I called them immediately. My mother is curious about everything.",
				"ar": "اتصلت بهم فورًا. أمي فضولية بشأن كل شيء."
			},
			{
				"who": "A",
				"en": "Were you embarrassed by all this attention?",
				"ar": "هل أحرجك كل هذا الاهتمام؟"
			},
			{
				"who": "B",
				"en": "A little. I have never liked big occasions.",
				"ar": "قليلًا. لم أحبّ يومًا المناسبات الكبيرة."
			},
			{
				"who": "A",
				"en": "Your answers impressed me this morning.",
				"ar": "أجوبتك أعجبتني هذا الصباح."
			},
			{
				"who": "B",
				"en": "I practised for months. I was nervous at the start.",
				"ar": "تدرّبت لأشهر. كنت متوترًا في البداية."
			},
			{
				"who": "A",
				"en": "Are you going to celebrate?",
				"ar": "هل ستحتفل؟"
			},
			{
				"who": "B",
				"en": "Tomorrow. I want to keep today as a memory first.",
				"ar": "غدًا. أريد أن أحتفظ باليوم كذكرى أولًا."
			},
			{
				"who": "A",
				"en": "I was wondering if you will try the competition again.",
				"ar": "كنت أتساءل إن كنت ستخوض المسابقة مرة أخرى."
			},
			{
				"who": "B",
				"en": "Yes. I have already decided.",
				"ar": "نعم. اتخذت قراري بالفعل."
			},
			{
				"who": "A",
				"en": "I was a little jealous, I must say.",
				"ar": "كنت غيران قليلًا، يجب أن أقول."
			},
			{
				"who": "B",
				"en": "I was disappointed last year. That made me work harder.",
				"ar": "كنت خائب الأمل العام الماضي. ذلك جعلني أعمل بجد أكثر."
			},
			{
				"who": "A",
				"en": "Have you realised how far you have come?",
				"ar": "هل أدركت كم تقدّمت؟"
			},
			{
				"who": "B",
				"en": "I have. I achieved what I wanted. I am satisfied with what I did.",
				"ar": "أدركت. حقّقت ما أردت. أنا راضٍ بما فعلت."
			},
			{
				"who": "A",
				"en": "I am proud of you.",
				"ar": "أنا فخور بك."
			},
			{
				"who": "B",
				"en": "You have been a good friend all year. I have told everyone about you.",
				"ar": "كنت صديقًا جيدًا طوال العام. أخبرت الجميع عنك."
			}
		]
	}
];
// src/data/b1u2.ts
var B1U2 = [
	{
		"id": "B1U2-1",
		"unit": "B1U2",
		"en": "habit",
		"ar": "عادة",
		"pos": "اسم",
		"ex_en": "I have a habit of walking every morning.",
		"ex_ar": "لديّ عادة أن أمشي كل صباح.",
		"text": "D72",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-2",
		"unit": "B1U2",
		"en": "routine",
		"ar": "روتين",
		"pos": "اسم",
		"ex_en": "My routine used to be different.",
		"ex_ar": "كان روتيني مختلفًا من قبل.",
		"text": "D73",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-3",
		"unit": "B1U2",
		"en": "custom",
		"ar": "تقليد",
		"pos": "اسم",
		"ex_en": "It is a custom in my family.",
		"ex_ar": "إنه تقليد في عائلتي.",
		"text": "D72",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-4",
		"unit": "B1U2",
		"en": "regularly",
		"ar": "بانتظام",
		"pos": "ظرف",
		"ex_en": "I used to run regularly.",
		"ex_ar": "كنت أجري بانتظام.",
		"text": "D73",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-5",
		"unit": "B1U2",
		"en": "daily",
		"ar": "يوميًا",
		"pos": "ظرف",
		"ex_en": "I read the news daily.",
		"ex_ar": "أقرأ الأخبار يوميًا.",
		"text": "D72",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-6",
		"unit": "B1U2",
		"en": "regular",
		"ar": "منتظم",
		"pos": "ظرف",
		"ex_en": "We have a regular meeting.",
		"ex_ar": "لدينا لقاء منتظم.",
		"text": "D73",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-7",
		"unit": "B1U2",
		"en": "rarely",
		"ar": "نادرًا",
		"pos": "ظرف",
		"ex_en": "I rarely watch television now.",
		"ex_ar": "نادرًا ما أشاهد التلفاز الآن.",
		"text": "D74",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-8",
		"unit": "B1U2",
		"en": "usually",
		"ar": "عادةً",
		"pos": "ظرف",
		"ex_en": "I usually get up at six.",
		"ex_ar": "عادةً أستيقظ في السادسة.",
		"text": "D74",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-9",
		"unit": "B1U2",
		"en": "tidy",
		"ar": "مرتّب",
		"pos": "صفة",
		"ex_en": "My desk is always tidy.",
		"ex_ar": "مكتبي مرتّب دائمًا.",
		"text": "D74",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-10",
		"unit": "B1U2",
		"en": "crowded",
		"ar": "مزدحم",
		"pos": "صفة",
		"ex_en": "My street used to be crowded.",
		"ex_ar": "كان شارعي مزدحمًا.",
		"text": "D72",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-11",
		"unit": "B1U2",
		"en": "mess",
		"ar": "فوضى",
		"pos": "اسم",
		"ex_en": "The kitchen was a mess.",
		"ex_ar": "كان المطبخ في فوضى.",
		"text": "D74",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-12",
		"unit": "B1U2",
		"en": "alarm",
		"ar": "منبّه",
		"pos": "اسم",
		"ex_en": "My alarm rings at five.",
		"ex_ar": "يرنّ منبّهي في الخامسة.",
		"text": "D72",
		"group": "عادات وروتين",
		"src": "added",
		"section": "B1U2S1"
	},
	{
		"id": "B1U2-13",
		"unit": "B1U2",
		"en": "childhood",
		"ar": "طفولة",
		"pos": "اسم",
		"ex_en": "I spent my childhood in a small town.",
		"ex_ar": "قضيت طفولتي في بلدة صغيرة.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-14",
		"unit": "B1U2",
		"en": "teenager",
		"ar": "مراهق",
		"pos": "اسم",
		"ex_en": "As a teenager, I played football every day.",
		"ex_ar": "كنت في المراهقة ألعب كرة القدم كل يوم.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-15",
		"unit": "B1U2",
		"en": "grow",
		"ar": "ينمو",
		"pos": "فعل",
		"ex_en": "Children grow fast.",
		"ex_ar": "الأطفال ينمون بسرعة.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-16",
		"unit": "B1U2",
		"en": "retire",
		"ar": "يتقاعد",
		"pos": "فعل",
		"ex_en": "My father retired last year.",
		"ex_ar": "تقاعد أبي العام الماضي.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-17",
		"unit": "B1U2",
		"en": "marriage",
		"ar": "زواج",
		"pos": "اسم",
		"ex_en": "Their marriage is strong.",
		"ex_ar": "زواجهما قوي.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-18",
		"unit": "B1U2",
		"en": "married",
		"ar": "متزوج",
		"pos": "صفة",
		"ex_en": "I have been married for ten years.",
		"ex_ar": "أنا متزوج منذ عشر سنوات.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-19",
		"unit": "B1U2",
		"en": "continue",
		"ar": "يستمر",
		"pos": "فعل",
		"ex_en": "I continued to work after the move.",
		"ex_ar": "استمررت في العمل بعد الانتقال.",
		"text": "D72",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-20",
		"unit": "B1U2",
		"en": "prefer",
		"ar": "يفضّل",
		"pos": "فعل",
		"ex_en": "I prefer the city now.",
		"ex_ar": "أفضّل المدينة الآن.",
		"text": "D74",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-21",
		"unit": "B1U2",
		"en": "move",
		"ar": "ينتقل",
		"pos": "فعل",
		"ex_en": "We moved here in 2015.",
		"ex_ar": "انتقلنا إلى هنا عَام ٢٠١٥.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-22",
		"unit": "B1U2",
		"en": "keep",
		"ar": "يحتفظ",
		"pos": "فعل",
		"ex_en": "I keep my old letters.",
		"ex_ar": "أحتفظ برسائلي القديمة.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-23",
		"unit": "B1U2",
		"en": "save",
		"ar": "يوفّر",
		"pos": "فعل",
		"ex_en": "I save a little every month.",
		"ex_ar": "أوفّر قليلًا كل شهر.",
		"text": "D73",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-24",
		"unit": "B1U2",
		"en": "waste",
		"ar": "يهدر",
		"pos": "فعل",
		"ex_en": "I used to waste a lot of time.",
		"ex_ar": "كنت أهدر وقتًا كثيرًا.",
		"text": "D72",
		"group": "مراحل الحياة",
		"src": "added",
		"section": "B1U2S2"
	},
	{
		"id": "B1U2-25",
		"unit": "B1U2",
		"en": "career",
		"ar": "مسار مهني",
		"pos": "اسم",
		"ex_en": "My career started in a factory.",
		"ex_ar": "بدأ مساري المهني في مصنع.",
		"text": "D73",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-26",
		"unit": "B1U2",
		"en": "salary",
		"ar": "راتب",
		"pos": "اسم",
		"ex_en": "My salary is better now.",
		"ex_ar": "راتبي أفضل الآن.",
		"text": "D73",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-27",
		"unit": "B1U2",
		"en": "factory",
		"ar": "مصنع",
		"pos": "اسم",
		"ex_en": "She works in a factory.",
		"ex_ar": "تعمل في مصنع.",
		"text": "D72",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-28",
		"unit": "B1U2",
		"en": "earn",
		"ar": "يكسب",
		"pos": "فعل",
		"ex_en": "I earn enough for the family.",
		"ex_ar": "أكسب ما يكفي للعائلة.",
		"text": "D72",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-29",
		"unit": "B1U2",
		"en": "own",
		"ar": "يملك",
		"pos": "فعل",
		"ex_en": "We own a small flat.",
		"ex_ar": "نملك شقة صغيرة.",
		"text": "D74",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-30",
		"unit": "B1U2",
		"en": "share",
		"ar": "يشارك",
		"pos": "فعل",
		"ex_en": "I share the flat with my brother.",
		"ex_ar": "أشارك الشقة مع أخي.",
		"text": "D74",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-31",
		"unit": "B1U2",
		"en": "allow",
		"ar": "يسمح",
		"pos": "فعل",
		"ex_en": "They do not allow pets here.",
		"ex_ar": "لا يسمحون بالحيوانات هنا.",
		"text": "D74",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-32",
		"unit": "B1U2",
		"en": "promise",
		"ar": "يوعد",
		"pos": "فعل",
		"ex_en": "He promised to visit.",
		"ex_ar": "وعد بالزيارة.",
		"text": "D72",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-33",
		"unit": "B1U2",
		"en": "polite",
		"ar": "مهذّب",
		"pos": "صفة",
		"ex_en": "The neighbours are polite.",
		"ex_ar": "الجيران مهذّبون.",
		"text": "D74",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-34",
		"unit": "B1U2",
		"en": "rude",
		"ar": "وقح",
		"pos": "صفة",
		"ex_en": "The driver was rude.",
		"ex_ar": "كان السائق وقحًا.",
		"text": "D74",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-35",
		"unit": "B1U2",
		"en": "lazy",
		"ar": "كسول",
		"pos": "صفة",
		"ex_en": "I used to be lazy in the morning.",
		"ex_ar": "كنت كسولًا في الصباح.",
		"text": "D72",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	},
	{
		"id": "B1U2-36",
		"unit": "B1U2",
		"en": "calm",
		"ar": "هادئ",
		"pos": "صفة",
		"ex_en": "My teacher was calm.",
		"ex_ar": "كان معلّمي هادئًا.",
		"text": "D73",
		"group": "العمل والصفات",
		"src": "added",
		"section": "B1U2S3"
	}
];
var B1U2_PATTERNS = [
	{
		"id": "B1U2-P1",
		"unit": "B1U2",
		"frame": "I used to + base verb.",
		"en": "I used to walk to school.",
		"ar": "كنت أمشي إلى المدرسة.",
		"when_ar": "تحكي عن عادة انتهت",
		"src": "added"
	},
	{
		"id": "B1U2-P2",
		"unit": "B1U2",
		"frame": "I did not use to + base verb.",
		"en": "I did not use to drink coffee.",
		"ar": "لم أكن أشرب القهوة.",
		"when_ar": "تنفي عادة قديمة",
		"src": "added"
	},
	{
		"id": "B1U2-P3",
		"unit": "B1U2",
		"frame": "Did you use to + base verb?",
		"en": "Did you use to live here?",
		"ar": "هل كنت تسكن هنا؟",
		"when_ar": "تسأل عن عادة قديمة",
		"src": "added"
	},
	{
		"id": "B1U2-P4",
		"unit": "B1U2",
		"frame": "There used to be + noun.",
		"en": "There used to be a shop here.",
		"ar": "كان هناك متجر هنا.",
		"when_ar": "تحكي عن شيء لم يبقَ",
		"src": "added"
	},
	{
		"id": "B1U2-P5",
		"unit": "B1U2",
		"frame": "My + person + used to + verb.",
		"en": "My father used to work in a factory.",
		"ar": "كان أبي يعمل في مصنع.",
		"when_ar": "تحكي عن عادة شخص آخر",
		"src": "added"
	},
	{
		"id": "B1U2-P6",
		"unit": "B1U2",
		"frame": "I used to + verb, but now I + present.",
		"en": "I used to run, but now I walk.",
		"ar": "كنت أجري، والآن أمشي.",
		"when_ar": "تقابل الماضي بالحال",
		"src": "added"
	},
	{
		"id": "B1U2-P7",
		"unit": "B1U2",
		"frame": "How often did you use to + verb?",
		"en": "How often did you use to visit them?",
		"ar": "كم مرة كنت تزورهم؟",
		"when_ar": "تسأل عن تكرار في الماضي",
		"src": "added"
	},
	{
		"id": "B1U2-P8",
		"unit": "B1U2",
		"frame": "I used to be + adjective.",
		"en": "I used to be lazy in the morning.",
		"ar": "كنت كسولًا في الصباح.",
		"when_ar": "تحكي عن صفة قديمة",
		"src": "added"
	},
	{
		"id": "B1U2-P9",
		"unit": "B1U2",
		"frame": "People used to + verb, but they do not any more.",
		"en": "People used to write letters.",
		"ar": "كان الناس يكتبون الرسائل.",
		"when_ar": "تحكي عن تغيّر عَامّ",
		"src": "added"
	},
	{
		"id": "B1U2-P10",
		"unit": "B1U2",
		"frame": "It took me a long time to get used to + noun.",
		"en": "It took me a long time to get used to the city.",
		"ar": "أخذ منّي وقتًا طويلًا أن أعتاد المدينة.",
		"when_ar": "تحكي عن تعوّد",
		"src": "added"
	}
];
var B1U2_UNIT = {
	"id": "B1U2",
	"level": "B1",
	"title_ar": "used to: العادات والتغيّر",
	"title_en": "used to: habits and change",
	"goal_ar": "تتحدث عن عاداتك القديمة وما تغيّر: كنت أفعل كذا، والآن أفعل كذا.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U2.map((w) => w.id),
	"sections": [
		{
			"id": "B1U2S1",
			"title_ar": "عادات وروتين",
			"vocab_ids": B1U2.filter((w) => w.section === "B1U2S1").map((w) => w.id)
		},
		{
			"id": "B1U2S2",
			"title_ar": "مراحل الحياة",
			"vocab_ids": B1U2.filter((w) => w.section === "B1U2S2").map((w) => w.id)
		},
		{
			"id": "B1U2S3",
			"title_ar": "العمل والصفات",
			"vocab_ids": B1U2.filter((w) => w.section === "B1U2S3").map((w) => w.id)
		}
	]
};
// src/data/b1u2grammar.ts
var B1U2_GRAMMAR = [{
	"id": "B1G3",
	"order": 80,
	"level": "B1",
	"unit": "B1U2",
	"block": "H",
	"family": "",
	"title_ar": "used to: العادات القديمة",
	"title_en": "used to: past habits",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "used to + المصدر تحكي عن عادة كانت في الماضي وتوقفت. النفي: did not use to. السؤال: Did you use to …؟ ولا تستخدم used to مع الحاضر: للحال الآن تستخدم المضارع البسيط.",
	"forms": [
		{
			"label": "used to + مصدر",
			"example": "I used to walk to school."
		},
		{
			"label": "النفي",
			"example": "I did not use to drink coffee."
		},
		{
			"label": "السؤال",
			"example": "Did you use to live here?"
		}
	],
	"common_mistake_ar": "الخطأ|I used to walked to school.\nالصواب|I used to walk to school.",
	"example": "I used to walk to school. / I did not use to drink coffee. / Did you use to live here?",
	"examples": [
		"I used to walk to school.",
		"I did not use to drink coffee.",
		"Did you use to live here?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ walk to school when I was a child.",
			"options": [
				"used to",
				"use to",
				"am used to",
				"used"
			],
			"answer": 0,
			"why": "used to + المصدر للعادة القديمة."
		},
		{
			"kind": "choice",
			"q": "She did not ___ like coffee.",
			"options": [
				"use to",
				"used to",
				"uses to",
				"using"
			],
			"answer": 0,
			"why": "بعد did not نستخدم use to بدون d."
		},
		{
			"kind": "fix",
			"wrong": "I used to walked to work.",
			"accept": ["I used to walk to work."],
			"why": "بعد used to يأتي الفعل في المصدر."
		},
		{
			"kind": "order",
			"tokens": [
				"used",
				"I",
				"to",
				"swim",
				"here"
			],
			"answer": "I used to swim here.",
			"why": "الترتيب: الفاعل + used to + المصدر."
		},
		{
			"kind": "choice",
			"q": "___ you use to live in the countryside?",
			"options": [
				"Did",
				"Do",
				"Are",
				"Have"
			],
			"answer": 0,
			"why": "السؤال عن الماضي يبدأ بـ Did + use to."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك كنت تلعب كرة القدم كل يوم في المراهقة.",
			"accept": ["I used to play football every day as a teenager."],
			"why": "I used to play football every day as a teenager."
		}
	],
	"quiz_ids": []
}, {
	"id": "B1G4",
	"order": 81,
	"level": "B1",
	"unit": "B1U2",
	"block": "H",
	"family": "",
	"title_ar": "used to أم الماضي البسيط؟",
	"title_en": "used to or the past simple",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "used to للعادة المتكررة في الماضي: I used to play football. والماضي البسيط للحدث الواحد الذي وقع في زمن معروف: I played football last Friday. ووجود زمن محدد في الجملة يرجّح الماضي البسيط.",
	"forms": [{
		"label": "عادة متكررة",
		"example": "I used to play football every day."
	}, {
		"label": "حدث واحد",
		"example": "I played football last Friday."
	}],
	"common_mistake_ar": "الخطأ|I used to play football last Friday.\nالصواب|I played football last Friday.",
	"example": "I used to play football every day. / I played football last Friday.",
	"examples": ["I used to play football every day.", "I played football last Friday."],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ football every day when I was ten.",
			"options": [
				"used to play",
				"played",
				"play",
				"am playing"
			],
			"answer": 0,
			"why": "عادة متكررة في الماضي: used to."
		},
		{
			"kind": "choice",
			"q": "I ___ football last Friday.",
			"options": [
				"played",
				"used to play",
				"use to play",
				"play"
			],
			"answer": 0,
			"why": "حدث واحد بزمن محدد: ماضي بسيط."
		},
		{
			"kind": "fix",
			"wrong": "I used to visit my grandmother last week.",
			"accept": ["I visited my grandmother last week."],
			"why": "last week زمن محدد، فيأخذ الماضي البسيط."
		},
		{
			"kind": "order",
			"tokens": [
				"to",
				"She",
				"used",
				"work",
				"here"
			],
			"answer": "She used to work here.",
			"why": "الترتيب: الفاعل + used to + المصدر."
		},
		{
			"kind": "choice",
			"q": "There ___ be a shop on this corner.",
			"options": [
				"used to",
				"use to",
				"is used to",
				"used"
			],
			"answer": 0,
			"why": "There used to be + اسم: شيء كان ولم يبقَ."
		},
		{
			"kind": "say",
			"prompt_ar": "تحكي أنك كنت تمشي إلى العمل كل يوم قبل أن تنتقل.",
			"accept": ["I used to walk to work before I moved."],
			"why": "I used to walk to work before I moved."
		}
	],
	"quiz_ids": []
}];
// src/data/b1u2dialogues.ts
var B1U2_DIALOGUES = [
	{
		"id": "D72",
		"title_ar": "في الشارع زمان",
		"title_en": "In this street, years ago",
		"scene_ar": "جاران يتكلمان عن عادات الصباح في الشارع نفسه قبل سنوات.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Did you use to get up early?",
				"ar": "هل كنت تستيقظ مبكرًا؟"
			},
			{
				"who": "B",
				"en": "Yes. My alarm rang at five every morning.",
				"ar": "نعم. كان منبّهي يرنّ في الخامسة كل صباح."
			},
			{
				"who": "A",
				"en": "Mine too. I used to be lazy in the morning.",
				"ar": "وأنا أيضًا. كنت كسولًا في الصباح."
			},
			{
				"who": "B",
				"en": "I had a habit of walking to the bakery daily.",
				"ar": "كانت لديّ عادة أن أمشي إلى المخبز يوميًا."
			},
			{
				"who": "A",
				"en": "There used to be a bakery on this corner.",
				"ar": "كان هناك مخبز في هذه الناصية."
			},
			{
				"who": "B",
				"en": "It was ours. My family owned it.",
				"ar": "كان لنا. عائلتي كانت تملكه."
			},
			{
				"who": "A",
				"en": "My routine used to be simple.",
				"ar": "كان روتيني بسيطًا."
			},
			{
				"who": "B",
				"en": "I used to waste an hour in the morning before work.",
				"ar": "كنت أهدر ساعة في الصباح قبل العمل."
			},
			{
				"who": "A",
				"en": "Did you start your career in the factory?",
				"ar": "هل بدأت مسارك المهني في المصنع؟"
			},
			{
				"who": "B",
				"en": "I did. I earned a small salary before I retired.",
				"ar": "نعم. كنت أكسب راتبًا صغيرًا قبل أن أتقاعد."
			},
			{
				"who": "A",
				"en": "I used to promise myself I would study.",
				"ar": "كنت أَعِدُ نفسي بأنني سأدرس."
			},
			{
				"who": "B",
				"en": "Everyone did. Nobody kept it.",
				"ar": "الكل كان يفعل ذلك. ولم يفِ بها أحد."
			},
			{
				"who": "A",
				"en": "My street used to be crowded.",
				"ar": "كان شارعي مزدحمًا."
			},
			{
				"who": "B",
				"en": "Mine was too. It was always a mess.",
				"ar": "شارعي أيضًا. كان دائمًا في فوضى."
			},
			{
				"who": "A",
				"en": "They allow visits on Fridays. It is a custom here.",
				"ar": "يسمحون بالزيارات يوم الجمعة. إنه تقليد هنا."
			},
			{
				"who": "B",
				"en": "We used to visit my grandmother every Friday, even as a teenager.",
				"ar": "كنّا نزور جدّتي كل جمعة، حتى في المراهقة."
			},
			{
				"who": "A",
				"en": "She was polite. She told me about her childhood.",
				"ar": "كانت مهذّبة. حكت لي عن طفولتها."
			},
			{
				"who": "B",
				"en": "Their marriage lasted fifty years.",
				"ar": "استمر زواجهما خمسين عامًا."
			},
			{
				"who": "A",
				"en": "Do you still walk in the morning?",
				"ar": "هل ما زلت تمشي صباحًا؟"
			},
			{
				"who": "B",
				"en": "Rarely. I usually take the bus now.",
				"ar": "نادرًا. عادةً آخذ الحافلة الآن."
			},
			{
				"who": "A",
				"en": "I run regularly now, but I prefer walking.",
				"ar": "أجري بانتظام الآن، لكنني أفضّل المشي."
			},
			{
				"who": "B",
				"en": "We have a regular walk with the old neighbours.",
				"ar": "لدينا مشي منتظم مع الجيران القدامى."
			}
		]
	},
	{
		"id": "D73",
		"title_ar": "من الطفولة للتقاعد",
		"title_en": "From childhood to retirement",
		"scene_ar": "حكاية حياة كاملة: القرية، والمدرسة، والعمل، والزواج، والتقاعد.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Where did you spend your childhood?",
				"ar": "أين قضيت طفولتك؟"
			},
			{
				"who": "B",
				"en": "In a village near the river.",
				"ar": "في قرية قريبة من النهر."
			},
			{
				"who": "A",
				"en": "What did you use to do there?",
				"ar": "ماذا كنت تفعل هناك؟"
			},
			{
				"who": "B",
				"en": "I used to swim regularly.",
				"ar": "كنت أسبح بانتظام."
			},
			{
				"who": "A",
				"en": "Were you a lazy student?",
				"ar": "هل كنت تلميذًا كسولًا؟"
			},
			{
				"who": "B",
				"en": "I was not. My teacher was calm. He was never rude.",
				"ar": "لم أكن. كان معلّمي هادئًا. ولم يكن وقحًا أبدًا."
			},
			{
				"who": "A",
				"en": "What did you do as a teenager?",
				"ar": "ماذا فعلت في المراهقة؟"
			},
			{
				"who": "B",
				"en": "I worked in a shop and shared a room with my brother.",
				"ar": "عملت في متجر وشاركت الغرفة مع أخي."
			},
			{
				"who": "A",
				"en": "Did you use to save money?",
				"ar": "هل كنت توفّر المال؟"
			},
			{
				"who": "B",
				"en": "A little. I saved for a bicycle.",
				"ar": "قليلًا. وفّرت لدراجة."
			},
			{
				"who": "A",
				"en": "When did your career start?",
				"ar": "متى بدأ مسارك المهني؟"
			},
			{
				"who": "B",
				"en": "In 1998, in a factory. I earned little at first.",
				"ar": "عَام ١٩٩٨، في مصنع. كنت أكسب قليلًا في البداية."
			},
			{
				"who": "A",
				"en": "How long did you stay there?",
				"ar": "كم بقيت هناك؟"
			},
			{
				"who": "B",
				"en": "Twelve years. I continued to study at night.",
				"ar": "اثني عشر عامًا. واستمررت في الدراسة ليلًا."
			},
			{
				"who": "A",
				"en": "When did you get married?",
				"ar": "متى تزوّجت؟"
			},
			{
				"who": "B",
				"en": "In 2005. Our marriage has been happy.",
				"ar": "عَام ٢٠٠٥. كان زواجنا سعيدًا."
			},
			{
				"who": "A",
				"en": "Did you move house?",
				"ar": "هل انتقلت من بيتك؟"
			},
			{
				"who": "B",
				"en": "Twice. We moved here in 2015.",
				"ar": "مرتين. انتقلنا إلى هنا عَام ٢٠١٥."
			},
			{
				"who": "A",
				"en": "What is your routine now?",
				"ar": "ما روتينك الآن؟"
			},
			{
				"who": "B",
				"en": "I get up at six, even on Sundays.",
				"ar": "أستيقظ في السادسة، حتى أيام الأحد."
			},
			{
				"who": "A",
				"en": "Do you still keep your old letters?",
				"ar": "هل ما زلت تحتفظ برسائلك القديمة؟"
			},
			{
				"who": "B",
				"en": "I do. I keep every one of them.",
				"ar": "نعم. أحتفظ بكل واحدة منها."
			},
			{
				"who": "A",
				"en": "Did you use to waste your weekends?",
				"ar": "هل كنت تهدر عطلاتك؟"
			},
			{
				"who": "B",
				"en": "We had a regular Sunday with the family.",
				"ar": "كان يوم الأحد منتظمًا مع العائلة."
			},
			{
				"who": "A",
				"en": "Children grow up fast, don't they?",
				"ar": "الأطفال ينمون بسرعة، أليس كذلك؟"
			},
			{
				"who": "B",
				"en": "They do. My son is taller than me now, and his room is never tidy.",
				"ar": "بلى. ابني أطول منّي الآن، وغرفته لا تكون مرتّبة أبدًا."
			},
			{
				"who": "A",
				"en": "When did you retire?",
				"ar": "متى تقاعدت؟"
			},
			{
				"who": "B",
				"en": "Last year. My salary stopped. My alarm stopped too.",
				"ar": "العام الماضي. توقّف راتبي. وتوقّف منبّهي أيضًا."
			},
			{
				"who": "A",
				"en": "What will you do next?",
				"ar": "ماذا ستفعل بعد ذلك؟"
			},
			{
				"who": "B",
				"en": "I am going to travel with my wife.",
				"ar": "سأسافر مع زوجتي."
			}
		]
	},
	{
		"id": "D74",
		"title_ar": "القرية والمدينة",
		"title_en": "The village and the city",
		"scene_ar": "جاران في المدينة يقارنان الريف بالمدينة، وعاداتهما اليومية.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Did you use to live in the countryside?",
				"ar": "هل كنت تسكن في الريف؟"
			},
			{
				"who": "B",
				"en": "Yes, for twenty years.",
				"ar": "نعم، عشرين عامًا."
			},
			{
				"who": "A",
				"en": "Was it quiet?",
				"ar": "هل كان هادئًا؟"
			},
			{
				"who": "B",
				"en": "Very. The village was calm, but everyone was polite.",
				"ar": "جدًا. كانت القرية هادئة، لكن الجميع كان مهذّبًا."
			},
			{
				"who": "A",
				"en": "Here they are rude sometimes.",
				"ar": "هنا يكونون وقحين أحيانًا."
			},
			{
				"who": "B",
				"en": "I share a wall with a married couple.",
				"ar": "أشارك الجدار مع زوجين."
			},
			{
				"who": "A",
				"en": "Do you own your flat?",
				"ar": "هل تملك شقتك؟"
			},
			{
				"who": "B",
				"en": "I do. I have saved for ten years. It is small but tidy.",
				"ar": "نعم. وفّرت عشر سنوات. إنها صغيرة لكنها مرتّبة."
			},
			{
				"who": "A",
				"en": "The street here is always crowded. It is a mess.",
				"ar": "الشارع هنا مزدحم دائمًا. إنه في فوضى."
			},
			{
				"who": "B",
				"en": "I usually clean on Sundays, sometimes until lunch.",
				"ar": "عادةً أنظّف يوم الأحد، وأحيانًا حتى الغداء."
			},
			{
				"who": "A",
				"en": "Do they allow dogs in your building?",
				"ar": "هل يسمحون بالكلاب في مبناك؟"
			},
			{
				"who": "B",
				"en": "No. I rarely see a dog here.",
				"ar": "لا. نادرًا ما أرى كلبًا هنا."
			},
			{
				"who": "A",
				"en": "I prefer the village.",
				"ar": "أفضّل القرية."
			},
			{
				"who": "B",
				"en": "So do I. But I moved here for work.",
				"ar": "وأنا كذلك. لكنني انتقلت إلى هنا من أجل العمل."
			},
			{
				"who": "A",
				"en": "There it is a custom to sit outside in the evening.",
				"ar": "هناك تقليد أن نجلس في الخارج مساءً."
			},
			{
				"who": "B",
				"en": "We used to sit until midnight. The children continued to grow.",
				"ar": "كنّا نجلس حتى منتصف الليل. وكان الأطفال يستمرون في النمو."
			},
			{
				"who": "A",
				"en": "Do you have a habit of walking?",
				"ar": "هل لديك عادة المشي؟"
			},
			{
				"who": "B",
				"en": "Yes. I walk daily after work.",
				"ar": "نعم. أمشي يوميًا بعد العمل."
			},
			{
				"who": "A",
				"en": "Then we can walk together.",
				"ar": "إذن يمكننا المشي معًا."
			},
			{
				"who": "B",
				"en": "Good. I promise I will wait at seven.",
				"ar": "جيد. أعدك أن أنتظر في السابعة."
			}
		]
	}
];
// src/data/b1u3.ts
var B1U3 = [
	{
		"id": "B1U3-1",
		"unit": "B1U3",
		"en": "mind",
		"ar": "يمانع",
		"pos": "فعل",
		"ex_en": "Do you mind waiting a minute?",
		"ex_ar": "هل تمانع الانتظار دقيقة؟",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-2",
		"unit": "B1U3",
		"en": "suggest",
		"ar": "يقترح",
		"pos": "فعل",
		"ex_en": "I suggest asking the manager.",
		"ex_ar": "أقترح أن تسأل المدير.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-3",
		"unit": "B1U3",
		"en": "hope",
		"ar": "يأمل",
		"pos": "فعل",
		"ex_en": "I hope to find a better job.",
		"ex_ar": "آمل أن أجد عملًا أفضل.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-4",
		"unit": "B1U3",
		"en": "agree",
		"ar": "يوافق",
		"pos": "فعل",
		"ex_en": "I agree to start early.",
		"ex_ar": "أوافق على البدء مبكرًا.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-5",
		"unit": "B1U3",
		"en": "manage",
		"ar": "ينجح في",
		"pos": "فعل",
		"ex_en": "I managed to finish the report.",
		"ex_ar": "نجحت في إنهاء التقرير.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-6",
		"unit": "B1U3",
		"en": "expect",
		"ar": "يتوقّع",
		"pos": "فعل",
		"ex_en": "I expect to hear from them.",
		"ex_ar": "أتوقّع أن أسمع منهم.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-7",
		"unit": "B1U3",
		"en": "teach",
		"ar": "يعلّم",
		"pos": "فعل",
		"ex_en": "She teaches people to drive.",
		"ex_ar": "تعلّم الناس القيادة.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-8",
		"unit": "B1U3",
		"en": "dislike",
		"ar": "لا يحب",
		"pos": "فعل",
		"ex_en": "I dislike working late.",
		"ex_ar": "لا أحب العمل متأخرًا.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-9",
		"unit": "B1U3",
		"en": "quit",
		"ar": "يترك العمل",
		"pos": "فعل",
		"ex_en": "He quit his job last year.",
		"ex_ar": "ترك عمله العام الماضي.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-10",
		"unit": "B1U3",
		"en": "afford",
		"ar": "يتحمّل التكلفة",
		"pos": "فعل",
		"ex_en": "I cannot afford to move.",
		"ex_ar": "لا أستطيع تحمّل تكلفة الانتقال.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-11",
		"unit": "B1U3",
		"en": "apply",
		"ar": "يتقدّم بطلب",
		"pos": "فعل",
		"ex_en": "I applied for a new job.",
		"ex_ar": "تقدّمت بطلب لوظيفة جديدة.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-12",
		"unit": "B1U3",
		"en": "complain",
		"ar": "يشتكي",
		"pos": "فعل",
		"ex_en": "They complained about the noise.",
		"ex_ar": "اشتكوا من الضجيج.",
		"text": "D75",
		"group": "أفعال المصدر والـ-ing",
		"src": "added",
		"section": "B1U3S1"
	},
	{
		"id": "B1U3-13",
		"unit": "B1U3",
		"en": "employee",
		"ar": "موظف",
		"pos": "اسم",
		"ex_en": "The company has forty employees.",
		"ex_ar": "الشركة لديها أربعون موظفًا.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-14",
		"unit": "B1U3",
		"en": "employ",
		"ar": "يوظّف",
		"pos": "فعل",
		"ex_en": "They employ young engineers.",
		"ex_ar": "يوظّفون مهندسين شبابًا.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-15",
		"unit": "B1U3",
		"en": "training",
		"ar": "تدريب",
		"pos": "اسم",
		"ex_en": "The training lasts two weeks.",
		"ex_ar": "التدريب يستمر أسبوعين.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-16",
		"unit": "B1U3",
		"en": "skill",
		"ar": "مهارة",
		"pos": "اسم",
		"ex_en": "Design is a useful skill.",
		"ex_ar": "التصميم مهارة مفيدة.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-17",
		"unit": "B1U3",
		"en": "experienced",
		"ar": "ذو خبرة",
		"pos": "صفة",
		"ex_en": "She is an experienced lawyer.",
		"ex_ar": "هي محامية ذات خبرة.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-18",
		"unit": "B1U3",
		"en": "profession",
		"ar": "مهنة",
		"pos": "اسم",
		"ex_en": "Teaching is a hard profession.",
		"ex_ar": "التعليم مهنة صعبة.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-19",
		"unit": "B1U3",
		"en": "engineer",
		"ar": "مهندس",
		"pos": "اسم",
		"ex_en": "My brother is an engineer.",
		"ex_ar": "أخي مهندس.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-20",
		"unit": "B1U3",
		"en": "lawyer",
		"ar": "محامٍ",
		"pos": "اسم",
		"ex_en": "The lawyer read the report.",
		"ex_ar": "قرأ المحامي التقرير.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-21",
		"unit": "B1U3",
		"en": "journalist",
		"ar": "صحفي",
		"pos": "اسم",
		"ex_en": "A journalist called me.",
		"ex_ar": "اتصل بي صحفي.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-22",
		"unit": "B1U3",
		"en": "secretary",
		"ar": "سكرتير",
		"pos": "اسم",
		"ex_en": "The secretary answered the phone.",
		"ex_ar": "أجاب السكرتير عن الهاتف.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-23",
		"unit": "B1U3",
		"en": "report",
		"ar": "تقرير",
		"pos": "اسم",
		"ex_en": "I finished the report last night.",
		"ex_ar": "أنهيت التقرير ليلة أمس.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-24",
		"unit": "B1U3",
		"en": "project",
		"ar": "مشروع",
		"pos": "اسم",
		"ex_en": "I am working on a new project.",
		"ex_ar": "أعمل على مشروع جديد.",
		"text": "D75",
		"group": "العمل والوظائف",
		"src": "added",
		"section": "B1U3S2"
	},
	{
		"id": "B1U3-25",
		"unit": "B1U3",
		"en": "tax",
		"ar": "ضريبة",
		"pos": "اسم",
		"ex_en": "I pay tax every year.",
		"ex_ar": "أدفع الضريبة كل عَام.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-26",
		"unit": "B1U3",
		"en": "account",
		"ar": "حساب بنكي",
		"pos": "اسم",
		"ex_en": "I opened a bank account.",
		"ex_ar": "فتحت حسابًا بنكيًا.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-27",
		"unit": "B1U3",
		"en": "coin",
		"ar": "عملة معدنية",
		"pos": "اسم",
		"ex_en": "I keep coins in a jar.",
		"ex_ar": "أحتفظ بالعملات المعدنية في برطمان.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-28",
		"unit": "B1U3",
		"en": "value",
		"ar": "قيمة",
		"pos": "اسم",
		"ex_en": "The value of the house went up.",
		"ex_ar": "ارتفعت قيمة البيت.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-29",
		"unit": "B1U3",
		"en": "market",
		"ar": "سُوق",
		"pos": "اسم",
		"ex_en": "The market opens at eight.",
		"ex_ar": "يفتح السوق في الثامنة.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-30",
		"unit": "B1U3",
		"en": "advertise",
		"ar": "يعلن",
		"pos": "فعل",
		"ex_en": "They advertise on the radio.",
		"ex_ar": "يعلنون في الراديو.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-31",
		"unit": "B1U3",
		"en": "promote",
		"ar": "يرقّي",
		"pos": "فعل",
		"ex_en": "They promoted her last month.",
		"ex_ar": "رقّوها الشهر الماضي.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-32",
		"unit": "B1U3",
		"en": "company",
		"ar": "شركة",
		"pos": "اسم",
		"ex_en": "I work for a small company.",
		"ex_ar": "أعمل في شركة صغيرة.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-33",
		"unit": "B1U3",
		"en": "trade",
		"ar": "تجارة",
		"pos": "اسم",
		"ex_en": "Trade between the two cities is good.",
		"ex_ar": "التجارة بين المدينتين جيدة.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-34",
		"unit": "B1U3",
		"en": "designer",
		"ar": "مصمّم",
		"pos": "اسم",
		"ex_en": "She works as a designer.",
		"ex_ar": "تعمل كمصمّمة.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-35",
		"unit": "B1U3",
		"en": "rent",
		"ar": "إيجار",
		"pos": "اسم",
		"ex_en": "I pay the rent on the first day.",
		"ex_ar": "أدفع الإيجار في أول الشهر.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	},
	{
		"id": "B1U3-36",
		"unit": "B1U3",
		"en": "worth",
		"ar": "يستحق",
		"pos": "صفة",
		"ex_en": "The flat is worth the money.",
		"ex_ar": "الشقة تستحق هذا المال.",
		"text": "D75",
		"group": "الفلوس والسوق",
		"src": "added",
		"section": "B1U3S3"
	}
];
var B1U3_PATTERNS = [
	{
		"id": "B1U3-P1",
		"unit": "B1U3",
		"frame": "I enjoy + -ing.",
		"en": "I enjoy working with people.",
		"ar": "أستمتع بالعمل مع الناس.",
		"when_ar": "فعل يأخذ -ing",
		"src": "added"
	},
	{
		"id": "B1U3-P2",
		"unit": "B1U3",
		"frame": "I want to + base verb.",
		"en": "I want to change jobs.",
		"ar": "أريد أن أغيّر وظيفتي.",
		"when_ar": "فعل يأخذ to",
		"src": "added"
	},
	{
		"id": "B1U3-P3",
		"unit": "B1U3",
		"frame": "Do you mind + -ing?",
		"en": "Do you mind waiting?",
		"ar": "هل تمانع الانتظار؟",
		"when_ar": "سؤال مؤدب بـ -ing",
		"src": "added"
	},
	{
		"id": "B1U3-P4",
		"unit": "B1U3",
		"frame": "I am good at + -ing.",
		"en": "I am good at selling.",
		"ar": "أنا جيد في البيع.",
		"when_ar": "بعد حرف الجر تأتي -ing",
		"src": "added"
	},
	{
		"id": "B1U3-P5",
		"unit": "B1U3",
		"frame": "I suggest + -ing.",
		"en": "I suggest asking the manager.",
		"ar": "أقترح أن تسأل المدير.",
		"when_ar": "اقتراح بـ -ing",
		"src": "added"
	},
	{
		"id": "B1U3-P6",
		"unit": "B1U3",
		"frame": "I hope to + base verb.",
		"en": "I hope to find a better job.",
		"ar": "آمل أن أجد عملًا أفضل.",
		"when_ar": "أمل في المستقبل",
		"src": "added"
	},
	{
		"id": "B1U3-P7",
		"unit": "B1U3",
		"frame": "I managed to + base verb.",
		"en": "I managed to finish the report.",
		"ar": "نجحت في إنهاء التقرير.",
		"when_ar": "شيء صعب تمّ",
		"src": "added"
	},
	{
		"id": "B1U3-P8",
		"unit": "B1U3",
		"frame": "I am interested in + -ing.",
		"en": "I am interested in design.",
		"ar": "أنا مهتم بالتصميم.",
		"when_ar": "بعد حرف الجر تأتي -ing",
		"src": "added"
	},
	{
		"id": "B1U3-P9",
		"unit": "B1U3",
		"frame": "I cannot afford to + base verb.",
		"en": "I cannot afford to move.",
		"ar": "لا أستطيع تحمّل تكلفة الانتقال.",
		"when_ar": "استطاعة مالية",
		"src": "added"
	},
	{
		"id": "B1U3-P10",
		"unit": "B1U3",
		"frame": "I stopped + -ing.",
		"en": "I stopped working at night.",
		"ar": "توقفت عن العمل ليلًا.",
		"when_ar": "التوقف عن عادة",
		"src": "added"
	}
];
var B1U3_UNIT = {
	"id": "B1U3",
	"level": "B1",
	"title_ar": "العمل والفلوس: gerund و infinitive",
	"title_en": "Work and money: gerund and infinitive",
	"goal_ar": "تتحدث عن عملك وفلوسك: ما تحب فعله، وما تريد أن تفعله، وما تعلّمته.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U3.map((w) => w.id),
	"sections": [
		{
			"id": "B1U3S1",
			"title_ar": "أفعال المصدر والـ-ing",
			"vocab_ids": B1U3.filter((w) => w.section === "B1U3S1").map((w) => w.id)
		},
		{
			"id": "B1U3S2",
			"title_ar": "العمل والوظائف",
			"vocab_ids": B1U3.filter((w) => w.section === "B1U3S2").map((w) => w.id)
		},
		{
			"id": "B1U3S3",
			"title_ar": "الفلوس والسوق",
			"vocab_ids": B1U3.filter((w) => w.section === "B1U3S3").map((w) => w.id)
		}
	]
};
// src/data/b1u3grammar.ts
var B1U3_GRAMMAR = [{
	"id": "B1G5",
	"order": 82,
	"level": "B1",
	"unit": "B1U3",
	"block": "H",
	"family": "",
	"title_ar": "بعد الفعل: -ing أم to؟",
	"title_en": "gerund or infinitive after a verb",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "بعض الأفعال يأتي بعدها الفعل بـ -ing: enjoy, mind, suggest, dislike, finish, keep, stop. وبعضها يأتي بعدها to + المصدر: want, hope, expect, agree, manage, afford, decide. وبعد حرف الجر تأتي -ing دائمًا: good at working, interested in learning.",
	"forms": [
		{
			"label": "فعل + -ing",
			"example": "I enjoy working with people."
		},
		{
			"label": "فعل + to + مصدر",
			"example": "I hope to find a better job."
		},
		{
			"label": "حرف جر + -ing",
			"example": "I am good at selling."
		}
	],
	"common_mistake_ar": "الخطأ|I enjoy to work with people.\nالصواب|I enjoy working with people.",
	"example": "I enjoy working with people. / I hope to find a better job. / I am good at selling.",
	"examples": [
		"I enjoy working with people.",
		"I hope to find a better job.",
		"I am good at selling."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I enjoy ___ with people.",
			"options": [
				"working",
				"to work",
				"work",
				"worked"
			],
			"answer": 0,
			"why": "enjoy يأتي بعده الفعل بـ -ing."
		},
		{
			"kind": "choice",
			"q": "I hope ___ a better job.",
			"options": [
				"to find",
				"finding",
				"find",
				"found"
			],
			"answer": 0,
			"why": "hope يأتي بعده to + المصدر."
		},
		{
			"kind": "fix",
			"wrong": "She suggested to ask the manager.",
			"accept": ["She suggested asking the manager."],
			"why": "suggest يأتي بعده الفعل بـ -ing."
		},
		{
			"kind": "order",
			"tokens": [
				"good",
				"I",
				"am",
				"at",
				"selling"
			],
			"answer": "I am good at selling.",
			"why": "بعد حرف الجر at تأتي -ing."
		},
		{
			"kind": "choice",
			"q": "We cannot afford ___ a new car.",
			"options": [
				"to buy",
				"buying",
				"buy",
				"bought"
			],
			"answer": 0,
			"why": "afford يأتي بعده to + المصدر."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك تحب العمل مع الناس وإنك تأمل في وظيفة أفضل.",
			"accept": ["I enjoy working with people and I hope to find a better job.", "I enjoy working with people. I hope to find a better job."],
			"why": "enjoy + -ing، و hope + to."
		}
	],
	"quiz_ids": []
}, {
	"id": "B1G6",
	"order": 83,
	"level": "B1",
	"unit": "B1U3",
	"block": "H",
	"family": "",
	"title_ar": "stop -ing أم stop to؟",
	"title_en": "stop doing or stop to do",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "stop + -ing تعني التوقف عن شيء: I stopped working at night. و stop + to تعني التوقف لكي تفعل شيئًا آخر: I stopped to buy bread. وكذلك remember: remember doing شيء حدث، و remember to do شيء عليك أن تفعله.",
	"forms": [
		{
			"label": "stop + -ing",
			"example": "I stopped working at night."
		},
		{
			"label": "stop + to + مصدر",
			"example": "I stopped to buy bread."
		},
		{
			"label": "remember + -ing / to",
			"example": "I remember locking the door. / Remember to lock the door."
		}
	],
	"common_mistake_ar": "الخطأ|I stopped to work at night, so I sleep better now.\nالصواب|I stopped working at night, so I sleep better now.",
	"example": "I stopped working at night. / I stopped to buy bread.",
	"examples": [
		"I stopped working at night.",
		"I stopped to buy bread.",
		"Remember to lock the door."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I stopped ___ at night last year.",
			"options": [
				"working",
				"to work",
				"work",
				"worked"
			],
			"answer": 0,
			"why": "التوقف عن عادة: stop + -ing."
		},
		{
			"kind": "choice",
			"q": "On the way home I stopped ___ some bread.",
			"options": [
				"to buy",
				"buying",
				"buy",
				"bought"
			],
			"answer": 0,
			"why": "التوقف لكي تفعل شيئًا: stop + to + مصدر."
		},
		{
			"kind": "fix",
			"wrong": "I stopped to smoke three years ago.",
			"accept": ["I stopped smoking three years ago."],
			"why": "التوقف عن عادة يحتاج -ing."
		},
		{
			"kind": "order",
			"tokens": [
				"remember",
				"to",
				"the",
				"door",
				"lock"
			],
			"answer": "Remember to lock the door.",
			"why": "remember to + مصدر: شيء عليك أن تفعله."
		},
		{
			"kind": "choice",
			"q": "I remember ___ the door, so do not worry.",
			"options": [
				"locking",
				"to lock",
				"lock",
				"locked"
			],
			"answer": 0,
			"why": "remember + -ing: شيء حدث وتتذكره."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك توقفت عن العمل ليلًا وإنك تشعر بتحسّن.",
			"accept": ["I stopped working at night and I feel better.", "I stopped working at night. I feel better."],
			"why": "stop + -ing للتوقف عن عادة."
		}
	],
	"quiz_ids": []
}];
// src/data/b1u3dialogues.ts
var B1U3_DIALOGUES = [
	{
		"id": "D75",
		"title_ar": "وظيفة جديدة",
		"title_en": "A new job",
		"scene_ar": "صديقان يتكلمان عن عمل تركه أحدهما وعن وظيفة تقدّم لها.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "You look happy today. What happened?",
				"ar": "تبدو سعيدًا اليوم. ماذا حدث؟"
			},
			{
				"who": "B",
				"en": "I quit my old job. The hours were too long.",
				"ar": "تركت عملي القديم. كانت الساعات طويلة جدًا."
			},
			{
				"who": "A",
				"en": "Did you find something new?",
				"ar": "هل وجدت شيئًا جديدًا؟"
			},
			{
				"who": "B",
				"en": "I applied for a job at a design company.",
				"ar": "تقدّمت بطلب لوظيفة في شركة تصميم."
			},
			{
				"who": "A",
				"en": "Do you mind telling me what they do?",
				"ar": "هل تمانع أن تخبرني بما يفعلونه؟"
			},
			{
				"who": "B",
				"en": "They employ forty people. I would be another employee on a big project.",
				"ar": "يوظّفون أربعين شخصًا. وسأكون موظفًا آخر في مشروع كبير."
			},
			{
				"who": "A",
				"en": "What is the job?",
				"ar": "ما الوظيفة؟"
			},
			{
				"who": "B",
				"en": "Junior designer. My friend works there. She is an experienced engineer.",
				"ar": "مصمّم مبتدئ. صديقتي تعمل هناك. وهي مهندسة ذات خبرة."
			},
			{
				"who": "A",
				"en": "Do you expect to get it?",
				"ar": "هل تتوقّع أن تحصل عليها؟"
			},
			{
				"who": "B",
				"en": "I hope to hear this week.",
				"ar": "آمل أن أسمع هذا الأسبوع."
			},
			{
				"who": "A",
				"en": "Is the pay good?",
				"ar": "هل الراتب جيد؟"
			},
			{
				"who": "B",
				"en": "They did not say, and nobody mentioned tax. The market is good, so I suggest asking the secretary on Friday.",
				"ar": "لم يقولوا، ولم يذكر أحد الضريبة. السوق جيد، فأقترح أن تسأل السكرتير يوم الجمعة."
			},
			{
				"who": "A",
				"en": "Do you agree with their rules about working late?",
				"ar": "هل توافق على قواعدهم بشأن العمل متأخرًا؟"
			},
			{
				"who": "B",
				"en": "I do not mind staying late sometimes.",
				"ar": "لا أمانع البقاء متأخرًا أحيانًا."
			},
			{
				"who": "A",
				"en": "Can you afford the travel every day?",
				"ar": "هل تتحمّل تكلفة التنقل كل يوم؟"
			},
			{
				"who": "B",
				"en": "The bus is cheap, and I keep coins in my pocket for it.",
				"ar": "الحافلة رخيصة، وأحتفظ بعملات معدنية في جيبي من أجلها."
			},
			{
				"who": "A",
				"en": "When do you start?",
				"ar": "متى تبدأ؟"
			},
			{
				"who": "B",
				"en": "If all goes well, next month.",
				"ar": "إذا سار كل شيء جيدًا، الشهر القادم."
			},
			{
				"who": "A",
				"en": "What about your old boss?",
				"ar": "وماذا عن مديرك القديم؟"
			},
			{
				"who": "B",
				"en": "I dislike him, but I will not complain about him. I left quietly.",
				"ar": "أنا لا أحبه، لكنني لن أشتكي منه. تركت العمل بهدوء."
			},
			{
				"who": "A",
				"en": "Is there training?",
				"ar": "هل هناك تدريب؟"
			},
			{
				"who": "B",
				"en": "Two weeks. They teach you the system.",
				"ar": "أسبوعان. يعلّمونك النظام."
			}
		]
	},
	{
		"id": "D76",
		"title_ar": "دكان الناصية",
		"title_en": "The shop on the corner",
		"scene_ar": "زبون يسأل صاحب دكان صغير عن السوق والإيجار والضريبة.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Is this your shop?",
				"ar": "هل هذا دكانك؟"
			},
			{
				"who": "B",
				"en": "It is. The company is mine. I opened it three years ago.",
				"ar": "نعم. الشركة ملكي. افتتحتها منذ ثلاث سنوات."
			},
			{
				"who": "A",
				"en": "What do you sell?",
				"ar": "ماذا تبيع؟"
			},
			{
				"who": "B",
				"en": "Bread and coffee. The market here is good.",
				"ar": "خبزًا وقهوة. السوق هنا جيد."
			},
			{
				"who": "A",
				"en": "Do customers complain about the prices?",
				"ar": "هل يشتكي الزبائن من الأسعار؟"
			},
			{
				"who": "B",
				"en": "Sometimes. Trade is slow in summer, so I keep them low.",
				"ar": "أحيانًا. التجارة بطيئة في الصيف، فأبقيها منخفضة."
			},
			{
				"who": "A",
				"en": "How do you advertise?",
				"ar": "كيف تعلن عن الدكان؟"
			},
			{
				"who": "B",
				"en": "I keep advertising online. It costs very little.",
				"ar": "أستمر في الإعلان على الإنترنت. وهو يكلّف قليلًا جدًا."
			},
			{
				"who": "A",
				"en": "Did a journalist write about the shop?",
				"ar": "هل كتب صحفي عن الدكان؟"
			},
			{
				"who": "B",
				"en": "One did. I promoted it on a local page last month.",
				"ar": "نعم، واحد. روجت للدكان على صفحة محلية الشهر الماضي."
			},
			{
				"who": "A",
				"en": "Who else works here?",
				"ar": "من يعمل هنا أيضًا؟"
			},
			{
				"who": "B",
				"en": "One employee. She has worked here for two years.",
				"ar": "موظفة واحدة. تعمل هنا منذ عامين."
			},
			{
				"who": "A",
				"en": "Is the rent high?",
				"ar": "هل الإيجار مرتفع؟"
			},
			{
				"who": "B",
				"en": "Very. I pay the rent on the first day of the month.",
				"ar": "جدًا. أدفع الإيجار في أول يوم من الشهر."
			},
			{
				"who": "A",
				"en": "And tax?",
				"ar": "والضريبة؟"
			},
			{
				"who": "B",
				"en": "I pay tax twice a year.",
				"ar": "أدفع الضريبة مرتين في السنة."
			},
			{
				"who": "A",
				"en": "Do you keep a record of the money?",
				"ar": "هل تحتفظ بسجل للمال؟"
			},
			{
				"who": "B",
				"en": "Everything goes into one book. I write a short report every Sunday. I also check my bank account.",
				"ar": "كل شيء يُكتب في دفتر واحد. أكتب تقريرًا قصيرًا كل أحد. وأراجع حسابي البنكي أيضًا."
			},
			{
				"who": "A",
				"en": "Do people still pay in cash?",
				"ar": "هل ما زال الناس يدفعون نقدًا؟"
			},
			{
				"who": "B",
				"en": "Rarely. People prefer paying by card now, so nobody carries coins.",
				"ar": "نادرًا. الناس يفضّلون الدفع بالبطاقة الآن، فلا أحد يحمل عملات معدنية."
			},
			{
				"who": "A",
				"en": "Is the shop worth a lot?",
				"ar": "هل الدكان يساوي كثيرًا؟"
			},
			{
				"who": "B",
				"en": "The value is in the customers, not in the furniture.",
				"ar": "القيمة في الزبائن، لا في الأثاث."
			},
			{
				"who": "A",
				"en": "My cousin is an engineer. He wants to open a shop, but he cannot afford it.",
				"ar": "ابن عمي مهندس. يريد أن يفتح دكانًا، لكنه لا يستطيع تحمّل تكلفته."
			},
			{
				"who": "B",
				"en": "Then he should ask a lawyer first. He will read the contract before your cousin signs it.",
				"ar": "إذن عليه أن يسأل محاميًا أولًا. سيقرأ العقد قبل أن يوقّع ابن عمك."
			},
			{
				"who": "A",
				"en": "It is a good profession, but he knows nothing about trade.",
				"ar": "إنها مهنة جيدة، لكنه لا يعرف شيئًا عن التجارة."
			},
			{
				"who": "B",
				"en": "I suggest starting small. Nobody teaches you this skill at school.",
				"ar": "أقترح أن يبدأ صغيرًا. لا أحد يعلّمك هذه المهارة في المدرسة."
			},
			{
				"who": "A",
				"en": "He hopes to be rich in a year.",
				"ar": "هو يأمل أن يصبح غنيًا في سَنَة."
			},
			{
				"who": "B",
				"en": "Everyone does. I expected to lose money at the start.",
				"ar": "الكل يأمل ذلك. توقّعت أن أخسر المال في البداية."
			},
			{
				"who": "A",
				"en": "Did you?",
				"ar": "هل خسرت؟"
			},
			{
				"who": "B",
				"en": "I did. Now I manage the accounts myself. One day I will employ someone to help.",
				"ar": "نعم. الآن أدير الحسابات بنفسي. يومًا ما سأوظّف من يساعدني."
			}
		]
	},
	{
		"id": "D77",
		"title_ar": "المقابلة",
		"title_en": "The interview",
		"scene_ar": "مقابلة عمل في مكتب صغير: المهنة، والخبرة، والتقارير، والتدريب.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Come in. You applied for the reporter job. We cover trade and money.",
				"ar": "تفضّل بالدخول. لقد تقدّمت لوظيفة المحرّر. نحن نغطي التجارة والمال."
			},
			{
				"who": "B",
				"en": "Yes. I sent my papers last week.",
				"ar": "نعم. أرسلت أوراقي الأسبوع الماضي."
			},
			{
				"who": "A",
				"en": "Our secretary passed them to me this morning. What is your profession?",
				"ar": "سكرتيرتنا أعطتني إياها هذا الصباح. ما مهنتك؟"
			},
			{
				"who": "B",
				"en": "I am a journalist. I worked for a small paper for six years.",
				"ar": "أنا صحفي. عملت في صحيفة صغيرة ست سنوات."
			},
			{
				"who": "A",
				"en": "Why did you leave?",
				"ar": "لماذا تركت العمل؟"
			},
			{
				"who": "B",
				"en": "I disliked working nights, so I quit.",
				"ar": "لم أحبّ العمل ليلًا، فتركت العمل."
			},
			{
				"who": "A",
				"en": "Can you write a report quickly?",
				"ar": "هل تستطيع كتابة تقرير بسرعة؟"
			},
			{
				"who": "B",
				"en": "I can. Writing is my best skill. I write three reports a week.",
				"ar": "نعم. الكتابة أفضل مهاراتي. أكتب ثلاثة تقارير في الأسبوع."
			},
			{
				"who": "A",
				"en": "Do you work well with other people?",
				"ar": "هل تعمل جيدًا مع الآخرين؟"
			},
			{
				"who": "B",
				"en": "I do. I finished a big project with four experienced people last year.",
				"ar": "نعم. أنهيت مشروعًا كبيرًا مع أربعة أشخاص ذوي خبرة العام الماضي."
			},
			{
				"who": "A",
				"en": "We employ a designer here. Two lawyers work with him. Do you mind legal work?",
				"ar": "نوظّف مصمّمًا هنا. ويعمل معه محاميان. هل تمانع العمل القانوني؟"
			},
			{
				"who": "B",
				"en": "Not at all. I am interested in learning it.",
				"ar": "على الإطلاق. أنا مهتم بتعلّمه."
			},
			{
				"who": "A",
				"en": "The training starts in March. I will teach you the system myself.",
				"ar": "التدريب يبدأ في مارس. سأعلّمك النظام بنفسي."
			},
			{
				"who": "B",
				"en": "Good. I am ready to begin.",
				"ar": "جيد. أنا مستعد للبدء."
			},
			{
				"who": "A",
				"en": "What do you expect us to pay? We promote people quickly, so the number can grow.",
				"ar": "ماذا تتوقّع أن ندفع؟ نرقّي الناس بسرعة، فالرقم يمكن أن يزيد."
			},
			{
				"who": "B",
				"en": "I hope to get a fair salary. The rent here is high, so every pound in my account matters.",
				"ar": "آمل أن أحصل على راتب عادل. الإيجار هنا مرتفع، فكل جنيه في حسابي مهم."
			},
			{
				"who": "A",
				"en": "We agreed on the number before we advertised the job.",
				"ar": "اتفقنا على الرقم قبل أن نعلن الوظيفة."
			},
			{
				"who": "B",
				"en": "Then I know the value of the offer.",
				"ar": "إذن أعرف قيمة العرض."
			},
			{
				"who": "A",
				"en": "One more thing. Do you have any questions?",
				"ar": "شيء آخر. هل لديك أي أسئلة؟"
			},
			{
				"who": "B",
				"en": "The office is old, but the work is worth more than the chairs.",
				"ar": "المكتب قديم، لكن العمل يستحق أكثر من الكراسي."
			}
		]
	}
];
// src/data/b1u4.ts
var B1U4 = [
	{
		"id": "B1U4-1",
		"unit": "B1U4",
		"en": "departure",
		"ar": "مغادرة",
		"pos": "اسم",
		"ex_en": "Our departure is at six in the morning.",
		"ex_ar": "موعد مغادرتنا في السادسة صباحًا.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-2",
		"unit": "B1U4",
		"en": "arrival",
		"ar": "وصول",
		"pos": "اسم",
		"ex_en": "The arrival time is on the ticket.",
		"ex_ar": "موعد الوصول مكتوب على التذكرة.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-3",
		"unit": "B1U4",
		"en": "destination",
		"ar": "وجهة",
		"pos": "اسم",
		"ex_en": "My destination is on the booking.",
		"ex_ar": "الوجهة مكتوبة في الحجز.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-4",
		"unit": "B1U4",
		"en": "delayed",
		"ar": "متأخر",
		"pos": "صفة",
		"ex_en": "The bus was delayed for an hour.",
		"ex_ar": "تأخر الأتوبيس ساعة.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-5",
		"unit": "B1U4",
		"en": "take off",
		"ar": "يقلع",
		"pos": "فعل مركب",
		"ex_en": "We take off at four in the afternoon.",
		"ex_ar": "نقلع في الرابعة بعد الظهر.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-6",
		"unit": "B1U4",
		"en": "passenger",
		"ar": "مسافر",
		"pos": "اسم",
		"ex_en": "The passenger next to me was reading.",
		"ex_ar": "المسافر الذي بجانبي كان يقرأ.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-7",
		"unit": "B1U4",
		"en": "crew",
		"ar": "طاقم",
		"pos": "اسم",
		"ex_en": "The crew were very kind to us.",
		"ex_ar": "كان الطاقم لطيفًا جدًا معنا.",
		"text": "D79",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-8",
		"unit": "B1U4",
		"en": "baggage",
		"ar": "أمتعة",
		"pos": "اسم",
		"ex_en": "My baggage is too heavy.",
		"ex_ar": "أمتعتي ثقيلة جدًا.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-9",
		"unit": "B1U4",
		"en": "customs",
		"ar": "الجمارك",
		"pos": "اسم",
		"ex_en": "Customs checked my bag twice.",
		"ex_ar": "فحصت الجمارك حقيبتي مرتين.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-10",
		"unit": "B1U4",
		"en": "visa",
		"ar": "تأشيرة",
		"pos": "اسم",
		"ex_en": "I need a visa for that country.",
		"ex_ar": "أحتاج تأشيرة لهذا البلد.",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-11",
		"unit": "B1U4",
		"en": "currency",
		"ar": "عملة",
		"pos": "اسم",
		"ex_en": "Where can I change currency?",
		"ex_ar": "أين أستطيع تغيير العملة؟",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-12",
		"unit": "B1U4",
		"en": "gate",
		"ar": "بوابة",
		"pos": "اسم",
		"ex_en": "Which gate does the plane leave from?",
		"ex_ar": "من أي بوابة تقلع الطائرة؟",
		"text": "D78",
		"group": "المطار والرحلة",
		"src": "added",
		"section": "B1U4S1"
	},
	{
		"id": "B1U4-13",
		"unit": "B1U4",
		"en": "accommodation",
		"ar": "إقامة",
		"pos": "اسم",
		"ex_en": "The accommodation was clean and cheap.",
		"ex_ar": "كان مكان الإقامة نظيفًا ورخيصًا.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-14",
		"unit": "B1U4",
		"en": "hostel",
		"ar": "بيت شباب",
		"pos": "اسم",
		"ex_en": "We stayed in a hostel near the harbour.",
		"ex_ar": "سكنّا في بيت شباب قريب من الميناء.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-15",
		"unit": "B1U4",
		"en": "campsite",
		"ar": "مخيّم",
		"pos": "اسم",
		"ex_en": "The campsite is full in summer.",
		"ex_ar": "المخيّم ممتلئ في الصيف.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-16",
		"unit": "B1U4",
		"en": "resort",
		"ar": "منتجع",
		"pos": "اسم",
		"ex_en": "The resort has a pool and a beach.",
		"ex_ar": "المنتجع فيه مسبح وشاطئ.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-17",
		"unit": "B1U4",
		"en": "seaside",
		"ar": "ساحل البحر",
		"pos": "اسم",
		"ex_en": "We walked along the seaside road.",
		"ex_ar": "مشينا على طريق الساحل.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-18",
		"unit": "B1U4",
		"en": "attraction",
		"ar": "مكان جذب",
		"pos": "اسم",
		"ex_en": "The old castle is the main attraction.",
		"ex_ar": "القلعة القديمة هي مكان الجذب الرئيسي.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-19",
		"unit": "B1U4",
		"en": "souvenir",
		"ar": "تذكار",
		"pos": "اسم",
		"ex_en": "I bought a souvenir for my sister.",
		"ex_ar": "اشتريت تذكارًا لأختي.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-20",
		"unit": "B1U4",
		"en": "postcard",
		"ar": "بطاقة بريدية",
		"pos": "اسم",
		"ex_en": "I'll send you a postcard from the coast.",
		"ex_ar": "سأرسل لك بطاقة بريدية من الساحل.",
		"text": "D79",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-21",
		"unit": "B1U4",
		"en": "cruise",
		"ar": "رحلة بحرية",
		"pos": "اسم",
		"ex_en": "The cruise leaves at nine.",
		"ex_ar": "تبدأ الرحلة البحرية في التاسعة.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-22",
		"unit": "B1U4",
		"en": "harbour",
		"ar": "ميناء",
		"pos": "اسم",
		"ex_en": "The boats are in the harbour.",
		"ex_ar": "القوارب في الميناء.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-23",
		"unit": "B1U4",
		"en": "transfer",
		"ar": "نقل",
		"pos": "اسم",
		"ex_en": "The transfer from the airport takes an hour.",
		"ex_ar": "النقل من المطار يستغرق ساعة.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-24",
		"unit": "B1U4",
		"en": "backpack",
		"ar": "حقيبة ظَهْر",
		"pos": "اسم",
		"ex_en": "My backpack is small, so it goes with me.",
		"ex_ar": "حقيبة ظَهْري صغيرة، لذلك تصعد معي.",
		"text": "D78",
		"group": "الإقامة والأماكن",
		"src": "added",
		"section": "B1U4S2"
	},
	{
		"id": "B1U4-25",
		"unit": "B1U4",
		"en": "deliver",
		"ar": "يوصّل",
		"pos": "فعل",
		"ex_en": "Can you deliver it to my house?",
		"ex_ar": "هل يمكنك توصيله إلى بيتي؟",
		"text": "D79",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-26",
		"unit": "B1U4",
		"en": "install",
		"ar": "يركّب",
		"pos": "فعل",
		"ex_en": "They installed the machine last week.",
		"ex_ar": "ركّبوا الجهاز الأسبوع الماضي.",
		"text": "D79",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-27",
		"unit": "B1U4",
		"en": "replace",
		"ar": "يستبدل",
		"pos": "فعل",
		"ex_en": "We have to replace the old shower.",
		"ex_ar": "علينا استبدال الدش القديم.",
		"text": "D80",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-28",
		"unit": "B1U4",
		"en": "mechanic",
		"ar": "ميكانيكي",
		"pos": "اسم",
		"ex_en": "The mechanic is working on my car.",
		"ex_ar": "الميكانيكي يعمل على سيارتي.",
		"text": "D80",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-29",
		"unit": "B1U4",
		"en": "hairdresser",
		"ar": "حلّاق",
		"pos": "اسم",
		"ex_en": "The hairdresser has a space at six.",
		"ex_ar": "عند الحلّاق موعد في السادسة.",
		"text": "D79",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-30",
		"unit": "B1U4",
		"en": "parcel",
		"ar": "طرد",
		"pos": "اسم",
		"ex_en": "A parcel came for you this morning.",
		"ex_ar": "وصل طرد لك هذا الصباح.",
		"text": "D80",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-31",
		"unit": "B1U4",
		"en": "envelope",
		"ar": "ظرف",
		"pos": "اسم",
		"ex_en": "The key is in the envelope.",
		"ex_ar": "المفتاح داخل الظرف.",
		"text": "D78",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-32",
		"unit": "B1U4",
		"en": "licence",
		"ar": "رخصة",
		"pos": "اسم",
		"ex_en": "You cannot drive without a licence.",
		"ex_ar": "لا تستطيع القيادة بدون رخصة.",
		"text": "D78",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-33",
		"unit": "B1U4",
		"en": "contract",
		"ar": "عَقْد",
		"pos": "اسم",
		"ex_en": "I signed the contract for one year.",
		"ex_ar": "وقّعت العقد لمدة سَنَة.",
		"text": "D79",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-34",
		"unit": "B1U4",
		"en": "fee",
		"ar": "رسم",
		"pos": "اسم",
		"ex_en": "There is a fee for the extra bag.",
		"ex_ar": "هناك رسم على الحقيبة الإضافية.",
		"text": "D78",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-35",
		"unit": "B1U4",
		"en": "branch",
		"ar": "فرع",
		"pos": "اسم",
		"ex_en": "The bank has a branch near the harbour.",
		"ex_ar": "للبنك فرع قريب من الميناء.",
		"text": "D78",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	},
	{
		"id": "B1U4-36",
		"unit": "B1U4",
		"en": "announcement",
		"ar": "إعلان",
		"pos": "اسم",
		"ex_en": "There was an announcement about the flight.",
		"ex_ar": "كان هناك إعلان عن الرحلة.",
		"text": "D78",
		"group": "الخدمات والورق",
		"src": "added",
		"section": "B1U4S3"
	}
];
var B1U4_PATTERNS = [
	{
		"id": "B1U4-P1",
		"unit": "B1U4",
		"frame": "I have been + -ing + since.",
		"en": "I have been waiting since seven.",
		"ar": "أنتظر منذ السابعة.",
		"when_ar": "ماضٍ مستمر مستمر إلى الآن",
		"src": "added"
	},
	{
		"id": "B1U4-P2",
		"unit": "B1U4",
		"frame": "How long have you been + -ing?",
		"en": "How long have you been waiting?",
		"ar": "منذ متى وأنت تنتظر؟",
		"when_ar": "سؤال عن المدة",
		"src": "added"
	},
	{
		"id": "B1U4-P3",
		"unit": "B1U4",
		"frame": "I have been + -ing + for + مدة.",
		"en": "I have been saving for a year.",
		"ar": "أوفّر منذ سَنَة.",
		"when_ar": "مدة كاملة",
		"src": "added"
	},
	{
		"id": "B1U4-P4",
		"unit": "B1U4",
		"frame": "You take off at four, don't you?",
		"en": "You take off at four, don't you?",
		"ar": "أنت تقلع في الرابعة، أليس كذلك؟",
		"when_ar": "تأكيد بعد جملة مثبتة",
		"src": "added"
	},
	{
		"id": "B1U4-P5",
		"unit": "B1U4",
		"frame": "It arrived this morning, didn't it?",
		"en": "It arrived this morning, didn't it?",
		"ar": "وصل هذا الصباح، أليس كذلك؟",
		"when_ar": "تأكيد بعد الماضي",
		"src": "added"
	},
	{
		"id": "B1U4-P6",
		"unit": "B1U4",
		"frame": "You can pay by card, can't you?",
		"en": "You can pay by card, can't you?",
		"ar": "تستطيع الدفع بالبطاقة، أليس كذلك؟",
		"when_ar": "تأكيد بعد can",
		"src": "added"
	},
	{
		"id": "B1U4-P7",
		"unit": "B1U4",
		"frame": "She has been calling, hasn't she?",
		"en": "She has been calling all morning, hasn't she?",
		"ar": "هي تتصل طوال الصباح، أليس كذلك؟",
		"when_ar": "تأكيد بعد المضارع التام",
		"src": "added"
	},
	{
		"id": "B1U4-P8",
		"unit": "B1U4",
		"frame": "You haven't been waiting long, have you?",
		"en": "You haven't been waiting long, have you?",
		"ar": "لم تنتظر طويلًا، أليس كذلك؟",
		"when_ar": "تأكيد بعد جملة منفية",
		"src": "added"
	},
	{
		"id": "B1U4-P9",
		"unit": "B1U4",
		"frame": "Text me when you land, will you?",
		"en": "Text me when you land, will you?",
		"ar": "أرسل لي رسالة عندما تهبط، هل تفعل؟",
		"when_ar": "طلب مؤدب",
		"src": "added"
	},
	{
		"id": "B1U4-P10",
		"unit": "B1U4",
		"frame": "The bus has been running late all week.",
		"en": "The bus has been running late all week.",
		"ar": "الأتوبيس متأخر طوال الأسبوع.",
		"when_ar": "ماضٍ مستمر مستمر مع all week",
		"src": "added"
	}
];
var B1U4_UNIT = {
	"id": "B1U4",
	"level": "B1",
	"title_ar": "السفر والخدمات: have been و question tags",
	"title_en": "Travel and services: present perfect continuous and question tags",
	"goal_ar": "تتحدث عن سفرك وخدمات مدينتك: ماذا تفعل منذ متى، وتؤكد ما تعرفه بسؤال قصير.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U4.map((w) => w.id),
	"sections": [
		{
			"id": "B1U4S1",
			"title_ar": "المطار والرحلة",
			"vocab_ids": B1U4.filter((w) => w.section === "B1U4S1").map((w) => w.id)
		},
		{
			"id": "B1U4S2",
			"title_ar": "الإقامة والأماكن",
			"vocab_ids": B1U4.filter((w) => w.section === "B1U4S2").map((w) => w.id)
		},
		{
			"id": "B1U4S3",
			"title_ar": "الخدمات والورق",
			"vocab_ids": B1U4.filter((w) => w.section === "B1U4S3").map((w) => w.id)
		}
	]
};
// src/data/b1u4grammar.ts
var B1U4_GRAMMAR = [{
	"id": "B1G7",
	"order": 84,
	"level": "B1",
	"unit": "B1U4",
	"block": "H",
	"family": "",
	"title_ar": "المضارع التام المستمر: ماذا تفعل حتى الآن",
	"title_en": "the present perfect continuous",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نتكلم عن شيء بدأ في الماضي وما زال مستمرًا الآن: have أو has + been + الفعل + ing. مع since نذكر نقطة البداية (since seven)، ومع for نذكر المدة (for two hours). الشكل لا يتغير مع الضمائر: I have been waiting، و he has been working.",
	"forms": [
		{
			"label": "since + نقطة بداية",
			"example": "I have been waiting since seven."
		},
		{
			"label": "for + مدة",
			"example": "I have been saving for a year."
		},
		{
			"label": "سؤال",
			"example": "How long have you been waiting?"
		}
	],
	"common_mistake_ar": "الخطأ|I am waiting since seven.\nالصواب|I have been waiting since seven.",
	"example": "I have been waiting since seven. / She has been working since nine. / How long have you been waiting?",
	"examples": [
		"I have been waiting since seven.",
		"She has been working since nine.",
		"How long have you been waiting?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "I ___ for the bus since seven.",
			"options": [
				"have been waiting",
				"am waiting",
				"wait",
				"waited"
			],
			"answer": 0,
			"why": "بدأ في الماضي وما زال مستمرًا: have been + -ing."
		},
		{
			"kind": "choice",
			"q": "She ___ on the car since nine.",
			"options": [
				"has been working",
				"is working",
				"works",
				"worked"
			],
			"answer": 0,
			"why": "مع she نستخدم has been + -ing."
		},
		{
			"kind": "fix",
			"wrong": "I am waiting for you since this morning.",
			"accept": ["I have been waiting for you since this morning."],
			"why": "مع since نستخدم have been + -ing، لا المضارع المستمر."
		},
		{
			"kind": "order",
			"tokens": [
				"have",
				"waiting",
				"I",
				"been",
				"since",
				"seven"
			],
			"answer": "I have been waiting since seven.",
			"why": "الترتيب: الفاعل، ثم have been، ثم الفعل + ing، ثم since."
		},
		{
			"kind": "choice",
			"q": "How long ___ here? I'm sorry I'm late.",
			"options": [
				"have you been waiting",
				"are you waiting",
				"do you wait",
				"did you wait"
			],
			"answer": 0,
			"why": "سؤال عن مدة مستمرة إلى الآن."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك تنتظر الأتوبيس منذ السابعة.",
			"accept": ["I have been waiting for the bus since seven.", "I have been waiting since seven."],
			"why": "have been + -ing مع since."
		}
	],
	"quiz_ids": []
}, {
	"id": "B1G8",
	"order": 85,
	"level": "B1",
	"unit": "B1U4",
	"block": "H",
	"family": "",
	"title_ar": "السؤال القصير في آخر الجملة",
	"title_en": "question tags",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نضيف سؤالًا قصيرًا في آخر الجملة عندما نكون شبه متأكدين ونريد التأكيد. الجملة المثبتة تأخذ سؤالًا منفيًا: You take off at four, don't you? والجملة المنفية تأخذ سؤالًا مثبتًا: You haven't been waiting long, have you? نعيد نفس الفعل المساعد: is, are, was, were, do, does, did, have, has, can, will.",
	"forms": [
		{
			"label": "مثبت ثم منفي",
			"example": "It arrived this morning, didn't it?"
		},
		{
			"label": "منفي ثم مثبت",
			"example": "You haven't been waiting long, have you?"
		},
		{
			"label": "طلب مؤدب",
			"example": "Text me when you land, will you?"
		}
	],
	"common_mistake_ar": "الخطأ|You take off at four, don't it?\nالصواب|You take off at four, don't you?",
	"example": "It arrived this morning, didn't it? / You haven't been waiting long, have you? / Text me when you land, will you?",
	"examples": [
		"It arrived this morning, didn't it?",
		"You haven't been waiting long, have you?",
		"Text me when you land, will you?"
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "You can pay by card, ___?",
			"options": [
				"can't you",
				"can you",
				"don't you",
				"isn't it"
			],
			"answer": 0,
			"why": "الجملة مثبتة وفيها can، فالسؤال منفي بـ can't."
		},
		{
			"kind": "choice",
			"q": "It arrived this morning, ___?",
			"options": [
				"didn't it",
				"did it",
				"doesn't it",
				"wasn't it"
			],
			"answer": 0,
			"why": "الماضي البسيط يأخذ didn't."
		},
		{
			"kind": "fix",
			"wrong": "She has been calling all morning, isn't she?",
			"accept": ["She has been calling all morning, hasn't she?"],
			"why": "الفعل المساعد هو has، فيعود في السؤال القصير."
		},
		{
			"kind": "order",
			"tokens": [
				"take",
				"don't",
				"You",
				"off",
				"at",
				"four",
				"you"
			],
			"answer": "You take off at four, don't you?",
			"why": "الجملة أولًا، ثم السؤال القصير في آخرها."
		},
		{
			"kind": "choice",
			"q": "The bus has been delayed, ___?",
			"options": [
				"hasn't it",
				"has it",
				"didn't it",
				"isn't it"
			],
			"answer": 0,
			"why": "المضارع التام يأخذ hasn't."
		},
		{
			"kind": "say",
			"prompt_ar": "تؤكد أن صديقك يقلع في الرابعة، وأنه حجز غرفة مزدوجة.",
			"accept": ["You take off at four, don't you? You booked a double, didn't you?", "You take off at four, don't you?"],
			"why": "جملة مثبتة ثم سؤال قصير منفي."
		}
	],
	"quiz_ids": []
}];
// src/data/b1u4dialogues.ts
var B1U4_DIALOGUES = [
	{
		"id": "D78",
		"title_ar": "عند البوابة",
		"title_en": "At the gate",
		"scene_ar": "مسافران أمام لوحة المغادرة: أحدهما مسافر، والآخر أوصله إلى المطار وينتظر معه.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Sorry I'm late. Have you been waiting long?",
				"ar": "آسف على التأخير. هل كنت تنتظر طويلًا؟"
			},
			{
				"who": "B",
				"en": "Since seven. I've been watching the departure board.",
				"ar": "منذ السابعة. كنت أراقب لوحة المغادرة."
			},
			{
				"who": "A",
				"en": "Is the flight delayed?",
				"ar": "هل الرحلة متأخرة؟"
			},
			{
				"who": "B",
				"en": "Twenty minutes, the screen says. The weather is bad.",
				"ar": "عشرون دقيقة، كما تقول الشاشة. الطقس سيئ."
			},
			{
				"who": "A",
				"en": "Which gate?",
				"ar": "أي بوابة؟"
			},
			{
				"who": "B",
				"en": "Twelve. There has been no announcement yet.",
				"ar": "الثانية عشرة. لم يصدر إعلان بعد."
			},
			{
				"who": "A",
				"en": "Is the arrival time still the same?",
				"ar": "هل موعد الوصول ما زال نفسه؟"
			},
			{
				"who": "B",
				"en": "Ten past six. You take off at four, don't you?",
				"ar": "السادسة وعشر دقائق. أنت تقلع في الرابعة، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "If the crew is ready. Where do I show my visa?",
				"ar": "إن كان الطاقم جاهزًا. أين أُظهر تأشيرتي؟"
			},
			{
				"who": "B",
				"en": "At customs, after you land. Not here.",
				"ar": "في الجمارك، بعد الهبوط. ليس هنا."
			},
			{
				"who": "A",
				"en": "My baggage is heavy. This backpack can go with me, can't it?",
				"ar": "أمتعتي ثقيلة. حقيبة الظهر هذه يمكن أن تصعد معي، أليس كذلك؟"
			},
			{
				"who": "B",
				"en": "One bag, yes. You've been packing all morning.",
				"ar": "حقيبة واحدة، نعم. أنت تحزم منذ الصباح."
			},
			{
				"who": "A",
				"en": "Since five. Is there a bank for currency before security?",
				"ar": "منذ الخامسة. هل يوجد بنك للعملة قبل التفتيش؟"
			},
			{
				"who": "B",
				"en": "After security, and the rate is better there.",
				"ar": "بعد التفتيش، والسعر أفضل هناك."
			},
			{
				"who": "A",
				"en": "I hope so. I've been saving for this trip for a year. Is there a branch of my bank at the airport?",
				"ar": "آمل ذلك. أوفّر لهذه الرحلة منذ سنة. هل يوجد فرع لبنكي في المطار؟"
			},
			{
				"who": "B",
				"en": "One, near the gate. Have you paid the fee for the extra bag?",
				"ar": "فرع واحد، قرب البوابة. هل دفعت رسم الحقيبة الإضافية؟"
			},
			{
				"who": "A",
				"en": "At check-in. My licence and visa are in the same envelope, so it is quick.",
				"ar": "عند تسجيل الوصول. رخصتي وتأشيرتي في الظرف نفسه، لذلك الأمر سريع."
			},
			{
				"who": "B",
				"en": "Good. And your destination is Faro. Where are you staying?",
				"ar": "جيد. ووجهتك فارو. أين ستقيم؟"
			},
			{
				"who": "A",
				"en": "A guest house near the harbour. The transfer from the airport goes there, and the hostel was full.",
				"ar": "بيت ضيافة قرب الميناء. النقل من المطار يذهب إلى هناك، وبيت الشباب كان ممتلئًا."
			},
			{
				"who": "B",
				"en": "Have you been there before?",
				"ar": "هل سافرت إلى هناك من قبل؟"
			},
			{
				"who": "A",
				"en": "Once, as a child. I don't remember the harbour at all.",
				"ar": "مرة واحدة، في طفولتي. لا أتذكر الميناء إطلاقًا."
			},
			{
				"who": "B",
				"en": "Then buy a souvenir at the harbour before you go. The shops there are cheap.",
				"ar": "إذن اشترِ تذكارًا من الميناء قبل أن تذهب. المحلات هناك رخيصة."
			},
			{
				"who": "A",
				"en": "I will. The passenger at the desk has been waiting longer than me.",
				"ar": "سأفعل. المسافر عند المكتب ينتظر أكثر مني."
			},
			{
				"who": "B",
				"en": "They're boarding. Go on. You'll be in Faro before the cruise leaves, won't you?",
				"ar": "هم يصعدون الآن. اذهب. ستكون في فارو قبل أن تنطلق الرحلة البحرية، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "Thanks for waiting with me.",
				"ar": "شكرًا لانتظارك معي."
			},
			{
				"who": "B",
				"en": "Text me when you land, will you?",
				"ar": "أرسل لي رسالة عندما تهبط، هل تفعل؟"
			}
		]
	},
	{
		"id": "D79",
		"title_ar": "في بيت الضيافة",
		"title_en": "At the guest house",
		"scene_ar": "مسافر يصل مساءً إلى بيت ضيافة قرب الميناء، ويسأل صاحبة البيت عن الغرفة والخدمات حوله.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Good evening. I've been trying to call since this morning.",
				"ar": "مساء الخير. أحاول الاتصال منذ هذا الصباح."
			},
			{
				"who": "B",
				"en": "I'm sorry. The phone has been broken all day.",
				"ar": "أعتذر. الهاتف معطل طوال اليوم."
			},
			{
				"who": "A",
				"en": "I booked a room with a view of the harbour.",
				"ar": "حجزت غرفة تطل على الميناء."
			},
			{
				"who": "B",
				"en": "You booked a double, didn't you? Room eight, and your baggage is already upstairs.",
				"ar": "أنت حجزت غرفة مزدوجة، أليس كذلك؟ الغرفة ثمانية، وأمتعتك في الأعلى."
			},
			{
				"who": "A",
				"en": "Good. Is breakfast in the fee?",
				"ar": "جيد. هل الفطور داخل الرسم؟"
			},
			{
				"who": "B",
				"en": "It is, and we deliver it to the room. Guests can also use the campsite behind us.",
				"ar": "نعم، ونوصّله إلى الغرفة. يمكن للضيوف أيضًا استخدام المخيّم خلفنا."
			},
			{
				"who": "A",
				"en": "Campsite? I booked accommodation, not a tent.",
				"ar": "مخيّم؟ حجزت إقامة، لا خيمة."
			},
			{
				"who": "B",
				"en": "The campsite is separate. Guests use the pool there. The hostel next door sends people too.",
				"ar": "المخيّم منفصل. الضيوف يستخدمون المسبح هناك. بيت الشباب المجاور يرسل ناسًا أيضًا."
			},
			{
				"who": "A",
				"en": "Is there a resort near the seaside?",
				"ar": "هل يوجد منتجع قريب من الساحل؟"
			},
			{
				"who": "B",
				"en": "Ten minutes on foot. The main attraction is the old castle.",
				"ar": "عشر دقائق سيرًا. مكان الجذب الرئيسي هو القلعة القديمة."
			},
			{
				"who": "A",
				"en": "I've been reading about it. Where can I buy a souvenir?",
				"ar": "أقرأ عنه منذ فترة. أين أستطيع شراء تذكار؟"
			},
			{
				"who": "B",
				"en": "The shop by the branch of the bank sells them. And the hairdresser is on the same street, if you need one.",
				"ar": "المحل بجوار فرع البنك يبيعها. والحلّاق في الشارع نفسه، إن كنت تحتاج واحدًا."
			},
			{
				"who": "A",
				"en": "I do. I have a wedding on Saturday.",
				"ar": "أحتاج فعلًا. عندي حفل زفاف السبت."
			},
			{
				"who": "B",
				"en": "Then book her early. She is busy all summer.",
				"ar": "إذن احجز عندها مبكرًا. هي مشغولة طوال الصيف."
			},
			{
				"who": "A",
				"en": "Can I pay by card?",
				"ar": "هل أستطيع الدفع بالبطاقة؟"
			},
			{
				"who": "B",
				"en": "Of course. The machine is new. We installed it last week.",
				"ar": "بالطبع. الجهاز جديد. ركّبناه الأسبوع الماضي."
			},
			{
				"who": "A",
				"en": "And the contract for the room?",
				"ar": "والعقد الخاص بالغرفة؟"
			},
			{
				"who": "B",
				"en": "One night, and you can extend it. You're staying three nights, aren't you?",
				"ar": "ليلة واحدة، ويمكنك تمديدها. أنت ستقيم ثلاث ليالٍ، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "If the weather holds. We took off two hours late and the transfer took an hour, so I'm tired.",
				"ar": "إن استمر الطقس جيدًا. أقلعنا متأخرين ساعتين، والنقل استغرق ساعة، لذلك أنا متعب."
			},
			{
				"who": "B",
				"en": "Your arrival was yesterday, wasn't it?",
				"ar": "وصولك كان أمس، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "Yesterday morning. Customs kept me two hours and my visa was checked twice. I came in at gate twelve.",
				"ar": "صباح أمس. أوقفتني الجمارك ساعتين وفُحصت تأشيرتي مرتين. دخلت من البوابة الثانية عشرة."
			},
			{
				"who": "B",
				"en": "I'll send someone up for your backpack. Nothing goes missing here.",
				"ar": "سأرسل أحدًا ليصعد بحقيبة ظهرك. لا شيء يضيع هنا."
			},
			{
				"who": "A",
				"en": "Thank you. Is there a mechanic near here? My car is at the garage.",
				"ar": "شكرًا. هل يوجد ميكانيكي قريب؟ سيارتي في الورشة."
			},
			{
				"who": "B",
				"en": "Next door. They replaced the shower in room six last week, so they are quick.",
				"ar": "في المبنى المجاور. استبدلوا دش الغرفة ستة الأسبوع الماضي، لذلك هم سريعون."
			},
			{
				"who": "A",
				"en": "Good. A parcel came for me, I think.",
				"ar": "جيد. أظن أن طردًا وصل لي."
			},
			{
				"who": "B",
				"en": "It is behind the desk. The envelope with your key is inside it.",
				"ar": "إنه خلف المكتب. الظرف الذي فيه مفتاحك داخله."
			},
			{
				"who": "A",
				"en": "And the cruise? Is there a boat tonight?",
				"ar": "والرحلة البحرية؟ هل هناك قارب الليلة؟"
			},
			{
				"who": "B",
				"en": "At nine. The crew take it out from the harbour.",
				"ar": "في التاسعة. الطاقم يخرج به من الميناء."
			},
			{
				"who": "A",
				"en": "Then I'll walk. The seaside road is short, isn't it?",
				"ar": "إذن سأمشي. طريق الساحل قصير، أليس كذلك؟"
			},
			{
				"who": "B",
				"en": "Twenty minutes. Take a postcard from the desk, they are free.",
				"ar": "عشرون دقيقة. خذ بطاقة بريدية من المكتب، فهي مجانية."
			}
		]
	},
	{
		"id": "D80",
		"title_ar": "في الورشة والمحل",
		"title_en": "At the garage and the shop",
		"scene_ar": "مسافر يستلم طردًا في محل، ثم يسأل عن سيارته في الورشة المجاورة، ويتكلم عن بقية يومه.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Hello. I've been waiting for a parcel since Monday.",
				"ar": "مرحبًا. أنتظر طردًا منذ الاثنين."
			},
			{
				"who": "B",
				"en": "It arrived this morning, didn't it? The van was delayed at the depot.",
				"ar": "وصل هذا الصباح، أليس كذلك؟ تأخرت الشاحنة في المستودع."
			},
			{
				"who": "A",
				"en": "The tracking said Friday. I've been checking every day.",
				"ar": "التتبع قال الجمعة. أتحقق كل يوم."
			},
			{
				"who": "B",
				"en": "Not our fault, I'm afraid.",
				"ar": "ليس خطأنا، للأسف."
			},
			{
				"who": "A",
				"en": "The envelope is torn.",
				"ar": "الظرف ممزق."
			},
			{
				"who": "B",
				"en": "The envelope, or what is inside it?",
				"ar": "الظرف، أم ما بداخله؟"
			},
			{
				"who": "A",
				"en": "The envelope. The parcel itself is fine, and my visa was in there too.",
				"ar": "الظرف. الطرد نفسه سليم، وكانت تأشيرتي بداخله أيضًا."
			},
			{
				"who": "B",
				"en": "Good. Now, about your car. The mechanic has been working on it since nine.",
				"ar": "جيد. الآن بخصوص سيارتك. الميكانيكي يعمل عليها منذ التاسعة."
			},
			{
				"who": "A",
				"en": "What is wrong with it?",
				"ar": "ما المشكلة فيها؟"
			},
			{
				"who": "B",
				"en": "The brakes. We have to replace two parts, and we install them this afternoon.",
				"ar": "الفرامل. علينا استبدال قطعتين، ونركّبهما بعد الظهر."
			},
			{
				"who": "A",
				"en": "How long will that take? I've been without a car all week.",
				"ar": "كم سيستغرق ذلك؟ أنا بدون سيارة طوال الأسبوع."
			},
			{
				"who": "B",
				"en": "Until four. You'll need a taxi, won't you?",
				"ar": "حتى الرابعة. ستحتاج سيارة أجرة، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "I'll take the bus from the stop on the corner. The passenger next to me on the flight said it goes near the harbour. Is the branch on the corner still open?",
				"ar": "سآخذ الأتوبيس من الموقف عند الناصية. المسافر الذي كان بجانبي في الطائرة قال إنه يمر قرب الميناء. هل الفرع الذي في الناصية ما زال مفتوحًا؟"
			},
			{
				"who": "B",
				"en": "It closes at five. There is a fee for the delivery, by the way.",
				"ar": "يغلق في الخامسة. هناك رسم على التوصيل، بالمناسبة."
			},
			{
				"who": "A",
				"en": "How much? I have no local currency.",
				"ar": "كم؟ ليس معي عملة محلية."
			},
			{
				"who": "B",
				"en": "Ten euros. You can pay by card, can't you?",
				"ar": "عشرة يوروات. تستطيع الدفع بالبطاقة، أليس كذلك؟"
			},
			{
				"who": "A",
				"en": "I can. My accommodation is near the harbour, so I'll walk back.",
				"ar": "أستطيع. مكان إقامتي قريب من الميناء، لذلك سأعود ماشيًا."
			},
			{
				"who": "B",
				"en": "The seaside road is quicker. The cruise bus stops there.",
				"ar": "طريق الساحل أسرع. أتوبيس الرحلة البحرية يقف هناك."
			},
			{
				"who": "A",
				"en": "My friend is at the campsite tonight, so I'm going to meet her.",
				"ar": "صديقتي في المخيّم الليلة، لذلك سأقابلها."
			},
			{
				"who": "B",
				"en": "Then take the coast road. The attraction is on the way, and the old resort too.",
				"ar": "إذن خذ طريق الساحل. مكان الجذب في الطريق، والمنتجع القديم أيضًا."
			},
			{
				"who": "A",
				"en": "I've been meaning to see it. Is the hostel near it?",
				"ar": "كنت أنوي رؤيته. هل بيت الشباب قريب منه؟"
			},
			{
				"who": "B",
				"en": "Beside the souvenir shop. And the hairdresser is two doors down, if you need one before Saturday.",
				"ar": "بجوار محل التذكارات. والحلّاق على بعد بابين، إن كنت تحتاج واحدًا قبل السبت."
			},
			{
				"who": "A",
				"en": "I do. She's been calling me all morning.",
				"ar": "أحتاج، وهي تتصل بي طوال الصباح."
			},
			{
				"who": "B",
				"en": "Twice. Two of the mechanics will drive the car over at five.",
				"ar": "مرتين. اثنان من الميكانيكيين سيقودان السيارة إليك في الخامسة."
			},
			{
				"who": "A",
				"en": "To the guest house? That would help. Can you deliver it there?",
				"ar": "إلى بيت الضيافة؟ سيساعد ذلك. هل يمكنكم توصيلها إلى هناك؟"
			},
			{
				"who": "B",
				"en": "We can. The destination on the delivery note is the guest house, so it goes straight there.",
				"ar": "نستطيع. الوجهة المكتوبة في ورقة التوصيل هي بيت الضيافة، فتذهب مباشرة إلى هناك."
			},
			{
				"who": "A",
				"en": "Good.",
				"ar": "جيد."
			},
			{
				"who": "B",
				"en": "But we need your licence first. We can't release the car without it.",
				"ar": "لكن نحتاج رخصتك أولًا. لا يمكننا تسليم السيارة بدونها."
			},
			{
				"who": "A",
				"en": "Here it is. I'll send a postcard from the harbour before I go.",
				"ar": "ها هي. سأرسل بطاقة بريدية من الميناء قبل أن أذهب."
			},
			{
				"who": "B",
				"en": "Good. What about the departure time for your flight?",
				"ar": "جيد. وماذا عن موعد مغادرة رحلتك؟"
			},
			{
				"who": "A",
				"en": "Two hours earlier than I booked. There was an announcement this morning, and my baggage is still at the guest house.",
				"ar": "قبل الموعد الذي حجزته بساعتين. كان هناك إعلان هذا الصباح، وأمتعتي ما زالت في بيت الضيافة."
			},
			{
				"who": "B",
				"en": "Then you have to pack. Sign the contract and it is done.",
				"ar": "إذن عليك أن تحزم. وقّع العقد وينتهي الأمر."
			},
			{
				"who": "A",
				"en": "The plane takes off at four, so I have time.",
				"ar": "الطائرة تقلع في الرابعة، فلدي وقت."
			}
		]
	}
];
// src/data/b1u5.ts
var B1U5 = [
	{
		"id": "B1U5-1",
		"unit": "B1U5",
		"en": "subject",
		"ar": "مادة",
		"pos": "اسم",
		"ex_en": "History and biology are two of my subjects.",
		"ex_ar": "التاريخ والأحياء مادتان من موادي.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1",
		"ask": {
			"prompt": "History and biology are two of your ______.",
			"options": [
				"subjects",
				"topics",
				"exams",
				"lessons"
			],
			"answer": 0,
			"why": "The subject is the course itself, history or biology. The topic is what one lesson is about."
		}
	},
	{
		"id": "B1U5-2",
		"unit": "B1U5",
		"en": "topic",
		"ar": "موضوع",
		"pos": "اسم",
		"ex_en": "Today's lesson is about volcanoes, so the topic is volcanoes.",
		"ex_ar": "دَرْس اليوم عن البراكين، فالموضوع هو البراكين.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1",
		"ask": {
			"prompt": "Today's lesson is about volcanoes. Volcanoes are the ______.",
			"options": [
				"topic",
				"subject",
				"grade",
				"lecture"
			],
			"answer": 0,
			"why": "The topic is what the lesson is about. The subject is the course itself."
		}
	},
	{
		"id": "B1U5-3",
		"unit": "B1U5",
		"en": "essay",
		"ar": "مقال",
		"pos": "اسم",
		"ex_en": "I wrote a four-page essay about my city.",
		"ex_ar": "كتبت مقالًا من أربع صفحات عن مدينتي.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-4",
		"unit": "B1U5",
		"en": "presentation",
		"ar": "عرض تقديمي",
		"pos": "اسم",
		"ex_en": "I have to give a presentation on Monday.",
		"ex_ar": "عليّ أن أقدّم عرضًا يوم الاثنين.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-5",
		"unit": "B1U5",
		"en": "grade",
		"ar": "تقدير",
		"pos": "اسم",
		"ex_en": "I need a good grade to pass.",
		"ex_ar": "أحتاج تقديرًا جيدًا لأنجح.",
		"text": "D82",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-6",
		"unit": "B1U5",
		"en": "exam",
		"ar": "امتحان",
		"pos": "اسم",
		"ex_en": "The exam is in June.",
		"ex_ar": "الامتحان في يونيو.",
		"text": "D82",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-7",
		"unit": "B1U5",
		"en": "revise",
		"ar": "يراجع",
		"pos": "فعل",
		"ex_en": "I revise ten words every evening.",
		"ex_ar": "أراجع عشر كلمات كل مساء.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-8",
		"unit": "B1U5",
		"en": "concentrate",
		"ar": "يركّز",
		"pos": "فعل",
		"ex_en": "I concentrate better in the morning.",
		"ex_ar": "أركّز أفضل في الصباح.",
		"text": "D82",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-9",
		"unit": "B1U5",
		"en": "spelling",
		"ar": "تهجئة",
		"pos": "اسم",
		"ex_en": "My spelling is better when I read aloud.",
		"ex_ar": "تهجئتي أفضل عندما أقرأ بصوت عالٍ.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-10",
		"unit": "B1U5",
		"en": "pronunciation",
		"ar": "نطق",
		"pos": "اسم",
		"ex_en": "Her pronunciation is clear.",
		"ex_ar": "نطقها واضح.",
		"text": "D82",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-11",
		"unit": "B1U5",
		"en": "vocabulary",
		"ar": "مفردات",
		"pos": "اسم",
		"ex_en": "The vocabulary in this book is new to me.",
		"ex_ar": "مفردات هذا الكتاب جديدة عليّ.",
		"text": "D81",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-12",
		"unit": "B1U5",
		"en": "grammar",
		"ar": "قواعد",
		"pos": "اسم",
		"ex_en": "Grammar is easier with examples.",
		"ex_ar": "القواعد أسهل مع الأمثلة.",
		"text": "D82",
		"group": "في الصف",
		"src": "added",
		"section": "B1U5S1"
	},
	{
		"id": "B1U5-13",
		"unit": "B1U5",
		"en": "college",
		"ar": "كلية",
		"pos": "اسم",
		"ex_en": "The college is near the library.",
		"ex_ar": "الكلية قريبة من المكتبة.",
		"text": "D82",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-14",
		"unit": "B1U5",
		"en": "degree",
		"ar": "شهادة جامعية",
		"pos": "اسم",
		"ex_en": "I want a degree in education.",
		"ex_ar": "أريد شهادة جامعية في التعليم.",
		"text": "D82",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-15",
		"unit": "B1U5",
		"en": "qualification",
		"ar": "مؤهل",
		"pos": "اسم",
		"ex_en": "This course leads to a qualification.",
		"ex_ar": "هذا الكورس يؤدي إلى مؤهل.",
		"text": "D82",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-16",
		"unit": "B1U5",
		"en": "certificate",
		"ar": "شهادة",
		"pos": "اسم",
		"ex_en": "Take your old certificate with you.",
		"ex_ar": "خذ شهادتك القديمة معك.",
		"text": "D83",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-17",
		"unit": "B1U5",
		"en": "lecture",
		"ar": "محاضرة",
		"pos": "اسم",
		"ex_en": "The lecture starts at nine.",
		"ex_ar": "المحاضرة تبدأ في التاسعة.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-18",
		"unit": "B1U5",
		"en": "lecturer",
		"ar": "محاضر",
		"pos": "اسم",
		"ex_en": "The lecturer explains everything clearly.",
		"ex_ar": "المحاضر يشرح كل شيء بوضوح.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-19",
		"unit": "B1U5",
		"en": "professor",
		"ar": "أستاذ جامعي",
		"pos": "اسم",
		"ex_en": "The professor leads the department.",
		"ex_ar": "الأستاذ الجامعي يرأس القسم.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2",
		"ask": {
			"prompt": "Who leads the department?",
			"options": [
				"the professor",
				"the lecturer",
				"the pupil",
				"the classmate"
			],
			"answer": 0,
			"why": "The professor leads the department and gives two lectures a term. The lecturer teaches the class and marks the essays."
		}
	},
	{
		"id": "B1U5-20",
		"unit": "B1U5",
		"en": "library",
		"ar": "مكتبة",
		"pos": "اسم",
		"ex_en": "I study in the library every evening.",
		"ex_ar": "أدرس في المكتبة كل مساء.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-21",
		"unit": "B1U5",
		"en": "notebook",
		"ar": "دفتر",
		"pos": "اسم",
		"ex_en": "I write the new words in my notebook.",
		"ex_ar": "أكتب الكلمات الجديدة في دفتري.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-22",
		"unit": "B1U5",
		"en": "folder",
		"ar": "مجلد",
		"pos": "اسم",
		"ex_en": "Keep the papers in this folder.",
		"ex_ar": "احفظ الأوراق في هذا المجلد.",
		"text": "D82",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-23",
		"unit": "B1U5",
		"en": "education",
		"ar": "تعليم",
		"pos": "اسم",
		"ex_en": "She works in education.",
		"ex_ar": "هي تعمل في التعليم.",
		"text": "D81",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-24",
		"unit": "B1U5",
		"en": "progress",
		"ar": "تقدّم",
		"pos": "اسم",
		"ex_en": "My progress is slow but real.",
		"ex_ar": "تقدّمي بطيء لكنه حقيقي.",
		"text": "D82",
		"group": "بعد المدرسة",
		"src": "added",
		"section": "B1U5S2"
	},
	{
		"id": "B1U5-25",
		"unit": "B1U5",
		"en": "history",
		"ar": "تاريخ",
		"pos": "اسم",
		"ex_en": "I chose history and literature.",
		"ex_ar": "اخترت التاريخ والأدب.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-26",
		"unit": "B1U5",
		"en": "geography",
		"ar": "جغرافيا",
		"pos": "اسم",
		"ex_en": "Geography is maps and countries.",
		"ex_ar": "الجغرافيا خرائط وبلدان.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-27",
		"unit": "B1U5",
		"en": "literature",
		"ar": "أدب",
		"pos": "اسم",
		"ex_en": "Literature is my favourite subject.",
		"ex_ar": "الأدب مادتي المفضلة.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-28",
		"unit": "B1U5",
		"en": "biology",
		"ar": "أحياء",
		"pos": "اسم",
		"ex_en": "Biology is fine, but chemistry is hard.",
		"ex_ar": "الأحياء جيدة، لكن الكيمياء صعبة.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-29",
		"unit": "B1U5",
		"en": "chemistry",
		"ar": "كيمياء",
		"pos": "اسم",
		"ex_en": "Chemistry is the hard one.",
		"ex_ar": "الكيمياء هي الصعبة.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-30",
		"unit": "B1U5",
		"en": "physics",
		"ar": "فيزياء",
		"pos": "اسم",
		"ex_en": "Physics is harder than biology.",
		"ex_ar": "الفيزياء أصعب من الأحياء.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-31",
		"unit": "B1U5",
		"en": "knowledge",
		"ar": "معرفة",
		"pos": "اسم",
		"ex_en": "The course gave me knowledge I use at work.",
		"ex_ar": "أعطاني الكورس معرفة أستخدمها في العمل.",
		"text": "D83",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-32",
		"unit": "B1U5",
		"en": "translate",
		"ar": "يترجم",
		"pos": "فعل",
		"ex_en": "I translate every new word into Arabic.",
		"ex_ar": "أترجم كل كلمة جديدة إلى العربية.",
		"text": "D82",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-33",
		"unit": "B1U5",
		"en": "classmate",
		"ar": "زميل",
		"pos": "اسم",
		"ex_en": "My classmate and I study together.",
		"ex_ar": "زميلي وأنا ندرس معًا.",
		"text": "D81",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-34",
		"unit": "B1U5",
		"en": "pupil",
		"ar": "تلميذ",
		"pos": "اسم",
		"ex_en": "The pupil learns two languages at once.",
		"ex_ar": "التلميذ يتعلّم لغتين في وقت واحد.",
		"text": "D82",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-35",
		"unit": "B1U5",
		"en": "correct",
		"ar": "صحيح",
		"pos": "صفة",
		"ex_en": "The answer is correct.",
		"ex_ar": "الجواب صحيح.",
		"text": "D82",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	},
	{
		"id": "B1U5-36",
		"unit": "B1U5",
		"en": "revision",
		"ar": "مراجعة",
		"pos": "اسم",
		"ex_en": "The revision class is on Thursday.",
		"ex_ar": "حصة المراجعة يوم الخميس.",
		"text": "D82",
		"group": "المواد والنتائج",
		"src": "added",
		"section": "B1U5S3"
	}
];
var B1U5_PATTERNS = [
	{
		"id": "B1U5-P1",
		"unit": "B1U5",
		"frame": "The person who + verb",
		"en": "The lecturer who teaches us is new.",
		"ar": "المحاضر الذي يدرّسنا جديد.",
		"when_ar": "who للشخص",
		"src": "added"
	},
	{
		"id": "B1U5-P2",
		"unit": "B1U5",
		"frame": "The thing that + verb",
		"en": "The book that helped me is cheap.",
		"ar": "الكتاب الذي ساعدني رخيص.",
		"when_ar": "that للشيء",
		"src": "added"
	},
	{
		"id": "B1U5-P3",
		"unit": "B1U5",
		"frame": "The place where + verb",
		"en": "The library where I study is quiet.",
		"ar": "المكتبة التي أدرس فيها هادئة.",
		"when_ar": "where للمكان",
		"src": "added"
	},
	{
		"id": "B1U5-P4",
		"unit": "B1U5",
		"frame": "The course which + verb",
		"en": "The course which starts in June is full.",
		"ar": "الكورس الذي يبدأ في يونيو ممتلئ.",
		"when_ar": "which للشيء",
		"src": "added"
	},
	{
		"id": "B1U5-P5",
		"unit": "B1U5",
		"frame": "The one who + verb",
		"en": "She is the one who translated the poem.",
		"ar": "هي التي ترجمت القصيدة.",
		"when_ar": "the one who للتعريف",
		"src": "added"
	},
	{
		"id": "B1U5-P6",
		"unit": "B1U5",
		"frame": "If + present, will + base",
		"en": "If you revise every week, you will pass.",
		"ar": "إن راجعت كل أسبوع، ستنجح.",
		"when_ar": "الشرط الأول",
		"src": "added"
	},
	{
		"id": "B1U5-P7",
		"unit": "B1U5",
		"frame": "If + present, can + base",
		"en": "If you take biology, you can study medicine.",
		"ar": "إن أخذت الأحياء، تستطيع دراسة الطب.",
		"when_ar": "الشرط الأول مع can",
		"src": "added"
	},
	{
		"id": "B1U5-P8",
		"unit": "B1U5",
		"frame": "If + present, imperative",
		"en": "If you read aloud, correct the spelling.",
		"ar": "إن قرأت بصوت عالٍ، صحّح التهجئة.",
		"when_ar": "الشرط الأول مع الأمر",
		"src": "added"
	},
	{
		"id": "B1U5-P9",
		"unit": "B1U5",
		"frame": "The subject I chose",
		"en": "History is the subject I chose.",
		"ar": "التاريخ هو المادة التي اخترتها.",
		"when_ar": "حذف who/that بعد المفعول",
		"src": "added"
	},
	{
		"id": "B1U5-P10",
		"unit": "B1U5",
		"frame": "The term when + clause",
		"en": "June is the month when the exam is.",
		"ar": "يونيو هو الشهر الذي فيه الامتحان.",
		"when_ar": "when للزمن",
		"src": "added"
	}
];
var B1U5_UNIT = {
	"id": "B1U5",
	"level": "B1",
	"title_ar": "التعلّم والدراسة: who و which و where و if",
	"title_en": "Learning and study: relative clauses and the first conditional",
	"goal_ar": "تتحدث عن دراستك: المادة التي اخترتها، والمعلّم الذي ساعدك، وما سيحدث إن راجعت.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U5.map((w) => w.id),
	"sections": [
		{
			"id": "B1U5S1",
			"title_ar": "في الصف",
			"vocab_ids": B1U5.filter((w) => w.section === "B1U5S1").map((w) => w.id)
		},
		{
			"id": "B1U5S2",
			"title_ar": "بعد المدرسة",
			"vocab_ids": B1U5.filter((w) => w.section === "B1U5S2").map((w) => w.id)
		},
		{
			"id": "B1U5S3",
			"title_ar": "المواد والنتائج",
			"vocab_ids": B1U5.filter((w) => w.section === "B1U5S3").map((w) => w.id)
		}
	]
};
// src/data/b1u6.ts
var B1U6 = [
	{
		"id": "B1U6-1",
		"unit": "B1U6",
		"en": "annoyed",
		"ar": "منزعج",
		"pos": "صفة",
		"ex_en": "I was annoyed with myself for forgetting her birthday.",
		"ex_ar": "كنت منزعجًا من نفسي لأني نسيت عيد ميلادها.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-2",
		"unit": "B1U6",
		"en": "confused",
		"ar": "مرتبك",
		"pos": "صفة",
		"ex_en": "I'm confused about the new timetable.",
		"ex_ar": "أنا مرتبك من الجدول الجديد.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-3",
		"unit": "B1U6",
		"en": "frightened",
		"ar": "خائف",
		"pos": "صفة",
		"ex_en": "I was frightened when the alarm went off.",
		"ex_ar": "كنت خائفًا عندما انطلق الإنذار.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-4",
		"unit": "B1U6",
		"en": "frightening",
		"ar": "مخيف",
		"pos": "صفة",
		"ex_en": "The film was frightening, so we left early.",
		"ex_ar": "كان الفيلم مخيفًا، فخرجنا مبكرًا.",
		"text": "D86",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-5",
		"unit": "B1U6",
		"en": "embarrassing",
		"ar": "محرج",
		"pos": "صفة",
		"ex_en": "It was an embarrassing mistake in front of everyone.",
		"ex_ar": "كان خطأً محرجًا أمام الجميع.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-6",
		"unit": "B1U6",
		"en": "disappointing",
		"ar": "مخيّب للآمال",
		"pos": "صفة",
		"ex_en": "The result was disappointing, but I'll try again.",
		"ex_ar": "كانت النتيجة مخيّبة للآمال، لكني سأحاول مرة أخرى.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-7",
		"unit": "B1U6",
		"en": "relaxed",
		"ar": "مرتاح",
		"pos": "صفة",
		"ex_en": "I feel relaxed when I walk by the sea.",
		"ex_ar": "أشعر بأني مرتاح عندما أسير بجانب البحر.",
		"text": "D86",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-8",
		"unit": "B1U6",
		"en": "grateful",
		"ar": "ممتن",
		"pos": "صفة",
		"ex_en": "I'm grateful for your help.",
		"ex_ar": "أنا ممتن لمساعدتك.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-9",
		"unit": "B1U6",
		"en": "lonely",
		"ar": "وحيد",
		"pos": "صفة",
		"ex_en": "I felt lonely in the new city.",
		"ex_ar": "شعرت بالوحدة في المدينة الجديدة.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-10",
		"unit": "B1U6",
		"en": "mood",
		"ar": "مزاج",
		"pos": "اسم",
		"ex_en": "My mood changes when it rains.",
		"ex_ar": "يتغير مزاجي عندما تمطر.",
		"text": "D84",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1",
		"ask": {
			"prompt": "Nothing has gone wrong today, but she's in a terrible ______. She'll be fine after lunch.",
			"options": [
				"mood",
				"attitude",
				"doubt",
				"influence"
			],
			"answer": 0,
			"why": "attitude takes \"a terrible attitude\", not \"in a terrible attitude\", and the frame says it will pass by lunch, which is what a mood does."
		}
	},
	{
		"id": "B1U6-11",
		"unit": "B1U6",
		"en": "pale",
		"ar": "شاحب",
		"pos": "صفة",
		"ex_en": "You look pale. Sit down and drink some water.",
		"ex_ar": "تبدو شاحبًا. اجلس واشرب بعض الماء.",
		"text": "D86",
		"group": "كيف تشعر",
		"src": "added",
		"section": "B1U6S1"
	},
	{
		"id": "B1U6-12",
		"unit": "B1U6",
		"en": "brave",
		"ar": "شجاع",
		"pos": "صفة",
		"ex_en": "It was a brave decision to move alone.",
		"ex_ar": "كان قرارًا شجاعًا أن تنتقل وحدك.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-13",
		"unit": "B1U6",
		"en": "cheerful",
		"ar": "بشوش",
		"pos": "صفة",
		"ex_en": "He is cheerful every morning, even on Monday.",
		"ex_ar": "هو بشوش كل صباح، حتى يوم الاثنين.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-14",
		"unit": "B1U6",
		"en": "careless",
		"ar": "مهمل",
		"pos": "صفة",
		"ex_en": "I was careless with my keys again.",
		"ex_ar": "كنت مهملًا بمفاتيحي مرة أخرى.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-15",
		"unit": "B1U6",
		"en": "cruel",
		"ar": "قاسٍ",
		"pos": "صفة",
		"ex_en": "It was a cruel thing to say to her.",
		"ex_ar": "كان كلامًا قاسيًا أن تقوله لها.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-16",
		"unit": "B1U6",
		"en": "generous",
		"ar": "كريم",
		"pos": "صفة",
		"ex_en": "My uncle is generous with his time.",
		"ex_ar": "عمي كريم بوقته.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-17",
		"unit": "B1U6",
		"en": "gentle",
		"ar": "رقيق",
		"pos": "صفة",
		"ex_en": "She has a gentle voice on the phone.",
		"ex_ar": "صوتها رقيق على الهاتف.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-18",
		"unit": "B1U6",
		"en": "honest",
		"ar": "صادق",
		"pos": "صفة",
		"ex_en": "Be honest with me, even if it's bad news.",
		"ex_ar": "كن صادقًا معي، حتى لو كان الخبر سيئًا.",
		"text": "D84",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-19",
		"unit": "B1U6",
		"en": "shy",
		"ar": "خجول",
		"pos": "صفة",
		"ex_en": "I was too shy to ask for help.",
		"ex_ar": "كنت خجولًا جدًا لأطلب المساعدة.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-20",
		"unit": "B1U6",
		"en": "silly",
		"ar": "سخيف",
		"pos": "صفة",
		"ex_en": "It sounds silly, but I miss my old room.",
		"ex_ar": "يبدو سخيفًا، لكني أفتقد غرفتي القديمة.",
		"text": "D86",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-21",
		"unit": "B1U6",
		"en": "sensible",
		"ar": "عاقل",
		"pos": "صفة",
		"ex_en": "It's sensible to ask before you decide.",
		"ex_ar": "من العاقل أن تسأل قبل أن تقرر.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-22",
		"unit": "B1U6",
		"en": "keen",
		"ar": "متحمّس",
		"pos": "صفة",
		"ex_en": "He is keen to start his new job.",
		"ex_ar": "هو متحمّس ليبدأ عمله الجديد.",
		"text": "D85",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-23",
		"unit": "B1U6",
		"en": "attitude",
		"ar": "توجّه",
		"pos": "اسم",
		"ex_en": "His attitude to work has changed this year.",
		"ex_ar": "تغيّر توجّهه نحو العمل هذا العام.",
		"text": "D86",
		"group": "الشخصية والمواقف",
		"src": "added",
		"section": "B1U6S2"
	},
	{
		"id": "B1U6-24",
		"unit": "B1U6",
		"en": "admit",
		"ar": "يعترف",
		"pos": "فعل",
		"ex_en": "I admit I was wrong about him.",
		"ex_ar": "أعترف بأنني كنت مخطئًا بشأنه.",
		"text": "D84",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-25",
		"unit": "B1U6",
		"en": "annoy",
		"ar": "يُزعج",
		"pos": "فعل",
		"ex_en": "The noise from upstairs annoys me at night.",
		"ex_ar": "الضوضاء من الأعلى تُزعجني في الليل.",
		"text": "D85",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-26",
		"unit": "B1U6",
		"en": "doubt",
		"ar": "يشكّ",
		"pos": "فعل",
		"ex_en": "I doubt he will answer tonight.",
		"ex_ar": "أشك في أنه سيجيب الليلة.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-27",
		"unit": "B1U6",
		"en": "encourage",
		"ar": "يُشجّع",
		"pos": "فعل",
		"ex_en": "My mother encouraged me to ask.",
		"ex_ar": "شجعتني أمي على أن أسأل.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-28",
		"unit": "B1U6",
		"en": "respect",
		"ar": "يحترم",
		"pos": "فعل",
		"ex_en": "I respect him for telling the truth.",
		"ex_ar": "أحترمه لأنه قال الحقيقة.",
		"text": "D85",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-29",
		"unit": "B1U6",
		"en": "ignore",
		"ar": "يتجاهل",
		"pos": "فعل",
		"ex_en": "Don't ignore the message from your teacher.",
		"ex_ar": "لا تتجاهل رسالة معلّمك.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-30",
		"unit": "B1U6",
		"en": "influence",
		"ar": "تأثير",
		"pos": "اسم",
		"ex_en": "He has a good influence on the new staff.",
		"ex_ar": "له تأثير جيد على الموظفين الجدد.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-31",
		"unit": "B1U6",
		"en": "pleasant",
		"ar": "لطيف",
		"pos": "صفة",
		"ex_en": "He is more pleasant after lunch.",
		"ex_ar": "هو ألطف بعد الغداء.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-32",
		"unit": "B1U6",
		"en": "warn",
		"ar": "يُحذّر",
		"pos": "فعل",
		"ex_en": "I warned him about the traffic.",
		"ex_ar": "حذّرته من الزحام.",
		"text": "D85",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-33",
		"unit": "B1U6",
		"en": "persuade",
		"ar": "يُقنع",
		"pos": "فعل",
		"ex_en": "I persuaded my brother to come with us.",
		"ex_ar": "أقنعت أخي أن يأتي معنا.",
		"text": "D85",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	},
	{
		"id": "B1U6-34",
		"unit": "B1U6",
		"en": "reliable",
		"ar": "موثوق",
		"pos": "صفة",
		"ex_en": "She is reliable. She always arrives on time.",
		"ex_ar": "هي موثوقة. تصل دائمًا في الوقت.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3",
		"ask": {
			"prompt": "Amira's bus has arrived at seven every morning for ten years. It is the most ______ bus in the city.",
			"options": [
				"reliable",
				"responsible",
				"careless",
				"sensible"
			],
			"answer": 0,
			"why": "responsible is a duty a person carries, so it cannot describe a bus. A careless bus does not arrive at seven for ten years."
		}
	},
	{
		"id": "B1U6-35",
		"unit": "B1U6",
		"en": "responsible",
		"ar": "مسؤول",
		"pos": "صفة",
		"ex_en": "He is responsible for the new staff.",
		"ex_ar": "هو مسؤول عن الموظفين الجدد.",
		"text": "D86",
		"group": "التعامل مع الناس",
		"src": "added",
		"section": "B1U6S3"
	}
];
var B1U6_PATTERNS = [
	{
		"id": "B1U6-P1",
		"unit": "B1U6",
		"frame": "I'm confused about + noun",
		"en": "I'm confused about the new timetable.",
		"ar": "أنا مرتبك من الجدول الجديد.",
		"when_ar": "حين لا تفهم شيئًا",
		"src": "added"
	},
	{
		"id": "B1U6-P2",
		"unit": "B1U6",
		"frame": "I was annoyed with myself for + -ing",
		"en": "I was annoyed with myself for forgetting her birthday.",
		"ar": "كنت منزعجًا من نفسي لأني نسيت عيد ميلادها.",
		"when_ar": "حين تلوم نفسك",
		"src": "added"
	},
	{
		"id": "B1U6-P3",
		"unit": "B1U6",
		"frame": "I feel lonely when + clause",
		"en": "I feel lonely when the flat is quiet.",
		"ar": "أشعر بالوحدة عندما تسكن الشقة.",
		"when_ar": "حين تكون وحدك",
		"src": "added"
	},
	{
		"id": "B1U6-P4",
		"unit": "B1U6",
		"frame": "It's sensible to + verb",
		"en": "It's sensible to ask before you decide.",
		"ar": "من العاقل أن تسأل قبل أن تقرر.",
		"when_ar": "حين تنصح أحدًا",
		"src": "added"
	},
	{
		"id": "B1U6-P5",
		"unit": "B1U6",
		"frame": "I doubt (that) + clause",
		"en": "I doubt he will answer tonight.",
		"ar": "أشك في أنه سيجيب الليلة.",
		"when_ar": "حين لا تتوقع شيئًا",
		"src": "added"
	},
	{
		"id": "B1U6-P6",
		"unit": "B1U6",
		"frame": "I admit (that) + clause",
		"en": "I admit I was wrong about him.",
		"ar": "أعترف بأنني كنت مخطئًا بشأنه.",
		"when_ar": "حين تعترف بشيء",
		"src": "added"
	},
	{
		"id": "B1U6-P7",
		"unit": "B1U6",
		"frame": "I'm grateful for + noun",
		"en": "I'm grateful for your help.",
		"ar": "أنا ممتن لمساعدتك.",
		"when_ar": "حين تشكر أحدًا",
		"src": "added"
	},
	{
		"id": "B1U6-P8",
		"unit": "B1U6",
		"frame": "have a good influence on + person",
		"en": "He has a good influence on the new staff.",
		"ar": "له تأثير جيد على الموظفين الجدد.",
		"when_ar": "حين تصف أثر شخص",
		"src": "added"
	},
	{
		"id": "B1U6-P9",
		"unit": "B1U6",
		"frame": "Don't ignore + noun",
		"en": "Don't ignore the message from your teacher.",
		"ar": "لا تتجاهل رسالة معلّمك.",
		"when_ar": "حين تحذّر أحدًا",
		"src": "added"
	},
	{
		"id": "B1U6-P10",
		"unit": "B1U6",
		"frame": "I respect someone for + -ing",
		"en": "I respect him for telling the truth.",
		"ar": "أحترمه لأنه قال الحقيقة.",
		"when_ar": "حين تُعجب بسلوك",
		"src": "added"
	}
];
var B1U6_UNIT = {
	"id": "B1U6",
	"level": "B1",
	"title_ar": "المشاعر والشخصية: frightened و frightening و so و such",
	"title_en": "Feelings and personality: -ed and -ing adjectives, so and such",
	"goal_ar": "تتحدث عن شعورك وعن شخصية من تعرف: ما أزعجك، ومن تشعر معه بالراحة، وكيف تصف الناس.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U6.map((w) => w.id),
	"sections": [
		{
			"id": "B1U6S1",
			"title_ar": "كيف تشعر",
			"vocab_ids": B1U6.filter((w) => w.section === "B1U6S1").map((w) => w.id)
		},
		{
			"id": "B1U6S2",
			"title_ar": "الشخصية والمواقف",
			"vocab_ids": B1U6.filter((w) => w.section === "B1U6S2").map((w) => w.id)
		},
		{
			"id": "B1U6S3",
			"title_ar": "التعامل مع الناس",
			"vocab_ids": B1U6.filter((w) => w.section === "B1U6S3").map((w) => w.id)
		}
	]
};
// src/data/b1u5grammar.ts
var B1U5_GRAMMAR = [{
	"id": "B1G9",
	"order": 86,
	"level": "B1",
	"unit": "B1U5",
	"block": "H",
	"family": "",
	"title_ar": "الجملة الواصلة: who و which و where",
	"title_en": "relative clauses: who, which and where",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نضع جملة صغيرة بعد الاسم لنقول أي شخص أو أي شيء أو أي مكان نقصده. للأشخاص who، وللأشياء which أو that، وللأماكن where. ولا نعيد الاسم بعدها: نقول the teacher who taught us، لا the teacher who he taught us.",
	"forms": [
		{
			"label": "للشخص",
			"example": "The lecturer who teaches us is new."
		},
		{
			"label": "للشيء",
			"example": "The book that helped me is cheap."
		},
		{
			"label": "للمكان",
			"example": "The library where I study is quiet."
		}
	],
	"common_mistake_ar": "الخطأ|The teacher who he taught us was kind.\nالصواب|The teacher who taught us was kind.",
	"example": "The lecturer who teaches us is new. / The book that helped me is cheap. / The library where I study is quiet.",
	"examples": [
		"The lecturer who teaches us is new.",
		"The book that helped me is cheap.",
		"The library where I study is quiet."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "The lecturer ___ teaches us is new.",
			"options": [
				"who",
				"which",
				"where",
				"what"
			],
			"answer": 0,
			"why": "للشخص نستخدم who."
		},
		{
			"kind": "choice",
			"q": "The library ___ I study is quiet.",
			"options": [
				"where",
				"who",
				"which",
				"what"
			],
			"answer": 0,
			"why": "للمكان نستخدم where."
		},
		{
			"kind": "fix",
			"wrong": "The book who helped me is cheap.",
			"accept": ["The book that helped me is cheap.", "The book which helped me is cheap."],
			"why": "للشيء that أو which، لا who."
		},
		{
			"kind": "order",
			"tokens": [
				"who",
				"The",
				"teaches",
				"lecturer",
				"us",
				"is",
				"new"
			],
			"answer": "The lecturer who teaches us is new.",
			"why": "الجملة الواصلة تأتي بعد الاسم مباشرة."
		},
		{
			"kind": "choice",
			"q": "She is the one ___ translated the poem.",
			"options": [
				"who",
				"which",
				"where",
				"whose"
			],
			"answer": 0,
			"why": "للشخص who."
		},
		{
			"kind": "say",
			"prompt_ar": "تصف المعلّمة التي ساعدتك، والمكتبة التي تدرس فيها.",
			"accept": ["The teacher who helped me is kind. The library where I study is quiet.", "The teacher who helped me is kind."],
			"why": "who للشخص، و where للمكان."
		}
	],
	"quiz_ids": []
}, {
	"id": "B1G10",
	"order": 87,
	"level": "B1",
	"unit": "B1U5",
	"block": "H",
	"family": "",
	"title_ar": "الشرط الأول: إن فعلت هذا، سيحدث ذاك",
	"title_en": "the first conditional",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نتكلم عن شيء محتمل في المستقبل: if + المضارع البسيط، ثم will + المصدر. لا نستخدم will بعد if: نقول if you revise, you will pass، لا if you will revise. والجزء الثاني يمكن أن يكون can أو أمرًا.",
	"forms": [
		{
			"label": "if + مضارع، will",
			"example": "If you revise every week, you will pass."
		},
		{
			"label": "if + مضارع، can",
			"example": "If you take biology, you can study medicine."
		},
		{
			"label": "if + مضارع، أمر",
			"example": "If you read aloud, correct the spelling."
		}
	],
	"common_mistake_ar": "الخطأ|If you will revise, you will pass.\nالصواب|If you revise, you will pass.",
	"example": "If you revise every week, you will pass. / If you take biology, you can study medicine. / If you read aloud, correct the spelling.",
	"examples": [
		"If you revise every week, you will pass.",
		"If you take biology, you can study medicine.",
		"If you read aloud, correct the spelling."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "If you ___ every week, you will pass.",
			"options": [
				"revise",
				"will revise",
				"revised",
				"revising"
			],
			"answer": 0,
			"why": "بعد if نستخدم المضارع البسيط."
		},
		{
			"kind": "choice",
			"q": "If you take biology, you ___ study medicine.",
			"options": [
				"can",
				"will can",
				"were",
				"are"
			],
			"answer": 0,
			"why": "بعد if لا نستخدم will، والفعل المساعد can هو الذي ينقل المعنى."
		},
		{
			"kind": "fix",
			"wrong": "If you will read aloud, your spelling will improve.",
			"accept": ["If you read aloud, your spelling will improve."],
			"why": "لا نستخدم will بعد if."
		},
		{
			"kind": "order",
			"tokens": [
				"you",
				"If",
				"revise",
				"will",
				"you",
				"pass"
			],
			"answer": "If you revise, you will pass.",
			"why": "if أولًا، ثم المضارع، ثم will."
		},
		{
			"kind": "choice",
			"q": "If the library ___ late, I will study there.",
			"options": [
				"opens",
				"will open",
				"opened",
				"opening"
			],
			"answer": 0,
			"why": "بعد if مضارع بسيط."
		},
		{
			"kind": "say",
			"prompt_ar": "تقول إنك ستنجح إن راجعت كل أسبوع.",
			"accept": ["If I revise every week, I will pass.", "If I revise every week I will pass."],
			"why": "if + مضارع، ثم will."
		}
	],
	"quiz_ids": []
}];
// src/data/b1u6grammar.ts
var B1U6_GRAMMAR = [{
	"id": "B1G11",
	"order": 88,
	"level": "B1",
	"unit": "B1U6",
	"block": "H",
	"family": "",
	"title_ar": "الصفة بـ -ed والصفة بـ -ing",
	"title_en": "adjectives ending in -ed and -ing",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "الصفة التي تنتهي بـ -ed تصف من يشعر: I was annoyed. والصفة التي تنتهي بـ -ing تصف الشيء الذي جعل الشخص يشعر بذلك: The noise was annoying. الشخص يشعر، والشيء يُشعِر. ولا نقول I was annoying إن أردنا أنفسنا منزعجين، لأنها تعني أننا نُزعج الآخرين.",
	"forms": [
		{
			"label": "من يشعر (‑ed)",
			"example": "I was frightened when the alarm went off."
		},
		{
			"label": "ما يُشعِر (‑ing)",
			"example": "The alarm was frightening."
		},
		{
			"label": "زوجان آخران",
			"example": "She was disappointed. The result was disappointing."
		}
	],
	"common_mistake_ar": "الخطأ|I was frightening when the alarm went off.\nالصواب|I was frightened when the alarm went off.",
	"example": "I was frightened when the alarm went off. / The alarm was frightening. / She was disappointed. The result was disappointing.",
	"examples": [
		"I was frightened when the alarm went off.",
		"The alarm was frightening.",
		"She was disappointed. The result was disappointing."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "The film was ___ , so we left early.",
			"options": [
				"frightening",
				"frightened",
				"frighten",
				"fright"
			],
			"answer": 0,
			"why": "الفيلم هو ما جعلنا نخاف، فنستخدم -ing."
		},
		{
			"kind": "choice",
			"q": "I was ___ when the alarm went off.",
			"options": [
				"frightened",
				"frightening",
				"fright",
				"frighten"
			],
			"answer": 0,
			"why": "أنا من شعرت بالخوف، فنستخدم -ed."
		},
		{
			"kind": "fix",
			"wrong": "I was frightening when the alarm went off.",
			"accept": ["I was frightened when the alarm went off."],
			"why": "الشخص الذي يشعر يأخذ -ed، و -ing للشيء الذي يُشعِر."
		},
		{
			"kind": "order",
			"tokens": [
				"was",
				"The",
				"frightening",
				"film"
			],
			"answer": "The film was frightening.",
			"why": "‑ing تصف الفيلم."
		},
		{
			"kind": "choice",
			"q": "The result was ___ , and she did not speak.",
			"options": [
				"disappointing",
				"disappointed",
				"disappoint",
				"disappointment"
			],
			"answer": 0,
			"why": "النتيجة هي ما سببت الخيبة، فنستخدم -ing."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إنك كنت منزعجًا من الضوضاء، وإن الضوضاء كانت مزعجة.",
			"accept": ["I was annoyed by the noise. The noise was annoying.", "I was annoyed. The noise was annoying."],
			"why": "‑ed لمن يشعر، و ‑ing لما يُشعِر."
		}
	]
}, {
	"id": "B1G12",
	"order": 89,
	"level": "B1",
	"unit": "B1U6",
	"block": "H",
	"family": "",
	"title_ar": "so و such: شدة الصفة",
	"title_en": "so and such",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نستخدم so مع الصفة وحدها: The timetable is so confusing. ونستخدم such مع الاسم: It was such a confusing timetable. فإذا جاء بعد الفراغ اسم مفرد نضع such a، وإذا جاءت صفة وحدها نضع so. ويمكن أن نكمل بـ that: He was so annoyed that he left.",
	"forms": [
		{
			"label": "so + صفة",
			"example": "The timetable is so confusing."
		},
		{
			"label": "such a + اسم",
			"example": "It was such a confusing timetable."
		},
		{
			"label": "so + صفة + that",
			"example": "He was so annoyed that he left."
		}
	],
	"common_mistake_ar": "الخطأ|It was so confusing timetable.\nالصواب|It was such a confusing timetable.",
	"example": "The timetable is so confusing. / It was such a confusing timetable. / He was so annoyed that he left.",
	"examples": [
		"The timetable is so confusing.",
		"It was such a confusing timetable.",
		"He was so annoyed that he left."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "The timetable is ___ confusing.",
			"options": [
				"so",
				"such",
				"such a",
				"too much"
			],
			"answer": 0,
			"why": "بعد الفراغ صفة وحدها، فنستخدم so."
		},
		{
			"kind": "choice",
			"q": "It was ___ confusing timetable.",
			"options": [
				"such a",
				"so",
				"such",
				"so a"
			],
			"answer": 0,
			"why": "بعد الفراغ اسم مفرد، فنستخدم such a."
		},
		{
			"kind": "fix",
			"wrong": "It was so confusing timetable.",
			"accept": ["It was such a confusing timetable."],
			"why": "so لا تأتي قبل اسم، ومع الاسم المفرد نقول such a."
		},
		{
			"kind": "order",
			"tokens": [
				"such",
				"It",
				"a",
				"was",
				"confusing",
				"timetable"
			],
			"answer": "It was such a confusing timetable.",
			"why": "such a قبل الاسم."
		},
		{
			"kind": "choice",
			"q": "He was ___ annoyed that he left the room.",
			"options": [
				"so",
				"such",
				"such a",
				"so much"
			],
			"answer": 0,
			"why": "صفة وحدها بعد الفراغ، ثم that: so annoyed that."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إن الجدول مزعج جدًا، وإنه جدول مزعج.",
			"accept": ["The timetable is so annoying. It is such an annoying timetable.", "The timetable is so annoying."],
			"why": "so مع الصفة، و such a مع الاسم."
		}
	]
}];
// src/data/b1u5dialogues.ts
var B1U5_DIALOGUES = [
	{
		"id": "D81",
		"title_ar": "اختيار المواد",
		"title_en": "Choosing subjects",
		"scene_ar": "طالب ومرشده يتكلمان عن المواد التي سيختارها، وعن المحاضرة التي يحضرها.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "I have to choose my subjects this week, and I don't know where to start.",
				"ar": "عليّ أن أختار موادي هذا الأسبوع، ولا أعرف من أين أبدأ."
			},
			{
				"who": "B",
				"en": "Start with the timetable. History and geography are on Monday, and literature is on Tuesday.",
				"ar": "ابدأ بالجدول. التاريخ والجغرافيا يوم الاثنين، والأدب يوم الثلاثاء."
			},
			{
				"who": "A",
				"en": "I'm good at literature. The teacher who taught us last year made it easy.",
				"ar": "أنا جيد في الأدب. المعلّمة التي درّستنا العام الماضي جعلته سهلًا."
			},
			{
				"who": "B",
				"en": "Then take it. What about science?",
				"ar": "إذن خذه. وماذا عن العلوم؟"
			},
			{
				"who": "A",
				"en": "Biology is fine. Chemistry is the hard one.",
				"ar": "الأحياء جيدة. الكيمياء هي الصعبة."
			},
			{
				"who": "B",
				"en": "If you take biology and chemistry, you can study medicine later.",
				"ar": "إن أخذت الأحياء والكيمياء، تستطيع دراسة الطب لاحقًا."
			},
			{
				"who": "A",
				"en": "I don't want medicine. I want to teach, so education is the course for me.",
				"ar": "لا أريد الطب. أريد أن أعلّم، فالتعليم هو المقرر المناسب لي."
			},
			{
				"who": "B",
				"en": "Then literature and history are your subjects, and biology keeps the door open.",
				"ar": "إذن الأدب والتاريخ هما مادتاك، والأحياء تُبقي الباب مفتوحًا."
			},
			{
				"who": "A",
				"en": "My classmate chose chemistry and physics, and she is already behind.",
				"ar": "زميلتي اختارت الكيمياء والفيزياء، وهي متأخرة بالفعل."
			},
			{
				"who": "B",
				"en": "Then study together. Two people learn faster than one.",
				"ar": "إذن ادرسا معًا. شخصان يتعلّمان أسرع من واحد."
			},
			{
				"who": "A",
				"en": "Is there a lecture about teaching this term?",
				"ar": "هل هناك محاضرة عن التعليم هذا الفصل؟"
			},
			{
				"who": "B",
				"en": "Every Friday. The lecturer is new, and she explains everything clearly.",
				"ar": "كل جمعة. المحاضِرة جديدة، وتشرح كل شيء بوضوح."
			},
			{
				"who": "A",
				"en": "And the professor? Is he the one who wrote our book?",
				"ar": "والأستاذ الجامعي؟ هل هو من كتب كتابنا؟"
			},
			{
				"who": "B",
				"en": "No, the professor leads the department. He has been here for twenty years.",
				"ar": "لا، الأستاذ الجامعي يرأس القسم. هو هنا منذ عشرين سَنَة."
			},
			{
				"who": "A",
				"en": "I have been reading his book. It is the one with the blue cover.",
				"ar": "أقرأ كتابه منذ فترة. إنه الكتاب ذو الغلاف الأزرق."
			},
			{
				"who": "B",
				"en": "Then ask him after the lecture. He stays and answers questions.",
				"ar": "إذن اسأله بعد المحاضرة. يبقى ويجيب عن الأسئلة."
			},
			{
				"who": "A",
				"en": "I will. Where do I hand in the form?",
				"ar": "سأفعل. أين أسلّم الاستمارة؟"
			},
			{
				"who": "B",
				"en": "At the office by the library, before Friday.",
				"ar": "في المكتب بجوار المكتبة، قبل الجمعة."
			},
			{
				"who": "A",
				"en": "And the topic I chose for the essay? Is it too wide?",
				"ar": "والموضوع الذي اخترته للمقال؟ هل هو واسع أكثر من اللازم؟"
			},
			{
				"who": "B",
				"en": "It is. Make it narrower, or you will write twenty pages.",
				"ar": "نعم. اجعله أضيق، وإلا كتبت عشرين صفحة."
			},
			{
				"who": "A",
				"en": "I have been reading about it all week, so I have plenty of notes in my notebook.",
				"ar": "أقرأ عنه طوال الأسبوع، فعندي ملاحظات كثيرة في دفتري."
			},
			{
				"who": "B",
				"en": "Then write four pages, and keep your notes. The course ends with a presentation.",
				"ar": "إذن اكتب أربع صفحات، واحفظ ملاحظاتك. المقرر ينتهي بعرض تقديمي."
			},
			{
				"who": "A",
				"en": "My spelling is bad, and my grammar is worse.",
				"ar": "تهجئتي سيئة، وقواعدي أسوأ."
			},
			{
				"who": "B",
				"en": "That is a small problem. Read the essay aloud before you hand it in. The words you stumble on are the ones you cannot spell.",
				"ar": "هذه مشكلة صغيرة. اقرأ المقال بصوت عالٍ قبل أن تسلّمه. الكلمات التي تتعثّر فيها هي التي لا تعرف تهجئتها."
			},
			{
				"who": "A",
				"en": "Good idea. And the vocabulary?",
				"ar": "فكرة جيدة. والمفردات؟"
			},
			{
				"who": "B",
				"en": "Learn ten words a day, and revise them on Sunday. That is all the revision you need.",
				"ar": "تعلّم عشر كلمات يوميًا، وراجعها الأحد. هذه كل المراجعة التي تحتاجها."
			},
			{
				"who": "A",
				"en": "I am going to take literature and history, then.",
				"ar": "إذن سآخذ الأدب والتاريخ."
			},
			{
				"who": "B",
				"en": "Good. If you read one book a week, the essay will be easy.",
				"ar": "جيد. إن قرأت كتابًا كل أسبوع، سيكون المقال سهلًا."
			},
			{
				"who": "A",
				"en": "You make it sound simple.",
				"ar": "أنت تجعلها تبدو بسيطة."
			},
			{
				"who": "B",
				"en": "It is not easy, but it is simple. Come early on Friday, and bring the notebook.",
				"ar": "ليست سهلة، لكنها بسيطة. تعال مبكرًا يوم الجمعة، وأحضر الدفتر."
			}
		]
	},
	{
		"id": "D82",
		"title_ar": "المحاضرة",
		"title_en": "The lecture",
		"scene_ar": "طالبان بعد المحاضرة: أحدهما شرح للآخر الفرق بين المحاضر والأستاذ الجامعي.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Did you understand the lecture this morning?",
				"ar": "هل فهمت محاضرة هذا الصباح؟"
			},
			{
				"who": "B",
				"en": "Most of it. I was writing in my notebook the whole time.",
				"ar": "معظمها. كنت أكتب في دفتري طوال الوقت."
			},
			{
				"who": "A",
				"en": "I couldn't concentrate. The room was too hot.",
				"ar": "لم أستطع التركيز. كانت القاعة حارة جدًا."
			},
			{
				"who": "B",
				"en": "Take the seat by the window next week.",
				"ar": "اجلس قرب النافذة الأسبوع القادم."
			},
			{
				"who": "A",
				"en": "The lecturer spoke fast, and her vocabulary is difficult.",
				"ar": "المحاضِرة تحدّثت بسرعة، ومفرداتها صعبة."
			},
			{
				"who": "B",
				"en": "Her pronunciation is clear, though. You will get used to her in a month.",
				"ar": "لكن نطقها واضح. ستعتاد عليها في شهر."
			},
			{
				"who": "A",
				"en": "I translate every new word into Arabic. That is how I remember it.",
				"ar": "أترجم كل كلمة جديدة إلى العربية. بهذه الطريقة أتذكرها."
			},
			{
				"who": "B",
				"en": "Then check your progress every month, not every day.",
				"ar": "إذن قِس تقدّمك كل شهر، لا كل يوم."
			},
			{
				"who": "A",
				"en": "Is she a professor?",
				"ar": "هل هي أستاذة جامعية؟"
			},
			{
				"who": "B",
				"en": "No, she is a lecturer. The professor leads the department and gives two lectures a term.",
				"ar": "لا، هي محاضِرة. الأستاذ الجامعي يرأس القسم ويلقي محاضرتين في الفصل."
			},
			{
				"who": "A",
				"en": "So the professor is above her?",
				"ar": "إذن الأستاذ الجامعي أعلى منها؟"
			},
			{
				"who": "B",
				"en": "He is. She marks our essays, and he marks the exam papers.",
				"ar": "نعم. هي تصحّح مقالاتنا، وهو يصحّح أوراق الامتحان."
			},
			{
				"who": "A",
				"en": "When is the exam?",
				"ar": "متى الامتحان؟"
			},
			{
				"who": "B",
				"en": "In June. If you revise every week, you will pass easily.",
				"ar": "في يونيو. إن راجعت كل أسبوع، ستنجح بسهولة."
			},
			{
				"who": "A",
				"en": "I have been revising since March, but my grammar is still weak.",
				"ar": "أراجع منذ مارس، لكن قواعدي ما زالت ضعيفة."
			},
			{
				"who": "B",
				"en": "Grammar is the easy part. Do the exercises at the back of the book.",
				"ar": "القواعد هي الجزء السهل. حلّ التمارين في آخر الكتاب."
			},
			{
				"who": "A",
				"en": "I do them, then I forget them. Correct me when I say it wrong.",
				"ar": "أحلّها ثم أنساها. صحّح لي عندما أخطئ."
			},
			{
				"who": "B",
				"en": "Then write your own sentences. That is how knowledge stays with you.",
				"ar": "إذن اكتب جملك أنت. بهذه الطريقة تبقى المعرفة معك."
			},
			{
				"who": "A",
				"en": "Which subject is hardest?",
				"ar": "أي مادة هي الأصعب؟"
			},
			{
				"who": "B",
				"en": "Biology, for most people. The vocabulary alone is a language.",
				"ar": "الأحياء، عند معظم الناس. المفردات وحدها لغة."
			},
			{
				"who": "A",
				"en": "Then I will take chemistry next year and leave physics.",
				"ar": "إذن سآخذ الكيمياء السنة القادمة وأترك الفيزياء."
			},
			{
				"who": "B",
				"en": "Physics is the harder of the two, so that is a sensible choice.",
				"ar": "الفيزياء أصعب الاثنتين، فهذا اختيار معقول."
			},
			{
				"who": "A",
				"en": "My classmate is doing history instead.",
				"ar": "زميلي يدرس التاريخ بدلًا منها."
			},
			{
				"who": "B",
				"en": "Geography is maps and history is reading. Choose the one you can remember.",
				"ar": "الجغرافيا خرائط والتاريخ قراءة. اختر ما تستطيع تذكّره."
			},
			{
				"who": "A",
				"en": "What grade do I need?",
				"ar": "أي تقدير أحتاج؟"
			},
			{
				"who": "B",
				"en": "Sixty to pass, eighty for a good grade.",
				"ar": "ستون للنجاح، وثمانون لتقدير جيد."
			},
			{
				"who": "A",
				"en": "And the certificate at the end?",
				"ar": "والشهادة في النهاية؟"
			},
			{
				"who": "B",
				"en": "You get a qualification, and then a degree if you continue.",
				"ar": "تحصل على مؤهل، ثم شهادة جامعية إن أكملت."
			},
			{
				"who": "A",
				"en": "I want the degree. Which college?",
				"ar": "أريد الشهادة الجامعية. أي كلية؟"
			},
			{
				"who": "B",
				"en": "The one near the library, if your grades are good enough.",
				"ar": "الكلية القريبة من المكتبة، إن كانت تقديراتك جيدة بما يكفي."
			},
			{
				"who": "A",
				"en": "A pupil from my old school is applying there too.",
				"ar": "تلميذ من مدرستي القديمة يتقدّم إليها أيضًا."
			},
			{
				"who": "B",
				"en": "Then you can revise together. You will both do better.",
				"ar": "إذن يمكنكما المراجعة معًا. ستنجحان أفضل."
			},
			{
				"who": "A",
				"en": "Where is your folder? I want to copy your notes.",
				"ar": "أين مجلدك؟ أريد نسخ ملاحظاتك."
			},
			{
				"who": "B",
				"en": "Here. Give it back on Thursday, because I need it for the revision class.",
				"ar": "ها هو. أعده الخميس، لأني أحتاجه لحصة المراجعة."
			},
			{
				"who": "A",
				"en": "I will. And thank you for explaining the lecture to me.",
				"ar": "سأفعل. وشكرًا لشرحك المحاضرة لي."
			},
			{
				"who": "B",
				"en": "Any time. Ask me before the exam, not after.",
				"ar": "في أي وقت. اسألني قبل الامتحان، لا بعده."
			}
		]
	},
	{
		"id": "D83",
		"title_ar": "بعد الفصل الأول",
		"title_en": "After the first term",
		"scene_ar": "صديقان يتكلمان عن الدراسة والعمل في وقت واحد، وعن الشهادة التي تفتح الطريق.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "How was your first term?",
				"ar": "كيف كان فصلك الأول؟"
			},
			{
				"who": "B",
				"en": "Hard. I had forgotten how to study.",
				"ar": "صعبًا. كنت قد نسيت كيف أدرس."
			},
			{
				"who": "A",
				"en": "You have been working all day and studying at night.",
				"ar": "أنت تعمل طوال النهار وتدرس في الليل."
			},
			{
				"who": "B",
				"en": "Yes, and my progress is slow. I concentrate better in the morning, but the library opens late.",
				"ar": "نعم، وتقدّمي بطيء. أركّز أفضل في الصباح، لكن المكتبة تفتح متأخرة."
			},
			{
				"who": "A",
				"en": "The course gave you knowledge you can use at work.",
				"ar": "أعطاك الكورس معرفة تستطيع استخدامها في العمل."
			},
			{
				"who": "B",
				"en": "It did, and I finished the essay.",
				"ar": "أعطاني، وأنهيت المقال."
			},
			{
				"who": "A",
				"en": "The one about education?",
				"ar": "المقال عن التعليم؟"
			},
			{
				"who": "B",
				"en": "The same. I wrote about the pupil who learns two languages at once.",
				"ar": "نفسه. كتبت عن التلميذ الذي يتعلّم لغتين في وقت واحد."
			},
			{
				"who": "A",
				"en": "That is a good topic. Did you use the library?",
				"ar": "هذا موضوع جيد. هل استخدمت المكتبة؟"
			},
			{
				"who": "B",
				"en": "Every evening. The librarian found me the books I needed.",
				"ar": "كل مساء. أمين المكتبة وجد لي الكتب التي أحتاجها."
			},
			{
				"who": "A",
				"en": "And your spelling? You were worried about it.",
				"ar": "وتهجئتك؟ كنت قلقًا منها."
			},
			{
				"who": "B",
				"en": "Better. I read every line aloud before I hand it in, and I correct the grammar myself.",
				"ar": "أفضل. أقرأ كل سطر بصوت عالٍ قبل أن أسلّمه، وأصحّح القواعد بنفسي."
			},
			{
				"who": "A",
				"en": "What about the exam?",
				"ar": "وماذا عن الامتحان؟"
			},
			{
				"who": "B",
				"en": "Next month. If I revise the vocabulary every day, I will be ready.",
				"ar": "الشهر القادم. إن راجعت المفردات كل يوم، سأكون مستعدًا."
			},
			{
				"who": "A",
				"en": "Your pronunciation has improved too.",
				"ar": "نطقك تحسّن أيضًا."
			},
			{
				"who": "B",
				"en": "The lecturer who sits at the front corrects me when I read.",
				"ar": "المحاضر الذي يجلس في المقدمة يصحّح لي عندما أقرأ."
			},
			{
				"who": "A",
				"en": "Is she the one who translated the poem?",
				"ar": "هل هي التي ترجمت القصيدة؟"
			},
			{
				"who": "B",
				"en": "The same. She speaks four languages, and she is learning a fifth.",
				"ar": "نفسها. تتكلم أربع لغات، وتتعلّم الخامسة."
			},
			{
				"who": "A",
				"en": "I could never do that.",
				"ar": "لم أستطع فعل ذلك أبدًا."
			},
			{
				"who": "B",
				"en": "You could. Start with one page a day, and it becomes a habit.",
				"ar": "تستطيع. ابدأ بصفحة واحدة يوميًا، فتصبح عادة."
			},
			{
				"who": "A",
				"en": "Maybe. I want a certificate for my job.",
				"ar": "ربما. أريد شهادة من أجل عملي."
			},
			{
				"who": "B",
				"en": "Then take the evening course at the college. It is cheap, and it leads to a qualification.",
				"ar": "إذن خذ الدورة المسائية في الكلية. إنه رخيص، ويؤدي إلى مؤهل."
			},
			{
				"who": "A",
				"en": "How long is it?",
				"ar": "كم مدته؟"
			},
			{
				"who": "B",
				"en": "Two terms. After that you can take the degree, if you have the grades.",
				"ar": "فصلان. بعد ذلك تستطيع أخذ الشهادة الجامعية، إن كانت تقديراتك جيدة."
			},
			{
				"who": "A",
				"en": "And the subjects? Is history one of them?",
				"ar": "والمواد؟ هل التاريخ إحداها؟"
			},
			{
				"who": "B",
				"en": "History, literature and biology. You choose two, and you give a presentation on the third.",
				"ar": "التاريخ والأدب والأحياء. تختار اثنتين، وتقدّم عرضًا عن الثالثة."
			},
			{
				"who": "A",
				"en": "I will ask about it tomorrow. Is the office near the library?",
				"ar": "سأسأل عنها غدًا. هل المكتب قريب من المكتبة؟"
			},
			{
				"who": "B",
				"en": "Next to it. Take your old certificate with you.",
				"ar": "بجوارها. خذ شهادتك القديمة معك."
			},
			{
				"who": "A",
				"en": "I will. And thank you for the folder of notes.",
				"ar": "سأفعل. وشكرًا على مجلد الملاحظات."
			},
			{
				"who": "B",
				"en": "Keep it. I have a copy, and you will need it more than me.",
				"ar": "احتفظ به. عندي نسخة، وستحتاجه أكثر مني."
			}
		]
	}
];
// src/data/b1u6dialogues.ts
var B1U6_DIALOGUES = [
	{
		"id": "D84",
		"title_ar": "مدينة جديدة",
		"title_en": "A new city",
		"scene_ar": "صديقان يتكلمان عن عمل جديد في مدينة جديدة، وعن أول أسبوع فيه.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "You look pale. Have you eaten today?",
				"ar": "تبدو شاحبًا. هل أكلت اليوم؟"
			},
			{
				"who": "B",
				"en": "I had breakfast. I'm just tired, that's all.",
				"ar": "أكلت الفطور. أنا متعب فقط، هذا كل شيء."
			},
			{
				"who": "A",
				"en": "It's not only tired. You've been in such a bad mood all week.",
				"ar": "ليس التعب وحده. مزاجك سيئ جدًا طوال الأسبوع."
			},
			{
				"who": "B",
				"en": "I know. I'm confused about the new job, and I can't sleep.",
				"ar": "أعرف. أنا مرتبك من العمل الجديد، ولا أستطيع النوم."
			},
			{
				"who": "A",
				"en": "What confuses you about it?",
				"ar": "ما الذي يربكك فيه؟"
			},
			{
				"who": "B",
				"en": "The timetable is confusing. Nobody explains anything.",
				"ar": "الجدول مربك. لا أحد يشرح أي شيء."
			},
			{
				"who": "A",
				"en": "That sounds annoying.",
				"ar": "هذا يبدو مزعجًا."
			},
			{
				"who": "B",
				"en": "It is. I was annoyed with myself for accepting so quickly.",
				"ar": "إنه كذلك. كنت منزعجًا من نفسي لأني قبلت بسرعة."
			},
			{
				"who": "A",
				"en": "Don't be so hard on yourself.",
				"ar": "لا تكن قاسيًا على نفسك."
			},
			{
				"who": "B",
				"en": "I feel lonely too. I don't know anyone here.",
				"ar": "أشعر بالوحدة أيضًا. لا أعرف أحدًا هنا."
			},
			{
				"who": "A",
				"en": "You know me.",
				"ar": "أنت تعرفني."
			},
			{
				"who": "B",
				"en": "I'm grateful for that. I really am.",
				"ar": "أنا ممتن لذلك. حقًا."
			},
			{
				"who": "A",
				"en": "What happened on Monday? You looked frightened.",
				"ar": "ماذا حدث يوم الاثنين؟ بدوت خائفًا."
			},
			{
				"who": "B",
				"en": "I was frightened. The alarm went off and nobody moved.",
				"ar": "كنت خائفًا. انطلق الإنذار ولم يتحرك أحد."
			},
			{
				"who": "A",
				"en": "That was frightening for everyone.",
				"ar": "كان ذلك مخيفًا للجميع."
			},
			{
				"who": "B",
				"en": "Then I made an embarrassing mistake in the meeting.",
				"ar": "ثم ارتكبت خطأً محرجًا في الاجتماع."
			},
			{
				"who": "A",
				"en": "What did you say?",
				"ar": "ماذا قلت؟"
			},
			{
				"who": "B",
				"en": "I called the manager by the wrong name. Everyone heard.",
				"ar": "ناديت المدير باسم خاطئ. سمع الجميع."
			},
			{
				"who": "A",
				"en": "That happens to everybody.",
				"ar": "هذا يحدث لكل شخص."
			},
			{
				"who": "B",
				"en": "The training was disappointing too. I expected more.",
				"ar": "كان التدريب مخيّبًا أيضًا. توقعت أكثر."
			},
			{
				"who": "A",
				"en": "I doubt it was all bad.",
				"ar": "أشك في أنه كان سيئًا كله."
			},
			{
				"who": "B",
				"en": "I admit the first week was hard. I nearly left.",
				"ar": "أعترف بأن الأسبوع الأول كان صعبًا. كدت أترك العمل."
			},
			{
				"who": "A",
				"en": "Why didn't you ask for help?",
				"ar": "لماذا لم تطلب المساعدة؟"
			},
			{
				"who": "B",
				"en": "I was too shy to ask. The others seemed so confident.",
				"ar": "كنت خجولًا جدًا لأطلب. بدا الآخرون واثقين جدًا."
			},
			{
				"who": "A",
				"en": "That was a brave move. You moved to a new city alone.",
				"ar": "كانت خطوة شجاعة. انتقلت إلى مدينة جديدة وحدك."
			},
			{
				"who": "B",
				"en": "The team has been kind to me, at least.",
				"ar": "كان الفريق لطيفًا معي على الأقل."
			},
			{
				"who": "A",
				"en": "And the manager?",
				"ar": "والمدير؟"
			},
			{
				"who": "B",
				"en": "He's honest, which I like. He isn't keen on long meetings.",
				"ar": "هو صادق، وهذا يعجبني. ليس متحمّسًا للاجتماعات الطويلة."
			},
			{
				"who": "A",
				"en": "Then be honest with him about the timetable. And don't ignore his emails.",
				"ar": "إذًا كن صادقًا معه بشأن الجدول. ولا تتجاهل رسائله."
			},
			{
				"who": "B",
				"en": "I don't. I answer them in the morning, before the meetings.",
				"ar": "لا أتجاهلها. أجيب عنها في الصباح، قبل الاجتماعات."
			},
			{
				"who": "A",
				"en": "Then you're ready.",
				"ar": "إذًا أنت مستعد."
			},
			{
				"who": "B",
				"en": "I feel more relaxed today, actually.",
				"ar": "أشعر براحة أكبر اليوم، في الحقيقة."
			},
			{
				"who": "A",
				"en": "Good. Come and sit with us on Friday.",
				"ar": "جيد. تعال واجلس معنا يوم الجمعة."
			},
			{
				"who": "B",
				"en": "I will. Thanks.",
				"ar": "سأفعل. شكرًا."
			}
		]
	},
	{
		"id": "D85",
		"title_ar": "رفيق الشقة",
		"title_en": "The flatmate",
		"scene_ar": "صديقان يتكلمان عن شخص سيتشارك معه أحدهما الشقة.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "I'm going to share the flat with Karim.",
				"ar": "سأشارك الشقة مع كريم."
			},
			{
				"who": "B",
				"en": "Do you know him well?",
				"ar": "هل تعرفه جيدًا؟"
			},
			{
				"who": "A",
				"en": "Not well. He's a friend of my cousin.",
				"ar": "ليس جيدًا. هو صديق ابن عمي."
			},
			{
				"who": "B",
				"en": "What's he like?",
				"ar": "كيف هو؟"
			},
			{
				"who": "A",
				"en": "He's cheerful. He laughs at everything.",
				"ar": "هو بشوش. يضحك من كل شيء."
			},
			{
				"who": "B",
				"en": "Cheerful is good. Is he reliable?",
				"ar": "البشاشة جيدة. هل هو موثوق؟"
			},
			{
				"who": "A",
				"en": "My cousin says he is. He pays his rent on time.",
				"ar": "يقول ابن عمي إنه كذلك. يدفع إيجاره في الوقت."
			},
			{
				"who": "B",
				"en": "And is he responsible with money?",
				"ar": "وهل هو مسؤول في المال؟"
			},
			{
				"who": "A",
				"en": "He's careful with money, but he's careless with keys.",
				"ar": "هو حذر في المال، لكنه مهمل في المفاتيح."
			},
			{
				"who": "B",
				"en": "Everybody loses a key sometimes.",
				"ar": "كل شخص يفقد مفتاحًا أحيانًا."
			},
			{
				"who": "A",
				"en": "He lost three in one month.",
				"ar": "فقد ثلاثة في شهر واحد."
			},
			{
				"who": "B",
				"en": "That's silly, but it isn't such a big problem.",
				"ar": "هذا سخيف، لكنه ليس مشكلة كبيرة."
			},
			{
				"who": "A",
				"en": "He's so generous that he gives his own things away.",
				"ar": "هو كريم جدًا حتى إنه يعطي أشياءه."
			},
			{
				"who": "B",
				"en": "I like generous people.",
				"ar": "يعجبني الناس الكرماء."
			},
			{
				"who": "A",
				"en": "And he's honest. He tells you what he thinks.",
				"ar": "وهو صادق. يقول لك ما يفكر فيه."
			},
			{
				"who": "B",
				"en": "Honest is good, unless he's cruel about it.",
				"ar": "الصدق جيد، إلا إذا كان قاسيًا فيه."
			},
			{
				"who": "A",
				"en": "He isn't cruel. He has a gentle voice.",
				"ar": "ليس قاسيًا. صوته رقيق."
			},
			{
				"who": "B",
				"en": "What's his attitude to work?",
				"ar": "ما موقفه من العمل؟"
			},
			{
				"who": "A",
				"en": "He's keen. He starts early and finishes late.",
				"ar": "هو متحمّس. يبدأ مبكرًا وينتهي متأخرًا."
			},
			{
				"who": "B",
				"en": "Keen is better than lazy.",
				"ar": "التحمّس أفضل من الكسل."
			},
			{
				"who": "A",
				"en": "He's shy, though. He says little at first.",
				"ar": "لكنه خجول. يتكلم قليلًا في البداية."
			},
			{
				"who": "B",
				"en": "It's sensible to ask before you share a flat with someone.",
				"ar": "من العاقل أن تسأل قبل أن تشارك شقة مع أحد."
			},
			{
				"who": "A",
				"en": "He seems sensible to me.",
				"ar": "يبدو عاقلًا لي."
			},
			{
				"who": "B",
				"en": "Did anyone warn you about him?",
				"ar": "هل حذّرك أحد منه؟"
			},
			{
				"who": "A",
				"en": "My cousin warned me about his music.",
				"ar": "حذّرني ابن عمي من موسيقاه."
			},
			{
				"who": "B",
				"en": "So he isn't a pleasant flatmate at night?",
				"ar": "إذًا ليس رفيق شقة لطيفًا في الليل؟"
			},
			{
				"who": "A",
				"en": "He plays the drums at midnight.",
				"ar": "يعزف على الطبول في منتصف الليل."
			},
			{
				"who": "B",
				"en": "That would annoy me.",
				"ar": "هذا سيُزعجني."
			},
			{
				"who": "A",
				"en": "It annoyed the neighbours too.",
				"ar": "أزعج الجيران أيضًا."
			},
			{
				"who": "B",
				"en": "Then persuade him to stop.",
				"ar": "إذًا أقنعه أن يتوقف."
			},
			{
				"who": "A",
				"en": "I can't persuade him. He doesn't listen.",
				"ar": "لا أستطيع إقناعه. لا يسمع."
			},
			{
				"who": "B",
				"en": "Then encourage him to use headphones.",
				"ar": "إذًا شجعه على استخدام السماعات."
			},
			{
				"who": "A",
				"en": "I'll try. I respect him too much to argue.",
				"ar": "سأحاول. أحترمه أكثر من أن أجادل."
			},
			{
				"who": "B",
				"en": "You respect a man who plays drums at midnight?",
				"ar": "تحترم رجلًا يعزف الطبول في منتصف الليل؟"
			},
			{
				"who": "A",
				"en": "I respect his honesty. And he's brave. He moved here alone, and he was lonely for months.",
				"ar": "أحترم صدقه. وهو شجاع. انتقل إلى هنا وحده، وكان وحيدًا لأشهر."
			},
			{
				"who": "B",
				"en": "Then he'll be a good influence on you.",
				"ar": "إذًا سيكون له تأثير جيد عليك."
			}
		]
	},
	{
		"id": "D86",
		"title_ar": "طلب إجازة",
		"title_en": "Asking for a day off",
		"scene_ar": "صديقان يتدربان على طلب إجازة من المدير.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "I'm going to ask my manager for Friday off.",
				"ar": "سأطلب من مديري إجازة يوم الجمعة."
			},
			{
				"who": "B",
				"en": "Have you asked him before?",
				"ar": "هل طلبت منه من قبل؟"
			},
			{
				"who": "A",
				"en": "No. I'm frightened of him, honestly.",
				"ar": "لا. أنا خائف منه، بصراحة."
			},
			{
				"who": "B",
				"en": "Why? He isn't frightening.",
				"ar": "لماذا؟ هو ليس مخيفًا."
			},
			{
				"who": "A",
				"en": "He's quiet, and quiet people frighten me.",
				"ar": "هو هادئ، والهادئون يخيفونني."
			},
			{
				"who": "B",
				"en": "Sit down. You look pale.",
				"ar": "اجلس. تبدو شاحبًا."
			},
			{
				"who": "A",
				"en": "I'm fine. I just want to ask him before I lose my nerve.",
				"ar": "أنا بخير. أريد أن أسأله قبل أن أفقد جرأتي."
			},
			{
				"who": "B",
				"en": "That's silly.",
				"ar": "هذا سخيف."
			},
			{
				"who": "A",
				"en": "I know it's silly, but my mood changes when he walks in.",
				"ar": "أعرف أنه سخيف، لكن مزاجي يتغير عندما يدخل."
			},
			{
				"who": "B",
				"en": "Then change your attitude before you knock. And don't let his mood influence you.",
				"ar": "إذًا غيّر موقفك قبل أن تطرق. ولا تدع مزاجه يؤثر فيك."
			},
			{
				"who": "A",
				"en": "I've been trying. I'm still confused about what to say.",
				"ar": "كنت أحاول. ما زلت مرتبكًا بشأن ما أقوله."
			},
			{
				"who": "B",
				"en": "Say it in one sentence, then stop talking.",
				"ar": "قل ما تريد في جملة واحدة، ثم توقف عن الكلام."
			},
			{
				"who": "A",
				"en": "Last time I said too much, and it was embarrassing.",
				"ar": "المرة الماضية تكلمت كثيرًا، وكان ذلك محرجًا."
			},
			{
				"who": "B",
				"en": "What happened?",
				"ar": "ماذا حدث؟"
			},
			{
				"who": "A",
				"en": "I spilled coffee on his desk in my first week.",
				"ar": "سكبت القهوة على مكتبه في أسبوعي الأول."
			},
			{
				"who": "B",
				"en": "That was embarrassing, but he's forgotten it.",
				"ar": "كان ذلك محرجًا، لكنه نسيه."
			},
			{
				"who": "A",
				"en": "I doubt that. He remembers everything.",
				"ar": "أشك في ذلك. هو يتذكر كل شيء."
			},
			{
				"who": "B",
				"en": "I admit he's careful with details.",
				"ar": "أعترف بأنه دقيق في التفاصيل."
			},
			{
				"who": "A",
				"en": "He's responsible, and he expects us to be responsible too.",
				"ar": "هو مسؤول، ويتوقع منا أن نكون مسؤولين أيضًا."
			},
			{
				"who": "B",
				"en": "Then show him you're reliable.",
				"ar": "إذًا أظهر له أنك موثوق."
			},
			{
				"who": "A",
				"en": "I'm reliable. I've never been late.",
				"ar": "أنا موثوق. لم أتأخر قط."
			},
			{
				"who": "B",
				"en": "Ask him after lunch. He's more pleasant then.",
				"ar": "اسأله بعد الغداء. يكون ألطف حينها."
			},
			{
				"who": "A",
				"en": "And if he says no?",
				"ar": "وإن قال لا؟"
			},
			{
				"who": "B",
				"en": "Then he says no, and you still have a job.",
				"ar": "إذًا يقول لا، وتبقى في عملك."
			},
			{
				"who": "A",
				"en": "He isn't generous with days off, you know.",
				"ar": "هو ليس كريمًا في الإجازات، كما تعرف."
			},
			{
				"who": "B",
				"en": "Then keep the request short.",
				"ar": "إذًا اجعل طلبك قصيرًا."
			},
			{
				"who": "A",
				"en": "You make it sound easy. You're always cheerful.",
				"ar": "تجعله يبدو سهلًا. أنت بشوش دائمًا."
			},
			{
				"who": "B",
				"en": "I'm cheerful because I'm not the one asking.",
				"ar": "أنا بشوش لأني لست من يسأل."
			},
			{
				"who": "A",
				"en": "My brother tried to persuade me to wait until next month.",
				"ar": "حاول أخي أن يقنعني بالانتظار إلى الشهر القادم."
			},
			{
				"who": "B",
				"en": "Why?",
				"ar": "لماذا؟"
			},
			{
				"who": "A",
				"en": "He said my last email was careless, and he's right.",
				"ar": "قال إن رسالتي الأخيرة كانت مهملة، وهو محق."
			},
			{
				"who": "B",
				"en": "That was careless, but it was one email.",
				"ar": "كان ذلك إهمالًا، لكنها كانت رسالة واحدة."
			},
			{
				"who": "A",
				"en": "He warned me that the manager is busy this week. He also said the answer would be disappointing.",
				"ar": "حذّرني بأن المدير مشغول هذا الأسبوع. وقال أيضًا إن الجواب سيكون مخيّبًا."
			},
			{
				"who": "B",
				"en": "He might be right, but asking costs nothing. It isn't so difficult, and you'll feel relaxed once it's done.",
				"ar": "قد يكون محقًا، لكن السؤال لا يكلف شيئًا. ليس صعبًا جدًا، وستشعر بالراحة بعد أن تنتهي."
			},
			{
				"who": "A",
				"en": "And if he's cruel about it?",
				"ar": "وإن كان قاسيًا في رده؟"
			},
			{
				"who": "B",
				"en": "He isn't cruel. He was gentle with the last person who asked, and he respects people who ask early.",
				"ar": "هو ليس قاسيًا. كان رقيقًا مع آخر شخص سأل، وهو يحترم من يسأل مبكرًا."
			},
			{
				"who": "A",
				"en": "My mother encouraged me to ask last week. I didn't listen.",
				"ar": "شجعتني أمي على أن أسأل الأسبوع الماضي. لم أسمع كلامها."
			},
			{
				"who": "B",
				"en": "Then listen now.",
				"ar": "إذًا اسمع الآن."
			},
			{
				"who": "A",
				"en": "I'm grateful, honestly.",
				"ar": "أنا ممتن، بصراحة."
			},
			{
				"who": "B",
				"en": "Don't ignore the fear. Just don't let it speak for you.",
				"ar": "لا تتجاهل الخوف. فقط لا تدعه يتكلم بدلًا عنك."
			},
			{
				"who": "A",
				"en": "I'll knock on his door at nine, before the meetings start.",
				"ar": "سأطرق بابه في التاسعة، قبل أن تبدأ الاجتماعات."
			},
			{
				"who": "B",
				"en": "Good. And be sensible about the day you choose.",
				"ar": "جيد. وكن عاقلًا في اليوم الذي تختاره."
			},
			{
				"who": "A",
				"en": "Friday. Not Monday, when everything is late.",
				"ar": "الجمعة. لا الاثنين، حين يكون كل شيء متأخرًا."
			},
			{
				"who": "B",
				"en": "Then you've thought about it. Go.",
				"ar": "إذًا فكرت في الأمر. اذهب."
			}
		]
	}
];
// src/data/b1u7.ts
var B1U7 = [
	{
		"id": "B1U7-1",
		"unit": "B1U7",
		"en": "battery",
		"ar": "بطارية",
		"pos": "اسم",
		"ex_en": "My phone battery lasts two days.",
		"ex_ar": "بطارية هاتفي تبقى يومين.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-2",
		"unit": "B1U7",
		"en": "keyboard",
		"ar": "لوحة مفاتيح",
		"pos": "اسم",
		"ex_en": "The keyboard on my laptop is broken.",
		"ex_ar": "لوحة مفاتيح حاسوبي مكسورة.",
		"text": "D89",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-3",
		"unit": "B1U7",
		"en": "software",
		"ar": "برمجيات",
		"pos": "اسم",
		"ex_en": "The software on this phone is old.",
		"ex_ar": "برمجيات هذا الهاتف قديمة.",
		"text": "D89",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-4",
		"unit": "B1U7",
		"en": "signal",
		"ar": "إشارة",
		"pos": "اسم",
		"ex_en": "There is no signal in this room.",
		"ex_ar": "لا توجد إشارة في هذه الغرفة.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-5",
		"unit": "B1U7",
		"en": "file",
		"ar": "ملف",
		"pos": "اسم",
		"ex_en": "I sent you the file this morning.",
		"ex_ar": "أرسلت لك الملف هذا الصباح.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-6",
		"unit": "B1U7",
		"en": "update",
		"ar": "تحديث",
		"pos": "اسم",
		"ex_en": "I installed the update last night.",
		"ex_ar": "ثبّتت التحديث ليلة أمس.",
		"text": "D88",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-7",
		"unit": "B1U7",
		"en": "version",
		"ar": "نسخة",
		"pos": "اسم",
		"ex_en": "This is the new version of the app.",
		"ex_ar": "هذه النسخة الجديدة من التطبيق.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-8",
		"unit": "B1U7",
		"en": "robot",
		"ar": "إنسان آلي",
		"pos": "اسم",
		"ex_en": "A robot does this work in the factory.",
		"ex_ar": "إنسان آلي يقوم بهذا العمل في المصنع.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-9",
		"unit": "B1U7",
		"en": "smart",
		"ar": "ذكي",
		"pos": "صفة",
		"ex_en": "I want a smart watch that counts my steps.",
		"ex_ar": "أريد ساعة ذكية تحسب خطواتي.",
		"text": "D87",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-10",
		"unit": "B1U7",
		"en": "tiny",
		"ar": "صغير جدًا",
		"pos": "صفة",
		"ex_en": "The flat is tiny, but I like it.",
		"ex_ar": "الشقة صغيرة جدًا، لكني أحبها.",
		"text": "D88",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-11",
		"unit": "B1U7",
		"en": "powerful",
		"ar": "قوي",
		"pos": "صفة",
		"ex_en": "My brother's car is powerful and very fast.",
		"ex_ar": "سيارة أخي قوية وسريعة جدًا.",
		"text": "D89",
		"group": "الأجهزة",
		"src": "added",
		"section": "B1U7S1"
	},
	{
		"id": "B1U7-12",
		"unit": "B1U7",
		"en": "laboratory",
		"ar": "مُخْتَبَر",
		"pos": "اسم",
		"ex_en": "The samples are tested in the laboratory.",
		"ex_ar": "تُفحص العينات في المختبر.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-13",
		"unit": "B1U7",
		"en": "technique",
		"ar": "تقنية",
		"pos": "اسم",
		"ex_en": "This technique saves a lot of time.",
		"ex_ar": "هذه التقنية توفر وقتًا كثيرًا.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-14",
		"unit": "B1U7",
		"en": "engineering",
		"ar": "هندسة",
		"pos": "اسم",
		"ex_en": "She studies engineering at university.",
		"ex_ar": "هي تدرس الهندسة في الجامعة.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-15",
		"unit": "B1U7",
		"en": "production",
		"ar": "إنتاج",
		"pos": "اسم",
		"ex_en": "Production starts at seven every morning.",
		"ex_ar": "الإنتاج يبدأ في السابعة كل صباح.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-16",
		"unit": "B1U7",
		"en": "development",
		"ar": "تطوير",
		"pos": "اسم",
		"ex_en": "The development of the app took a year.",
		"ex_ar": "استغرق تطوير التطبيق سَنَة.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-17",
		"unit": "B1U7",
		"en": "scientific",
		"ar": "علمي",
		"pos": "صفة",
		"ex_en": "There is a scientific reason for it.",
		"ex_ar": "هناك سبب علمي لذلك.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-18",
		"unit": "B1U7",
		"en": "measure",
		"ar": "يقيس",
		"pos": "فعل",
		"ex_en": "Measure the table before you buy the cloth.",
		"ex_ar": "قِس الطاولة قبل أن تشتري القماش.",
		"text": "D89",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-19",
		"unit": "B1U7",
		"en": "weigh",
		"ar": "يزن",
		"pos": "فعل",
		"ex_en": "Can you weigh this bag for me?",
		"ex_ar": "هل يمكنك أن تزن هذه الحقيبة لي؟",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-20",
		"unit": "B1U7",
		"en": "explode",
		"ar": "ينفجر",
		"pos": "فعل",
		"ex_en": "The old battery can explode if it gets too hot.",
		"ex_ar": "البطارية القديمة قد تنفجر إذا سخنت كثيرًا.",
		"text": "D89",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-21",
		"unit": "B1U7",
		"en": "fuel",
		"ar": "وقود",
		"pos": "اسم",
		"ex_en": "Fuel is expensive this year.",
		"ex_ar": "الوقود غالٍ هذا العام.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-22",
		"unit": "B1U7",
		"en": "pipe",
		"ar": "أنبوب",
		"pos": "اسم",
		"ex_en": "Water is coming out of that pipe.",
		"ex_ar": "الماء يخرج من ذلك الأنبوب.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-23",
		"unit": "B1U7",
		"en": "goods",
		"ar": "بضائع",
		"pos": "اسم",
		"ex_en": "The goods arrive on Monday.",
		"ex_ar": "تصل البضائع يوم الاثنين.",
		"text": "D87",
		"group": "في المصنع والمختبر",
		"src": "added",
		"section": "B1U7S2"
	},
	{
		"id": "B1U7-24",
		"unit": "B1U7",
		"en": "attach",
		"ar": "يثبّت",
		"pos": "فعل",
		"ex_en": "Attach the photo to the form.",
		"ex_ar": "ثبّت الصورة على النموذج.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-25",
		"unit": "B1U7",
		"en": "fold",
		"ar": "يطوي",
		"pos": "فعل",
		"ex_en": "Fold the paper in half.",
		"ex_ar": "اطوِ الورقة من النصف.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-26",
		"unit": "B1U7",
		"en": "hang",
		"ar": "يعلّق",
		"pos": "فعل",
		"ex_en": "Hang your coat behind the door.",
		"ex_ar": "علّق معطفك خلف الباب.",
		"text": "D89",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-27",
		"unit": "B1U7",
		"en": "press",
		"ar": "يضغط",
		"pos": "فعل",
		"ex_en": "Press the green button to start.",
		"ex_ar": "اضغط الزر الأخضر للبدء.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-28",
		"unit": "B1U7",
		"en": "roll",
		"ar": "يلفّ",
		"pos": "فعل",
		"ex_en": "Roll the cable before you put it away.",
		"ex_ar": "لفّ الكابل قبل أن تضعه جانبًا.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-29",
		"unit": "B1U7",
		"en": "chain",
		"ar": "سلسلة",
		"pos": "اسم",
		"ex_en": "The gate is kept on a chain at night.",
		"ex_ar": "البوابة تُربط بسلسلة في الليل.",
		"text": "D89",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-30",
		"unit": "B1U7",
		"en": "pin",
		"ar": "دبوس",
		"pos": "اسم",
		"ex_en": "I need a pin to hold these papers together.",
		"ex_ar": "أحتاج دبوسًا ليمسك هذه الأوراق معًا.",
		"text": "D89",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-31",
		"unit": "B1U7",
		"en": "tin",
		"ar": "علبة",
		"pos": "اسم",
		"ex_en": "There is a tin of coffee in the cupboard.",
		"ex_ar": "هناك علبة قهوة في الخزانة.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-32",
		"unit": "B1U7",
		"en": "mix",
		"ar": "يخلط",
		"pos": "فعل",
		"ex_en": "Mix the sugar with the butter.",
		"ex_ar": "اخلط السكر بالزبدة.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-33",
		"unit": "B1U7",
		"en": "pour",
		"ar": "يسكب",
		"pos": "فعل",
		"ex_en": "Pour the water slowly.",
		"ex_ar": "اسكب الماء ببطء.",
		"text": "D88",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	},
	{
		"id": "B1U7-34",
		"unit": "B1U7",
		"en": "smooth",
		"ar": "أملس",
		"pos": "صفة",
		"ex_en": "The table is smooth and easy to clean.",
		"ex_ar": "الطاولة ملساء وسهلة التنظيف.",
		"text": "D89",
		"group": "الأدوات والأجزاء",
		"src": "added",
		"section": "B1U7S3"
	}
];
var B1U7_PATTERNS = [
	{
		"id": "B1U7-P1",
		"unit": "B1U7",
		"frame": "is/are + التصريف الثالث",
		"en": "The parts are made in this room.",
		"ar": "الأجزاء تُصنع في هذه الغرفة.",
		"when_ar": "حين تتحدث عن شيء يُفعل بكثرة",
		"src": "added"
	},
	{
		"id": "B1U7-P2",
		"unit": "B1U7",
		"frame": "was/were + التصريف الثالث",
		"en": "The first hall was built in 1962.",
		"ar": "بُني أول قاعة سَنَة 1962.",
		"when_ar": "حين تتحدث عن شيء فُعل في الماضي",
		"src": "added"
	},
	{
		"id": "B1U7-P3",
		"unit": "B1U7",
		"frame": "It is used for + -ing",
		"en": "It is used for cutting metal.",
		"ar": "يُستخدم لقطع المعدن.",
		"when_ar": "حين تشرح وظيفة شيء",
		"src": "added"
	},
	{
		"id": "B1U7-P4",
		"unit": "B1U7",
		"frame": "It is used to + verb",
		"en": "It is used to pull the trolley.",
		"ar": "يُستخدم لسحب العربة.",
		"when_ar": "حين تشرح وظيفة شيء",
		"src": "added"
	},
	{
		"id": "B1U7-P5",
		"unit": "B1U7",
		"frame": "You mustn't + verb",
		"en": "You mustn't touch the machines.",
		"ar": "يجب ألا تلمس الآلات.",
		"when_ar": "حين تمنع أحدًا من شيء",
		"src": "added"
	},
	{
		"id": "B1U7-P6",
		"unit": "B1U7",
		"frame": "You don't have to + verb",
		"en": "You don't have to wear them outside.",
		"ar": "لا تحتاج إلى ارتدائها في الخارج.",
		"when_ar": "حين تقول إن شيئًا غير لازم",
		"src": "added"
	},
	{
		"id": "B1U7-P7",
		"unit": "B1U7",
		"frame": "Everyone has to + verb",
		"en": "Everyone has to wear glasses here.",
		"ar": "على الجميع ارتداء النظارات هنا.",
		"when_ar": "حين تشرح قاعدة في مكان",
		"src": "added"
	},
	{
		"id": "B1U7-P8",
		"unit": "B1U7",
		"frame": "Where is it made?",
		"en": "Where is this made?",
		"ar": "أين يُصنع هذا؟",
		"when_ar": "حين تسأل عن مكان الصنع",
		"src": "added"
	},
	{
		"id": "B1U7-P9",
		"unit": "B1U7",
		"frame": "Can I + verb?",
		"en": "Can I take a photo?",
		"ar": "هل يمكنني أن آخذ صورة؟",
		"when_ar": "حين تطلب إذنًا",
		"src": "added"
	},
	{
		"id": "B1U7-P10",
		"unit": "B1U7",
		"frame": "There is no signal in here.",
		"en": "There is no signal in this room.",
		"ar": "لا توجد إشارة في هذه الغرفة.",
		"when_ar": "حين لا يعمل الهاتف",
		"src": "added"
	}
];
var B1U7_UNIT = {
	"id": "B1U7",
	"level": "B1",
	"title_ar": "الأشياء التي نستعملها: is made و was built و must و have to",
	"title_en": "Things we use: the passive, must and have to",
	"goal_ar": "تتحدث عن الأشياء والأجهزة: كيف تُصنع، وأين تُصنع، وما يجب عمله وما لا حاجة إليه.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U7.map((w) => w.id),
	"sections": [
		{
			"id": "B1U7S1",
			"title_ar": "الأجهزة",
			"vocab_ids": B1U7.filter((w) => w.section === "B1U7S1").map((w) => w.id)
		},
		{
			"id": "B1U7S2",
			"title_ar": "في المصنع والمختبر",
			"vocab_ids": B1U7.filter((w) => w.section === "B1U7S2").map((w) => w.id)
		},
		{
			"id": "B1U7S3",
			"title_ar": "الأدوات والأجزاء",
			"vocab_ids": B1U7.filter((w) => w.section === "B1U7S3").map((w) => w.id)
		}
	]
};
// src/data/b1u7grammar.ts
var B1U7_GRAMMAR = [{
	"id": "B1G13",
	"order": 90,
	"level": "B1",
	"unit": "B1U7",
	"block": "H",
	"family": "",
	"title_ar": "المبني للمجهول: is made و was built",
	"title_en": "the passive: is made and was built",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نستخدم المبني للمجهول حين يكون الشيء أهم من الفاعل، أو حين لا نعرف الفاعل. يُبنى من فعل be في الزمن نفسه ثم التصريف الثالث للفعل: The parts are made here. وفي الماضي: The hall was built in 1962. ولا نقول The parts are make، ولا نسقط be: The parts made here تعني أن الأجزاء صنعت شيئًا آخر.",
	"forms": [
		{
			"label": "الحاضر",
			"example": "The parts are made in this room."
		},
		{
			"label": "الماضي",
			"example": "The first hall was built in 1962."
		},
		{
			"label": "مع by",
			"example": "The software was written by the team."
		}
	],
	"common_mistake_ar": "الخطأ|The boxes are fold by hand.\nالصواب|The boxes are folded by hand.",
	"example": "The parts are made in this room. / The first hall was built in 1962. / The software was written by the team.",
	"examples": [
		"The parts are made in this room.",
		"The first hall was built in 1962.",
		"The software was written by the team."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "This photo ___ last summer.",
			"options": [
				"was taken",
				"took",
				"is taken",
				"takes"
			],
			"answer": 0,
			"why": "الصورة أُخذت في الماضي، فنستخدم was ثم التصريف الثالث taken."
		},
		{
			"kind": "choice",
			"q": "Arabic ___ in Egypt.",
			"options": [
				"is spoken",
				"speaks",
				"is speaking",
				"spoke"
			],
			"answer": 0,
			"why": "اللغة لا تتكلم، بل تُتكلم، فالحاضر للمجهول is spoken."
		},
		{
			"kind": "fix",
			"wrong": "The letters are send every morning.",
			"accept": ["The letters are sent every morning."],
			"why": "بعد are يأتي التصريف الثالث sent، لا send."
		},
		{
			"kind": "order",
			"tokens": [
				"is",
				"The",
				"locked",
				"door",
				"at",
				"ten"
			],
			"answer": "The door is locked at ten.",
			"why": "المبني للمجهول: is ثم التصريف الثالث locked."
		},
		{
			"kind": "choice",
			"q": "The cake ___ by my sister yesterday.",
			"options": [
				"was made",
				"made",
				"is made",
				"makes"
			],
			"answer": 0,
			"why": "yesterday ماضٍ، والفاعل مذكور بعد by، فنستخدم was made."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إن القهوة تُزرع في البرازيل، وإن هذا الهاتف صُنع في الصين.",
			"accept": ["Coffee is grown in Brazil. This phone was made in China.", "Coffee is grown in Brazil. The phone was made in China."],
			"why": "حاضر للمجهول في الأولى، وماضٍ للمجهول في الثانية."
		}
	]
}, {
	"id": "B1G14",
	"order": 91,
	"level": "B1",
	"unit": "B1U7",
	"block": "H",
	"family": "",
	"title_ar": "must و mustn't و have to و don't have to",
	"title_en": "must, mustn't, have to and don't have to",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "must و have to يقولان إن شيئًا لازم، ولا فرق بينهما في المعنى هنا. الفرق الحقيقي في النفي: mustn't تعني أن الشيء ممنوع، و don't have to تعني أنه غير لازم، أي مسموح لكن غير مطلوب. You mustn't pay تعني لا تدفع أبدًا، و You don't have to pay تعني الدفع ممكن لكنه ليس لازمًا.",
	"forms": [
		{
			"label": "لازم",
			"example": "Everyone has to wear glasses here."
		},
		{
			"label": "ممنوع",
			"example": "You mustn't touch the machines."
		},
		{
			"label": "غير لازم",
			"example": "You don't have to wear them outside."
		}
	],
	"common_mistake_ar": "الخطأ|You don't have to touch the hot plate. It is dangerous.\nالصواب|You mustn't touch the hot plate. It is dangerous.",
	"example": "You mustn't touch the machines. / You don't have to wear them outside. / Everyone has to wear glasses here.",
	"examples": [
		"You mustn't touch the machines.",
		"You don't have to wear them outside.",
		"Everyone has to wear glasses here."
	],
	"exercises": [
		{
			"kind": "choice",
			"q": "You ___ leave your bag here. Someone will take it.",
			"options": [
				"mustn't",
				"don't have to",
				"must",
				"have to"
			],
			"answer": 0,
			"why": "الجملة الثانية تحذّر من السرقة، فالمعنى منع لا مجرد عدم حاجة."
		},
		{
			"kind": "choice",
			"q": "It is Sunday, so you ___ get up early.",
			"options": [
				"don't have to",
				"mustn't",
				"must",
				"have to"
			],
			"answer": 0,
			"why": "يوم الأحد يرفع اللزوم ولا يمنع الاستيقاظ، فالمعنى غير لازم."
		},
		{
			"kind": "fix",
			"wrong": "You don't have to touch the hot plate. It is dangerous.",
			"accept": ["You mustn't touch the hot plate. It is dangerous."],
			"why": "الخطر يعني منعًا، والمنع mustn't لا don't have to."
		},
		{
			"kind": "order",
			"tokens": [
				"mustn't",
				"You",
				"the",
				"open",
				"back",
				"of",
				"the",
				"machine"
			],
			"answer": "You mustn't open the back of the machine.",
			"why": "تحذير من فتح الظهر، فالمعنى منع."
		},
		{
			"kind": "choice",
			"q": "You ___ pay for the tour. It is free.",
			"options": [
				"don't have to",
				"mustn't",
				"must",
				"have to"
			],
			"answer": 0,
			"why": "الجولة مجانية، فالدفع ممكن لكنه غير لازم."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إنه لا حاجة إلى الانتظار، وإن لمس الجهاز ممنوع.",
			"accept": ["You don't have to wait. You mustn't touch the machine."],
			"why": "don't have to لغير اللازم، و mustn't للممنوع."
		}
	]
}];
// src/data/b1u7dialogues.ts
var B1U7_DIALOGUES = [
	{
		"id": "D87",
		"title_ar": "في المصنع",
		"title_en": "At the factory",
		"scene_ar": "في مصنع صغير. مرشد يشرح لك كيف تُصنع الأشياء.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Is this the production hall?",
				"ar": "هل هذه قاعة الإنتاج؟"
			},
			{
				"who": "B",
				"en": "It is. Everything you see in this room is made here.",
				"ar": "أجل. كل ما تراه في هذه القاعة يُصنع هنا."
			},
			{
				"who": "A",
				"en": "Who works the machines?",
				"ar": "من يشغّل الآلات؟"
			},
			{
				"who": "B",
				"en": "Six people. Most of the work is done by hand, but that arm is a robot.",
				"ar": "ستة أشخاص. معظم العمل يُنجز يدويًا، لكن ذلك الذراع إنسان آلي."
			},
			{
				"who": "A",
				"en": "What is the robot used for?",
				"ar": "فيمَ يُستخدم الإنسان الآلي؟"
			},
			{
				"who": "B",
				"en": "Small parts are picked up and put into boxes. It is quick and very exact.",
				"ar": "تُرفع الأجزاء الصغيرة وتوضع في الصناديق. إنه سريع ودقيق جدًا."
			},
			{
				"who": "A",
				"en": "Is it a smart robot?",
				"ar": "هل هو إنسان آلي ذكي؟"
			},
			{
				"who": "B",
				"en": "It is. It stops if a hand is near it.",
				"ar": "نعم. يتوقف إذا اقتربت منه يد."
			},
			{
				"who": "A",
				"en": "Where are the parts made?",
				"ar": "أين تُصنع الأجزاء؟"
			},
			{
				"who": "B",
				"en": "The metal is cut in the next room and brought here on that chain.",
				"ar": "يُقطع المعدن في الغرفة المجاورة ويُجلب إلى هنا على تلك السلسلة."
			},
			{
				"who": "A",
				"en": "What are those tiny screws for?",
				"ar": "فيمَ تلك البراغي الصغيرة جدًا؟"
			},
			{
				"who": "B",
				"en": "They are used in the small radios. They are made in the other room.",
				"ar": "تُستخدم في المذياعات الصغيرة. وتُصنع في الغرفة الأخرى."
			},
			{
				"who": "A",
				"en": "Is that motor powerful?",
				"ar": "هل ذلك المحرك قوي؟"
			},
			{
				"who": "B",
				"en": "Very. It is the most powerful machine in the hall.",
				"ar": "جدًا. إنه أقوى آلة في القاعة."
			},
			{
				"who": "A",
				"en": "Does the robot have a battery?",
				"ar": "هل لدى الإنسان الآلي بطارية؟"
			},
			{
				"who": "B",
				"en": "Not this one. The small robot has a battery and it is charged at night.",
				"ar": "ليس هذا. الإنسان الآلي الصغير لديه بطارية وتُشحن في الليل."
			},
			{
				"who": "A",
				"en": "What is the long pipe for?",
				"ar": "فيمَ الأنبوب الطويل؟"
			},
			{
				"who": "B",
				"en": "Hot water is sent through it to the other building. It was put in ten years ago.",
				"ar": "يُرسل الماء الساخن عبره إلى المبنى الآخر. وقد وُضع قبل عشر سنوات."
			},
			{
				"who": "A",
				"en": "Are the old pipes safe?",
				"ar": "هل الأنابيب القديمة آمنة؟"
			},
			{
				"who": "B",
				"en": "They were replaced last year. A hot pipe can explode if the water is blocked.",
				"ar": "استُبدلت العام الماضي. والأنبوب الساخن قد ينفجر إذا انحجب الماء."
			},
			{
				"who": "A",
				"en": "And this button?",
				"ar": "وهذا الزر؟"
			},
			{
				"who": "B",
				"en": "It is pressed only in an emergency. Nobody presses it for fun.",
				"ar": "لا يُضغط إلا في حالة طارئة. لا أحد يضغطه للتسلية."
			},
			{
				"who": "A",
				"en": "Can I take a photo?",
				"ar": "هل يمكنني أن آخذ صورة؟"
			},
			{
				"who": "B",
				"en": "You can, but you mustn't touch anything. The machines are hot.",
				"ar": "يمكنك، لكن يجب ألا تلمس أي شيء. الآلات ساخنة."
			},
			{
				"who": "A",
				"en": "Do I have to wear these glasses?",
				"ar": "هل عليّ أن أرتدي هذه النظارات؟"
			},
			{
				"who": "B",
				"en": "Everyone has to wear them in this hall. You don't have to wear them outside.",
				"ar": "على الجميع ارتداؤها في هذه القاعة. ولا تحتاج إلى ارتدائها في الخارج."
			},
			{
				"who": "A",
				"en": "Is there a laboratory here?",
				"ar": "هل يوجد مُخْتَبَر هنا؟"
			},
			{
				"who": "B",
				"en": "A small one. The scientific work is done there, and new ideas are tested before anything is built.",
				"ar": "مُخْتَبَر صغير. يُنجز العمل العلمي هناك، وتُختبر الأفكار الجديدة قبل أن يُبنى أي شيء."
			},
			{
				"who": "A",
				"en": "Who tests them?",
				"ar": "من يختبرها؟"
			},
			{
				"who": "B",
				"en": "The engineering team. They measure the parts and weigh them, and the results are written in a file.",
				"ar": "فريق الهندسة. يقيسون الأجزاء ويزنونها، وتُكتب النتائج في ملف."
			},
			{
				"who": "A",
				"en": "A paper file?",
				"ar": "ملف ورقي؟"
			},
			{
				"who": "B",
				"en": "No, a computer file. The software was written by the team too.",
				"ar": "لا، ملف على الحاسوب. والبرمجيات كتبها الفريق أيضًا."
			},
			{
				"who": "A",
				"en": "Is the software changed often?",
				"ar": "هل تُغيّر البرمجيات كثيرًا؟"
			},
			{
				"who": "B",
				"en": "An update is sent to every machine at night. The new version is tested first.",
				"ar": "يُرسل تحديث إلى كل آلة في الليل. وتُختبر النسخة الجديدة أولًا."
			},
			{
				"who": "A",
				"en": "How long did it take to build the arm?",
				"ar": "كم استغرق بناء الذراع؟"
			},
			{
				"who": "B",
				"en": "The development took four years. The technique is old, but the arm is new.",
				"ar": "استغرق التطوير أربع سنوات. التقنية قديمة، لكن الذراع جديد."
			},
			{
				"who": "A",
				"en": "Is the factory old?",
				"ar": "هل المصنع قديم؟"
			},
			{
				"who": "B",
				"en": "The first hall was built in 1962. This one was added in 2015.",
				"ar": "بُني أول قاعة سَنَة 1962. وأُضيفت هذه سَنَة 2015."
			},
			{
				"who": "A",
				"en": "Is there a signal in here? My phone says no.",
				"ar": "هل توجد إشارة هنا؟ هاتفي يقول لا."
			},
			{
				"who": "B",
				"en": "The walls are thick. The signal is weak in this hall.",
				"ar": "الجدران سميكة. الإشارة ضعيفة في هذه القاعة."
			},
			{
				"who": "A",
				"en": "How many tins are filled in an hour?",
				"ar": "كم علبة تُملأ في الساعة؟"
			},
			{
				"who": "B",
				"en": "About two thousand. They are filled, closed and packed on that line.",
				"ar": "نحو ألفين. تُملأ وتُغلق وتُحزم على ذلك الخط."
			},
			{
				"who": "A",
				"en": "And the boxes?",
				"ar": "والصناديق؟"
			},
			{
				"who": "B",
				"en": "They are folded by hand at the end of the line.",
				"ar": "تُطوى يدويًا في نهاية الخط."
			},
			{
				"who": "A",
				"en": "Do the goods go to shops here?",
				"ar": "هل تذهب البضائع إلى محلات هنا؟"
			},
			{
				"who": "B",
				"en": "Most are sent to shops in the north. Some are sold online.",
				"ar": "معظمها يُرسل إلى محلات في الشمال. وبعضها يُباع عبر الإنترنت."
			},
			{
				"who": "A",
				"en": "Does the factory use much fuel?",
				"ar": "هل يستهلك المصنع وقودًا كثيرًا؟"
			},
			{
				"who": "B",
				"en": "The lorry does. The machines run on electricity.",
				"ar": "الشاحنة تستهلكه. أما الآلات فتعمل بالكهرباء."
			},
			{
				"who": "A",
				"en": "What is that smell?",
				"ar": "ما تلك الرائحة؟"
			},
			{
				"who": "B",
				"en": "Paint. It is mixed in the next room and poured into these tins.",
				"ar": "طلاء. يُخلط في الغرفة المجاورة ويُسكب في هذه العلب."
			},
			{
				"who": "A",
				"en": "The floor is very smooth.",
				"ar": "الأرضية ملساء جدًا."
			},
			{
				"who": "B",
				"en": "It is easy to clean.",
				"ar": "تنظيفها سهل."
			},
			{
				"who": "A",
				"en": "What is the rope for?",
				"ar": "فيمَ الحبل؟"
			},
			{
				"who": "B",
				"en": "It is used to pull the trolley. It is hung on that hook when it is not needed.",
				"ar": "يُستخدم لسحب العربة. ويُعلّق على ذلك الخطاف حين لا نحتاجه."
			},
			{
				"who": "A",
				"en": "Is the cover attached with screws?",
				"ar": "هل الغطاء مثبّت ببراغي؟"
			},
			{
				"who": "B",
				"en": "This part is attached with two screws and one small pin.",
				"ar": "هذا الجزء مثبّت ببرغيين ودبوس صغير واحد."
			},
			{
				"who": "A",
				"en": "Thank you. That was more interesting than I expected.",
				"ar": "شكرًا. كان هذا أكثر إثارة للاهتمام مما توقعت."
			}
		]
	},
	{
		"id": "D88",
		"title_ar": "آلة القهوة الجديدة",
		"title_en": "The new coffee machine",
		"scene_ar": "في المطبخ. آلة قهوة جديدة وصلت ولا تعمل.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "The new coffee machine arrived this morning.",
				"ar": "وصلت آلة القهوة الجديدة هذا الصباح."
			},
			{
				"who": "B",
				"en": "Was it expensive?",
				"ar": "هل كانت غالية؟"
			},
			{
				"who": "A",
				"en": "Not very. It was made in Italy, and it was half price.",
				"ar": "ليست كثيرًا. صُنعت في إيطاليا، وكان سعرها نصف السعر."
			},
			{
				"who": "B",
				"en": "Is it working?",
				"ar": "هل تعمل؟"
			},
			{
				"who": "A",
				"en": "No. Nothing happens when I press the button.",
				"ar": "لا. لا يحدث شيء عندما أضغط الزر."
			},
			{
				"who": "B",
				"en": "Is the plug in properly?",
				"ar": "هل القابس في مكانه جيدًا؟"
			},
			{
				"who": "A",
				"en": "It is. The switch at the wall is on too.",
				"ar": "نعم. والمفتاح على الحائط مفتوح أيضًا."
			},
			{
				"who": "B",
				"en": "Then read the instructions. They must be in the box.",
				"ar": "إذن اقرأ التعليمات. لا بد أن تكون في الصندوق."
			},
			{
				"who": "A",
				"en": "Here. It is a small book in six languages, and it is for a different version.",
				"ar": "تفضل. إنه كتاب صغير بست لغات، وهو لنسخة مختلفة."
			},
			{
				"who": "B",
				"en": "What does it say first?",
				"ar": "ماذا يقول أولًا؟"
			},
			{
				"who": "A",
				"en": "The tank is filled before it is switched on. Then the coffee is put in this part, and the lid is folded down.",
				"ar": "يُملأ الخزان قبل تشغيله. ثم تُوضع القهوة في هذا الجزء، ويُطوى الغطاء."
			},
			{
				"who": "B",
				"en": "You don't have to press it twice. Once is enough.",
				"ar": "لا تحتاج إلى الضغط مرتين. مرة واحدة تكفي."
			},
			{
				"who": "A",
				"en": "I pressed it twice. Nothing.",
				"ar": "ضغطت مرتين. لا شيء."
			},
			{
				"who": "B",
				"en": "Is the lid attached properly?",
				"ar": "هل الغطاء مثبّت جيدًا؟"
			},
			{
				"who": "A",
				"en": "I think so. There is a small pin here, and it is not pushed in.",
				"ar": "أظن ذلك. هناك دبوس صغير هنا، وهو غير مدفوع إلى الداخل."
			},
			{
				"who": "B",
				"en": "Push it in and press again.",
				"ar": "ادفعه واضغط مرة أخرى."
			},
			{
				"who": "A",
				"en": "I did. Nothing. There is a tiny light near the button, and it is not on.",
				"ar": "فعلت. لا شيء. هناك ضوء صغير جدًا قرب الزر، وهو غير مضيء."
			},
			{
				"who": "B",
				"en": "Let me look. Ah, this part is broken. It was packed badly.",
				"ar": "دعني أنظر. آه، هذا الجزء مكسور. حُزم بشكل سيئ."
			},
			{
				"who": "A",
				"en": "So it must go back?",
				"ar": "إذن لا بد أن يعود؟"
			},
			{
				"who": "B",
				"en": "It doesn't have to go back today. The shop has to be told first.",
				"ar": "لا حاجة إلى إعادته اليوم. يجب إبلاغ المحل أولًا."
			},
			{
				"who": "A",
				"en": "I will call them. Do I have to keep the box?",
				"ar": "سأتصل بهم. هل عليّ أن أحتفظ بالصندوق؟"
			},
			{
				"who": "B",
				"en": "Yes. It mustn't be thrown away before they answer. It goes back in the box.",
				"ar": "نعم. يجب ألا يُرمى قبل أن يجيبوا. سيعود في الصندوق."
			},
			{
				"who": "A",
				"en": "I will find the file with the receipt.",
				"ar": "سأجد الملف مع الفاتورة."
			},
			{
				"who": "B",
				"en": "The instructions are in a file on their website too.",
				"ar": "التعليمات موجودة في ملف على موقعهم أيضًا."
			},
			{
				"who": "A",
				"en": "What a waste. I wanted coffee.",
				"ar": "يا للخسارة. كنت أريد قهوة."
			},
			{
				"who": "B",
				"en": "Let's mix it by hand. There is a tin of coffee in the cupboard.",
				"ar": "لنخلطها يدويًا. هناك علبة قهوة في الخزانة."
			},
			{
				"who": "A",
				"en": "And a kettle. Fine.",
				"ar": "وغلاية. حسنًا."
			},
			{
				"who": "B",
				"en": "Pour the water slowly, and don't hang the cable over the sink.",
				"ar": "اسكب الماء ببطء، ولا تعلّق الكابل فوق الحوض."
			},
			{
				"who": "A",
				"en": "I won't. Should I roll it up after?",
				"ar": "لن أفعل. هل ألّفه بعد ذلك؟"
			},
			{
				"who": "B",
				"en": "Yes. The cable is rolled up and put in the drawer. That is how it is kept here.",
				"ar": "نعم. يُلفّ الكابل ويُوضع في الدرج. هكذا يُحفظ هنا."
			},
			{
				"who": "A",
				"en": "I have to write to them tonight. The keyboard on my laptop is half broken, so it takes an hour.",
				"ar": "عليّ أن أكتب لهم الليلة. لوحة مفاتيح حاسوبي نصف مكسورة، فيأخذ الأمر ساعة."
			},
			{
				"who": "B",
				"en": "Write in the morning. The shop is closed now.",
				"ar": "اكتب في الصباح. المحل مغلق الآن."
			},
			{
				"who": "A",
				"en": "The old machine lasted eight years.",
				"ar": "آلة القهوة القديمة دامت ثماني سنوات."
			},
			{
				"who": "B",
				"en": "And it was never repaired. The update was the only thing we ever did to it.",
				"ar": "ولم تُصلح قط. التحديث كان الشيء الوحيد الذي فعلناه بها."
			}
		]
	},
	{
		"id": "D89",
		"title_ar": "مقهى الإصلاح",
		"title_en": "The repair cafe",
		"scene_ar": "في مقهى إصلاح. تحمل حاسوبًا قديمًا وتسأل عن الإصلاح.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "Is this the repair cafe?",
				"ar": "هل هذا مقهى الإصلاح؟"
			},
			{
				"who": "B",
				"en": "It is. What have you brought?",
				"ar": "نعم. ماذا أحضرت؟"
			},
			{
				"who": "A",
				"en": "An old laptop. The keyboard doesn't work.",
				"ar": "حاسوب محمول قديم. لوحة المفاتيح لا تعمل."
			},
			{
				"who": "B",
				"en": "Was it dropped?",
				"ar": "هل سقط؟"
			},
			{
				"who": "A",
				"en": "Once, last year. After that the keys were stuck.",
				"ar": "مرة، العام الماضي. بعد ذلك علقت الأزرار."
			},
			{
				"who": "B",
				"en": "The software on it is fine. A new keyboard is fitted for about twenty pounds.",
				"ar": "برمجياته جيدة. وتُركّب لوحة مفاتيح جديدة بنحو عشرين جنيهًا."
			},
			{
				"who": "A",
				"en": "And the old one?",
				"ar": "والقديمة؟"
			},
			{
				"who": "B",
				"en": "It is taken out and recycled.",
				"ar": "تُخرج ويُعاد تدويرها."
			},
			{
				"who": "A",
				"en": "Can I call you about it later?",
				"ar": "هل يمكنني أن أتصل بك لاحقًا؟"
			},
			{
				"who": "B",
				"en": "There is no signal in this room. Write your number on this paper.",
				"ar": "لا توجد إشارة في هذه الغرفة. اكتب رقمك على هذه الورقة."
			},
			{
				"who": "A",
				"en": "Where does the rest of the laptop go?",
				"ar": "أين يذهب بقية الحاسوب؟"
			},
			{
				"who": "B",
				"en": "The metal is separated and the plastic is melted. Nothing is put in the ground here.",
				"ar": "يُفصل المعدن ويُصهر البلاستيك. ولا يُوضع شيء في الأرض هنا."
			},
			{
				"who": "A",
				"en": "Is that where old phones go too?",
				"ar": "وهل تذهب الهواتف القديمة إلى هناك أيضًا؟"
			},
			{
				"who": "B",
				"en": "Yes. Old phones are collected in every school in the city, and this cafe is part of a chain of five repair shops.",
				"ar": "نعم. تُجمع الهواتف القديمة في كل مدرسة في المدينة، وهذا المقهى جزء من سلسلة من خمسة محلات إصلاح."
			},
			{
				"who": "A",
				"en": "What happens to the batteries?",
				"ar": "وماذا يحدث للبطاريات؟"
			},
			{
				"who": "B",
				"en": "A small pin is pushed out first, and then the back is opened. A battery can explode if it is crushed, so the work is done by hand.",
				"ar": "يُدفع دبوس صغير أولًا، ثم يُفتح الظهر. والبطارية قد تنفجر إذا سُحقت، لذا يُنجز العمل يدويًا."
			},
			{
				"who": "A",
				"en": "I didn't know that.",
				"ar": "لم أكن أعرف ذلك."
			},
			{
				"who": "B",
				"en": "It is the reason we wear gloves. You mustn't open a battery at home.",
				"ar": "هذا سبب ارتدائنا القفازات. يجب ألا تفتح بطارية في البيت."
			},
			{
				"who": "A",
				"en": "Do I have to pay for the repair?",
				"ar": "هل عليّ أن أدفع مقابل الإصلاح؟"
			},
			{
				"who": "B",
				"en": "No. You don't have to pay anything. We are volunteers.",
				"ar": "لا. لا تحتاج إلى دفع أي شيء. نحن متطوعون."
			},
			{
				"who": "A",
				"en": "Do you repair bikes too?",
				"ar": "هل تصلحون الدراجات أيضًا؟"
			},
			{
				"who": "B",
				"en": "Bikes, radios, lamps. The bikes wait outside on a chain.",
				"ar": "الدراجات والمذياعات والمصابيح. والدراجات تنتظر في الخارج على سلسلة."
			},
			{
				"who": "A",
				"en": "Can I help?",
				"ar": "هل يمكنني المساعدة؟"
			},
			{
				"who": "B",
				"en": "You can. The tables are cleaned at four, and the tools are put back in the boxes.",
				"ar": "يمكنك. تُنظّف الطاولات في الرابعة، وتُعاد الأدوات إلى الصناديق."
			},
			{
				"who": "A",
				"en": "What is that machine by the wall?",
				"ar": "ما تلك الآلة عند الحائط؟"
			},
			{
				"who": "B",
				"en": "A small testing unit. It is used to measure a battery before it is kept.",
				"ar": "وحدة فحص صغيرة. تُستخدم لقياس بطارية قبل حفظها."
			},
			{
				"who": "A",
				"en": "Is it dangerous?",
				"ar": "هل هي خطيرة؟"
			},
			{
				"who": "B",
				"en": "Not if it is used correctly. The technique is simple, and the scientific part is only reading the numbers.",
				"ar": "لا، إذا استُخدمت بشكل صحيح. التقنية بسيطة، والجزء العلمي هو قراءة الأرقام فقط."
			},
			{
				"who": "A",
				"en": "Is the water from that pipe clean?",
				"ar": "هل الماء من ذلك الأنبوب نظيف؟"
			},
			{
				"who": "B",
				"en": "It is tested in the laboratory next door, and the batteries are weighed before they are stored.",
				"ar": "يُفحص في المختبر المجاور، وتُوزن البطاريات قبل تخزينها."
			},
			{
				"who": "A",
				"en": "Someone told me the fuel from old cars is burnt here.",
				"ar": "قال لي أحدهم إن وقود السيارات القديمة يُحرق هنا."
			},
			{
				"who": "B",
				"en": "Not here. That is done at the plant outside the city.",
				"ar": "ليس هنا. يُفعل ذلك في المصنع خارج المدينة."
			},
			{
				"who": "A",
				"en": "Is the plant new?",
				"ar": "هل المصنع جديد؟"
			},
			{
				"who": "B",
				"en": "It was opened in 2019, and the development took six years.",
				"ar": "افتُتح سَنَة 2019، واستغرق التطوير ست سنوات."
			},
			{
				"who": "A",
				"en": "Who started it?",
				"ar": "من بدأه؟"
			},
			{
				"who": "B",
				"en": "Two engineering students. It started in a garage, with one table.",
				"ar": "طالبان في الهندسة. بدأ في مرآب، بطاولة واحدة."
			},
			{
				"who": "A",
				"en": "So this is part of production?",
				"ar": "إذن هذا جزء من الإنتاج؟"
			},
			{
				"who": "B",
				"en": "No. Nothing new is made here. These are repairs.",
				"ar": "لا. لا يُصنع شيء جديد هنا. هذه إصلاحات."
			},
			{
				"who": "A",
				"en": "Do you sell anything?",
				"ar": "هل تبيعون شيئًا؟"
			},
			{
				"who": "B",
				"en": "No. Shops give us goods they cannot sell, and we repair them and give them away.",
				"ar": "لا. المحلات تعطينا بضائع لا تستطيع بيعها، فنصلحها ونعطيها."
			},
			{
				"who": "A",
				"en": "It is a smart idea.",
				"ar": "إنها فكرة ذكية."
			},
			{
				"who": "B",
				"en": "It is. We fix what can be fixed.",
				"ar": "نعم. نصلح ما يمكن إصلاحه."
			},
			{
				"who": "A",
				"en": "Is that drill powerful?",
				"ar": "هل ذلك المثقاب قوي؟"
			},
			{
				"who": "B",
				"en": "Powerful enough. And the table is smooth, so small screws do not roll away.",
				"ar": "قوي بما يكفي. والطاولة ملساء، فالبراغي الصغيرة لا تتدحرج."
			},
			{
				"who": "A",
				"en": "Could a robot do this work?",
				"ar": "هل يستطيع إنسان آلي أن يقوم بهذا العمل؟"
			},
			{
				"who": "B",
				"en": "A robot could, but the cafe has no money for one.",
				"ar": "يستطيع، لكن المقهى لا يملك مالًا لواحد."
			},
			{
				"who": "A",
				"en": "So it is all done by hand?",
				"ar": "إذن كل شيء يُنجز يدويًا؟"
			},
			{
				"who": "B",
				"en": "All of it. The gloves are hung by the door and the cable is rolled up at the end of the day.",
				"ar": "كله. القفازات معلقة عند الباب والكابل يُلفّ في نهاية اليوم."
			}
		]
	}
];
// src/data/b1u8.ts
var B1U8 = [
	{
		"id": "B1U8-1",
		"unit": "B1U8",
		"en": "ambition",
		"ar": "طموح",
		"pos": "اسم",
		"ex_en": "My ambition is to run my own business.",
		"ex_ar": "طموحي أن أدير عملي الخاص.",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-2",
		"unit": "B1U8",
		"en": "choice",
		"ar": "خيار",
		"pos": "اسم",
		"ex_en": "You made the right choice.",
		"ex_ar": "لقد اتخذت الخيار الصحيح.",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-3",
		"unit": "B1U8",
		"en": "purpose",
		"ar": "غرض",
		"pos": "اسم",
		"ex_en": "What is the purpose of this meeting?",
		"ex_ar": "ما غرض هذا الاجتماع؟",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-4",
		"unit": "B1U8",
		"en": "intend",
		"ar": "ينوي",
		"pos": "فعل",
		"ex_en": "I intend to finish it tonight.",
		"ex_ar": "أنوي أن أنهيه الليلة.",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-5",
		"unit": "B1U8",
		"en": "effort",
		"ar": "جهد",
		"pos": "اسم",
		"ex_en": "The effort was worth it.",
		"ex_ar": "كان الجهد يستحق.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-6",
		"unit": "B1U8",
		"en": "regret",
		"ar": "يندم",
		"pos": "فعل",
		"ex_en": "I regret not calling her.",
		"ex_ar": "أندم على عدم اتصالي بها.",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-7",
		"unit": "B1U8",
		"en": "blame",
		"ar": "يلوم",
		"pos": "فعل",
		"ex_en": "Do not blame yourself.",
		"ex_ar": "لا تلُم نفسك.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-8",
		"unit": "B1U8",
		"en": "advise",
		"ar": "ينصح",
		"pos": "فعل",
		"ex_en": "I advise you to wait.",
		"ex_ar": "أنصحك بالانتظار.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-9",
		"unit": "B1U8",
		"en": "difficulty",
		"ar": "صعوبة",
		"pos": "اسم",
		"ex_en": "The difficulty is the money.",
		"ex_ar": "الصعوبة هي المال.",
		"text": "D90",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-10",
		"unit": "B1U8",
		"en": "disadvantage",
		"ar": "عيب",
		"pos": "اسم",
		"ex_en": "The disadvantage is the price.",
		"ex_ar": "العيب هو السعر.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-11",
		"unit": "B1U8",
		"en": "pleasure",
		"ar": "متعة",
		"pos": "اسم",
		"ex_en": "It was a pleasure to help you.",
		"ex_ar": "كانت مساعدتك متعة.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-12",
		"unit": "B1U8",
		"en": "lack",
		"ar": "ينقص",
		"pos": "فعل",
		"ex_en": "We lack the time.",
		"ex_ar": "ينقصنا الوقت.",
		"text": "D92",
		"group": "الفرص والاختيارات",
		"src": "added",
		"section": "B1U8S1"
	},
	{
		"id": "B1U8-13",
		"unit": "B1U8",
		"en": "previous",
		"ar": "سابق",
		"pos": "صفة",
		"ex_en": "The previous owner kept the keys.",
		"ex_ar": "المالك السابق احتفظ بالمفاتيح.",
		"text": "D90",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-14",
		"unit": "B1U8",
		"en": "meanwhile",
		"ar": "في هذه الأثناء",
		"pos": "ظرف",
		"ex_en": "Meanwhile, I will wait here.",
		"ex_ar": "في هذه الأثناء سأنتظر هنا.",
		"text": "D90",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-15",
		"unit": "B1U8",
		"en": "hardly",
		"ar": "بالكاد",
		"pos": "ظرف",
		"ex_en": "I hardly slept last night.",
		"ex_ar": "بالكاد نمت ليلة أمس.",
		"text": "D92",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-16",
		"unit": "B1U8",
		"en": "remain",
		"ar": "يظل",
		"pos": "فعل",
		"ex_en": "Two places remain.",
		"ex_ar": "يظل مكانان.",
		"text": "D91",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-17",
		"unit": "B1U8",
		"en": "sight",
		"ar": "بصر",
		"pos": "اسم",
		"ex_en": "My sight is weak in one eye.",
		"ex_ar": "بصري ضعيف في عين واحدة.",
		"text": "D91",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-18",
		"unit": "B1U8",
		"en": "path",
		"ar": "درب",
		"pos": "اسم",
		"ex_en": "The path by the river is quiet.",
		"ex_ar": "الدرب بجانب النهر هادئ.",
		"text": "D92",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-19",
		"unit": "B1U8",
		"en": "edge",
		"ar": "حافة",
		"pos": "اسم",
		"ex_en": "Do not stand near the edge.",
		"ex_ar": "لا تقف قرب الحافة.",
		"text": "D92",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-20",
		"unit": "B1U8",
		"en": "attract",
		"ar": "يجذب",
		"pos": "فعل",
		"ex_en": "This sign attracts a lot of people.",
		"ex_ar": "هذه اللافتة تجذب كثيرًا من الناس.",
		"text": "D92",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-21",
		"unit": "B1U8",
		"en": "judge",
		"ar": "يحكم على",
		"pos": "فعل",
		"ex_en": "Do not judge the plan by its price.",
		"ex_ar": "لا تحكم على الخطة بسعرها.",
		"text": "D92",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-22",
		"unit": "B1U8",
		"en": "truth",
		"ar": "حقيقة",
		"pos": "اسم",
		"ex_en": "Tell me the truth.",
		"ex_ar": "قل لي الحقيقة.",
		"text": "D90",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-23",
		"unit": "B1U8",
		"en": "essential",
		"ar": "ضروري",
		"pos": "صفة",
		"ex_en": "Water is essential for life.",
		"ex_ar": "الماء ضروري للحياة.",
		"text": "D91",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-24",
		"unit": "B1U8",
		"en": "valuable",
		"ar": "ثمين",
		"pos": "صفة",
		"ex_en": "This advice is valuable.",
		"ex_ar": "هذه النصيحة ثمينة.",
		"text": "D90",
		"group": "ما كان قد حدث قبل ذلك",
		"src": "added",
		"section": "B1U8S2"
	},
	{
		"id": "B1U8-25",
		"unit": "B1U8",
		"en": "unless",
		"ar": "ما لم",
		"pos": "حرف ربط",
		"ex_en": "I will wait unless you call.",
		"ex_ar": "سأنتظر ما لم تتصل.",
		"text": "D90",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-26",
		"unit": "B1U8",
		"en": "whether",
		"ar": "سواء",
		"pos": "حرف ربط",
		"ex_en": "Whether you come or not, I will be there.",
		"ex_ar": "سواء جئت أو لم تجئ، سأكون هناك.",
		"text": "D90",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-27",
		"unit": "B1U8",
		"en": "suppose",
		"ar": "يفترض",
		"pos": "فعل",
		"ex_en": "Suppose the train is late.",
		"ex_ar": "افترض أن القطار متأخر.",
		"text": "D90",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-28",
		"unit": "B1U8",
		"en": "obvious",
		"ar": "بديهي",
		"pos": "صفة",
		"ex_en": "It is obvious that he is tired.",
		"ex_ar": "من البديهي أنه متعب.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-29",
		"unit": "B1U8",
		"en": "unlikely",
		"ar": "غير محتمل",
		"pos": "صفة",
		"ex_en": "It is unlikely that it will rain.",
		"ex_ar": "غير محتمل أن تمطر.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-30",
		"unit": "B1U8",
		"en": "suffer",
		"ar": "يعاني",
		"pos": "فعل",
		"ex_en": "I suffer from headaches.",
		"ex_ar": "أعاني من الصداع.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-31",
		"unit": "B1U8",
		"en": "limit",
		"ar": "حد",
		"pos": "اسم",
		"ex_en": "There is a limit to my patience.",
		"ex_ar": "هناك حد لصبري.",
		"text": "D92",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-32",
		"unit": "B1U8",
		"en": "mystery",
		"ar": "لغز",
		"pos": "اسم",
		"ex_en": "It is a mystery to me.",
		"ex_ar": "إنه لغز بالنسبة لي.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-33",
		"unit": "B1U8",
		"en": "talent",
		"ar": "موهبة",
		"pos": "اسم",
		"ex_en": "She has a talent for singing.",
		"ex_ar": "لديها موهبة في الغناء.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-34",
		"unit": "B1U8",
		"en": "trick",
		"ar": "حيلة",
		"pos": "اسم",
		"ex_en": "That is an old trick.",
		"ex_ar": "تلك حيلة قديمة.",
		"text": "D92",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-35",
		"unit": "B1U8",
		"en": "unfair",
		"ar": "غير عادل",
		"pos": "صفة",
		"ex_en": "That is unfair on the small shops.",
		"ex_ar": "هذا غير عادل مع المحلات الصغيرة.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	},
	{
		"id": "B1U8-36",
		"unit": "B1U8",
		"en": "equal",
		"ar": "متساوٍ",
		"pos": "صفة",
		"ex_en": "The two chances are equal.",
		"ex_ar": "الفرصتان متساويتان.",
		"text": "D91",
		"group": "لو حدث كذا",
		"src": "added",
		"section": "B1U8S3"
	}
];
var B1U8_PATTERNS = [
	{
		"id": "B1U8-P1",
		"unit": "B1U8",
		"frame": "If + past simple, would + verb",
		"en": "If I had more time, I would call them.",
		"ar": "لو كان لدي وقت أكثر، لاتصلت بهم.",
		"when_ar": "حين تتخيل شيئًا غير واقعي",
		"src": "added"
	},
	{
		"id": "B1U8-P2",
		"unit": "B1U8",
		"frame": "Would you + verb + if ...?",
		"en": "Would you go if they offered it again?",
		"ar": "هل تذهب لو عرضوها مرة أخرى؟",
		"when_ar": "حين تسأل عن رأي",
		"src": "added"
	},
	{
		"id": "B1U8-P3",
		"unit": "B1U8",
		"frame": "I would rather + verb",
		"en": "I would rather wait.",
		"ar": "أفضّل الانتظار.",
		"when_ar": "حين تختار بين شيئين",
		"src": "added"
	},
	{
		"id": "B1U8-P4",
		"unit": "B1U8",
		"frame": "had + التصريف الثالث",
		"en": "I had already packed my bags.",
		"ar": "كنت قد حزمت حقائبي.",
		"when_ar": "حين تتحدث عما وقع قبل حدث آخر",
		"src": "added"
	},
	{
		"id": "B1U8-P5",
		"unit": "B1U8",
		"frame": "had + التصريف الثالث + before",
		"en": "The shop had closed before I arrived.",
		"ar": "كان الدكان قد أغلق قبل أن أصل.",
		"when_ar": "حين ترتب حدثين",
		"src": "added"
	},
	{
		"id": "B1U8-P6",
		"unit": "B1U8",
		"frame": "It is unlikely that + clause",
		"en": "It is unlikely that they refuse.",
		"ar": "غير محتمل أن يرفضوا.",
		"when_ar": "حين تقدر الاحتمال",
		"src": "added"
	},
	{
		"id": "B1U8-P7",
		"unit": "B1U8",
		"frame": "It is obvious that + clause",
		"en": "It is obvious that he is tired.",
		"ar": "من البديهي أنه متعب.",
		"when_ar": "حين تقول ما يراه الجميع",
		"src": "added"
	},
	{
		"id": "B1U8-P8",
		"unit": "B1U8",
		"frame": "Whether ... or not",
		"en": "Whether you come or not, I will be there.",
		"ar": "سواء جئت أو لم تجئ، سأكون هناك.",
		"when_ar": "حين تقول إن الأمر سيان",
		"src": "added"
	},
	{
		"id": "B1U8-P9",
		"unit": "B1U8",
		"frame": "Unless + clause",
		"en": "I will wait unless you call.",
		"ar": "سأنتظر ما لم تتصل.",
		"when_ar": "حين تضع شرطًا وحيدًا",
		"src": "added"
	},
	{
		"id": "B1U8-P10",
		"unit": "B1U8",
		"frame": "Suppose + clause",
		"en": "Suppose the train is late.",
		"ar": "افترض أن القطار متأخر.",
		"when_ar": "حين تطرح احتمالًا",
		"src": "added"
	}
];
var B1U8_UNIT = {
	"id": "B1U8",
	"level": "B1",
	"title_ar": "الفرص التي فاتت: if و would و had",
	"title_en": "Missed chances: the second conditional and the past perfect",
	"goal_ar": "تتحدث عن فرصة فاتت، وعن شيء كان قد حدث قبل شيء آخر، وعن ما كنت ستفعله لو عادت.",
	"book_ref": "Cambridge B1 Preliminary vocabulary list, August 2025",
	"vocab_ids": B1U8.map((w) => w.id),
	"sections": [
		{
			"id": "B1U8S1",
			"title_ar": "الفرص والاختيارات",
			"vocab_ids": B1U8.filter((w) => w.section === "B1U8S1").map((w) => w.id)
		},
		{
			"id": "B1U8S2",
			"title_ar": "ما كان قد حدث قبل ذلك",
			"vocab_ids": B1U8.filter((w) => w.section === "B1U8S2").map((w) => w.id)
		},
		{
			"id": "B1U8S3",
			"title_ar": "لو حدث كذا",
			"vocab_ids": B1U8.filter((w) => w.section === "B1U8S3").map((w) => w.id)
		}
	]
};
// src/data/b1u8grammar.ts
var B1U8_GRAMMAR = [{
	"id": "B1G15",
	"order": 92,
	"level": "B1",
	"unit": "B1U8",
	"block": "H",
	"family": "",
	"title_ar": "الشرط الثاني: if مع الماضي و would",
	"title_en": "the second conditional: if with the past, would with the verb",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نستخدم الشرط الثاني للأشياء غير الواقعية في الحاضر أو المستقبل: If ثم الماضي البسيط، ثم would والفعل. If I had more time, I would call them. ولا نستخدم will بعد if: لا نقول If I will have more time.",
	"forms": [
		{
			"label": "الشرط",
			"example": "If I had more time,"
		},
		{
			"label": "النتيجة",
			"example": "I would call them."
		},
		{
			"label": "سؤال",
			"example": "Would you go if they offered it again?"
		}
	],
	"common_mistake_ar": "الخطأ|If I had more money, I will buy a car.\nالصواب|If I had more money, I would buy a car.",
	"example": "If I had more time, I would call them. / Would you go if they offered it again?",
	"examples": ["If I had more time, I would call them.", "Would you go if they offered it again?"],
	"exercises": [
		{
			"kind": "choice",
			"q": "If I ___ more time, I would call them.",
			"options": [
				"had",
				"have",
				"will have",
				"would have"
			],
			"answer": 0,
			"why": "النتيجة فيها would، فالشرط يأخذ الماضي البسيط had."
		},
		{
			"kind": "choice",
			"q": "If she lived nearer, she ___ walk to work.",
			"options": [
				"would",
				"will",
				"did",
				"was"
			],
			"answer": 0,
			"why": "الشرط في الماضي، فالنتيجة would."
		},
		{
			"kind": "fix",
			"wrong": "If I had more money, I will buy a car.",
			"accept": ["If I had more money, I would buy a car."],
			"why": "بعد if لا نستخدم will، والنتيجة في الشرط الثاني would."
		},
		{
			"kind": "order",
			"tokens": [
				"would",
				"If",
				"I",
				"knew",
				"I",
				"tell",
				"you"
			],
			"answer": "If I knew, I would tell you.",
			"why": "الشرط أولًا في الماضي knew، ثم would والفعل."
		},
		{
			"kind": "choice",
			"q": "We ___ go if the road were open.",
			"options": [
				"would",
				"will",
				"did",
				"are"
			],
			"answer": 0,
			"why": "were في الشرط، فالنتيجة would."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إنك لو كنت مكانه لانتظرت.",
			"accept": ["If I were him, I would wait.", "If I was him, I would wait."],
			"why": "الشرط الثاني: were أو was، ثم would."
		}
	]
}, {
	"id": "B1G16",
	"order": 93,
	"level": "B1",
	"unit": "B1U8",
	"block": "H",
	"family": "",
	"title_ar": "الماضي التام: had مع التصريف الثالث",
	"title_en": "the past perfect: had with the past participle",
	"book_ref": "Cambridge B1 Preliminary list, August 2025",
	"rule_ar": "نستخدم الماضي التام (had ثم التصريف الثالث) للحدث الذي وقع قبل حدث آخر في الماضي. When I arrived, the shop had closed. الإغلاق وقع أولًا، ثم الوصول. ولا نقول has closed في جملة ماضيها ماضٍ.",
	"forms": [
		{
			"label": "الحدث الأول",
			"example": "The shop had closed."
		},
		{
			"label": "الحدث الثاني",
			"example": "I arrived."
		},
		{
			"label": "الترتيب",
			"example": "The shop had closed before I arrived."
		}
	],
	"common_mistake_ar": "الخطأ|When I came home, my brother has eaten the cake.\nالصواب|When I came home, my brother had eaten the cake.",
	"example": "The shop had closed before I arrived. / She had already left when I called.",
	"examples": ["The shop had closed before I arrived.", "She had already left when I called."],
	"exercises": [
		{
			"kind": "choice",
			"q": "The shop ___ before I arrived, so I went home.",
			"options": [
				"had closed",
				"has closed",
				"closes",
				"was closing"
			],
			"answer": 0,
			"why": "الإغلاق وقع قبل الوصول، فهو الحدث الأول: had closed."
		},
		{
			"kind": "choice",
			"q": "She had already left when I ___.",
			"options": [
				"called",
				"had called",
				"call",
				"was calling"
			],
			"answer": 0,
			"why": "الحدث الثاني في الماضي البسيط called، والأول في had left."
		},
		{
			"kind": "fix",
			"wrong": "When I came home, my brother has eaten the cake.",
			"accept": ["When I came home, my brother had eaten the cake."],
			"why": "الجملة في الماضي، فالحدث الأسبق يأخذ had لا has."
		},
		{
			"kind": "order",
			"tokens": [
				"had",
				"The",
				"left",
				"train",
				"already"
			],
			"answer": "The train had already left.",
			"why": "had ثم already ثم التصريف الثالث left."
		},
		{
			"kind": "choice",
			"q": "He ___ the letter before I asked for it.",
			"options": [
				"had sent",
				"has sent",
				"sends",
				"was sending"
			],
			"answer": 0,
			"why": "before I asked يجعله حدثًا أسبق، فيأخذ had sent."
		},
		{
			"kind": "say",
			"prompt_ar": "قل إن القطار كان قد غادر قبل أن تصل.",
			"accept": ["The train had left before I arrived.", "The train had already left before I arrived."],
			"why": "الحدث الأسبق had left، ثم before I arrived."
		}
	]
}];
// src/data/b1u8dialogues.ts
var B1U8_DIALOGUES = [
	{
		"id": "D90",
		"title_ar": "الوظيفة في دبي",
		"title_en": "The job abroad",
		"scene_ar": "صديقان يتكلمان عن وظيفة لم يقبلها أحدهما، وعن سبب بقائه.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "You still talk about that job in Dubai.",
				"ar": "ما زلت تتحدث عن تلك الوظيفة في دبي."
			},
			{
				"who": "B",
				"en": "I do. I had already packed my bags when they called.",
				"ar": "أجل. كنت قد حزمت حقائبي عندما اتصلوا."
			},
			{
				"who": "A",
				"en": "What did they say?",
				"ar": "ماذا قالوا؟"
			},
			{
				"who": "B",
				"en": "The contract had changed. They wanted someone with more experience.",
				"ar": "كان العقد قد تغيّر. أرادوا شخصًا ذا خبرة أكبر."
			},
			{
				"who": "A",
				"en": "That is hard.",
				"ar": "هذا صعب."
			},
			{
				"who": "B",
				"en": "It is. I had told everyone I was going.",
				"ar": "إنه كذلك. كنت قد أخبرت الجميع أنني ذاهب."
			},
			{
				"who": "A",
				"en": "If you were there now, you would earn twice as much.",
				"ar": "لو كنت هناك الآن، لكسبت ضعف ما تكسبه."
			},
			{
				"who": "B",
				"en": "Probably. But I would not see my family.",
				"ar": "ربما. لكنني لن أرى عائلتي."
			},
			{
				"who": "A",
				"en": "Would you go if they offered it again?",
				"ar": "هل تذهب لو عرضوها مرة أخرى؟"
			},
			{
				"who": "B",
				"en": "I would think about it. The difficulty is my father's health.",
				"ar": "سأفكر. الصعوبة هي صحة أبي."
			},
			{
				"who": "A",
				"en": "You had a choice, and you made it.",
				"ar": "كان لديك خيار، واتخذته."
			},
			{
				"who": "B",
				"en": "I did. My ambition was always to work abroad.",
				"ar": "أجل. كان طموحي دائمًا أن أعمل في الخارج."
			},
			{
				"who": "A",
				"en": "Do you regret it?",
				"ar": "هل تندم على ذلك؟"
			},
			{
				"who": "B",
				"en": "Sometimes. I regret the effort I wasted on the papers.",
				"ar": "أحيانًا. أندم على الجهد الذي أهدرته في الأوراق."
			},
			{
				"who": "A",
				"en": "You did not waste it. You learned how to apply.",
				"ar": "لم تهدره. تعلمت كيف تتقدم بطلب."
			},
			{
				"who": "B",
				"en": "Maybe. I blame the agency. They had promised a decision in a week.",
				"ar": "ربما. ألوم الوكالة. كانوا قد وعدوا بقرار في أسبوع."
			},
			{
				"who": "A",
				"en": "Meanwhile you had turned down the other offer.",
				"ar": "في هذه الأثناء كنت قد رفضت العرض الآخر."
			},
			{
				"who": "B",
				"en": "I had. That is the part I regret most.",
				"ar": "أجل. هذا هو الجزء الذي أندم عليه أكثر."
			},
			{
				"who": "A",
				"en": "I advise you to write to them again.",
				"ar": "أنصحك بأن تكتب إليهم مرة أخرى."
			},
			{
				"who": "B",
				"en": "I intended to, and then I forgot.",
				"ar": "كنت أنوي ذلك، ثم نسيت."
			},
			{
				"who": "A",
				"en": "If you wrote now, they would still remember you.",
				"ar": "لو كتبت الآن، لكانوا ما زالوا يتذكرونك."
			},
			{
				"who": "B",
				"en": "Perhaps. I hardly remember the manager's name.",
				"ar": "ربما. بالكاد أتذكر اسم المدير."
			},
			{
				"who": "A",
				"en": "His name is on the previous letter.",
				"ar": "اسمه في الرسالة السابقة."
			},
			{
				"who": "B",
				"en": "I kept it. It is in a drawer somewhere.",
				"ar": "احتفظت بها. إنها في درج في مكان ما."
			},
			{
				"who": "A",
				"en": "You are unlikely to find it in that drawer.",
				"ar": "غير محتمل أن تجدها في ذلك الدرج."
			},
			{
				"who": "B",
				"en": "True. I had put everything in one box.",
				"ar": "صحيح. كنت قد وضعت كل شيء في صندوق واحد."
			},
			{
				"who": "A",
				"en": "What is the purpose of keeping it?",
				"ar": "ما غرض الاحتفاظ بها؟"
			},
			{
				"who": "B",
				"en": "It is proof that I was chosen.",
				"ar": "إنها دليل على أنني اختيرت."
			},
			{
				"who": "A",
				"en": "Whether they answer or not, you should write.",
				"ar": "سواء أجابوا أو لم يجيبوا، عليك أن تكتب."
			},
			{
				"who": "B",
				"en": "I will. Unless they have moved.",
				"ar": "سأفعل. ما لم يكونوا قد انتقلوا."
			},
			{
				"who": "A",
				"en": "Suppose they have. You would find them online.",
				"ar": "افترض أنهم انتقلوا. ستجدهم على الإنترنت."
			},
			{
				"who": "B",
				"en": "The truth is I am afraid of the answer.",
				"ar": "الحقيقة أنني أخاف من الجواب."
			},
			{
				"who": "A",
				"en": "That is obvious to everyone but you.",
				"ar": "هذا بديهي لكل أحد إلا أنت."
			},
			{
				"who": "B",
				"en": "I know. My sister says the same.",
				"ar": "أعرف. أختي تقول الشيء نفسه."
			},
			{
				"who": "A",
				"en": "She advises you well.",
				"ar": "إنها تنصحك جيدًا."
			},
			{
				"who": "B",
				"en": "She does. She has more talent for this than I have.",
				"ar": "أجل. لديها موهبة في هذا أكثر مني."
			},
			{
				"who": "A",
				"en": "Talent is not the same as courage.",
				"ar": "الموهبة ليست الشجاعة نفسها."
			},
			{
				"who": "B",
				"en": "No. But it is valuable in an interview.",
				"ar": "لا. لكنها ثمينة في مقابلة."
			},
			{
				"who": "A",
				"en": "If you had more courage, you would call them today.",
				"ar": "لو كانت لديك شجاعة أكثر، لاتصلت بهم اليوم."
			},
			{
				"who": "B",
				"en": "I would. Give me the letter and I will read the name.",
				"ar": "سأفعل. أعطني الرسالة وسأقرأ الاسم."
			},
			{
				"who": "A",
				"en": "Here. His address is in the last line.",
				"ar": "تفضل. عنوانه في السطر الأخير."
			},
			{
				"who": "B",
				"en": "I see it. I had not read that part.",
				"ar": "أراه. لم أكن قد قرأت ذلك الجزء."
			},
			{
				"who": "A",
				"en": "Nobody reads the last line.",
				"ar": "لا أحد يقرأ السطر الأخير."
			},
			{
				"who": "B",
				"en": "It is a mystery why we write them at all.",
				"ar": "إنه لغز لماذا نكتبها أصلًا."
			},
			{
				"who": "A",
				"en": "Write tonight. Meanwhile I will ask my cousin about them.",
				"ar": "اكتب الليلة. في هذه الأثناء سأسأل ابن عمي عنهم."
			},
			{
				"who": "B",
				"en": "Thank you. I will do the same for you one day.",
				"ar": "شكرًا. سأفعل الشيء نفسه لك يومًا ما."
			}
		]
	},
	{
		"id": "D91",
		"title_ar": "المسابقة",
		"title_en": "The competition",
		"scene_ar": "صديقان يتكلمان عن مسابقة لم تدخلها، وعن الفيديو الذي يمنعك.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "You had practised for months before the competition.",
				"ar": "كنت قد تدربت لأشهر قبل المسابقة."
			},
			{
				"who": "B",
				"en": "I had. Every evening after work.",
				"ar": "أجل. كل مساء بعد العمل."
			},
			{
				"who": "A",
				"en": "And then you did not enter.",
				"ar": "ثم لم تدخل."
			},
			{
				"who": "B",
				"en": "I did not. I lacked the confidence.",
				"ar": "لم أدخل. كان ينقصني الثقة."
			},
			{
				"who": "A",
				"en": "The lack of confidence was the only thing in your way.",
				"ar": "نقص الثقة كان الشيء الوحيد في طريقك."
			},
			{
				"who": "B",
				"en": "That is what my teacher said.",
				"ar": "هذا ما قاله معلمي."
			},
			{
				"who": "A",
				"en": "If you entered this year, you would have a real chance.",
				"ar": "لو دخلت هذه السنة، لكانت لديك فرصة حقيقية."
			},
			{
				"who": "B",
				"en": "I am too old for that competition.",
				"ar": "أنا أكبر من أن أشارك في تلك المسابقة."
			},
			{
				"who": "A",
				"en": "Whether you enter or not, practise.",
				"ar": "سواء دخلت أو لم تدخل، تدرّب."
			},
			{
				"who": "B",
				"en": "It is a mystery to me why I wait.",
				"ar": "إنه لغز بالنسبة لي لماذا أنتظر."
			},
			{
				"who": "A",
				"en": "It is obvious you want to enter.",
				"ar": "من البديهي أنك تريد الدخول."
			},
			{
				"who": "B",
				"en": "Two places remain, and one is mine if I send the video.",
				"ar": "يظل مكانان، وأحدهما لي إن أرسلت الفيديو."
			},
			{
				"who": "A",
				"en": "It is unlikely that they refuse a good song.",
				"ar": "غير محتمل أن يرفضوا أغنية جيدة."
			},
			{
				"who": "B",
				"en": "Then the chances are equal.",
				"ar": "إذن الفرصتان متساويتان."
			},
			{
				"who": "A",
				"en": "There is no age limit.",
				"ar": "لا يوجد حد للعمر."
			},
			{
				"who": "B",
				"en": "There is an unfair rule about the video.",
				"ar": "هناك قاعدة غير عادلة بشأن الفيديو."
			},
			{
				"who": "A",
				"en": "What rule?",
				"ar": "أي قاعدة؟"
			},
			{
				"who": "B",
				"en": "The video must be under two minutes. Mine was four.",
				"ar": "يجب أن يكون الفيديو أقل من دقيقتين. وكان فيديوي أربعًا."
			},
			{
				"who": "A",
				"en": "That is not unfair. That is a limit.",
				"ar": "هذا ليس غير عادل. هذا حد."
			},
			{
				"who": "B",
				"en": "It is a disadvantage for people like me.",
				"ar": "إنه عيب لمن هم مثلي."
			},
			{
				"who": "A",
				"en": "People like you?",
				"ar": "من هم مثلك؟"
			},
			{
				"who": "B",
				"en": "People who talk slowly.",
				"ar": "من يتكلمون ببطء."
			},
			{
				"who": "A",
				"en": "A judge watches forty videos a day.",
				"ar": "الحكم يشاهد أربعين فيديو في اليوم."
			},
			{
				"who": "B",
				"en": "So?",
				"ar": "وماذا في ذلك؟"
			},
			{
				"who": "A",
				"en": "So the first ten seconds attract them or lose them.",
				"ar": "إذن أول عشر ثوانٍ تجذبهم أو تخسرهم."
			},
			{
				"who": "B",
				"en": "Then I would start with the song.",
				"ar": "إذن سأبدأ بالأغنية."
			},
			{
				"who": "A",
				"en": "That is the trick. Start with the song.",
				"ar": "تلك هي الحيلة. ابدأ بالأغنية."
			},
			{
				"who": "B",
				"en": "If I started with the song, they would listen.",
				"ar": "لو بدأت بالأغنية، لاستمعوا."
			},
			{
				"who": "A",
				"en": "Exactly. The edge is in the first ten seconds.",
				"ar": "بالضبط. الحافة في أول عشر ثوانٍ."
			},
			{
				"who": "B",
				"en": "You make it sound easy.",
				"ar": "أنت تجعلها تبدو سهلة."
			},
			{
				"who": "A",
				"en": "It is not easy. But it is simple.",
				"ar": "إنها ليست سهلة. لكنها بسيطة."
			},
			{
				"who": "B",
				"en": "I had a friend who won two years ago.",
				"ar": "كان لي صديقة فازت قبل عامين."
			},
			{
				"who": "A",
				"en": "What did she do?",
				"ar": "ماذا فعلت؟"
			},
			{
				"who": "B",
				"en": "She sang on the path by the river in the video.",
				"ar": "غنت على الدرب بجانب النهر في الفيديو."
			},
			{
				"who": "A",
				"en": "That is why she won. The sight of a river is stronger than a room.",
				"ar": "لهذا فازت. منظر النهر أقوى من منظر غرفة."
			},
			{
				"who": "B",
				"en": "She had talent and courage.",
				"ar": "كانت لديها موهبة وشجاعة."
			},
			{
				"who": "A",
				"en": "You have talent. You lack the courage.",
				"ar": "لديك موهبة. وينقصك الشجاعة."
			},
			{
				"who": "B",
				"en": "I suffer from that.",
				"ar": "أعاني من ذلك."
			},
			{
				"who": "A",
				"en": "Everyone suffers from something.",
				"ar": "كل شخص يعاني من شيء."
			},
			{
				"who": "B",
				"en": "Some people get pleasure from a stage. I get fear.",
				"ar": "بعض الناس يجدون المتعة في المسرح. وأنا أجد الخوف."
			},
			{
				"who": "A",
				"en": "Then practise until the fear is smaller.",
				"ar": "إذن تدرّب حتى يصبح الخوف أصغر."
			},
			{
				"who": "B",
				"en": "If I practised every day, would that help?",
				"ar": "لو تدربت كل يوم، هل سيساعد ذلك؟"
			},
			{
				"who": "A",
				"en": "It would. And the pleasure would come later.",
				"ar": "سيساعد. وستأتي المتعة لاحقًا."
			},
			{
				"who": "B",
				"en": "The previous winner gave me her notes.",
				"ar": "الفائزة السابقة أعطتني ملاحظاتها."
			},
			{
				"who": "A",
				"en": "Read them. They are essential.",
				"ar": "اقرأها. إنها ضرورية."
			},
			{
				"who": "B",
				"en": "They are in a box. I had put them away.",
				"ar": "إنها في صندوق. كنت قد وضعتها بعيدًا."
			},
			{
				"who": "A",
				"en": "Find them tonight.",
				"ar": "جدها الليلة."
			},
			{
				"who": "B",
				"en": "I will. Unless I find another excuse.",
				"ar": "سأفعل. ما لم أجد عذرًا آخر."
			},
			{
				"who": "A",
				"en": "You will not. You have run out of excuses.",
				"ar": "لن تجد. لقد نفدت أعذارك."
			},
			{
				"who": "B",
				"en": "The truth is I am afraid.",
				"ar": "الحقيقة أنني خائف."
			},
			{
				"who": "A",
				"en": "I know. Do it afraid.",
				"ar": "أعرف. افعلها وأنت خائف."
			}
		]
	},
	{
		"id": "D92",
		"title_ar": "الدكان الذي أُغلق",
		"title_en": "The shop that closed",
		"scene_ar": "صديقان يتكلمان عن دكان أُغلق بعد أسبوعين، وعن ما كان يمكن فعله.",
		"book_ref": "",
		"lines": [
			{
				"who": "A",
				"en": "The shop had been open for two weeks when the road closed.",
				"ar": "كان الدكان قد فتح قبل أسبوعين عندما أُغلق الطريق."
			},
			{
				"who": "B",
				"en": "Two weeks. That is nothing.",
				"ar": "أسبوعان. هذا لا شيء."
			},
			{
				"who": "A",
				"en": "We had ordered stock for three months.",
				"ar": "كنّا قد طلبنا بضاعة لثلاثة أشهر."
			},
			{
				"who": "B",
				"en": "And the customers could not reach you.",
				"ar": "ولم يستطع الزبائن الوصول إليك."
			},
			{
				"who": "A",
				"en": "They could not. The path to the door was blocked.",
				"ar": "لم يستطيعوا. كان الدرب إلى الباب مسدودًا."
			},
			{
				"who": "B",
				"en": "If the road were open, you would still be there.",
				"ar": "لو كان الطريق مفتوحًا، لكنت ما زلت هناك."
			},
			{
				"who": "A",
				"en": "I would. We were equal partners, my brother and I.",
				"ar": "كنت. كنّا شريكين متساويين، أنا وأخي."
			},
			{
				"who": "B",
				"en": "What did you do with the stock?",
				"ar": "ماذا فعلت بالبضاعة؟"
			},
			{
				"who": "A",
				"en": "Some of it remains in my garage.",
				"ar": "بعضها يظل في مرآبي."
			},
			{
				"who": "B",
				"en": "What remains is worth little now.",
				"ar": "ما يظل منها قيمته قليلة الآن."
			},
			{
				"who": "A",
				"en": "I know. That is the disadvantage of selling clothes.",
				"ar": "أعرف. هذا عيب بيع الملابس."
			},
			{
				"who": "B",
				"en": "The other disadvantage was the rent.",
				"ar": "العيب الآخر كان الإيجار."
			},
			{
				"who": "A",
				"en": "The rent was the smaller difficulty.",
				"ar": "كان الإيجار الصعوبة الأصغر."
			},
			{
				"who": "B",
				"en": "If you opened again, would you choose the same street?",
				"ar": "لو فتحت مرة أخرى، هل تختار الشارع نفسه؟"
			},
			{
				"who": "A",
				"en": "I would choose a corner, not a middle.",
				"ar": "سأختار ناصية، لا وسط الشارع."
			},
			{
				"who": "B",
				"en": "A corner gives you two sight lines.",
				"ar": "الناصية تمنحك خطَّي نظر."
			},
			{
				"who": "A",
				"en": "Exactly. People see you from two directions.",
				"ar": "بالضبط. الناس يرونك من اتجاهين."
			},
			{
				"who": "B",
				"en": "Do you regret closing?",
				"ar": "هل تندم على الإغلاق؟"
			},
			{
				"who": "A",
				"en": "I regret waiting. We had waited four months.",
				"ar": "أندم على الانتظار. كنّا قد انتظرنا أربعة أشهر."
			},
			{
				"who": "B",
				"en": "Meanwhile the debt grew.",
				"ar": "في هذه الأثناء كان الدين يكبر."
			},
			{
				"who": "A",
				"en": "It did. I hardly slept.",
				"ar": "أجل. بالكاد نمت."
			},
			{
				"who": "B",
				"en": "Suppose you had a partner with money.",
				"ar": "افترض أن لديك شريكًا بمال."
			},
			{
				"who": "A",
				"en": "I would not take one. My brother and I disagreed enough.",
				"ar": "لن آخذ شريكًا. أخي وأنا اختلفنا بما يكفي."
			},
			{
				"who": "B",
				"en": "Disagreement is normal.",
				"ar": "الاختلاف طبيعي."
			},
			{
				"who": "A",
				"en": "It is. But it cost us the shop.",
				"ar": "إنه كذلك. لكنه كلفنا الدكان."
			},
			{
				"who": "B",
				"en": "What is your purpose now?",
				"ar": "ما غرضك الآن؟"
			},
			{
				"who": "A",
				"en": "To pay the debt and start again smaller.",
				"ar": "أن أدفع الدين وأبدأ أصغر."
			},
			{
				"who": "B",
				"en": "If you started smaller, you would sleep better.",
				"ar": "لو بدأت أصغر، لنمت أفضل."
			},
			{
				"who": "A",
				"en": "I would. And the ambition is still there.",
				"ar": "كنت سأنام. والطموح ما زال هناك."
			},
			{
				"who": "B",
				"en": "Good. Ambition is essential in this work.",
				"ar": "جيد. الطموح ضروري في هذا العمل."
			},
			{
				"who": "A",
				"en": "It is valuable, too.",
				"ar": "وهو ثمين أيضًا."
			},
			{
				"who": "B",
				"en": "Write the plan. I will read it.",
				"ar": "اكتب الخطة. سأقرأها."
			},
			{
				"who": "A",
				"en": "I intend to. Unless the bank says no again.",
				"ar": "أنوي ذلك. ما لم يقل البنك لا مرة أخرى."
			},
			{
				"who": "B",
				"en": "The bank will say yes if the plan is honest.",
				"ar": "سيقول البنك نعم إن كانت الخطة صادقة."
			},
			{
				"who": "A",
				"en": "Then I will be honest about the previous failure.",
				"ar": "إذن سأكون صادقًا بشأن الفشل السابق."
			},
			{
				"who": "B",
				"en": "Do not blame the road for everything.",
				"ar": "لا تلُم الطريق على كل شيء."
			},
			{
				"who": "A",
				"en": "I do not. But the effort was wasted.",
				"ar": "لا ألومه. لكن الجهد ذهب هباءً."
			},
			{
				"who": "B",
				"en": "What was the limit? Money or time?",
				"ar": "ما كان الحد؟ المال أم الوقت؟"
			},
			{
				"who": "A",
				"en": "Money. We lacked it from the start.",
				"ar": "المال. كان ينقصنا من البداية."
			},
			{
				"who": "B",
				"en": "Then the trick is a smaller shop.",
				"ar": "إذن الحيلة دكان أصغر."
			},
			{
				"who": "A",
				"en": "A smaller shop at the edge of the town.",
				"ar": "دكان أصغر عند حافة المدينة."
			},
			{
				"who": "B",
				"en": "A sign attracts people from the main road.",
				"ar": "اللافتة تجذب الناس من الطريق الرئيسي."
			},
			{
				"who": "A",
				"en": "A sign costs money too.",
				"ar": "اللافتة تكلف مالًا أيضًا."
			},
			{
				"who": "B",
				"en": "I advise you to borrow the money.",
				"ar": "أنصحك بأن تقترض المال."
			},
			{
				"who": "A",
				"en": "I would rather wait. It is a pleasure to own something, not to owe it.",
				"ar": "أفضّل الانتظار. من المتعة أن تملك شيئًا، لا أن تدين به."
			},
			{
				"who": "B",
				"en": "Do not judge the plan by the street.",
				"ar": "لا تحكم على الخطة من الشارع."
			},
			{
				"who": "A",
				"en": "I do not. But the corner shops suffer more.",
				"ar": "لا أحكم. لكن محلات الناصية تعاني أكثر."
			},
			{
				"who": "B",
				"en": "It is unfair, and it is true.",
				"ar": "هذا غير عادل، وهو صحيح."
			},
			{
				"who": "A",
				"en": "So the choice is between the corner and nothing.",
				"ar": "إذن الخيار بين الناصية ولا شيء."
			},
			{
				"who": "B",
				"en": "That is the part the bank respects.",
				"ar": "هذا هو الجزء الذي يحترمه البنك."
			}
		]
	}
];
// src/data/index.ts
var ALIAS = {
	"U8-7": "U1-18",
	"U3-1": "T28-4",
	"U3-21": "T28-50",
	"U3-2": "T28-63",
	"U3-3": "T28-64",
	"U3-4": "T28-65",
	"U3-22": "T28-66",
	"U9-9": "T23-29",
	"U9-10": "T23-9"
};
var UNITS = [
	TOPIC_WORDS,
	U1,
	U2,
	U3,
	U4,
	U5,
	U6,
	U7,
	U8,
	U9,
	A2U1,
	A2U2,
	A2U3,
	A2U4,
	A2U5,
	A2U6,
	A2U7,
	A2U8,
	B1U1,
	B1U2,
	B1U3,
	B1U4,
	B1U5,
	B1U6,
	B1U7,
	B1U8
];
var seen = /* @__PURE__ */ new Map();
var VOCAB = [];
UNITS.forEach((list) => {
	(list || []).forEach((w) => {
		const key = String(w.en || "").trim().toLowerCase();
		if (!key) return;
		const kept = seen.get(key);
		if (kept) {
			if (!ALIAS[w.id]) ALIAS[w.id] = kept;
			return;
		}
		seen.set(key, w.id);
		VOCAB.push(w);
	});
});
var D = {
	...CORE,
	vocab: VOCAB,
	units: [
		...CORE.units || [],
		A2U1_UNIT,
		A2U2_UNIT,
		A2U3_UNIT,
		A2U4_UNIT,
		A2U5_UNIT,
		A2U6_UNIT,
		A2U7_UNIT,
		A2U8_UNIT,
		B1U1_UNIT,
		B1U2_UNIT,
		B1U3_UNIT,
		B1U4_UNIT,
		B1U5_UNIT,
		B1U6_UNIT,
		B1U7_UNIT,
		B1U8_UNIT
	],
	grammar: [
		...CORE.grammar || [],
		...A2U1_GRAMMAR,
		...A2U2_GRAMMAR,
		...A2U3_GRAMMAR,
		...A2U4_GRAMMAR,
		...A2U5_GRAMMAR,
		...A2U6_GRAMMAR,
		...A2U7_GRAMMAR,
		...A2U8_GRAMMAR,
		...B1U1_GRAMMAR,
		...B1U2_GRAMMAR,
		...B1U3_GRAMMAR,
		...B1U4_GRAMMAR,
		...B1U5_GRAMMAR,
		...B1U6_GRAMMAR,
		...B1U7_GRAMMAR,
		...B1U8_GRAMMAR
	],
	dialogues: [
		...CORE.dialogues || [],
		...A2U1_DIALOGUES,
		...A2U2_DIALOGUES,
		...A2U3_DIALOGUES,
		...A2U4_DIALOGUES,
		...A2U5_DIALOGUES,
		...A2U6_DIALOGUES,
		...A2U7_DIALOGUES,
		...A2U8_DIALOGUES,
		...B1U1_DIALOGUES,
		...B1U2_DIALOGUES,
		...B1U3_DIALOGUES,
		...B1U4_DIALOGUES,
		...B1U5_DIALOGUES,
		...B1U6_DIALOGUES,
		...B1U7_DIALOGUES,
		...B1U8_DIALOGUES
	],
	phrases: [
		...CORE.phrases || [],
		...A2U1_PATTERNS,
		...A2U2_PATTERNS,
		...A2U3_PATTERNS,
		...A2U4_PATTERNS,
		...A2U5_PATTERNS,
		...A2U6_PATTERNS,
		...A2U7_PATTERNS,
		...A2U8_PATTERNS,
		...B1U1_PATTERNS,
		...B1U2_PATTERNS,
		...B1U3_PATTERNS,
		...B1U4_PATTERNS,
		...B1U5_PATTERNS,
		...B1U6_PATTERNS,
		...B1U7_PATTERNS,
		...B1U8_PATTERNS
	]
};
// src/ar.ts
var WEEKDAY_AR = [
	"الأحد",
	"الاثنين",
	"الثلاثاء",
	"الأربعاء",
	"الخميس",
	"الجمعة",
	"السبت"
];
var INITIAL = {
	الأحد: "ح",
	الاثنين: "ن",
	الثلاثاء: "ث",
	الأربعاء: "ر",
	الخميس: "خ",
	الجمعة: "ج",
	السبت: "س"
};
function weekLetter(day) {
	const name = WEEKDAY_AR[day];
	return name && INITIAL[name] || "";
}
function checkWeekLetters() {
	const want = [
		"ح",
		"ن",
		"ث",
		"ر",
		"خ",
		"ج",
		"س"
	];
	const got = [
		0,
		1,
		2,
		3,
		4,
		5,
		6
	].map(weekLetter);
	if (got.join("") !== want.join("")) return "weekday initials read " + got.join(" ") + " but must read " + want.join(" ");
	const sunday = new Date(2026, 11, 13);
	if (sunday.getDay() !== 0 || weekLetter(sunday.getDay()) !== "ح") return "Sunday does not map to ح";
	return null;
}
var problem = checkWeekLetters();
if (problem) throw new Error("FluentMe weekday initials: " + problem);
function glossPlain(s) {
	return String(s || "").replace(/\s*\([^)]*\)\s*/g, " ").split("/")[0].replace(/\s{2,}/g, " ").trim();
}
// src/meaning.ts
var EN_FAMILIES = [
	[
		"hello",
		"hi",
		"hey"
	],
	[
		"bye",
		"goodbye",
		"farewell"
	],
	["please", "kindly"],
	[
		"sorry",
		"excuse me",
		"pardon"
	],
	["thanks", "thank you"],
	["big", "large"],
	["small", "little"],
	["fast", "quick"],
	["begin", "start"],
	["end", "finish"],
	["buy", "purchase"],
	["speak", "talk"],
	[
		"look",
		"see",
		"watch"
	],
	["shop", "store"],
	["flat", "apartment"],
	["film", "movie"],
	["taxi", "cab"],
	["phone", "telephone"],
	["sick", "ill"],
	["near", "close"],
	["under", "below"],
	["almost", "nearly"],
	["choose", "pick"],
	["wrong", "mistake"],
	["too", "also"],
	["well", "fine"],
	["home", "house"],
	["road", "way"],
	["sport", "exercise"],
	["hot", "spicy"],
	["long", "tall"],
	["ice", "snow"],
	["class", "row"],
	["desk", "office"],
	["no", "not"],
	["past", "after"],
	["before", "ago"],
	["pair", "husband"],
	["all", "every"],
	["any", "which"],
	["arrange", "reschedule"],
	["reply", "answer"]
];
var AR_FAMILIES = [
	[
		"مرحبا",
		"اهلا",
		"اهلا وسهلا"
	],
	[
		"مع السلامه",
		"وداعا",
		"الى اللقاء"
	],
	["من فضلك", "لو سمحت"],
	["اسف", "معذره"],
	["شكرا", "شكرا لك"],
	["نقود", "مال"],
	["هاتف", "تليفون"],
	["بيت", "منزل"],
	["عمل", "وظيفه"],
	["طعام", "اكل"]
];
function normGloss(s) {
	let out = String(s || "").normalize("NFKD");
	out = out.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "");
	out = out.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
	out = out.replace(/[^\w\u0600-\u06FF]+/g, " ").replace(/\s+/g, " ").trim();
	return out;
}
function normEn(s) {
	return String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}
function inFamily(list, key) {
	for (const f of list) if (f.indexOf(key) >= 0) return f;
	return [];
}
/** Do these two glosses mean the same thing? */
function sameGloss(a, b) {
	const na = normGloss(a);
	const nb = normGloss(b);
	if (!na || !nb) return false;
	if (na === nb) return true;
	const fa = inFamily(AR_FAMILIES, na);
	return fa.length > 0 && fa.indexOf(nb) >= 0;
}
/** Do these two English headwords mean the same thing? */
function sameEnglish(a, b) {
	const na = normEn(a);
	const nb = normEn(b);
	if (!na || !nb) return false;
	if (na === nb) return true;
	const fa = inFamily(EN_FAMILIES, na);
	return fa.length > 0 && fa.indexOf(nb) >= 0;
}
/** Two headwords whose bank glosses mean the same thing. */
function sameWord(a, b) {
	if (!a || !b) return false;
	return sameEnglish(a.en, b.en) || sameGloss(a.ar, b.ar);
}
/** The glosses a distractor may not repeat: the key's own meaning. */
function avoidGlosses(w) {
	const out = [];
	for (const x of D.vocab || []) {
		if (!x || x.id === w.id) continue;
		if (sameWord(x, w)) out.push(x.ar);
	}
	return out;
}
// src/listening.ts
var LISTEN_QUESTIONS = {
	D1: [
		{
			q: "Where is the man at the conference from?",
			options: [
				"Italy",
				"Spain",
				"Milan",
				"the city"
			],
			answer: 0,
			why: "\"I'm from Italy. My name is Marco.\""
		},
		{
			q: "Where does the man at the conference work?",
			options: [
				"in a company in Milan",
				"in Italy",
				"in a hotel",
				"at the conference"
			],
			answer: 0,
			why: "\"I work for a company in Milan.\""
		},
		{
			q: "How does the man at the conference describe the city?",
			options: [
				"beautiful",
				"expensive",
				"small",
				"far"
			],
			answer: 0,
			why: "\"The city is beautiful.\""
		}
	],
	D2: [
		{
			q: "What do you drink?",
			options: [
				"a coffee",
				"a tea",
				"water",
				"juice"
			],
			answer: 0,
			why: "\"A coffee, please.\""
		},
		{
			q: "What size?",
			options: [
				"large",
				"small",
				"medium",
				"a piece"
			],
			answer: 0,
			why: "\"Large, please.\""
		},
		{
			q: "How much is it?",
			options: [
				"nine dollars thirty",
				"nine dollars",
				"thirty dollars",
				"ninety dollars"
			],
			answer: 0,
			why: "\"Nine dollars thirty.\""
		}
	],
	D3: [
		{
			q: "What are you looking for?",
			options: [
				"a jacket",
				"a mirror",
				"a card",
				"a size"
			],
			answer: 0,
			why: "\"I'm looking for a jacket.\""
		},
		{
			q: "What size do you wear?",
			options: [
				"medium",
				"small",
				"large",
				"black"
			],
			answer: 0,
			why: "\"Medium.\""
		},
		{
			q: "Which one do you take?",
			options: [
				"the cheaper one",
				"the black one",
				"the expensive one",
				"the medium one"
			],
			answer: 0,
			why: "\"That's a bit expensive. Have you got a cheaper one?\" then \"I'll take it.\""
		}
	],
	D4: [
		{
			q: "What are you looking for?",
			options: [
				"a bank",
				"a bus",
				"a shop",
				"a hotel"
			],
			answer: 0,
			why: "\"Is there a bank near here?\""
		},
		{
			q: "How far is it?",
			options: [
				"five minutes on foot",
				"five hours",
				"ten minutes",
				"far"
			],
			answer: 0,
			why: "\"about five minutes on foot.\""
		},
		{
			q: "What time does it close?",
			options: [
				"five",
				"six",
				"seven",
				"nine"
			],
			answer: 0,
			why: "\"it closes at five.\""
		}
	],
	D5: [
		{
			q: "What is the problem?",
			options: [
				"a headache and a sore throat",
				"a stomach ache",
				"a cold",
				"a temperature"
			],
			answer: 0,
			why: "\"I have a headache and a sore throat.\""
		},
		{
			q: "When did it start?",
			options: [
				"two days ago",
				"today",
				"a week ago",
				"yesterday"
			],
			answer: 0,
			why: "\"Two days ago.\""
		},
		{
			q: "How often is the medicine?",
			options: [
				"twice a day",
				"three times a day",
				"once a day",
				"every night"
			],
			answer: 0,
			why: "\"Take this medicine twice a day.\""
		}
	],
	D6: [
		{
			q: "What is the syrup for?",
			options: [
				"a cough",
				"a headache",
				"a temperature",
				"children"
			],
			answer: 0,
			why: "\"Do you have something for a cough?\" — \"This syrup is good.\""
		},
		{
			q: "How often?",
			options: [
				"three times a day",
				"twice a day",
				"once a day",
				"after food"
			],
			answer: 0,
			why: "\"Three times a day after food.\""
		},
		{
			q: "How much is it?",
			options: [
				"twelve dollars",
				"twenty dollars",
				"two dollars",
				"a hundred dollars"
			],
			answer: 0,
			why: "\"Twelve dollars.\""
		}
	],
	D7: [
		{
			q: "Which counter?",
			options: [
				"twelve",
				"two",
				"six",
				"ten"
			],
			answer: 0,
			why: "\"Counter twelve.\""
		},
		{
			q: "How many bags?",
			options: [
				"one",
				"two",
				"three",
				"none"
			],
			answer: 0,
			why: "\"One bag.\""
		},
		{
			q: "What time does boarding start?",
			options: [
				"ten thirty",
				"ten",
				"six",
				"twelve"
			],
			answer: 0,
			why: "\"At ten thirty, at gate six.\""
		}
	],
	D8: [
		{
			q: "Why are you here?",
			options: [
				"on holiday",
				"on business",
				"to study",
				"to work"
			],
			answer: 0,
			why: "\"I'm here on holiday for two weeks.\""
		},
		{
			q: "How long?",
			options: [
				"two weeks",
				"two days",
				"two months",
				"a week"
			],
			answer: 0,
			why: "\"for two weeks.\""
		},
		{
			q: "Where will you stay?",
			options: [
				"in a hotel",
				"with friends",
				"at home",
				"in a school"
			],
			answer: 0,
			why: "\"At a hotel in the city centre.\""
		}
	],
	D9: [
		{
			q: "How many nights?",
			options: [
				"three",
				"two",
				"four",
				"seven"
			],
			answer: 0,
			why: "\"I have a reservation for three nights.\""
		},
		{
			q: "What time is breakfast?",
			options: [
				"from seven to ten",
				"from six to nine",
				"from ten to seven",
				"no breakfast"
			],
			answer: 0,
			why: "\"Yes, from seven to ten.\""
		},
		{
			q: "Which floor?",
			options: [
				"the third",
				"the first",
				"the fourth",
				"the tenth"
			],
			answer: 0,
			why: "\"on the third floor.\""
		}
	],
	D10: [
		{
			q: "What do you want to do?",
			options: [
				"open an account",
				"close an account",
				"pay a bill",
				"buy a house"
			],
			answer: 0,
			why: "\"I'd like to open an account.\""
		},
		{
			q: "What do you need to bring?",
			options: [
				"a bill with the address",
				"a passport photo",
				"a card",
				"money"
			],
			answer: 0,
			why: "\"You need your passport and a bill with your address.\""
		},
		{
			q: "What time does the bank open?",
			options: [
				"nine",
				"ten",
				"eight",
				"seven"
			],
			answer: 0,
			why: "\"At nine.\""
		}
	],
	D11: [
		{
			q: "How many tickets?",
			options: [
				"two",
				"one",
				"three",
				"four"
			],
			answer: 0,
			why: "\"Two tickets to Alexandria, please.\""
		},
		{
			q: "Which class?",
			options: [
				"second",
				"first",
				"third",
				"no class"
			],
			answer: 0,
			why: "\"Second class, please.\""
		},
		{
			q: "What time is the next train?",
			options: [
				"two fifteen",
				"two",
				"four",
				"twelve"
			],
			answer: 0,
			why: "\"At two fifteen, from platform four.\""
		}
	],
	D12: [
		{
			q: "Where does the bus go?",
			options: [
				"the university",
				"the square",
				"the bridge",
				"the stop"
			],
			answer: 0,
			why: "\"Does this bus go to the university?\""
		},
		{
			q: "Where do you have to change?",
			options: [
				"at the square",
				"at the bridge",
				"at the university",
				"at the stop"
			],
			answer: 0,
			why: "\"you have to change at the square.\""
		},
		{
			q: "How much is the ticket?",
			options: [
				"one dollar",
				"seven dollars",
				"forty dollars",
				"ten dollars"
			],
			answer: 0,
			why: "\"One dollar. Pay the driver.\""
		}
	],
	D13: [
		{
			q: "How much are the tomatoes?",
			options: [
				"three dollars a kilo",
				"two dollars a kilo",
				"four dollars",
				"five dollars"
			],
			answer: 0,
			why: "\"Three dollars a kilo.\""
		},
		{
			q: "How many cucumbers?",
			options: [
				"half a kilo",
				"a kilo",
				"two kilos",
				"none"
			],
			answer: 0,
			why: "\"half a kilo of cucumbers.\""
		},
		{
			q: "How much in total?",
			options: [
				"four dollars",
				"three dollars",
				"two dollars",
				"twenty-five dollars"
			],
			answer: 0,
			why: "\"Four dollars.\""
		}
	],
	D14: [
		{
			q: "What is the main dish?",
			options: [
				"the grilled chicken",
				"a green salad",
				"the bread",
				"the water"
			],
			answer: 0,
			why: "\"I'd like the grilled chicken, please.\""
		},
		{
			q: "Rice or chips?",
			options: [
				"rice",
				"chips",
				"both",
				"neither"
			],
			answer: 0,
			why: "\"Rice, please.\""
		},
		{
			q: "What does the waiter bring now?",
			options: [
				"the bread",
				"the rice",
				"the water",
				"the salad"
			],
			answer: 0,
			why: "\"I'll bring the bread now.\""
		}
	],
	D15: [
		{
			q: "What is the problem?",
			options: [
				"the phone does not charge",
				"the phone is old",
				"the battery is new",
				"the phone is lost"
			],
			answer: 0,
			why: "\"My phone stopped charging yesterday.\""
		},
		{
			q: "When was it bought?",
			options: [
				"in March",
				"in May",
				"yesterday",
				"two years ago"
			],
			answer: 0,
			why: "\"I bought it here in March.\""
		},
		{
			q: "What time do you come back?",
			options: [
				"four",
				"one",
				"five",
				"ten"
			],
			answer: 0,
			why: "\"I'll come back at four.\""
		}
	],
	D16: [
		{
			q: "When did you move in?",
			options: [
				"on Saturday",
				"on Sunday",
				"yesterday",
				"today"
			],
			answer: 0,
			why: "\"I moved in on Saturday.\""
		},
		{
			q: "What is the neighbour's name?",
			options: [
				"Samir",
				"Sami",
				"Adel",
				"Marco"
			],
			answer: 0,
			why: "\"I'm Samir, from the flat next door.\""
		},
		{
			q: "What time does the bakery open?",
			options: [
				"six",
				"seven",
				"five",
				"ten"
			],
			answer: 0,
			why: "\"it opens at six.\""
		}
	],
	D17: [
		{
			q: "What is the problem?",
			options: [
				"the file does not open",
				"the computer is old",
				"the phone is lost",
				"the password is new"
			],
			answer: 0,
			why: "\"I can't open this file.\""
		},
		{
			q: "What do you ask for?",
			options: [
				"the password again",
				"a new file",
				"an hour",
				"a computer"
			],
			answer: 0,
			why: "\"Can you send it to me again?\""
		},
		{
			q: "How much time does it save?",
			options: [
				"an hour",
				"a minute",
				"a day",
				"a week"
			],
			answer: 0,
			why: "\"That saves me an hour.\""
		}
	],
	D18: [
		{
			q: "Where did you work?",
			options: [
				"in a hotel",
				"in a school",
				"in a bank",
				"in a shop"
			],
			answer: 0,
			why: "\"I worked in a hotel for three years.\""
		},
		{
			q: "How long?",
			options: [
				"three years",
				"two years",
				"three months",
				"a week"
			],
			answer: 0,
			why: "\"for three years.\""
		},
		{
			q: "What do you speak a little of?",
			options: [
				"French",
				"English",
				"Italian",
				"Arabic"
			],
			answer: 0,
			why: "\"A little French.\""
		}
	],
	D19: [
		{
			q: "How much is a month?",
			options: [
				"fifty dollars",
				"thirty dollars",
				"fifteen dollars",
				"a hundred dollars"
			],
			answer: 0,
			why: "\"Fifty dollars, and there is a student price.\""
		},
		{
			q: "How much is the student price?",
			options: [
				"thirty dollars",
				"fifty dollars",
				"thirteen dollars",
				"a hundred"
			],
			answer: 0,
			why: "\"Thirty dollars.\""
		},
		{
			q: "What time does the gym open?",
			options: [
				"six in the morning",
				"six in the evening",
				"seven",
				"ten"
			],
			answer: 0,
			why: "\"At six in the morning.\""
		}
	],
	D20: [
		{
			q: "What time is it?",
			options: [
				"ten past four",
				"four",
				"ten",
				"four thirty"
			],
			answer: 0,
			why: "\"It's ten past four.\""
		},
		{
			q: "When does the next bus come?",
			options: [
				"in about ten minutes",
				"in about four minutes",
				"in an hour",
				"now"
			],
			answer: 0,
			why: "\"In about ten minutes.\""
		},
		{
			q: "What do you ask about after the time?",
			options: [
				"the next bus",
				"the next train",
				"the platform",
				"the ticket"
			],
			answer: 0,
			why: "\"Do you know when the next bus comes?\""
		}
	],
	D21: [
		{
			q: "Which doctor?",
			options: [
				"Dr. Adel",
				"Dr. Samir",
				"Dr. Hany",
				"Dr. Marco"
			],
			answer: 0,
			why: "\"I'd like an appointment with Dr. Adel.\""
		},
		{
			q: "What time is the appointment?",
			options: [
				"three o'clock",
				"five thirty",
				"four",
				"ten"
			],
			answer: 0,
			why: "\"Three o'clock is fine.\""
		},
		{
			q: "What does the clinic ask for?",
			options: [
				"a phone number",
				"an address",
				"an ID",
				"a name"
			],
			answer: 0,
			why: "\"Your phone number, please.\""
		}
	],
	D22: [
		{
			q: "What did you lose?",
			options: [
				"a bag",
				"a passport",
				"a phone",
				"a ticket"
			],
			answer: 0,
			why: "\"I lost my bag on the train.\""
		},
		{
			q: "Where were you sitting?",
			options: [
				"in the second carriage, near the window",
				"in the first carriage",
				"near the door",
				"on the platform"
			],
			answer: 0,
			why: "\"In the second carriage, near the window.\""
		},
		{
			q: "What is inside the bag?",
			options: [
				"a passport",
				"a phone",
				"a book",
				"money"
			],
			answer: 0,
			why: "\"with my passport inside.\""
		}
	],
	D23: [
		{
			q: "When is the flat free?",
			options: [
				"from next month",
				"from today",
				"next week",
				"next year"
			],
			answer: 0,
			why: "\"it's free from next month.\""
		},
		{
			q: "How much is the rent?",
			options: [
				"five hundred a month",
				"fifty a month",
				"five thousand a month",
				"five hundred a year"
			],
			answer: 0,
			why: "\"Five hundred a month, plus the bills.\""
		},
		{
			q: "What is in the flat?",
			options: [
				"a washing machine",
				"a garden",
				"a lift",
				"a phone"
			],
			answer: 0,
			why: "\"there's a washing machine.\""
		}
	],
	D24: [
		{
			q: "Where is the parcel going?",
			options: [
				"London",
				"Spain",
				"Paris",
				"Italy"
			],
			answer: 0,
			why: "\"I want to send this parcel to London.\""
		},
		{
			q: "How long does it take?",
			options: [
				"about a week",
				"about a month",
				"two days",
				"a year"
			],
			answer: 0,
			why: "\"About a week.\""
		},
		{
			q: "How much is it?",
			options: [
				"forty dollars",
				"fourteen dollars",
				"four hundred dollars",
				"four dollars"
			],
			answer: 0,
			why: "\"Forty dollars.\""
		}
	],
	D25: [
		{
			q: "How do you want the sides?",
			options: [
				"short",
				"long",
				"not short",
				"a little"
			],
			answer: 0,
			why: "\"Short on the sides, please.\""
		},
		{
			q: "Do you want the beard trimmed?",
			options: [
				"yes, a little",
				"no",
				"yes, very short",
				"not said"
			],
			answer: 0,
			why: "\"Yes, please. Just a little.\""
		},
		{
			q: "Do you want anything for the hair?",
			options: [
				"no",
				"yes",
				"a little",
				"a lot"
			],
			answer: 0,
			why: "\"No, thank you.\""
		}
	],
	D26: [
		{
			q: "Which floor?",
			options: [
				"the second",
				"the first",
				"the third",
				"the fourth"
			],
			answer: 0,
			why: "\"To the second floor.\""
		},
		{
			q: "What is in the bag?",
			options: [
				"books",
				"clothes",
				"food",
				"a passport"
			],
			answer: 0,
			why: "\"Is it books?\" — \"Yes, all of them.\""
		},
		{
			q: "Who carries the bag?",
			options: [
				"the man who helps you",
				"you",
				"nobody",
				"the neighbour"
			],
			answer: 0,
			why: "\"I'll take it.\""
		}
	],
	D27: [
		{
			q: "What is the weather like today?",
			options: [
				"very hot",
				"cold",
				"rainy",
				"windy"
			],
			answer: 0,
			why: "\"It's very hot today.\""
		},
		{
			q: "What is the news for tomorrow?",
			options: [
				"rain",
				"sun",
				"wind",
				"snow"
			],
			answer: 0,
			why: "\"Rain tomorrow.\""
		},
		{
			q: "What is good for the plants?",
			options: [
				"the rain",
				"the heat",
				"the news",
				"the day"
			],
			answer: 0,
			why: "\"That's good for the plants.\""
		}
	],
	D28: [
		{
			q: "Which day is free?",
			options: [
				"Friday",
				"Saturday",
				"Sunday",
				"Monday"
			],
			answer: 0,
			why: "\"Are you free on Friday?\""
		},
		{
			q: "Where is the new restaurant?",
			options: [
				"near the river",
				"near the school",
				"in the city centre",
				"at the market"
			],
			answer: 0,
			why: "\"the new restaurant near the river.\""
		},
		{
			q: "What time?",
			options: [
				"seven",
				"six",
				"eight",
				"ten"
			],
			answer: 0,
			why: "\"Seven, if that's OK.\""
		}
	],
	D29: [
		{
			q: "Why are you late?",
			options: [
				"the traffic",
				"the bus",
				"the coffee",
				"the time"
			],
			answer: 0,
			why: "\"The traffic was terrible.\""
		},
		{
			q: "How long did your friend wait?",
			options: [
				"ten minutes",
				"ten hours",
				"five minutes",
				"an hour"
			],
			answer: 0,
			why: "\"Ten minutes.\""
		},
		{
			q: "What did your friend order?",
			options: [
				"a coffee",
				"a tea",
				"a cake",
				"nothing"
			],
			answer: 0,
			why: "\"I ordered a coffee.\""
		}
	],
	D30: [
		{
			q: "Which course?",
			options: [
				"the English course",
				"the French course",
				"a short test",
				"A2"
			],
			answer: 0,
			why: "\"I'd like to register for the English course.\""
		},
		{
			q: "When is the test?",
			options: [
				"on Sunday",
				"on Saturday",
				"today",
				"next month"
			],
			answer: 0,
			why: "\"You can take a short test on Sunday.\""
		},
		{
			q: "What do you have to bring?",
			options: [
				"an ID",
				"a passport",
				"a photo",
				"a book"
			],
			answer: 0,
			why: "\"Bring your ID.\""
		}
	],
	D31: [
		{
			q: "How do you know the family?",
			options: [
				"you work with the bride",
				"you are a neighbour",
				"you are a friend",
				"you are from the family"
			],
			answer: 0,
			why: "\"I work with the bride.\""
		},
		{
			q: "What should you try?",
			options: [
				"the food",
				"the photos",
				"the garden",
				"the left"
			],
			answer: 0,
			why: "\"you must try the food.\""
		},
		{
			q: "Where are the photos?",
			options: [
				"in the garden, on the left",
				"in the garden, on the right",
				"in the hall",
				"outside"
			],
			answer: 0,
			why: "\"In the garden, on the left.\""
		}
	],
	D32: [
		{
			q: "How many bags?",
			options: [
				"two",
				"one",
				"three",
				"none"
			],
			answer: 0,
			why: "\"Yes, please. Two.\""
		},
		{
			q: "How do you pay?",
			options: [
				"by card",
				"in cash",
				"by phone",
				"nothing"
			],
			answer: 0,
			why: "\"Card.\""
		},
		{
			q: "What do you ask for?",
			options: [
				"the receipt",
				"a bag",
				"the change",
				"a card"
			],
			answer: 0,
			why: "\"Can I have the receipt?\""
		}
	],
	D33: [
		{
			q: "Where are you going?",
			options: [
				"the airport",
				"the station",
				"a hotel",
				"the city centre"
			],
			answer: 0,
			why: "\"To the airport, please.\""
		},
		{
			q: "Which terminal?",
			options: [
				"two",
				"one",
				"three",
				"ten"
			],
			answer: 0,
			why: "\"Terminal two.\""
		},
		{
			q: "How long does it take?",
			options: [
				"about forty minutes",
				"about ten minutes",
				"an hour",
				"two hours"
			],
			answer: 0,
			why: "\"About forty minutes at this time.\""
		}
	],
	D34: [
		{
			q: "What is too small?",
			options: [
				"the shirt",
				"the receipt",
				"the money",
				"the room"
			],
			answer: 0,
			why: "\"I bought this shirt here yesterday, but it's too small.\""
		},
		{
			q: "What does the customer ask for?",
			options: [
				"another size",
				"the money back",
				"a receipt",
				"a bag"
			],
			answer: 0,
			why: "\"Another size, please.\""
		},
		{
			q: "What does the customer want to do at the end?",
			options: [
				"try it on",
				"pay",
				"go home",
				"ask for money"
			],
			answer: 0,
			why: "\"Can I try it on?\""
		}
	],
	D35: [
		{
			q: "How much is the bill?",
			options: [
				"a hundred dollars",
				"fifty dollars",
				"ten dollars",
				"five hundred dollars"
			],
			answer: 0,
			why: "\"It's a hundred dollars.\""
		},
		{
			q: "How many people are there?",
			options: [
				"five",
				"ten",
				"two",
				"four"
			],
			answer: 0,
			why: "\"There are five of us.\""
		},
		{
			q: "How is your part paid?",
			options: [
				"by card",
				"in cash",
				"with fifty",
				"not paid"
			],
			answer: 0,
			why: "\"I'll pay my twenty by card.\""
		}
	],
	D36: [
		{
			q: "What is missing?",
			options: [
				"keys",
				"a bag",
				"a newspaper",
				"a jacket"
			],
			answer: 0,
			why: "\"I can't find my keys.\""
		},
		{
			q: "Where are the keys?",
			options: [
				"in the jacket",
				"in the bag",
				"on the table",
				"in the office"
			],
			answer: 0,
			why: "\"Oh wait, they're in my jacket.\""
		},
		{
			q: "Where did the other person say to look?",
			options: [
				"on the table",
				"in the bag",
				"in the jacket",
				"in the office"
			],
			answer: 0,
			why: "\"Maybe they're on the table, under the newspaper.\""
		}
	],
	D37: [
		{
			q: "What does the other person always check?",
			options: [
				"the stove",
				"the door",
				"the window",
				"the lights"
			],
			answer: 0,
			why: "\"I always check the stove.\""
		},
		{
			q: "What was closed?",
			options: [
				"the window",
				"the door",
				"the stove",
				"the bag"
			],
			answer: 0,
			why: "\"Did you close the window?\" — \"Yes.\""
		},
		{
			q: "What will the other person do now?",
			options: [
				"lock the door",
				"turn off the lights",
				"open the window",
				"check the stove"
			],
			answer: 0,
			why: "\"I'll lock it now.\""
		}
	],
	D38: [
		{
			q: "Which job is done every day?",
			options: [
				"clean the kitchen",
				"clean the bathroom",
				"take out the rubbish",
				"lock the door"
			],
			answer: 0,
			why: "\"I clean the kitchen every day.\""
		},
		{
			q: "What will the landlord clean?",
			options: [
				"the bathroom",
				"the kitchen",
				"the rubbish",
				"the window"
			],
			answer: 0,
			why: "\"I can clean the bathroom on Friday.\""
		},
		{
			q: "When will the landlord take out the rubbish?",
			options: [
				"every night",
				"on Friday",
				"every day",
				"in the morning"
			],
			answer: 0,
			why: "\"I'll take it out every night.\""
		}
	],
	D39: [
		{
			q: "What is wrong?",
			options: [
				"a headache",
				"a cough",
				"a temperature",
				"a sore throat"
			],
			answer: 0,
			why: "\"I have a headache and I'm very tired.\""
		},
		{
			q: "What is needed most?",
			options: [
				"sleep",
				"tea",
				"food",
				"water"
			],
			answer: 0,
			why: "\"I just need to sleep.\""
		},
		{
			q: "What will the other person do?",
			options: [
				"be quiet",
				"make tea",
				"go out",
				"call a doctor"
			],
			answer: 0,
			why: "\"I'll be quiet.\""
		}
	],
	D40: [
		{
			q: "Why do you say sorry?",
			options: [
				"nothing was heard",
				"the train is late",
				"the time is wrong",
				"the platform is closed"
			],
			answer: 0,
			why: "\"I didn't catch that.\""
		},
		{
			q: "When does the train leave?",
			options: [
				"at eight",
				"at ten",
				"at three",
				"at nine"
			],
			answer: 0,
			why: "\"the train leaves at eight.\""
		},
		{
			q: "Which platform?",
			options: [
				"three",
				"eight",
				"ten",
				"two"
			],
			answer: 0,
			why: "\"Platform three.\""
		}
	],
	D41: [
		{
			q: "What is borrowed?",
			options: [
				"a charger",
				"a phone",
				"a bag",
				"a cable"
			],
			answer: 0,
			why: "\"Do you have a phone charger I can borrow?\""
		},
		{
			q: "Where is it?",
			options: [
				"in the bag",
				"on the table",
				"in the car",
				"at home"
			],
			answer: 0,
			why: "\"I have one in my bag.\""
		},
		{
			q: "When is it given back?",
			options: [
				"in an hour",
				"tomorrow",
				"in a minute",
				"tonight"
			],
			answer: 0,
			why: "\"I'll give it back in an hour.\""
		}
	],
	D42: [
		{
			q: "Which one is cheaper?",
			options: [
				"the black one",
				"the brown one",
				"both",
				"neither"
			],
			answer: 0,
			why: "\"The black one is cheaper.\""
		},
		{
			q: "What is the brown one made of?",
			options: [
				"leather",
				"plastic",
				"cotton",
				"wood"
			],
			answer: 0,
			why: "\"it's made of leather.\""
		},
		{
			q: "Which one does the shop assistant say is better?",
			options: [
				"the brown one",
				"the black one",
				"the cheaper one",
				"neither"
			],
			answer: 0,
			why: "\"I'd take the brown one.\""
		}
	],
	D43: [
		{
			q: "What does the visitor have?",
			options: [
				"a parcel",
				"a letter",
				"a bag",
				"a ticket"
			],
			answer: 0,
			why: "\"I have a parcel for him.\""
		},
		{
			q: "What does the visitor ask for?",
			options: [
				"a signature",
				"money",
				"a bag",
				"a parcel"
			],
			answer: 0,
			why: "\"Can you sign here?\""
		},
		{
			q: "Does anyone have to pay?",
			options: [
				"no",
				"yes",
				"fifty dollars",
				"at the door"
			],
			answer: 0,
			why: "\"No, it's paid.\""
		}
	],
	D44: [
		{
			q: "Where did the other man go yesterday?",
			options: [
				"to the market with his sister",
				"to the cafe alone",
				"to work",
				"to his sister's house"
			],
			answer: 0,
			why: "\"I went to the market with my sister.\""
		},
		{
			q: "What news did the sister tell him?",
			options: [
				"she has a new job",
				"she is moving house",
				"she was ill",
				"she is getting married"
			],
			answer: 0,
			why: "\"She told me a lot. She has a new job.\""
		},
		{
			q: "Did the speaker write back to her?",
			options: [
				"No, he didn't.",
				"Yes, he did.",
				"Yes, he wrote last week.",
				"He didn't know about it."
			],
			answer: 0,
			why: "\"No, I didn't. I didn't have time.\""
		}
	],
	D45: [
		{
			q: "What day is it for the new colleague?",
			options: [
				"his first day",
				"his last day",
				"a holiday",
				"an interview"
			],
			answer: 0,
			why: "\"It is my first day.\""
		},
		{
			q: "Where is the manager?",
			options: [
				"in a meeting",
				"at reception",
				"on the first floor",
				"in the office"
			],
			answer: 0,
			why: "\"He is in a meeting until eleven.\""
		},
		{
			q: "What does the new colleague ask Omar to do later?",
			options: [
				"introduce him to the team",
				"call the manager",
				"send an email",
				"show him the form"
			],
			answer: 0,
			why: "\"Could you introduce me to the team later?\""
		},
		{
			q: "Where is reception?",
			options: [
				"on the first floor",
				"behind the entrance",
				"on the third floor",
				"next to the office"
			],
			answer: 0,
			why: "\"The entrance is behind you, and reception is on the first floor.\""
		},
		{
			q: "Why does he ask Omar to speak slowly?",
			options: [
				"he wants to understand everything",
				"he is late",
				"the office is loud",
				"he cannot hear the manager"
			],
			answer: 0,
			why: "\"I want to understand everything.\""
		}
	],
	D46: [
		{
			q: "Who is the manager in a meeting with?",
			options: [
				"the boss",
				"the customer",
				"the visitor",
				"the staff"
			],
			answer: 0,
			why: "\"The manager is in a meeting with the boss.\""
		},
		{
			q: "What does Omar ask him to do on the form?",
			options: [
				"sign it",
				"read it to the team",
				"send it by email",
				"photocopy it"
			],
			answer: 0,
			why: "\"Please sign here and write your signature there.\""
		},
		{
			q: "What does Omar lend him?",
			options: [
				"a folder",
				"a pen",
				"a form",
				"a badge"
			],
			answer: 0,
			why: "\"I can lend you a folder for the document.\""
		},
		{
			q: "Who is waiting for an answer?",
			options: [
				"the visitor from yesterday",
				"the manager",
				"the boss",
				"the staff at reception"
			],
			answer: 0,
			why: "\"The visitor from yesterday is waiting for an answer too.\""
		},
		{
			q: "Where did he not notice the sign?",
			options: [
				"at the entrance",
				"at reception",
				"in the office",
				"next to the printer"
			],
			answer: 0,
			why: "\"I did not notice the sign at the entrance.\""
		}
	],
	D47: [
		{
			q: "What time is the meeting?",
			options: [
				"ten",
				"eleven",
				"eight",
				"nine"
			],
			answer: 0,
			why: "\"I am free until the meeting at ten.\""
		},
		{
			q: "What does Omar want him to send before the meeting?",
			options: [
				"the email to the customer",
				"the form",
				"the photocopy",
				"the document"
			],
			answer: 0,
			why: "\"Could you send the email to the customer before the meeting?\""
		},
		{
			q: "Who wants the form today?",
			options: [
				"the boss",
				"the visitor",
				"the customer",
				"reception"
			],
			answer: 0,
			why: "\"The boss wants it today.\""
		},
		{
			q: "What does he ask to borrow?",
			options: [
				"a pen",
				"a folder",
				"a form",
				"a photocopy"
			],
			answer: 0,
			why: "\"Could I borrow your pen?\""
		},
		{
			q: "What is quiet today?",
			options: [
				"the printer",
				"the office",
				"the corridor",
				"the street"
			],
			answer: 0,
			why: "\"The printer is quiet today, so it is a good time.\""
		}
	],
	D48: [
		{
			q: "What size do you want the shirt in?",
			options: [
				"a medium",
				"a large",
				"a small",
				"a long"
			],
			answer: 0,
			why: "\"Do you have this shirt in a medium?\""
		},
		{
			q: "What does the label say?",
			options: [
				"large",
				"medium",
				"small",
				"cotton"
			],
			answer: 0,
			why: "\"This one is a large.\""
		},
		{
			q: "Why do you want a larger one?",
			options: [
				"it is too tight",
				"it is too long",
				"it is too expensive",
				"it is too dark"
			],
			answer: 0,
			why: "\"It's too tight.\""
		},
		{
			q: "Where is the fitting room?",
			options: [
				"next to the mirror",
				"near the door",
				"behind the belts",
				"on the top shelf"
			],
			answer: 0,
			why: "\"The fitting room is next to the mirror.\""
		},
		{
			q: "How does the large fit?",
			options: [
				"a little loose",
				"too tight",
				"very short",
				"very long"
			],
			answer: 0,
			why: "\"It's a little loose.\""
		}
	],
	D49: [
		{
			q: "Where are the boots and the belts?",
			options: [
				"on the shelf behind you",
				"near the door",
				"in the fitting room",
				"at the counter"
			],
			answer: 0,
			why: "\"The boots and the belts are on the shelf behind you\""
		},
		{
			q: "Is the shirt cotton or wool?",
			options: [
				"cotton",
				"wool",
				"leather",
				"silk"
			],
			answer: 0,
			why: "\"That one is cotton.\""
		},
		{
			q: "What is there on the second one?",
			options: [
				"a discount",
				"a warranty",
				"a receipt",
				"a queue"
			],
			answer: 0,
			why: "\"There is a discount on the second one.\""
		},
		{
			q: "How can you pay?",
			options: [
				"by card or in cash",
				"only by card",
				"only in cash",
				"with a phone"
			],
			answer: 0,
			why: "\"Card or cash, both are fine.\""
		},
		{
			q: "What does the assistant say about the service?",
			options: [
				"it is slow",
				"it is fast",
				"it is free",
				"it is new"
			],
			answer: 0,
			why: "\"The service here is slow\""
		}
	],
	D50: [
		{
			q: "What do you want to return?",
			options: [
				"a jacket",
				"a shirt",
				"a coat",
				"a belt"
			],
			answer: 0,
			why: "\"I'd like to return this jacket.\""
		},
		{
			q: "What do you have with you?",
			options: [
				"the receipt",
				"the warranty",
				"the label",
				"the basket"
			],
			answer: 0,
			why: "\"Do you have the receipt?\""
		},
		{
			q: "What do you want instead of a refund?",
			options: [
				"an exchange",
				"your money back",
				"a discount",
				"a new receipt"
			],
			answer: 0,
			why: "\"Can I exchange it for a larger one?\""
		},
		{
			q: "What are the wool ones like?",
			options: [
				"better quality",
				"cheaper",
				"smaller",
				"on offer"
			],
			answer: 0,
			why: "\"they are better quality\""
		},
		{
			q: "Why can't you choose?",
			options: [
				"there are two brands",
				"there are no sizes",
				"the store is closed",
				"the queue is long"
			],
			answer: 0,
			why: "\"I can't choose between the two brands.\""
		}
	],
	D51: [
		{
			q: "What time is the appointment?",
			options: [
				"ten",
				"nine",
				"eleven",
				"twelve"
			],
			answer: 0,
			why: "\"Yes, at ten.\""
		},
		{
			q: "Where should you wait?",
			options: [
				"in reception",
				"in the doctor's room",
				"in the pharmacy",
				"outside"
			],
			answer: 0,
			why: "\"Please wait in reception.\""
		},
		{
			q: "What hurts first?",
			options: [
				"the head and the throat",
				"the back and the stomach",
				"the chest",
				"the leg"
			],
			answer: 0,
			why: "\"I have a headache and a sore throat.\""
		},
		{
			q: "What does the receptionist ask you to fill in?",
			options: [
				"a form",
				"a prescription",
				"a receipt",
				"a list"
			],
			answer: 0,
			why: "\"Please fill in this form.\""
		},
		{
			q: "What does the doctor ask you to do?",
			options: [
				"lie down and breathe slowly",
				"stand up and walk",
				"drink water",
				"come back tomorrow"
			],
			answer: 0,
			why: "\"Please lie down and breathe slowly.\""
		}
	],
	D52: [
		{
			q: "What does the nurse need?",
			options: [
				"the form and the insurance",
				"the prescription",
				"the money",
				"the medicine"
			],
			answer: 0,
			why: "\"The nurse needs your form and your insurance\""
		},
		{
			q: "What is high?",
			options: [
				"the temperature",
				"the blood pressure",
				"the dose",
				"the price"
			],
			answer: 0,
			why: "\"Your temperature is high\""
		},
		{
			q: "What is fine?",
			options: [
				"the blood pressure",
				"the temperature",
				"the cough",
				"the back"
			],
			answer: 0,
			why: "\"your blood pressure is fine\""
		},
		{
			q: "How often should you take a tablet?",
			options: [
				"twice a day",
				"once a week",
				"three times a day",
				"every hour"
			],
			answer: 0,
			why: "\"Take one tablet twice a day\""
		},
		{
			q: "Where is the pharmacy?",
			options: [
				"next to the clinic",
				"in the clinic",
				"near the market",
				"in the mall"
			],
			answer: 0,
			why: "\"Next to the clinic.\""
		}
	],
	D53: [
		{
			q: "How do you feel today?",
			options: [
				"much better",
				"ill",
				"the same",
				"tired"
			],
			answer: 0,
			why: "\"Much better, thank you.\""
		},
		{
			q: "Where did the tablets come from?",
			options: [
				"the pharmacy",
				"the hospital",
				"a friend",
				"the nurse"
			],
			answer: 0,
			why: "\"I got them from the pharmacy\""
		},
		{
			q: "What is normal now?",
			options: [
				"the temperature and the blood pressure",
				"the cough",
				"the pain",
				"the dose"
			],
			answer: 0,
			why: "\"My temperature is normal too.\""
		},
		{
			q: "How long should you keep resting?",
			options: [
				"one more week",
				"two days",
				"a month",
				"no more"
			],
			answer: 0,
			why: "\"Keep the rest for one more week\""
		},
		{
			q: "When should you come back to the clinic?",
			options: [
				"only if it gets worse",
				"every week",
				"tomorrow",
				"in a month"
			],
			answer: 0,
			why: "\"Come back to the clinic only if it gets worse.\""
		}
	],
	D54: [
		{
			q: "What does the receptionist ask for?",
			options: [
				"the passport",
				"the key",
				"the money",
				"the form"
			],
			answer: 0,
			why: "\"Here is my passport.\""
		},
		{
			q: "Which room does the guest want?",
			options: [
				"a double",
				"a single",
				"two singles",
				"a family room"
			],
			answer: 0,
			why: "\"A double, please.\""
		},
		{
			q: "Is a room free tonight?",
			options: [
				"yes, one room",
				"no, the hotel is full",
				"only tomorrow",
				"only next week"
			],
			answer: 0,
			why: "\"Yes, one room is free.\""
		},
		{
			q: "Where is the lift?",
			options: [
				"behind him, next to the stairs",
				"in front of the desk",
				"in the room",
				"outside the hotel"
			],
			answer: 0,
			why: "\"Behind you, next to the stairs.\""
		},
		{
			q: "What is in the room?",
			options: [
				"towels, soap, a pillow, a blanket and a sheet",
				"only towels",
				"nothing",
				"a television"
			],
			answer: 0,
			why: "\"Are there towels and soap in the room?\""
		}
	],
	D55: [
		{
			q: "How many nights is the booking for?",
			options: [
				"two",
				"one",
				"three",
				"four"
			],
			answer: 0,
			why: "\"Yes, for two nights.\""
		},
		{
			q: "Where is the guest's luggage?",
			options: [
				"in the car",
				"in the room",
				"at the desk",
				"in the garage"
			],
			answer: 0,
			why: "\"is your luggage in the car?\""
		},
		{
			q: "What is the view from the room?",
			options: [
				"the garden",
				"the street",
				"the sea",
				"the garage"
			],
			answer: 0,
			why: "\"a small balcony with a view of the garden\""
		},
		{
			q: "Where is the password?",
			options: [
				"on the card",
				"on the door",
				"at the desk",
				"in the room"
			],
			answer: 0,
			why: "\"the password is on the card\""
		},
		{
			q: "Who is at the hotel until six?",
			options: [
				"the manager",
				"the receptionist",
				"the guest",
				"the driver"
			],
			answer: 0,
			why: "\"The manager is here until six.\""
		}
	],
	D56: [
		{
			q: "What is the complaint about?",
			options: [
				"a noisy room and a broken heater",
				"a cold breakfast",
				"a late key",
				"a lost suitcase"
			],
			answer: 0,
			why: "\"It is noisy at night, and the heater is broken.\""
		},
		{
			q: "What else does not work?",
			options: [
				"the lamp and the remote",
				"the lift",
				"the shower",
				"the door"
			],
			answer: 0,
			why: "\"The lamp and the remote do not work either.\""
		},
		{
			q: "What does the new room have?",
			options: [
				"a balcony and a view of the garden",
				"a garage",
				"a big television",
				"two beds"
			],
			answer: 0,
			why: "\"It has a balcony and a view of the garden.\""
		},
		{
			q: "What is included?",
			options: [
				"the wifi",
				"the laundry",
				"the garage",
				"the iron"
			],
			answer: 0,
			why: "\"Yes, it is included.\""
		},
		{
			q: "When must the guest cancel to avoid a charge?",
			options: [
				"before noon",
				"before ten",
				"after noon",
				"at checkout"
			],
			answer: 0,
			why: "\"tell me before noon, and there is no charge.\""
		}
	],
	D57: [
		{
			q: "What does the customer ask for first?",
			options: [
				"a table for two",
				"the bill",
				"a coffee",
				"the menu"
			],
			answer: 0,
			why: "\"A table for two?\" — \"Yes, please.\""
		},
		{
			q: "What water does the customer want?",
			options: [
				"still water in a bottle",
				"sparkling water in a glass",
				"two glasses of sparkling water",
				"no water"
			],
			answer: 0,
			why: "\"Still water, please. A bottle, not a glass.\""
		},
		{
			q: "What is the soup today?",
			options: [
				"tomato soup",
				"chicken soup",
				"pasta soup",
				"no soup"
			],
			answer: 0,
			why: "\"Tomato soup, in a bowl.\""
		},
		{
			q: "How does the customer want the meat?",
			options: [
				"rare",
				"well done",
				"fried",
				"cold"
			],
			answer: 0,
			why: "\"the meat, rare, as a main.\""
		},
		{
			q: "Why does the friend want the pasta?",
			options: [
				"she is vegetarian",
				"she is hungry",
				"she does not like soup",
				"she is in a hurry"
			],
			answer: 0,
			why: "\"My friend is vegetarian, so she wants the pasta.\""
		}
	],
	D58: [
		{
			q: "What does the customer ask before ordering?",
			options: [
				"what the waiter recommends",
				"the bill",
				"the tip",
				"the exit"
			],
			answer: 0,
			why: "\"What do you recommend tonight?\""
		},
		{
			q: "What is in the sauce?",
			options: [
				"no nuts",
				"nuts and onion",
				"pepper and nuts",
				"lemon"
			],
			answer: 0,
			why: "\"No, the sauce has no nuts.\""
		},
		{
			q: "What is the customer allergic to?",
			options: [
				"nuts",
				"onion",
				"pepper",
				"lemon"
			],
			answer: 0,
			why: "\"I am allergic to nuts.\""
		},
		{
			q: "Which side dish does the customer choose?",
			options: [
				"potato",
				"rice",
				"salad",
				"pasta"
			],
			answer: 0,
			why: "\"Potato, please, and the salad with no onion.\""
		},
		{
			q: "What does the customer want to reserve?",
			options: [
				"a table for Friday",
				"a room for two nights",
				"a seat outside",
				"a taxi"
			],
			answer: 0,
			why: "\"could we reserve a table for Friday?\""
		}
	],
	D59: [
		{
			q: "What is the special today?",
			options: [
				"a lemon cake",
				"tomato soup",
				"fresh bread",
				"a snack"
			],
			answer: 0,
			why: "\"The special today is a lemon cake.\""
		},
		{
			q: "Why does the customer ask about meat and nuts?",
			options: [
				"he is vegetarian and allergic to nuts",
				"he does not like cake",
				"he wants a big portion",
				"he is in a hurry"
			],
			answer: 0,
			why: "\"I am vegetarian and allergic to nuts.\""
		},
		{
			q: "What does the customer ask for with the cake?",
			options: [
				"a fork, a knife and a spoon",
				"a bottle of water",
				"two plates",
				"a takeaway box only"
			],
			answer: 0,
			why: "\"can I have a fork, a knife, and a spoon?\""
		},
		{
			q: "What does the customer ask about the coffee?",
			options: [
				"a refill later",
				"a second cup now",
				"sugar",
				"milk"
			],
			answer: 0,
			why: "\"Can I have a refill of the coffee later?\""
		},
		{
			q: "How much is the bill?",
			options: [
				"twelve dollars",
				"twenty dollars",
				"ten dollars",
				"eighteen dollars"
			],
			answer: 0,
			why: "\"Twelve dollars, and the tip is in the bill.\""
		}
	],
	D60: [
		{
			q: "What is the man looking for?",
			options: [
				"the metro station",
				"the bus stop",
				"a taxi",
				"the park"
			],
			answer: 0,
			why: "\"Could you tell me the way to the metro station?\""
		},
		{
			q: "Where does he turn left?",
			options: [
				"at the traffic lights",
				"at the bridge",
				"at the park",
				"at the square"
			],
			answer: 0,
			why: "\"then turn left at the traffic lights.\""
		},
		{
			q: "How far is the station?",
			options: [
				"three blocks",
				"three kilometres",
				"ten blocks",
				"one minute"
			],
			answer: 0,
			why: "\"Three blocks, about five hundred metres.\""
		},
		{
			q: "Where is the entrance?",
			options: [
				"on the right, after the junction",
				"on the left, before the bridge",
				"opposite the park",
				"next to the tunnel"
			],
			answer: 0,
			why: "\"the entrance is on your right, after the junction.\""
		},
		{
			q: "Why does he decide to walk?",
			options: [
				"the pavement is good",
				"the bus is late",
				"he has no money",
				"the station is closed"
			],
			answer: 0,
			why: "\"The pavement is good, so I will walk.\""
		}
	],
	D61: [
		{
			q: "Where is the station?",
			options: [
				"opposite the square, next to a park",
				"behind the bridge",
				"in the square",
				"next to the motorway"
			],
			answer: 0,
			why: "\"the station is opposite the square, next to a park.\""
		},
		{
			q: "Where should he cross?",
			options: [
				"at the crossing by the corner",
				"in the middle of the lane",
				"at the roundabout",
				"under the bridge"
			],
			answer: 0,
			why: "\"Cross there, not in the middle of the lane.\""
		},
		{
			q: "What is the bus route number?",
			options: [
				"twelve",
				"twenty",
				"two",
				"four"
			],
			answer: 0,
			why: "\"The route number is twelve.\""
		},
		{
			q: "How much is the fare?",
			options: [
				"ten dollars",
				"twelve dollars",
				"twenty dollars",
				"five dollars"
			],
			answer: 0,
			why: "\"The fare is ten dollars.\""
		},
		{
			q: "Where is the metro platform?",
			options: [
				"on the ground floor, on the left",
				"outside the station",
				"on the bridge",
				"at the roundabout"
			],
			answer: 0,
			why: "\"On the ground floor, on the left.\""
		}
	],
	D62: [
		{
			q: "When does the ferry leave?",
			options: [
				"at nine",
				"at eight",
				"at six",
				"at ten"
			],
			answer: 0,
			why: "\"The ferry to the island leaves at nine.\""
		},
		{
			q: "How much does the bicycle cost?",
			options: [
				"five dollars more",
				"twenty dollars",
				"ten dollars",
				"nothing"
			],
			answer: 0,
			why: "\"Twenty dollars for one person, and a bicycle is five more.\""
		},
		{
			q: "Where is the bicycle shop?",
			options: [
				"next to the petrol station",
				"in the port",
				"at the exit",
				"north of the motorway"
			],
			answer: 0,
			why: "\"Yes, next to the petrol station, north of the port.\""
		},
		{
			q: "How long is the trip to the island?",
			options: [
				"forty minutes",
				"ten minutes",
				"one hour",
				"two hours"
			],
			answer: 0,
			why: "\"the trip takes forty minutes.\""
		},
		{
			q: "What is at the exit?",
			options: [
				"the timetable",
				"the ferry",
				"the bicycle shop",
				"the guide"
			],
			answer: 0,
			why: "\"The timetable is at the exit.\""
		}
	],
	D63: [
		{
			q: "What was the man doing when the phone rang?",
			options: [
				"cooking at home",
				"driving to work",
				"sleeping",
				"watching television"
			],
			answer: 0,
			why: "\"I was alone at home and cooking when the phone rang.\""
		},
		{
			q: "Who called him?",
			options: [
				"his neighbour",
				"his brother",
				"a repair man",
				"his daughter"
			],
			answer: 0,
			why: "\"My neighbour. She was shouting.\""
		},
		{
			q: "What was the problem?",
			options: [
				"a leak under the tap",
				"a broken window",
				"no electricity",
				"a lost key"
			],
			answer: 0,
			why: "\"There was a leak under her tap.\""
		},
		{
			q: "What did he switch off?",
			options: [
				"the electricity",
				"the water",
				"the radio",
				"the heater"
			],
			answer: 0,
			why: "\"I switched off the electricity.\""
		},
		{
			q: "When did the repair man come?",
			options: [
				"at midnight",
				"at eight",
				"in the morning",
				"at noon"
			],
			answer: 0,
			why: "\"he came at midnight.\""
		}
	],
	D64: [
		{
			q: "Where was the water coming from?",
			options: [
				"the ceiling of his kitchen",
				"the front door",
				"the bathroom window",
				"the street"
			],
			answer: 0,
			why: "\"water was coming through the ceiling into my kitchen.\""
		},
		{
			q: "Why did he switch the electricity off?",
			options: [
				"water and power together are dangerous",
				"the bill was high",
				"the repair man asked him",
				"his daughter was afraid"
			],
			answer: 0,
			why: "\"because water and power together are dangerous\""
		},
		{
			q: "How late was the repair man?",
			options: [
				"almost an hour",
				"ten minutes",
				"two hours",
				"three hours"
			],
			answer: 0,
			why: "\"He was almost an hour late.\""
		},
		{
			q: "Who was crying?",
			options: [
				"his daughter",
				"his neighbour",
				"the repair man",
				"his son"
			],
			answer: 0,
			why: "\"My daughter was crying about the water.\""
		},
		{
			q: "How did he get to work this morning?",
			options: [
				"he walked",
				"he took the bus",
				"he took the metro",
				"he drove"
			],
			answer: 0,
			why: "\"I walked alone to work this morning instead of taking the bus, because I did not catch it.\""
		}
	],
	D65: [
		{
			q: "How late was the neighbour awake?",
			options: [
				"until two",
				"until midnight",
				"until four",
				"until six"
			],
			answer: 0,
			why: "\"I was awake until two.\""
		},
		{
			q: "When was the electricity cut?",
			options: [
				"at eight",
				"at ten",
				"at midnight",
				"at two"
			],
			answer: 0,
			why: "\"the electricity was cut at eight.\""
		},
		{
			q: "What was the neighbour looking for?",
			options: [
				"a torch",
				"a candle",
				"a key",
				"her phone"
			],
			answer: 0,
			why: "\"I was looking for a torch when the doorbell rang.\""
		},
		{
			q: "How long did the repair man work?",
			options: [
				"a whole hour",
				"ten minutes",
				"two hours",
				"all night"
			],
			answer: 0,
			why: "\"He worked for a whole hour.\""
		},
		{
			q: "Why did the neighbour walk this morning?",
			options: [
				"she did not catch the bus",
				"the bus was full",
				"she wanted to walk",
				"the metro was closed"
			],
			answer: 0,
			why: "\"I did not catch the bus this morning, so I walked instead.\""
		}
	],
	D66: [
		{
			q: "What does the man want to arrange?",
			options: [
				"an appointment with the dentist",
				"a haircut",
				"an interview",
				"a flight"
			],
			answer: 0,
			why: "\"I would like to arrange an appointment with the dentist.\""
		},
		{
			q: "Why can he not come on Tuesday?",
			options: [
				"Tuesday is a weekday and he is at work",
				"he is away on holiday",
				"the dentist is closed",
				"he has an interview"
			],
			answer: 0,
			why: "\"Tuesday is a weekday, so I am at work.\""
		},
		{
			q: "What time is the appointment?",
			options: [
				"six",
				"five",
				"noon",
				"nine"
			],
			answer: 0,
			why: "\"Yes, at six sharp.\""
		},
		{
			q: "How much does it cost?",
			options: [
				"fifty dollars",
				"fifteen dollars",
				"twelve dollars",
				"five dollars"
			],
			answer: 0,
			why: "\"Fifty dollars.\""
		},
		{
			q: "How will he pay?",
			options: [
				"at the desk on the day",
				"in advance",
				"by voicemail",
				"he will not pay"
			],
			answer: 0,
			why: "\"No, I will pay at the desk.\""
		}
	],
	D67: [
		{
			q: "Which day is free at the dentist?",
			options: [
				"Thursday at noon",
				"Tuesday morning",
				"Monday at nine",
				"Friday afternoon"
			],
			answer: 0,
			why: "\"Tuesday is full, but Thursday at noon is free.\""
		},
		{
			q: "What will the assistant send him?",
			options: [
				"a voicemail reminder",
				"a new calendar",
				"a ticket",
				"a message to his aunt"
			],
			answer: 0,
			why: "\"I will leave a voicemail to remind you\""
		},
		{
			q: "Which of the two will he attend?",
			options: [
				"the wedding",
				"the concert",
				"both of them",
				"neither of them"
			],
			answer: 0,
			why: "\"I will accept the invitation and refuse the concert ticket\""
		},
		{
			q: "What happens to the haircut?",
			options: [
				"it moves to Friday",
				"it is cancelled",
				"it stays on Tuesday",
				"it moves to Sunday"
			],
			answer: 0,
			why: "\"Do you want me to postpone the haircut to the Friday?\""
		},
		{
			q: "When is the interview?",
			options: [
				"nine sharp on Monday",
				"noon on Thursday",
				"six on Tuesday",
				"four on Sunday"
			],
			answer: 0,
			why: "\"The interview is at nine sharp on Monday\""
		}
	],
	D68: [
		{
			q: "When is the dentist appointment?",
			options: [
				"Thursday at noon",
				"Friday at six",
				"Monday at nine",
				"Saturday at five"
			],
			answer: 0,
			why: "\"Yes, on Thursday at noon\""
		},
		{
			q: "Who will host the wedding?",
			options: [
				"his aunt",
				"his sister",
				"Omar",
				"the clinic"
			],
			answer: 0,
			why: "\"My aunt will host it\""
		},
		{
			q: "What time does the ceremony start?",
			options: [
				"five sharp",
				"six sharp",
				"nine sharp",
				"noon"
			],
			answer: 0,
			why: "\"the ceremony starts at five sharp.\""
		},
		{
			q: "Why did he refuse the concert ticket?",
			options: [
				"it clashes with the wedding",
				"it is too expensive",
				"he is abroad",
				"the venue is far"
			],
			answer: 0,
			why: "\"I decided to refuse the ticket, because it clashes with the wedding.\""
		},
		{
			q: "Who will get the ticket instead?",
			options: [
				"Omar",
				"his aunt",
				"his sister",
				"the dentist"
			],
			answer: 0,
			why: "\"I will leave a voicemail and offer the ticket to Omar.\""
		}
	],
	D69: [
		{
			q: "Which test has the second speaker passed?",
			options: [
				"the second test",
				"the first test",
				"both tests",
				"no test yet"
			],
			answer: 0,
			why: "\"I have succeeded in the second test.\""
		},
		{
			q: "What has the first speaker decided to do?",
			options: [
				"take the test again",
				"leave the course",
				"ask for another teacher",
				"stop training"
			],
			answer: 0,
			why: "\"I have made a decision. I will take it again.\""
		},
		{
			q: "How long has the first speaker known the teacher?",
			options: [
				"for ages",
				"since Monday",
				"for two weeks",
				"since the morning"
			],
			answer: 0,
			why: "\"I have known the teacher for ages.\""
		},
		{
			q: "Who has just arrived?",
			options: [
				"the others from the competition",
				"the teacher",
				"the first speaker's family",
				"nobody"
			],
			answer: 0,
			why: "\"Have you met the others from the competition? They have just arrived.\""
		}
	],
	D70: [
		{
			q: "How long has the shopkeeper worked there?",
			options: [
				"since 2019",
				"for twelve years",
				"since Monday",
				"for two years"
			],
			answer: 0,
			why: "\"I have worked here since 2019.\""
		},
		{
			q: "How many shops has the shopkeeper opened?",
			options: [
				"two",
				"one",
				"three",
				"twelve"
			],
			answer: 0,
			why: "\"I have opened two small shops.\""
		},
		{
			q: "What has the shopkeeper not been satisfied with?",
			options: [
				"the design",
				"the money",
				"the street",
				"the second test"
			],
			answer: 0,
			why: "\"I have not been satisfied with the design.\""
		},
		{
			q: "What has the shopkeeper discovered about himself?",
			options: [
				"he works better with people",
				"he works better alone",
				"he needs more money",
				"he should close the shops"
			],
			answer: 0,
			why: "\"I have discovered that I work better with people.\""
		}
	],
	D71: [
		{
			q: "What has the second speaker won?",
			options: [
				"a prize",
				"a shop",
				"a course",
				"a test"
			],
			answer: 0,
			why: "\"I have never won a prize, so this is the first time.\""
		},
		{
			q: "When did the second speaker call the family?",
			options: [
				"immediately",
				"in the morning",
				"next year",
				"after lunch"
			],
			answer: 0,
			why: "\"I have called them immediately.\""
		},
		{
			q: "What has the second speaker decided?",
			options: [
				"to try the competition again next year",
				"to stop training",
				"to move to the south",
				"to sell the shop"
			],
			answer: 0,
			why: "\"I have decided to try again next year.\""
		},
		{
			q: "Why has the second speaker not celebrated yet?",
			options: [
				"there has been no time",
				"the family is away",
				"the prize is small",
				"the friend is busy"
			],
			answer: 0,
			why: "\"Have you had time to celebrate?\" \"Not yet.\""
		}
	],
	D72: [
		{
			q: "What did the second speaker do every morning?",
			options: [
				"walked to the bakery",
				"drove to work",
				"ran in the park",
				"took the bus"
			],
			answer: 0,
			why: "\"I had a habit of walking to the bakery daily.\""
		},
		{
			q: "What was on the corner?",
			options: [
				"a bakery",
				"a factory",
				"a school",
				"a shop"
			],
			answer: 0,
			why: "\"There used to be a bakery on this corner.\""
		},
		{
			q: "Who did the second speaker visit every Friday?",
			options: [
				"his grandmother",
				"his brother",
				"his teacher",
				"his manager"
			],
			answer: 0,
			why: "\"We used to visit my grandmother every Friday.\""
		},
		{
			q: "How often do they meet the old neighbours now?",
			options: [
				"monthly",
				"weekly",
				"every day",
				"once a year"
			],
			answer: 0,
			why: "\"We have a regular meeting with the old neighbours.\""
		}
	],
	D73: [
		{
			q: "Where did the second speaker spend his childhood?",
			options: [
				"in a village near the river",
				"in a factory town",
				"in the city",
				"near the sea"
			],
			answer: 0,
			why: "\"In a village near the river.\""
		},
		{
			q: "When did his career start?",
			options: [
				"in 1998",
				"in 2005",
				"in 2015",
				"last year"
			],
			answer: 0,
			why: "\"In 1998, in a factory.\""
		},
		{
			q: "How long did he stay at the factory?",
			options: [
				"twelve years",
				"two years",
				"twenty years",
				"fifty years"
			],
			answer: 0,
			why: "\"Twelve years.\""
		},
		{
			q: "What is he going to do next?",
			options: [
				"travel with his wife",
				"open a shop",
				"buy a house",
				"study at night"
			],
			answer: 0,
			why: "\"I am going to travel with my wife.\""
		}
	],
	D74: [
		{
			q: "Where did the second speaker live for twenty years?",
			options: [
				"in the countryside",
				"in the city",
				"near the factory",
				"in a flat"
			],
			answer: 0,
			why: "\"Did you use to live in the countryside?\" \"Yes, for twenty years.\""
		},
		{
			q: "Who does he share a wall with?",
			options: [
				"a married couple",
				"his brother",
				"a family of six",
				"nobody"
			],
			answer: 0,
			why: "\"I share a wall with a married couple.\""
		},
		{
			q: "How long did he save for the flat?",
			options: [
				"ten years",
				"two years",
				"twenty years",
				"one year"
			],
			answer: 0,
			why: "\"I have saved for ten years.\""
		},
		{
			q: "When does he walk?",
			options: [
				"daily after work",
				"every Sunday morning",
				"before breakfast",
				"at midnight"
			],
			answer: 0,
			why: "\"I walk daily after work.\""
		}
	],
	D75: [
		{
			q: "What did the second speaker do with his old job?",
			options: [
				"he quit it",
				"he kept it",
				"he changed the hours",
				"he sold it"
			],
			answer: 0,
			why: "\"I quit my old job.\""
		},
		{
			q: "How many people does the company employ?",
			options: [
				"forty",
				"four",
				"fourteen",
				"a hundred"
			],
			answer: 0,
			why: "\"They employ forty people.\""
		},
		{
			q: "What is the friend's job at the company?",
			options: [
				"an engineer",
				"a designer",
				"a secretary",
				"a driver"
			],
			answer: 0,
			why: "\"She is an experienced engineer.\""
		},
		{
			q: "How long is the training?",
			options: [
				"two weeks",
				"two days",
				"one month",
				"six weeks"
			],
			answer: 0,
			why: "\"Two weeks. They teach you the system.\""
		}
	],
	D76: [
		{
			q: "When is trade slow?",
			options: [
				"in summer",
				"in winter",
				"on Sundays",
				"in the morning"
			],
			answer: 0,
			why: "\"Trade is slow in summer.\""
		},
		{
			q: "How does the shopkeeper advertise?",
			options: [
				"online",
				"in a newspaper",
				"on the radio",
				"by post"
			],
			answer: 0,
			why: "\"I keep advertising online.\""
		},
		{
			q: "What does he do every Sunday?",
			options: [
				"he writes a short report",
				"he pays the rent",
				"he pays tax",
				"he closes the shop"
			],
			answer: 0,
			why: "\"I write a short report every Sunday.\""
		},
		{
			q: "When does he pay the rent?",
			options: [
				"on the first day of the month",
				"at the end of the month",
				"twice a year",
				"every Sunday"
			],
			answer: 0,
			why: "\"I pay the rent on the first day of the month.\""
		}
	],
	D79: [
		{
			q: "Which room is the traveller in?",
			options: [
				"eight",
				"six",
				"twelve",
				"three"
			],
			answer: 0,
			why: "\"Room eight, and your baggage is already upstairs.\""
		},
		{
			q: "What is included in the fee?",
			options: [
				"breakfast",
				"the cruise",
				"the car",
				"the hairdresser"
			],
			answer: 0,
			why: "\"Is breakfast in the fee?\" \"It is.\""
		},
		{
			q: "When is the wedding?",
			options: [
				"on Saturday",
				"on Sunday",
				"on Monday",
				"next month"
			],
			answer: 0,
			why: "\"I have a wedding on Saturday.\""
		},
		{
			q: "What time does the boat leave?",
			options: [
				"nine",
				"eight",
				"ten",
				"seven"
			],
			answer: 0,
			why: "\"At nine. The crew take it out from the harbour.\""
		}
	],
	D80: [
		{
			q: "When did the parcel arrive?",
			options: [
				"this morning",
				"on Friday",
				"on Monday",
				"last week"
			],
			answer: 0,
			why: "\"It arrived this morning, didn't it?\""
		},
		{
			q: "What is wrong with the car?",
			options: [
				"the brakes",
				"the engine",
				"the lights",
				"the tyres"
			],
			answer: 0,
			why: "\"The brakes. We have to replace two parts.\""
		},
		{
			q: "What does the assistant need before releasing the car?",
			options: [
				"the licence",
				"the envelope",
				"the contract",
				"the fee"
			],
			answer: 0,
			why: "\"We can't release the car without it.\""
		},
		{
			q: "Why is the flight earlier than booked?",
			options: [
				"there was an announcement",
				"the weather changed",
				"the gate changed",
				"the crew called"
			],
			answer: 0,
			why: "\"There was an announcement this morning.\""
		}
	],
	D81: [
		{
			q: "Which two subjects are on Monday?",
			options: [
				"history and geography",
				"history and literature",
				"biology and chemistry",
				"physics and geography"
			],
			answer: 0,
			why: "\"History and geography are on Monday, and literature is on Tuesday.\""
		},
		{
			q: "How long has the professor been there?",
			options: [
				"twenty years",
				"two years",
				"ten years",
				"a year"
			],
			answer: 0,
			why: "\"He has been here for twenty years.\""
		},
		{
			q: "When is the lecture?",
			options: [
				"every Friday",
				"every Monday",
				"every Sunday",
				"once a month"
			],
			answer: 0,
			why: "\"Every Friday. The lecturer is new.\""
		},
		{
			q: "Where does the student hand in the form?",
			options: [
				"at the office by the library",
				"in the lecture hall",
				"at the college",
				"in the classroom"
			],
			answer: 0,
			why: "\"At the office by the library, before Friday.\""
		}
	],
	D82: [
		{
			q: "Why could the first speaker not concentrate?",
			options: [
				"the room was too hot",
				"the lecturer spoke fast",
				"he had no notebook",
				"he was late"
			],
			answer: 0,
			why: "\"I couldn't concentrate. The room was too hot.\""
		},
		{
			q: "Who marks the essays?",
			options: [
				"the lecturer",
				"the professor",
				"the pupil",
				"the classmate"
			],
			answer: 0,
			why: "\"She marks our essays, and he marks the exam papers.\""
		},
		{
			q: "When is the exam?",
			options: [
				"in June",
				"in March",
				"next month",
				"in a week"
			],
			answer: 0,
			why: "\"In June. If you revise every week, you will pass easily.\""
		},
		{
			q: "What mark is needed to pass?",
			options: [
				"sixty",
				"eighty",
				"forty",
				"a hundred"
			],
			answer: 0,
			why: "\"Sixty to pass, eighty for a good grade.\""
		}
	],
	D83: [
		{
			q: "What did the second speaker write about?",
			options: [
				"a pupil who learns two languages",
				"a teacher who translated a poem",
				"a course at the college",
				"a term at school"
			],
			answer: 0,
			why: "\"I wrote about the pupil who learns two languages at once.\""
		},
		{
			q: "Where does the second speaker study?",
			options: [
				"in the library",
				"at home",
				"in the college",
				"in the office"
			],
			answer: 0,
			why: "\"Every evening. The librarian found me the books I needed.\""
		},
		{
			q: "What does the evening course lead to?",
			options: [
				"a qualification",
				"a presentation",
				"an exam",
				"a lecture"
			],
			answer: 0,
			why: "\"It is cheap, and it leads to a qualification.\""
		},
		{
			q: "How long is the course?",
			options: [
				"two terms",
				"one term",
				"a year",
				"two years"
			],
			answer: 0,
			why: "\"Two terms. After that you can take the degree.\""
		}
	],
	D78: [
		{
			q: "How long has the second speaker been waiting?",
			options: [
				"since seven",
				"since five",
				"since six",
				"for twenty minutes"
			],
			answer: 0,
			why: "\"Since seven. I've been watching the departure board.\""
		},
		{
			q: "Which gate does the flight leave from?",
			options: [
				"twelve",
				"two",
				"ten",
				"twenty"
			],
			answer: 0,
			why: "\"Which gate?\" \"Twelve.\""
		},
		{
			q: "Where does the traveller show his visa?",
			options: [
				"at customs, after he lands",
				"at the gate",
				"at the bank",
				"in the shop"
			],
			answer: 0,
			why: "\"At customs, after you land. Not here.\""
		},
		{
			q: "What does the second speaker tell him to buy at the harbour?",
			options: [
				"a souvenir",
				"a postcard",
				"a ticket",
				"a backpack"
			],
			answer: 0,
			why: "\"Then buy a souvenir at the harbour before you go.\""
		}
	],
	D77: [
		{
			q: "What is the second speaker's profession?",
			options: [
				"a journalist",
				"a lawyer",
				"a designer",
				"an engineer"
			],
			answer: 0,
			why: "\"I am a journalist.\""
		},
		{
			q: "How long did he work for the small paper?",
			options: [
				"six years",
				"two years",
				"six months",
				"sixteen years"
			],
			answer: 0,
			why: "\"I worked for a small paper for six years.\""
		},
		{
			q: "Why did he leave his last job?",
			options: [
				"he disliked working nights",
				"the pay was low",
				"the office was far",
				"he wanted to travel"
			],
			answer: 0,
			why: "\"I disliked working nights, so I quit.\""
		},
		{
			q: "What does he think of the office?",
			options: [
				"the work is worth more than the chairs",
				"it is too old to work in",
				"it needs a new designer",
				"it is better than the last one"
			],
			answer: 0,
			why: "\"The office is old, but the work is worth more than the chairs.\""
		}
	],
	D84: [
		{
			q: "Why is he in a bad mood?",
			options: [
				"the new job is confusing",
				"the manager shouted at him",
				"he lost his keys",
				"he moved house"
			],
			answer: 0,
			why: "\"I'm confused about the new job, and I can't sleep.\""
		},
		{
			q: "What mistake did he make in the meeting?",
			options: [
				"he used the wrong name",
				"he arrived late",
				"he forgot the file",
				"he spilled coffee"
			],
			answer: 0,
			why: "\"I called the manager by the wrong name.\""
		},
		{
			q: "How long has the bad mood lasted?",
			options: [
				"all week",
				"one day",
				"a month",
				"since Monday"
			],
			answer: 0,
			why: "\"You've been in such a bad mood all week.\""
		},
		{
			q: "What is the manager not keen on?",
			options: [
				"long meetings",
				"new staff",
				"emails",
				"working on Friday"
			],
			answer: 0,
			why: "\"He isn't keen on long meetings.\""
		}
	],
	D85: [
		{
			q: "Who is Karim?",
			options: [
				"a friend of his cousin",
				"a neighbour",
				"his manager",
				"his teacher"
			],
			answer: 0,
			why: "\"He's a friend of my cousin.\""
		},
		{
			q: "What is Karim careless with?",
			options: [
				"keys",
				"money",
				"time",
				"music"
			],
			answer: 0,
			why: "\"He's careful with money, but he's careless with keys.\""
		},
		{
			q: "What does Karim do at midnight?",
			options: [
				"he plays the drums",
				"he watches films",
				"he calls the neighbours",
				"he studies"
			],
			answer: 0,
			why: "\"He plays the drums at midnight.\""
		},
		{
			q: "What does he respect Karim for?",
			options: [
				"his honesty",
				"his music",
				"his money",
				"his job"
			],
			answer: 0,
			why: "\"I respect his honesty.\""
		}
	],
	D86: [
		{
			q: "What does he want from his manager?",
			options: [
				"Friday off",
				"a new job",
				"a longer lunch",
				"Monday off"
			],
			answer: 0,
			why: "\"I'm going to ask my manager for Friday off.\""
		},
		{
			q: "What happened in his first week?",
			options: [
				"he spilled coffee",
				"he arrived late",
				"he lost a file",
				"he forgot a name"
			],
			answer: 0,
			why: "\"I spilled coffee on his desk in my first week.\""
		},
		{
			q: "When is the manager more pleasant?",
			options: [
				"after lunch",
				"in the morning",
				"on Friday",
				"after the meetings"
			],
			answer: 0,
			why: "\"Ask him after lunch. He's more pleasant then.\""
		},
		{
			q: "What did his brother warn him about?",
			options: [
				"the manager is busy",
				"the email was late",
				"Friday is a holiday",
				"the request is too long"
			],
			answer: 0,
			why: "\"He warned me that the manager is busy this week.\""
		}
	],
	D87: [
		{
			q: "Where are the small parts made?",
			options: [
				"in the other room",
				"in this hall",
				"in the laboratory",
				"outside"
			],
			answer: 0,
			why: "\"They are made in the other room.\""
		},
		{
			q: "What must he not do?",
			options: [
				"touch anything",
				"take photos",
				"wear glasses",
				"ask questions"
			],
			answer: 0,
			why: "\"You mustn't touch anything.\""
		},
		{
			q: "Where does the hot water go?",
			options: [
				"to the other building",
				"into the laboratory",
				"into the tins",
				"outside"
			],
			answer: 0,
			why: "\"Hot water is sent through it to the other building.\""
		},
		{
			q: "What is written in the file?",
			options: [
				"the results",
				"the price",
				"the names",
				"the version"
			],
			answer: 0,
			why: "\"the results are written in a file.\""
		}
	],
	D88: [
		{
			q: "Why is the machine not working?",
			options: [
				"a part is broken",
				"the battery is dead",
				"the water is cold",
				"the box is lost"
			],
			answer: 0,
			why: "\"this part is broken. It was packed badly.\""
		},
		{
			q: "What has to be kept before the shop answers?",
			options: [
				"the box",
				"the receipt",
				"the file",
				"the pin"
			],
			answer: 0,
			why: "\"It mustn't be thrown away before they answer.\""
		},
		{
			q: "What do they use instead?",
			options: [
				"a tin of coffee and a kettle",
				"a cup of tea",
				"cold water",
				"the old machine"
			],
			answer: 0,
			why: "\"There is a tin of coffee in the cupboard.\""
		},
		{
			q: "How long did the old machine last?",
			options: [
				"eight years",
				"two years",
				"ten years",
				"a year"
			],
			answer: 0,
			why: "\"The old machine lasted eight years.\""
		}
	],
	D89: [
		{
			q: "What is wrong with the laptop?",
			options: [
				"the keyboard",
				"the screen",
				"the battery",
				"the software"
			],
			answer: 0,
			why: "\"The keyboard doesn't work.\""
		},
		{
			q: "Why mustn't he open a battery at home?",
			options: [
				"it can explode",
				"it is heavy",
				"it is dirty",
				"it costs money"
			],
			answer: 0,
			why: "\"A battery can explode if it is crushed.\""
		},
		{
			q: "What does the repair cost?",
			options: [
				"nothing",
				"twenty pounds",
				"five pounds",
				"the price of a keyboard"
			],
			answer: 0,
			why: "\"You don't have to pay anything.\""
		},
		{
			q: "Where did the cafe start?",
			options: [
				"in a garage",
				"in a school",
				"in a shop",
				"in a laboratory"
			],
			answer: 0,
			why: "\"It started in a garage, with one table.\""
		}
	],
	D90: [
		{
			q: "What had changed when they called?",
			options: [
				"the contract",
				"the salary",
				"the city",
				"the manager"
			],
			answer: 0,
			why: "\"The contract had changed.\""
		},
		{
			q: "What is the difficulty now?",
			options: [
				"his father's health",
				"the money",
				"the language",
				"the visa"
			],
			answer: 0,
			why: "\"The difficulty is my father's health.\""
		},
		{
			q: "Who does he blame?",
			options: [
				"the agency",
				"his brother",
				"the manager",
				"himself"
			],
			answer: 0,
			why: "\"I blame the agency.\""
		},
		{
			q: "What does she advise him to do?",
			options: [
				"write to them",
				"call the agency",
				"take the other offer",
				"forget it"
			],
			answer: 0,
			why: "\"I advise you to write to them again.\""
		}
	],
	D91: [
		{
			q: "Why did he not enter?",
			options: [
				"he lacked confidence",
				"he was too old",
				"the video was late",
				"the song was wrong"
			],
			answer: 0,
			why: "\"I lacked the confidence.\""
		},
		{
			q: "What is the rule about the video?",
			options: [
				"under two minutes",
				"under four minutes",
				"with a song",
				"in a street"
			],
			answer: 0,
			why: "\"The video must be under two minutes.\""
		},
		{
			q: "What do the first ten seconds do?",
			options: [
				"attract the judge or lose him",
				"decide the prize",
				"show the talent",
				"cost money"
			],
			answer: 0,
			why: "\"the first ten seconds attract them or lose them.\""
		},
		{
			q: "Where did the friend sing?",
			options: [
				"on the path by the river",
				"on a stage",
				"in a room",
				"in a street"
			],
			answer: 0,
			why: "\"She sang on the path by the river in the video.\""
		}
	],
	D92: [
		{
			q: "How long had the shop been open?",
			options: [
				"two weeks",
				"two months",
				"four months",
				"a year"
			],
			answer: 0,
			why: "\"The shop had been open for two weeks when the road closed.\""
		},
		{
			q: "Why could customers not reach it?",
			options: [
				"the road was closed",
				"the door was locked",
				"the stock was gone",
				"the rent was high"
			],
			answer: 0,
			why: "\"The path to the door was blocked.\""
		},
		{
			q: "What was the bigger difficulty?",
			options: [
				"the money",
				"the rent",
				"the road",
				"the brother"
			],
			answer: 0,
			why: "\"The rent was the smaller difficulty.\""
		},
		{
			q: "What does he intend to do?",
			options: [
				"pay the debt and start smaller",
				"open on the corner",
				"sell the garage",
				"borrow from the bank"
			],
			answer: 0,
			why: "\"To pay the debt and start again smaller.\""
		}
	]
};
var LISTEN_ROLES = {
	D66: {
		a: "أنت",
		b: "موظف الاستقبال في العيادة"
	},
	D67: {
		a: "أنت",
		b: "مساعدك"
	},
	D68: {
		a: "أنت",
		b: "صديقك"
	},
	D63: {
		a: "أنت",
		b: "صديقك"
	},
	D64: {
		a: "أنت",
		b: "صديقك"
	},
	D65: {
		a: "أنت",
		b: "جارك"
	},
	D60: {
		a: "أنت",
		b: "رجل في الشارع"
	},
	D61: {
		a: "أنت",
		b: "رجل في الشارع"
	},
	D62: {
		a: "أنت",
		b: "الموظف في الميناء"
	},
	D57: {
		a: "أنت",
		b: "النادل"
	},
	D58: {
		a: "أنت",
		b: "النادل"
	},
	D59: {
		a: "أنت",
		b: "النادل"
	},
	D45: {
		a: "أنت",
		b: "عمر، زميلك الجديد"
	},
	D48: {
		a: "أنت",
		b: "الموظف في المتجر"
	},
	D49: {
		a: "أنت",
		b: "الموظف في المتجر"
	},
	D50: {
		a: "أنت",
		b: "الموظف في الإرجاع"
	},
	D46: {
		a: "أنت",
		b: "عمر، زميلك الجديد"
	},
	D47: {
		a: "أنت",
		b: "عمر، زميلك الجديد"
	},
	D1: {
		a: "أنت",
		b: "الشخص في المؤتمر"
	},
	D2: {
		a: "أنت",
		b: "النادل"
	},
	D3: {
		a: "أنت",
		b: "البائع"
	},
	D4: {
		a: "أنت",
		b: "رجل في الشارع"
	},
	D5: {
		a: "أنت",
		b: "الطبيب"
	},
	D6: {
		a: "أنت",
		b: "الصيدلي"
	},
	D7: {
		a: "أنت",
		b: "موظف التسجيل"
	},
	D8: {
		a: "أنت",
		b: "ضابط الجوازات"
	},
	D9: {
		a: "أنت",
		b: "موظف الاستقبال"
	},
	D10: {
		a: "أنت",
		b: "موظف البنك"
	},
	D11: {
		a: "أنت",
		b: "موظف التذاكر"
	},
	D12: {
		a: "أنت",
		b: "السائق"
	},
	D13: {
		a: "أنت",
		b: "البائع"
	},
	D14: {
		a: "أنت",
		b: "النادل"
	},
	D15: {
		a: "أنت",
		b: "الفني"
	},
	D16: {
		a: "أنت",
		b: "الجار"
	},
	D17: {
		a: "أنت",
		b: "زميلك"
	},
	D18: {
		a: "أنت",
		b: "من يجري المقابلة"
	},
	D19: {
		a: "أنت",
		b: "الموظف على المكتب"
	},
	D20: {
		a: "أنت",
		b: "الشخص الذي سألته"
	},
	D21: {
		a: "أنت",
		b: "موظف الاستقبال"
	},
	D22: {
		a: "أنت",
		b: "الموظف"
	},
	D23: {
		a: "أنت",
		b: "صاحب الشقة"
	},
	D24: {
		a: "أنت",
		b: "موظف البريد"
	},
	D25: {
		a: "أنت",
		b: "الحلاق"
	},
	D26: {
		a: "أنت",
		b: "الرجل الذي ساعدك"
	},
	D27: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D28: {
		a: "أنت",
		b: "صديقك"
	},
	D29: {
		a: "أنت",
		b: "صديقك"
	},
	D30: {
		a: "أنت",
		b: "موظف الاستقبال"
	},
	D31: {
		a: "أنت",
		b: "صاحب الحفل"
	},
	D32: {
		a: "أنت",
		b: "البائع"
	},
	D33: {
		a: "أنت",
		b: "السائق"
	},
	D34: {
		a: "أنت",
		b: "البائع"
	},
	D35: {
		a: "أنت",
		b: "صديقك"
	},
	D36: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D37: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D38: {
		a: "أنت",
		b: "صاحب الشقة"
	},
	D39: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D40: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D41: {
		a: "أنت",
		b: "صديقك"
	},
	D42: {
		a: "أنت",
		b: "البائع"
	},
	D43: {
		a: "أنت",
		b: "الزائر"
	},
	D44: {
		a: "أنت",
		b: "صديقك"
	},
	D51: {
		a: "أنت",
		b: "موظف الاستقبال",
		r: "موظف الاستقبال",
		d: "الطبيب"
	},
	D52: {
		a: "أنت",
		b: "موظف الاستقبال",
		r: "موظف الاستقبال",
		d: "الطبيب"
	},
	D53: {
		a: "أنت",
		b: "الطبيب",
		d: "الطبيب"
	},
	D54: {
		a: "أنت",
		b: "موظف الاستقبال",
		r: "موظف الاستقبال"
	},
	D55: {
		a: "أنت",
		b: "موظف الاستقبال",
		r: "موظف الاستقبال"
	},
	D56: {
		a: "أنت",
		b: "موظف الاستقبال",
		r: "موظف الاستقبال"
	},
	D69: {
		a: "أنت",
		b: "الشخص الآخر"
	},
	D70: {
		a: "أنت",
		b: "صاحب المتجر"
	},
	D71: {
		a: "أنت",
		b: "صديقك"
	},
	D72: {
		a: "أنت",
		b: "الجار"
	},
	D73: {
		a: "أنت",
		b: "صاحب الحكاية"
	},
	D74: {
		a: "أنت",
		b: "الجار"
	},
	D75: {
		a: "أنت",
		b: "صديقك"
	},
	D76: {
		a: "أنت",
		b: "صاحب الدكان"
	},
	D77: {
		a: "أنت",
		b: "المسؤول في المكتب"
	},
	D78: {
		a: "أنت",
		b: "صديقك"
	},
	D79: {
		a: "أنت",
		b: "صاحبة بيت الضيافة"
	},
	D80: {
		a: "أنت",
		b: "عامل الورشة"
	},
	D81: {
		a: "أنت",
		b: "المرشد"
	},
	D82: {
		a: "أنت",
		b: "زميلك"
	},
	D83: {
		a: "أنت",
		b: "صديقك"
	},
	D84: {
		a: "أنت",
		b: "صديقك"
	},
	D85: {
		a: "أنت",
		b: "صديقك"
	},
	D86: {
		a: "أنت",
		b: "زميلك"
	},
	D87: {
		a: "أنت",
		b: "المرشد في المصنع"
	},
	D88: {
		a: "أنت",
		b: "زميلك في الشقة"
	},
	D89: {
		a: "أنت",
		b: "متطوع في المقهى"
	},
	D90: {
		a: "أنت",
		b: "صديقك"
	},
	D91: {
		a: "أنت",
		b: "صديقتك"
	},
	D92: {
		a: "أنت",
		b: "صديقك"
	}
};
// src/types.ts
var WORDS = D.vocab || [];
function glossShape(ar) {
	return (ar || "").trim().split(/\s+/).filter(Boolean).length;
}
function sameShape(pool, w, n, met) {
	const same = pool.filter((x) => x.id !== w.id && x.pos === w.pos);
	const outside = (met || []).filter((x) => x.id !== w.id && x.pos === w.pos && !same.some((y) => y.id === x.id));
	const rest = pool.filter((x) => x.id !== w.id && x.pos !== w.pos);
	const target = glossShape(w.ar);
	const byShape = (xs) => xs.slice().sort((a, b) => Math.abs(glossShape(a.ar) - target) - Math.abs(glossShape(b.ar) - target));
	const tail = (met || []).some((x) => x.unit !== w.unit) ? [] : byShape(rest);
	return byShape(same).concat(byShape(outside), tail).slice(0, n);
}
function metBefore(unitId) {
	const units = D.units || [];
	const at = units.findIndex((u) => u.id === unitId);
	const allowed = new Set(units.slice(0, at + 1).map((u) => u.id));
	return WORDS.filter((w) => allowed.has(w.unit));
}
// src/listenAudio.ts
var DLG_AUDIO = {
	D1: "/assets/D1-DrhymgNH.mp3",
	D2: "/assets/D2-Cn5U9oeC.mp3",
	D3: "/assets/D3-DOce-0jd.mp3",
	D4: "/assets/D4-CNryyEgB.mp3",
	D5: "/assets/D5-CB_wKOti.mp3",
	D6: "/assets/D6-Yjh2hcfg.mp3",
	D7: "/assets/D7-Cm1Vvbte.mp3",
	D8: "/assets/D8-jrng9LwE.mp3",
	D9: "/assets/D9-UNYc38rq.mp3",
	D10: "/assets/D10-DmEKKOZJ.mp3",
	D11: "/assets/D11-BNPISQQ7.mp3",
	D12: "/assets/D12-B9KzUc6Q.mp3",
	D13: "/assets/D13-Caa-uLNF.mp3",
	D14: "/assets/D14-DyxJJa4F.mp3",
	D15: "/assets/D15-D0928mIs.mp3",
	D16: "/assets/D16-DjqoX_ir.mp3",
	D17: "/assets/D17-BsDFoHdJ.mp3",
	D18: "/assets/D18-DStXrU_q.mp3",
	D19: "/assets/D19-vW3fXNWo.mp3",
	D20: "/assets/D20-eKQzUiSm.mp3",
	D21: "/assets/D21-6AGHW7Cq.mp3",
	D22: "/assets/D22-BPCzX1mX.mp3",
	D23: "/assets/D23-bewheMTU.mp3",
	D24: "/assets/D24--y81w8_C.mp3",
	D25: "/assets/D25-CVhHOEtZ.mp3",
	D26: "/assets/D26-B_4e985X.mp3",
	D27: "/assets/D27-Cgn8aF7K.mp3",
	D28: "/assets/D28-DyJ1f9eb.mp3",
	D29: "/assets/D29-CjtZ_at3.mp3",
	D30: "/assets/D30-aBRoafDL.mp3",
	D31: "/assets/D31-CzPgK6d1.mp3",
	D32: "/assets/D32-Tc0paZ_X.mp3",
	D33: "/assets/D33-CpT1DynX.mp3",
	D34: "/assets/D34-D9cgaq4H.mp3",
	D35: "/assets/D35-b5GczcV1.mp3",
	D36: "/assets/D36-B5W-7jV8.mp3",
	D37: "/assets/D37-B2EwmnZt.mp3",
	D38: "/assets/D38-BtNYxD1i.mp3",
	D39: "/assets/D39-Drc27P34.mp3",
	D40: "/assets/D40-CV6WMfKB.mp3",
	D41: "/assets/D41-g6neQgJJ.mp3",
	D42: "/assets/D42-DV-LllFP.mp3",
	D43: "/assets/D43-Bl_ecdi-.mp3",
	D44: "/assets/D44-CxNyEm58.mp3",
	D48: "/assets/D48-CrHvBLUD.mp3",
	D49: "/assets/D49-Dr70DXT-.mp3",
	D50: "/assets/D50-BCmqciuJ.mp3",
	D51: "/assets/D51-BYWqm30n.mp3",
	D52: "/assets/D52-fDydaUfk.mp3",
	D53: "/assets/D53-DPDryLVX.mp3",
	D55: "/assets/D55-ChhJxBLT.mp3",
	D54: "/assets/D54-BQy9sN6B.mp3",
	D56: "/assets/D56-Dx4yv9IJ.mp3",
	D57: "/assets/D57-C-RLzbhF.mp3",
	D58: "/assets/D58-BQGrNg3e.mp3",
	D59: "/assets/D59-VsYEYgGK.mp3",
	D60: "/assets/D60-CBCvi7uk.mp3",
	D61: "/assets/D61-BxRTfYLx.mp3",
	D62: "/assets/D62-BGwqEEXV.mp3",
	D63: "/assets/D63-B2UMMaQC.mp3",
	D64: "/assets/D64-pv0D9iUY.mp3",
	D65: "/assets/D65-D4qvKS4V.mp3",
	D66: "/assets/D66-CBvUuX7C.mp3",
	D67: "/assets/D67-C2Fd3b0K.mp3",
	D68: "/assets/D68-DzfrPHeJ.mp3",
	D45: "/assets/D45-DJaa3eXX.mp3",
	D46: "/assets/D46-C46eRgMb.mp3",
	D47: "/assets/D47-CTFqjMG8.mp3",
	D69: "/assets/D69-D-8zJO-L.mp3",
	D70: "/assets/D70-B8b6uBla.mp3",
	D71: "/assets/D71-B0604oxu.mp3",
	D72: "/assets/D72-L8B9fBgD.mp3",
	D73: "/assets/D73-ZCovEsft.mp3",
	D74: "/assets/D74-DEFHdkzU.mp3",
	D75: "/assets/D75-D8WvBCru.mp3",
	D76: "/assets/D76-s8Wefkyb.mp3",
	D77: "/assets/D77-zEDWNElS.mp3",
	D78: "/assets/D78-lxJR1Bnv.mp3",
	D79: "/assets/D79-BUGUwewo.mp3",
	D80: "/assets/D80-zbgXbjqj.mp3",
	D81: "/assets/D81-ia06Z6_-.mp3",
	D82: "/assets/D82-BLpDepiA.mp3",
	D83: "/assets/D83-RIstTHnf.mp3",
	D84: "/assets/D84-BdEY7E3Q.mp3",
	D85: "/assets/D85-CQjU5ZZE.mp3",
	D86: "/assets/D86-CsKbZGEu.mp3",
	D87: "/assets/D87-0GC3j7mr.mp3",
	D88: "/assets/D88-DrNt2M_Z.mp3",
	D89: "/assets/D89-DD6Eo3-v.mp3"
};
// src/Learn.tsx
function wordOptions(w) {
	const shape = (x) => (x.pos || "") + "|" + (String(x.ar).trim().split(/\s+/).length > 1 ? "phrase" : "word");
	const sameShape = D.vocab.filter((x) => x.id !== w.id && shape(x) === shape(w));
	const samePos = D.vocab.filter((x) => x.id !== w.id && x.pos === w.pos);
	const pool = sameShape.length >= 3 ? sameShape : samePos.length >= 3 ? samePos : D.vocab.filter((x) => x.id !== w.id);
	const avoid = new Set(avoidGlosses(w).map((g) => String(g)));
	const others = pool.filter((x) => !avoid.has(String(x.ar))).map((x) => x.ar);
	const picks = [];
	let s = (w.id.length * 977 + w.en.length * 131) % 1e3;
	while (picks.length < 3 && others.length) {
		s = (s * 9301 + 49297) % 233280;
		const idx = Math.floor(s / 233280 * others.length);
		const v = others.splice(idx, 1)[0];
		const clash = sameGloss(v, w.ar) || picks.some((p) => sameGloss(p, v));
		if (v !== w.ar && picks.indexOf(v) < 0 && !clash) picks.push(v);
	}
	const list = [w.ar].concat(picks);
	for (let i = list.length - 1; i > 0; i--) {
		s = (s * 9301 + 49297) % 233280;
		const j = Math.floor(s / 233280 * (i + 1));
		const t = list[i];
		list[i] = list[j];
		list[j] = t;
	}
	return {
		list,
		answer: list.indexOf(w.ar)
	};
}
typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// src/chunk.ts
var SECTION_CAP = 15;
function chunks(ids) {
	const out = [];
	for (let i = 0; i < ids.length; i += 10) out.push(ids.slice(i, i + 10));
	return out;
}
function buildLessons() {
	const out = [];
	let n = 0;
	const exists = new Set((D.vocab || []).map((w) => w.id));
	const resolve = (id) => exists.has(id) ? id : ALIAS[id];
	D.units.forEach((u) => {
		const ids = (u.vocab_ids || []).map(resolve).filter((id) => id && exists.has(id));
		const sections = (u.sections || []).map((sec) => ({
			...sec,
			vocab_ids: (sec.vocab_ids || []).map(resolve).filter((id) => id && exists.has(id))
		})).filter((sec) => (sec.vocab_ids || []).length >= 4);
		const parts = [];
		if (sections.length > 0 && sections.reduce((a, sec) => a + sec.vocab_ids.length, 0) === ids.length) sections.forEach((sec) => {
			if (sec.vocab_ids.length <= SECTION_CAP) parts.push(sec.vocab_ids.slice());
			else chunks(sec.vocab_ids).forEach((c) => parts.push(c));
		});
		else chunks(ids).forEach((c) => parts.push(c));
		parts.forEach((slice, k) => {
			if (slice.length < 4) return;
			n += 1;
			out.push({
				id: u.id + "-L" + (k + 1),
				unitId: u.id,
				title: u.title_ar,
				words: slice,
				n
			});
		});
	});
	return out;
}
// src/Lesson.tsx
function shuffle$1(a, seed) {
	const arr = a.slice();
	let s = seed;
	for (let i = arr.length - 1; i > 0; i--) {
		s = (s * 9301 + 49297) % 233280;
		const j = Math.floor(s / 233280 * (i + 1));
		const t = arr[i];
		arr[i] = arr[j];
		arr[j] = t;
	}
	return arr;
}
function tokens(s) {
	return s.replace(/([.,!?])/g, " $1 ").split(/\s+/).filter(Boolean);
}
function buildExercises(lesson) {
	const words = lesson.words.map((id) => D.vocab.find((w) => w.id === id));
	const pool = D.vocab.filter((w) => w.unit === lesson.unitId && lesson.words.indexOf(w.id) < 0);
	const seed = lesson.n * 137 + 7;
	const pick = (i) => words[i % words.length];
	const opts = (w, askEn) => {
		const right = askEn ? glossPlain(w.ar) : w.en;
		const others = shuffle$1(sameShape(pool, w, 8, WORDS), seed + w.id.length).filter((x) => (askEn ? glossPlain(x.ar) : x.en) !== right).filter((x) => askEn ? !sameGloss(glossPlain(x.ar), right) : !sameEnglish(x.en, right));
		const list = [right];
		for (let k = 0; k < others.length && list.length < 4; k++) {
			const v = askEn ? glossPlain(others[k].ar) : others[k].en;
			if (list.indexOf(v) < 0) list.push(v);
		}
		return shuffle$1(list, seed + list.length);
	};
	const mk = (w, askEn, kind) => {
		const o = opts(w, askEn);
		const right = askEn ? glossPlain(w.ar) : w.en;
		return {
			kind,
			word: w,
			options: o,
			answer: o.indexOf(right),
			askEn
		};
	};
	const arr = (w) => ({
		kind: "arrange",
		word: w,
		tokens: shuffle$1(tokens(w.ex_en), seed + w.en.length),
		answer: w.ex_en
	});
	return [
		mk(pick(0), true, "mcq"),
		mk(pick(1), true, "listen"),
		arr(pick(2)),
		{
			kind: "type",
			word: pick(3)
		},
		mk(pick(4), false, "mcq"),
		mk(pick(5), true, "listen"),
		arr(pick(6)),
		mk(pick(7), true, "mcq")
	];
}
// src/pathmap.ts
var UNIT_DIALOGUE = {
	U1: "D1",
	U2: "D31",
	U3: "D20",
	U4: "D14",
	U5: "D36",
	U6: "D3",
	U7: "D5",
	U8: "D12",
	U9: "D44",
	A2U1: "D45",
	A2U2: "D48",
	A2U3: "D51",
	A2U4: "D54",
	A2U5: "D57",
	A2U6: "D60",
	A2U7: "D63",
	A2U8: "D66",
	B1U1: "D69",
	B1U2: "D72",
	B1U3: "D75",
	B1U4: "D78",
	B1U5: "D81",
	B1U6: "D84",
	B1U7: "D87",
	B1U8: "D90"
};
var UNIT_TEXTS = {
	A2U1: [
		"D45",
		"D46",
		"D47"
	],
	A2U2: [
		"D48",
		"D49",
		"D50"
	],
	A2U3: [
		"D51",
		"D52",
		"D53"
	],
	A2U4: [
		"D54",
		"D55",
		"D56"
	],
	A2U5: [
		"D57",
		"D58",
		"D59"
	],
	A2U6: [
		"D60",
		"D61",
		"D62"
	],
	A2U7: [
		"D63",
		"D64",
		"D65"
	],
	A2U8: [
		"D66",
		"D67",
		"D68"
	],
	B1U1: [
		"D69",
		"D70",
		"D71"
	],
	B1U2: [
		"D72",
		"D73",
		"D74"
	],
	B1U3: [
		"D75",
		"D76",
		"D77"
	],
	B1U4: [
		"D78",
		"D79",
		"D80"
	],
	B1U5: [
		"D81",
		"D82",
		"D83"
	],
	B1U6: [
		"D84",
		"D85",
		"D86"
	],
	B1U7: [
		"D87",
		"D88",
		"D89"
	],
	B1U8: [
		"D90",
		"D91",
		"D92"
	]
};
// src/UnitExam.tsx
function shuffle(a) {
	const out = a.slice();
	for (let i = out.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		const t = out[i];
		out[i] = out[j];
		out[j] = t;
	}
	return out;
}
function buildItems(unitId) {
	const pool = WORDS.filter((w) => w.unit === unitId).filter((w) => w.en && w.ar);
	const wordItems = [];
	const metWords = metBefore(unitId);
	const fair = pool.filter((w) => sameShape(pool, w, 3, metWords).length >= 3);
	const asked = shuffle(pool.filter((w) => w.ask && Array.isArray(w.ask.options)));
	for (const w of asked) {
		if (wordItems.length >= 5) break;
		const a = w.ask;
		const opts = shuffle(a.options.slice());
		wordItems.push({
			kind: "word",
			prompt: a.prompt,
			en: true,
			asked: true,
			options: opts,
			answer: opts.indexOf(a.options[a.answer]),
			why: a.why || w.en + " = " + w.ar + "."
		});
	}
	const askedIds = new Set(asked.map((w) => w.id));
	const picked = shuffle((fair.length >= 5 ? fair : pool).filter((w) => !askedIds.has(w.id))).slice(0, Math.max(0, 5 - wordItems.length));
	for (const w of picked) {
		const wrong = shuffle(sameShape(pool, w, 3, metWords)).filter((x) => !sameGloss(x.ar, w.ar) && !sameEnglish(x.en, w.en)).map((x) => x.ar);
		if (wrong.length < 3) continue;
		const options = shuffle([w.ar, ...wrong]);
		wordItems.push({
			kind: "word",
			prompt: w.en,
			en: true,
			options,
			answer: options.indexOf(w.ar),
			why: w.en + " = " + w.ar + "."
		});
	}
	const points = (D.grammar || []).filter((g) => g.unit === unitId && g.exercises);
	const grammarItems = [];
	const usable = (ex) => ex.kind === "choice" || ex.kind === "answer" || ex.kind === "say";
	let round = 0;
	while (grammarItems.length < 3 && round < 6) {
		for (const g of points) {
			const ex = (g.exercises || []).filter(usable)[round];
			if (ex) {
				const opts = Array.isArray(ex.options) ? shuffle(ex.options.slice()) : ex.options;
				const ans = Array.isArray(ex.options) && typeof ex.answer === "number" ? opts.indexOf(ex.options[ex.answer]) : ex.answer;
				grammarItems.push({
					kind: "grammar",
					prompt: ex.kind === "say" ? ex.prompt_ar : ex.q,
					promptAr: g.title_ar,
					en: ex.kind !== "say",
					options: opts,
					answer: ans,
					why: ex.why
				});
			}
			if (grammarItems.length >= 3) break;
		}
		round += 1;
	}
	const unitIds = (D.units || []).map((u) => u.id);
	const at = unitIds.indexOf(unitId);
	const met = new Set(unitIds.slice(0, at + 1));
	const keyOf = (p) => p.id || p.en;
	const own = (D.phrases || []).filter((x) => x.unit === unitId);
	const earlier = (D.phrases || []).filter((x) => x.unit && x.unit !== unitId && met.has(x.unit));
	const patterns = shuffle(own).concat(shuffle(earlier));
	const patternItems = [];
	if (patterns.length >= 4) for (const pt of patterns.slice(0, 2)) {
		const say = (x) => String(x.en || "").toLowerCase().replace(/[^a-z ]+/g, "").replace(/\s+/g, " ").trim();
		const wrong = shuffle(patterns.filter((x) => keyOf(x) !== keyOf(pt)).filter((x) => say(x) !== say(pt))).slice(0, 3).map((x) => x.en);
		const options = shuffle([pt.en, ...wrong]);
		patternItems.push({
			kind: "pattern",
			prompt: pt.when_ar,
			promptAr: "ماذا تقول؟",
			en: true,
			options,
			answer: options.indexOf(pt.en),
			why: pt.en + " = " + pt.ar
		});
	}
	const audioItems = [];
	const texts = UNIT_TEXTS[unitId] || (UNIT_DIALOGUE[unitId] ? [UNIT_DIALOGUE[unitId]] : []);
	const addAudio = (dId, q) => {
		if (!q || !DLG_AUDIO[dId] || audioItems.length >= 3) return;
		if (audioItems.some((it) => it.audioId === dId && it.prompt === q.q)) return;
		const opts = shuffle(q.options.slice());
		audioItems.push({
			kind: "listen",
			prompt: q.q,
			en: true,
			options: opts,
			answer: opts.indexOf(q.options[q.answer]),
			why: q.why,
			audioId: dId
		});
	};
	texts.slice(0, 3).forEach((dId) => addAudio(dId, (LISTEN_QUESTIONS[dId] || [])[0]));
	texts.slice(0, 3).forEach((dId) => {
		const qs = LISTEN_QUESTIONS[dId] || [];
		for (let k = 1; k < qs.length; k += 1) addAudio(dId, qs[k]);
	});
	const all = wordItems.concat(grammarItems, patternItems, audioItems.slice(0, 3)).slice(0, 13);
	const sound = all.filter((it) => it.options && it.options[it.answer] !== void 0 && it.options.length >= 3);
	if (sound.length !== all.length && typeof console !== "undefined") console.warn("exam: dropped " + (all.length - sound.length) + " item(s) with no answer among the options");
	return sound;
}
// tests/optprobe.ts
var out = [];
var langOf = (opts) => {
	const arabic = opts.filter((o) => /[\u0600-\u06FF]/.test(o)).length;
	return arabic === opts.length ? "ar" : arabic === 0 ? "en" : "mixed";
};
var levelOfUnit = (u) => /^A2U/.test(String(u)) ? "A2" : /^B1U/.test(String(u)) ? "B1" : "A1";
var push = (source, id, prompt, options, answer, level) => {
	if (!Array.isArray(options) || options.length < 2) return;
	const key = typeof answer === "number" ? options[answer] : "";
	out.push({
		source,
		id,
		prompt,
		options: options.map(String),
		key: String(key || ""),
		lang: langOf(options.map(String)),
		level
	});
};
var vocab = VOCAB.map((w) => ({
	id: w.id,
	en: w.en,
	ar: w.ar,
	pos: w.pos,
	unit: w.unit,
	ex_en: w.ex_en,
	ex_ar: w.ex_ar,
	note_ar: w.note_ar,
	level: levelOfUnit(w.unit)
}));
var levelOfWord = /* @__PURE__ */ new Map();
for (const w of vocab) levelOfWord.set(w.id, w.level);
for (const q of D.quiz || []) push("quiz", q.id, q.prompt, q.options, q.answer, /^A2/.test(String(q.ref)) ? "A2" : "A1");
for (const g of D.grammar || []) (g.exercises || []).forEach((ex, i) => {
	if (ex.kind === "choice" || ex.kind === "answer" || ex.kind === "say") push("grammar", g.id + "#" + i, ex.kind === "say" ? ex.prompt_ar : ex.q, ex.options, ex.answer, g.level || "A1");
});
for (const id of Object.keys(LISTEN_QUESTIONS)) LISTEN_QUESTIONS[id].forEach((q, i) => push("listen", id + "#" + i, q.q, q.options, q.answer, "A1"));
for (const w of VOCAB) {
	const o = wordOptions(w);
	push("review", w.id, w.en, o.list, o.answer, levelOfWord.get(w.id) || "A1");
}
var lessonFails = [];
var orderSets = [];
for (const lesson of buildLessons()) {
	let exs = [];
	try {
		exs = buildExercises(lesson);
	} catch (e) {
		lessonFails.push(lesson.unitId + "/" + lesson.n);
		continue;
	}
	exs.forEach((ex, i) => {
		if (ex.kind === "mcq" || ex.kind === "listen") push("lesson", lesson.unitId + "/" + lesson.n + "#" + i, ex.askEn ? ex.word.en : ex.word.ar, ex.options, ex.answer, levelOfUnit(lesson.unitId));
		if (ex.kind === "arrange") orderSets.push({
			source: "lesson",
			id: lesson.unitId + "/" + lesson.n + "#" + i,
			tokens: ex.tokens,
			answer: ex.answer,
			level: levelOfUnit(lesson.unitId)
		});
	});
}
for (const u of D.units || []) buildItems(u.id).forEach((it, i) => push("exam", u.id + "#" + i, it.prompt, it.options, it.answer, levelOfUnit(u.id)));
var grammarOrder = [];
for (const g of D.grammar || []) (g.exercises || []).forEach((ex, i) => {
	if (ex.kind === "order") grammarOrder.push({
		source: "grammar",
		id: g.id + "#" + i,
		tokens: ex.tokens,
		answer: ex.answer,
		level: g.level || "A1"
	});
});
var patterns = (D.phrases || []).map((p) => ({
	id: p.id,
	unit: p.unit,
	when_ar: p.when_ar,
	en: p.en,
	ar: p.ar,
	frame: p.frame
}));
var dialogues = (D.dialogues || []).map((d) => ({
	id: d.id,
	title_ar: d.title_ar,
	lines: (d.lines || []).map((l) => ({
		who: l.who,
		en: l.en,
		ar: l.ar
	}))
}));
var grammarPoints = (D.grammar || []).map((g) => ({
	id: g.id,
	level: g.level,
	unit: g.unit,
	title_ar: g.title_ar,
	title_en: g.title_en,
	rule_ar: g.rule_ar,
	common_mistake_ar: g.common_mistake_ar,
	examples: g.examples || [],
	example: g.example
}));
console.log(JSON.stringify({
	lessonFails,
	sets: out,
	orderSets: orderSets.concat(grammarOrder),
	vocab,
	patterns,
	dialogues,
	grammarPoints,
	quiz: D.quiz || [],
	listenQuestions: LISTEN_QUESTIONS,
	listenRoles: LISTEN_ROLES,
	firstText: UNIT_DIALOGUE,
	unitTexts: UNIT_TEXTS
}));
export {};
