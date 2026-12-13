// Placement test bank: four bands, six items each, so the adaptive walk has
// slack at every step. A1 and A2 items come from the vocabulary and grammar we
// already teach; B1 and B2 items were written for this test around the same
// grammar spine.

export type Band = 'A1' | 'A2' | 'B1' | 'B2';

export type PItem = {
    id: string;
    level: Band;
    q: string;
    en?: boolean;
    options: string[];
    answer: number;
    why: string;
    point?: string;
};

export const BANDS: Band[] = ['A1', 'A2', 'B1', 'B2'];

export const BAND_LABEL: Record<Band, string> = {
    A1: 'مبتدئ',
    A2: 'أساسي',
    B1: 'فوق المتوسط',
    B2: 'متقدم',
};

export const PLACEMENT: PItem[] = [
    // ---- A1
    { id: 'p1', level: 'A1', q: 'My brother ___ a doctor.', en: true, options: ['am', 'is', 'are', 'be'], answer: 1, why: 'مع الاسم المفرد (my brother) نستخدم is.', point: 'G11' },
    { id: 'p2', level: 'A1', q: '___ is my brother. (هو)', en: true, options: ['He', 'She', 'It', 'They'], answer: 0, why: 'للذكر نستخدم He.', point: 'G10' },
    { id: 'p3', level: 'A1', q: 'I ___ from Egypt.', en: true, options: ['is', 'am', 'are', 'be'], answer: 1, why: 'مع I نستخدم am دائمًا.', point: 'G11' },
    { id: 'p4', level: 'A1', q: 'She is my sister. ___ car is new.', en: true, options: ['His', 'Her', 'Their', 'Your'], answer: 1, why: 'ضمير الملكية للأنثى هو Her.', point: 'G19' },
    { id: 'p5', level: 'A1', q: '___ you a student?', en: true, options: ['Is', 'Am', 'Are', 'Do'], answer: 2, why: 'مع you نبدأ السؤال بـ Are.', point: 'G13' },
    { id: 'p6', level: 'A1', q: 'اختر معنى friend', options: ['طبيب', 'صديق', 'طالب', 'وظيفة'], answer: 1, why: 'friend = صديق، و doctor = طبيب.' },

    { id: 'p25', level: 'A1', q: 'I ___ at home yesterday.', en: true, options: ['was', 'were', 'am', 'be'], answer: 0, why: 'مع I في الماضي نستخدم was.', point: 'G47' },
    // ---- A2
    { id: 'p7', level: 'A2', q: 'I ___ to the market yesterday.', en: true, options: ['go', 'went', 'gone', 'going'], answer: 1, why: 'yesterday ماضٍ، وماضي go هو went.', point: 'G58' },
    { id: 'p8', level: 'A2', q: 'She ___ coffee every morning.', en: true, options: ['drink', 'drinks', 'drinking', 'drank'], answer: 1, why: 'مع she في المضارع البسيط نضيف s للفعل.', point: 'G32' },
    { id: 'p9', level: 'A2', q: 'There ___ two books on the table.', en: true, options: ['is', 'are', 'was', 'be'], answer: 1, why: 'المعدود الجمع (two books) يأخذ are.', point: 'G36' },
    { id: 'p10', level: 'A2', q: 'He is ___ than his brother. (أطول)', en: true, options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, why: 'المقارنة بين شخصين: taller than.', point: 'G43' },
    { id: 'p11', level: 'A2', q: 'I have lived here ___ 2019.', en: true, options: ['since', 'for', 'from', 'at'], answer: 0, why: 'since مع نقطة زمن محددة، و for مع مدة.' },
    { id: 'p12', level: 'A2', q: 'We ___ watch TV last night.', en: true, options: ["don't", "didn't", "doesn't", "aren't"], answer: 1, why: 'النفي في الماضي بـ didn\'t + المصدر.', point: 'G59' },

    // ---- B1
    { id: 'p13', level: 'B1', q: 'If it ___ tomorrow, we will stay home.', en: true, options: ['rains', 'will rain', 'rained', 'raining'], answer: 0, why: 'في الشرط الأول: المضارع البسيط بعد if، و will في جواب الشرط.' },
    { id: 'p14', level: 'B1', q: 'She has been working here ___ three years.', en: true, options: ['since', 'for', 'during', 'from'], answer: 1, why: 'for + مدة (three years) مع المضارع التام المستمر.' },
    { id: 'p15', level: 'B1', q: "I'd rather ___ at home tonight.", en: true, options: ['stay', 'staying', 'to stay', 'stayed'], answer: 0, why: "would rather يأتي بعده المصدر بدون to." },
    { id: 'p16', level: 'B1', q: 'The book ___ I read last week was amazing.', en: true, options: ['who', 'which', 'whose', 'where'], answer: 1, why: 'which تعود على غير العاقل (the book).' },
    { id: 'p17', level: 'B1', q: 'He asked me ___ I was ready.', en: true, options: ['that', 'if', 'which', 'who'], answer: 1, why: 'في الكلام المنقول للسؤال المغلق نستخدم if.' },
    { id: 'p18', level: 'B1', q: 'By the time we arrived, the film ___.', en: true, options: ['started', 'had started', 'has started', 'starts'], answer: 1, why: 'حدثان في الماضي: الأسبق يأخذ الماضي التام had started.' },

    // ---- B2
    { id: 'p19', level: 'B2', q: 'Had I known, I ___ differently.', en: true, options: ['would act', 'would have acted', 'had acted', 'will act'], answer: 1, why: 'شرط مستحيل في الماضي: would have + التصريف الثالث.' },
    { id: 'p20', level: 'B2', q: 'She suggested that he ___ the meeting.', en: true, options: ['attends', 'attend', 'attended', 'attending'], answer: 1, why: 'بعد suggest نستخدم المصدر المجرد (subjunctive): that he attend.' },
    { id: 'p21', level: 'B2', q: 'The report, ___ was published last week, caused a stir.', en: true, options: ['that', 'which', 'who', 'what'], answer: 1, why: 'بعد الفاصلة نستخدم which وليس that.' },
    { id: 'p22', level: 'B2', q: 'He is used to ___ up early.', en: true, options: ['get', 'getting', 'got', 'gets'], answer: 1, why: 'be used to يأتي بعده الاسم أو الفعل + ing.' },
    { id: 'p23', level: 'B2', q: 'Not until much later ___ the truth.', en: true, options: ['I realized', 'did I realize', 'I did realize', 'I had realized'], answer: 1, why: 'بعد Not until في بداية الجملة نقدّم الفعل المساعد: did I realize.' },
    { id: 'p24', level: 'B2', q: 'معنى "The plan fell through"', options: ['الخطة نجحت', 'الخطة فشلت', 'الخطة تأجلت', 'الخطة تغيّرت'], answer: 1, why: 'fall through = يفشل ولا يتم.' },
];

export function bank(level: Band): PItem[] {
    return PLACEMENT.filter((x) => x.level === level);
}

// 3 items per band. Advance when at least 2 of the 3 are right, stop early
// when all 3 are wrong, and add a 2 item confirmation at the band reached.
export type Walk = { items: PItem[]; level: Band; asked: number; right: number };

export function startWalk(): Walk {
    return { items: [], level: 'A1', asked: 0, right: 0 };
}
