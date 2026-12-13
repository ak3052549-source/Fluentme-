// A2 U1's three points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U1_GRAMMAR: any[] = [
    {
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
            { "label": "طلب من شخص", "example": "Could you help me? / Could you say that again?" },
            { "label": "طلب شيء لنفسك", "example": "Could I borrow your pen? / Could I have a glass of water?" },
            { "label": "موافقة", "example": "Sure. / Of course. / Yes, here you are." },
            { "label": "رفض مؤدب", "example": "Sorry, I can't. / Sorry, not now." }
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
                "options": ["Could", "Do", "Are", "Is"],
                "answer": 0,
                "why": "الطلب المؤدب يبدأ بـ Could you."
            },
            {
                "kind": "choice",
                "q": "___ I use your phone for a minute?",
                "options": ["Could", "Am", "Do", "Have"],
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
                "tokens": ["your pen", "Could", "lend", "you", "me"],
                "answer": "Could you lend me your pen?",
                "why": "Could ثم you ثم الفعل ثم me ثم الشيء."
            },
            {
                "kind": "choice",
                "q": "Could you say that again? — ___.",
                "options": ["Of course", "Not at all", "You're welcome", "Yes, I am"],
                "answer": 0,
                "why": "الموافقة على الطلب: Of course."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب من زميلك أن يعيد ما قاله بلطف.",
                "accept": ["Could you repeat that?", "Could you repeat that, please?", "Could you say that again?", "Could you say that again, please?"],
                "why": "Could you repeat that, please?"
            }
        ],
        "quiz_ids": []
    },
    {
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
            { "label": "أنا", "example": "I introduced myself. / I did it by myself." },
            { "label": "أنت", "example": "Help yourself to coffee. / Did you paint it by yourself?" },
            { "label": "هو وهي", "example": "He hurt himself. / She introduced herself." },
            { "label": "نحن وهم", "example": "We enjoyed ourselves. / They introduced themselves." }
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
                "options": ["herself", "her", "hers", "she"],
                "answer": 0,
                "why": "الفاعل والمفعول شخص واحد، فنستخدم herself."
            },
            {
                "kind": "choice",
                "q": "We enjoyed ___ at the party.",
                "options": ["ourselves", "our", "us", "we"],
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
                "tokens": ["myself", "I", "introduced", "to the team"],
                "answer": "I introduced myself to the team.",
                "why": "الفعل ثم الضمير الانعكاسي ثم to."
            },
            {
                "kind": "choice",
                "q": "Did you paint the room by ___?",
                "options": ["yourself", "you", "your", "myself"],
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
    },
];

export const A2U1_DIALOGUES = [
    {
        "id": "D45",
        "title_ar": "الوصول والتعريف بالنفس",
        "title_en": "Arriving and meeting a colleague",
        "scene_ar": "أول يوم لك في عمل جديد. زميل يستقبلك في المدخل.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. Are you our new colleague?", "ar": "مرحبًا. هل أنت زميلنا الجديد؟" },
            { "who": "A", "en": "Yes. I'm here for my first day.", "ar": "نعم. أنا هنا من أجل يومي الأول." },
            { "who": "B", "en": "Welcome. I'm Omar. Nice to meet you.", "ar": "أهلًا بك. أنا عمر. سعيد بلقائك." },
            { "who": "A", "en": "Nice to meet you too. Sorry, could you say that again?", "ar": "سعيد بلقائك أيضًا. عذرًا، هل يمكنك أن تقول ذلك مرة أخرى؟" },
            { "who": "B", "en": "Omar. Could I see your badge?", "ar": "عمر. هل يمكنني أن أرى بطاقتك؟" },
            { "who": "A", "en": "Here it is. Could I have my badge for the entrance?", "ar": "تفضل. هل يمكنني الحصول على بطاقتي للمدخل؟" },
            { "who": "B", "en": "Of course. The office is on the third floor.", "ar": "طبعًا. المكتب في الطابق الثالث." },
            { "who": "A", "en": "Thank you. Is the manager in a meeting?", "ar": "شكرًا. هل المدير في اجتماع؟" },
            { "who": "B", "en": "Yes, until eleven. The team is with him.", "ar": "نعم، حتى الحادية عشرة. الفريق معه." },
            { "who": "A", "en": "I'm glad to meet you. Could you introduce me to the team later?", "ar": "أنا مسرور بلقائك. هل يمكنك أن تعرّفني على الفريق لاحقًا؟" }
        ]
    },
    {
        "id": "D46",
        "title_ar": "النموذج والتوقيع",
        "title_en": "The form and the signature",
        "scene_ar": "عند مكتب الاستقبال. زميل يعطيك نموذج أول يوم ويشرح لك ما تكتبه.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "This is the form for your first day.", "ar": "هذا نموذج يومك الأول." },
            { "who": "A", "en": "Thank you. Could you help me with this form?", "ar": "شكرًا. هل يمكنك مساعدتي في هذا النموذج؟" },
            { "who": "B", "en": "Of course. Write your name and sign here.", "ar": "طبعًا. اكتب اسمك ووقّع هنا." },
            { "who": "A", "en": "Could I borrow a pen? I have nothing to write with.", "ar": "هل يمكنني استعارة قلم؟ لا يوجد شيء أكتب به." },
            { "who": "B", "en": "Sure. Here you are. And this is your signature.", "ar": "بالتأكيد. تفضل. وهذا هو توقيعك." },
            { "who": "A", "en": "Sorry, could you speak slowly, please?", "ar": "عذرًا، هل يمكنك أن تتحدث ببطء من فضلك؟" },
            { "who": "B", "en": "Of course. Sign here, and write the date there.", "ar": "طبعًا. وقّع هنا، واكتب التاريخ هناك." },
            { "who": "A", "en": "I don't understand this word. What does it mean?", "ar": "لا أفهم هذه الكلمة. ماذا تعني؟" },
            { "who": "B", "en": "It means the day you start. How do you spell your name?", "ar": "تعني اليوم الذي تبدأ فيه. كيف تتهجّى اسمك؟" },
            { "who": "A", "en": "Could you explain it again? I can't hear you well.", "ar": "هل يمكنك شرحه مرة أخرى؟ لا أسمعك جيدًا." }
        ]
    },
    {
        "id": "D47",
        "title_ar": "الاستراحة والفريق",
        "title_en": "The break and the team",
        "scene_ar": "في استراحة القهوة. زميل يسألك عن يومك وما ستفعله بعد الظهر.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "We have a break at eleven. Help yourself to coffee.", "ar": "لدينا استراحة في الحادية عشرة. تفضّل وخذ قهوة بنفسك." },
            { "who": "A", "en": "Thank you. Could I have a photocopy of this document?", "ar": "شكرًا. هل يمكنني الحصول على نسخة من هذا المستند؟" },
            { "who": "B", "en": "Sure. Reception can help you. The printer is loud but it works.", "ar": "بالتأكيد. الاستقبال يمكنه مساعدتك. الطابعة عالية الصوت لكنها تعمل." },
            { "who": "A", "en": "I introduced myself to the team this morning.", "ar": "عرّفت نفسي على الفريق هذا الصباح." },
            { "who": "B", "en": "Good. Are you busy this afternoon?", "ar": "جيد. هل أنت مشغول بعد الظهر؟" },
            { "who": "A", "en": "No, I'm free after lunch. Anything else I should do?", "ar": "لا، أنا متفرّغ بعد الغداء. هل هناك شيء آخر عليّ فعله؟" },
            { "who": "B", "en": "Could you send an email to the customer?", "ar": "هل يمكنك إرسال بريد إلكتروني إلى العميل؟" },
            { "who": "A", "en": "Sure. I didn't notice the sign, but the office is quiet now.", "ar": "بالتأكيد. لم ألاحظ اللافتة، لكن المكتب هادئ الآن." },
            { "who": "B", "en": "Is that clear? Don't worry about the old mistake.", "ar": "هل هذا واضح؟ لا تقلق بشأن الخطأ القديم." },
            { "who": "A", "en": "Yes. I'm early tomorrow, so I can start at eight.", "ar": "نعم. سأكون مبكرًا غدًا، فأستطيع البدء في الثامنة." }
        ]
    }
];
