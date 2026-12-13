// Comprehension questions for the dialogues in the content bank. Three per
// dialogue, answered after listening, with the transcript hidden until asked
// for.

export type LQ = { q: string; options: string[]; answer: number; why: string };

export const LISTEN_QUESTIONS: Record<string, LQ[]> = {
    D1: [
        {
            q: 'ماركو منين؟',
            options: ['إيطاليا', 'مصر', 'إسبانيا', 'فرنسا'],
            answer: 0,
            why: 'بيقول: I\'m from Italy.',
        },
        {
            q: 'أحمد بيشتغل إيه؟',
            options: ['مهندس', 'مدرّس', 'طبيب', 'طالب'],
            answer: 0,
            why: 'بيقول: I\'m an engineer.',
        },
        {
            q: 'هل دي أول مرة لأحمد في المدينة؟',
            options: ['أيوه، أول مرة', 'لأ، زارها قبل كده', 'هو من المدينة نفسها', 'مش بيقول'],
            answer: 0,
            why: 'سأله: Is it your first time here? ورد: Yes, it is.',
        },
    ],
    D2: [
        {
            q: 'طلب إيه؟',
            options: ['قهوة كبيرة وكيكة شوكولاتة', 'شاي صغير وساندويتش', 'قهوة صغيرة وكيكة', 'عصير وكيكة'],
            answer: 0,
            why: 'طلب Large coffee و piece of chocolate cake.',
        },
        {
            q: 'الحساب كان كام؟',
            options: ['٩ دولار و٣٠ سنت', '٩ دولار', '١٩ دولار', '٣ دولار و٩٠'],
            answer: 0,
            why: 'الويتر قال: Nine dollars thirty.',
        },
        {
            q: 'طلب حاجة تانية مع القهوة؟',
            options: ['لأ، خلاص', 'أيوه قهوة تانية', 'أيوه كيكة تانية', 'طلب مياه'],
            answer: 0,
            why: 'قال: No, thank you.',
        },
    ],
    D3: [
        {
            q: 'بيدور على إيه؟',
            options: ['جاكيت', 'بنطلون', 'قميص', 'حذاء'],
            answer: 0,
            why: 'بيقول: I\'m looking for a jacket.',
        },
        {
            q: 'المقاس إيه؟',
            options: ['Medium', 'Small', 'Large', 'Extra large'],
            answer: 0,
            why: 'رد على السؤال بـ Medium.',
        },
        {
            q: 'دفع كام في الآخر؟',
            options: ['٥٠ دولار', '٨٠ دولار', '٩٠ دولار', '١٥ دولار'],
            answer: 0,
            why: 'الجاكيت الغالي ٨٠، فطلب أرخص، وخد اللي بـ ٥٠.',
        },
    ],
};
