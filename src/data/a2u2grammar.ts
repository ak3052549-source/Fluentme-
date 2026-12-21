// A2 U2's two points: one and ones (the shop's way of naming an item without
// repeating it) and too / enough (the shop's way of saying a size is wrong).
export const A2U2_GRAMMAR: any[] = [
    {
        "id": "A2G3",
        "order": 64,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "G4",
        "title_ar": "one و ones بدل تكرار الاسم",
        "title_en": "one and ones instead of repeating the noun",
        "book_ref": "",
        "rule_ar": "نستخدم one بدل الاسم المفرد الذي ذكرناه من قبل، و ones بدل الجمع:\nI'd like the leather one.\nوبعد الصفة أو بعد this و that و the نضع one ولا نكرر الاسم:\nthe large one\n،\nthese ones.\nوفي السؤال عن الاختيار نقول\nwhich one\n؟",
        "forms": [
            { "label": "مفرد", "example": "the leather one / a large one / this one" },
            { "label": "جمع", "example": "the wool ones / looser ones / these ones" },
            { "label": "سؤال", "example": "Which one? / Which ones do you want?" },
            { "label": "بعد صفة", "example": "I'd like a large one. / Do you have cotton ones?" }
        ],
        "common_mistake_ar": "الخطأ|\nI'd like the leather.\nالصواب|\nI'd like the leather one.\n",
        "example": "I'd like the leather one. / These socks are too tight. Do you have looser ones? / Which one do you prefer, the cotton or the wool?",
        "examples": [
            "I'd like the leather one.",
            "These socks are too tight. Do you have looser ones?",
            "Which one do you prefer, the cotton or the wool?"
        ],
        "exercises": [
            { "kind": "choice", "q": "I'd like the blue ___.", "options": ["one", "ones", "it", "them"], "answer": 0, "why": "المفرد المذكور سابقًا يعود بـ one." },
            { "kind": "choice", "q": "These shoes are small. Do you have larger ___?", "options": [ "one", "them","ones", "some"], "answer": 2, "why": "الجمع يعود بـ ones." },
            { "kind": "fix", "wrong": "I'd like the black.", "accept": ["I'd like the black one.", "I'd like the black one"], "why": "بعد الصفة نضع one بدل تكرار الاسم." },
            { "kind": "order", "tokens": ["do", "you", "one", "Which", "?", "prefer"], "answer": "Which one do you prefer?", "why": "السؤال عن الاختيار: Which one." },
            { "kind": "choice", "q": "This shirt is too big. Could I see a smaller ___?", "options": [ "ones","one", "it", "this"], "answer": 1, "why": "المفرد يعود بـ one." },
            { "kind": "say", "prompt_ar": "تطلب من البائع مقاسًا أكبر من دون تكرار كلمة القميص.", "accept": ["Do you have a larger one?", "Could I have a larger one?", "Do you have larger ones?"], "why": "Do you have a larger one?" }
        ],
        "quiz_ids": []
    },
    {
        "id": "A2G4",
        "order": 65,
        "level": "A2",
        "unit": "A2U2",
        "block": "E",
        "family": "G48",
        "title_ar": "too و enough",
        "title_en": "too and enough",
        "book_ref": "",
        "rule_ar": "too تعني أكثر من اللازم، فتقول إن الشيء لا يناسبك:\nIt's too tight.\nو enough تعني بالقدر الكافي، وتأتي بعد الصفة:\nIt's not big enough.\nولا نستخدم very مكان too، لأن very تصف ولا تشكو.",
        "forms": [
            { "label": "أكثر من اللازم", "example": "It's too tight. / These are too small." },
            { "label": "ليس بالقدر الكافي", "example": "It's not big enough. / The queue is not short enough." },
            { "label": "كمية", "example": "too much money / too many people" },
            { "label": "بعدها", "example": "too + صفة / صفة + enough" }
        ],
        "common_mistake_ar": "الخطأ|\nIt's very tight for me.\nالصواب|\nIt's too tight for me.\n",
        "example": "It's too tight. / It's not big enough. / These shoes are too small for me.",
        "examples": [
            "It's too tight.",
            "It's not big enough.",
            "These shoes are too small for me."
        ],
        "exercises": [
            { "kind": "choice", "q": "This jacket is ___ small. I need a larger size.", "options": [ "very", "enough", "much","too"], "answer": 3, "why": "الشكوى من المقاس تكون بـ too." },
            { "kind": "choice", "q": "The shirt is not big ___.", "options": [ "too", "very","enough", "much"], "answer": 2, "why": "enough تأتي بعد الصفة." },
            { "kind": "fix", "wrong": "It's very expensive for me.", "accept": ["It's too expensive for me."], "why": "الشكوى من السعر تكون بـ too لا very." },
            { "kind": "order", "tokens": ["enough", "not", "It's", "big"], "answer": "It's not big enough.", "why": "not ثم الصفة ثم enough." },
            { "kind": "choice", "q": "There are ___ people in the queue today.", "options": ["too many", "too much", "enough many", "very much"], "answer": 0, "why": "مع الجمع المعدود نستخدم too many." },
            { "kind": "say", "prompt_ar": "تقول للبائع إن المقاس ضيّق جدًا.", "accept": ["It's too tight.", "This one is too tight.", "It is too tight."], "why": "It's too tight." }
        ],
        "quiz_ids": []
    }
];

export const A2U2_DIALOGUES = [
    {
        "id": "D48",
        "title_ar": "في المتجر: المقاس",
        "title_en": "In the shop: the size",
        "scene_ar": "أنت في متجر ملابس. تريد قميصًا بمقاسك، والموظف يساعدك.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. The assistant is busy, but I can help you.", "ar": "مرحبًا. الموظف مشغول، لكنني أستطيع مساعدتك." },
            { "who": "A", "en": "Thank you. Do you have this shirt in a medium?", "ar": "شكرًا. هل لديكم هذا القميص بمقاس وسط؟" },
            { "who": "B", "en": "Let me check the label and the tag. This one is a large.", "ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير." },
            { "who": "A", "en": "It's too tight. Do you have a larger one?", "ar": "إنه ضيّق جدًا. هل لديكم واحد أكبر؟" },
            { "who": "B", "en": "Yes. The fitting room is next to the mirror.", "ar": "نعم. غرفة القياس بجانب المرآة." },
            { "who": "A", "en": "Thank you. Could I try it on?", "ar": "شكرًا. هل يمكنني تجربته؟" },
            { "who": "B", "en": "Of course. How does it fit?", "ar": "طبعًا. كيف يناسبك المقاس؟" },
            { "who": "A", "en": "It's a little loose. And where are the boots and the socks?", "ar": "إنه واسع قليلًا. وأين الأحذية الطويلة والجوارب؟" },
            { "who": "B", "en": "On the shelf, next to the belts.", "ar": "على الرف، بجانب الأحزمة." }
        ]
    },
    {
        "id": "D49",
        "title_ar": "نفس الحوار، بسرعة طبيعية",
        "title_en": "The same exchange, at natural speed",
        "scene_ar": "نفس المتجر ونفس الحوار، لكن بسرعة الكلام العادية.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. The assistant at the door said you were looking for a shirt.", "ar": "مرحبًا. قال الموظف عند الباب إنك تبحث عن قميص." },
            { "who": "A", "en": "Yes. Do you have this one in a medium?", "ar": "نعم. هل لديكم هذا بمقاس وسط؟" },
            { "who": "B", "en": "Let me check the label and the tag. This one is a large.", "ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير." },
            { "who": "A", "en": "It's too tight around the shoulders. Do you have a larger size?", "ar": "إنه ضيّق جدًا عند الكتفين. هل لديكم مقاس أكبر؟" },
            { "who": "B", "en": "Here is a large. The boots and the belts are on the shelf behind you, and the fitting room is next to the mirror.", "ar": "هذا مقاس كبير. الأحذية الطويلة والأحزمة على الرف خلفك، وغرفة القياس بجانب المرآة." },
            { "who": "A", "en": "Thank you. Could I try it on?", "ar": "شكرًا. هل يمكنني تجربته؟" },
            { "who": "B", "en": "Of course. How does it fit?", "ar": "طبعًا. كيف يناسبك المقاس؟" },
            { "who": "A", "en": "It's a little loose, but the quality is good. Is it cotton or wool?", "ar": "إنه واسع قليلًا، لكن الجودة جيدة. هل هو قطن أم صوف؟" },
            { "who": "B", "en": "That one is cotton. We sell the wool ones too, and the leather jackets are near the door. Which brand do you want?", "ar": "هذا قطن. نحن نبيع الصوف أيضًا، والسترات الجلدية قرب الباب. أي ماركة تريد؟" },
            { "who": "A", "en": "I can't choose. Could you pick one for me?", "ar": "لا أستطيع الاختيار. هل يمكنك أن تنتقي واحدة لي؟" },
            { "who": "B", "en": "Take it to the counter. The cashier will tell you the total, and there is a discount on the second one. The socks are on sale today.", "ar": "خذه إلى الطاولة. أمين الصندوق سيخبرك بالمجموع، وهناك خصم على الثاني. الجوارب في التخفيضات اليوم." },
            { "who": "A", "en": "Is the queue long? Can I pay by card, or do I need cash?", "ar": "هل الطابور طويل؟ هل يمكنني الدفع بالبطاقة، أم أحتاج نقدًا؟" },
            { "who": "B", "en": "Card or cash, both are fine. Keep the receipt, because you can return it, get a refund, or exchange it, and every coat has a warranty.", "ar": "البطاقة أو النقد، كلاهما مناسب. احتفظ بالإيصال، لأنك تستطيع إرجاعه أو استرداد المال أو استبداله، ولكل معطف ضمان." },
            { "who": "A", "en": "Good. I don't want to spend too much today, and I left my wallet at home. And the basket and the trolley are by the door?", "ar": "جيد. لا أريد أن أصرف كثيرًا اليوم، وتركت محفظتي في البيت. والسلّة وعربة التسوّق قرب الباب؟" },
            { "who": "B", "en": "Yes. The service here is slow, but the offer lasts all week, and this store is bigger than the one in the mall.", "ar": "نعم. الخدمة هنا بطيئة، لكن العرض مستمر طوال الأسبوع، وهذا المتجر أكبر من الذي في المركز التجاري." }
        ]
    },
    {
        "id": "D50",
        "title_ar": "الإرجاع والاستبدال",
        "title_en": "Returning and exchanging",
        "scene_ar": "بعد يومين. تعود إلى المتجر لإرجاع سترة لم تناسبك.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Hello. I'd like to return this jacket.", "ar": "مرحبًا. أريد إرجاع هذه السترة." },
            { "who": "B", "en": "Do you have the receipt?", "ar": "هل معك الإيصال؟" },
            { "who": "A", "en": "Yes, here it is. Can I exchange it for a larger one?", "ar": "نعم، تفضل. هل يمكنني استبدالها بواحدة أكبر؟" },
            { "who": "B", "en": "Of course, or a refund in cash if you prefer. The total is on the receipt.", "ar": "طبعًا، أو استرداد المال نقدًا إن فضّلت. المجموع مكتوب على الإيصال." },
            { "who": "A", "en": "I'd like the same one in wool. Is this one wool?", "ar": "أريد نفسها من الصوف. هل هذه صوف؟" },
            { "who": "B", "en": "That one is cotton. We only sell the wool ones in this store, and they are better quality. The leather jackets are near the door.", "ar": "تلك قطن. نحن نبيع الصوف فقط في هذا المتجر، وجودته أفضل. السترات الجلدية قرب الباب." },
            { "who": "A", "en": "Could you pick a medium for me? I can't choose between the two brands.", "ar": "هل يمكنك أن تنتقي لي مقاس وسط؟ لا أستطيع الاختيار بين الماركتين." },
            { "who": "B", "en": "Take your time. The offer lasts all week, there is a discount on the second one, and every coat has a warranty.", "ar": "خذ وقتك. العرض مستمر طوال الأسبوع، وهناك خصم على الثاني، ولكل معطف ضمان." },
            { "who": "A", "en": "I paid by card last time. Do I get the money back on the card?", "ar": "دفعت بالبطاقة آخر مرة. هل يعود المال إلى البطاقة؟" },
            { "who": "B", "en": "Yes. The cashier at the counter will do it, and the queue is short now.", "ar": "نعم. أمين الصندوق عند الطاولة سيفعل ذلك، والطابور قصير الآن." },
            { "who": "A", "en": "Thank you. I don't want to spend more today, and I forgot my wallet.", "ar": "شكرًا. لا أريد أن أصرف أكثر اليوم، وقد نسيت محفظتي." },
            { "who": "B", "en": "No problem. The basket and the trolley go by the door, the sale items are at the back, and the service desk is there. This store is bigger than the one in the mall.", "ar": "لا مشكلة. السلّة وعربة التسوّق عند الباب، وسلع التخفيضات في الخلف، ومكتب الخدمة هناك. هذا المتجر أكبر من الذي في المركز التجاري." }
        ]
    }
];
