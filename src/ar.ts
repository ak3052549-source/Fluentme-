// Arabic UI text: Arabic-Indic digits, weekday initials, and the plural forms
// the interface needs. Latin digits stay only inside English learning content.

const DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function fmt(n: number | string): string {
    return String(n).replace(/[0-9]/g, (d) => DIGITS[Number(d)]);
}

// getDay(): 0 is Sunday.
const WEEKDAY_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const INITIAL: Record<string, string> = {
    الأحد: 'ح',
    الاثنين: 'ن',
    الثلاثاء: 'ث',
    الأربعاء: 'ر',
    الخميس: 'خ',
    الجمعة: 'ج',
    السبت: 'س',
};

export function weekLetter(day: number): string {
    const name = WEEKDAY_AR[day];
    return (name && INITIAL[name]) || '';
}

// A wrong initials table must never ship: every letter has to belong to the
// weekday it stands for, and the week has to start on Sunday.
export function checkWeekLetters(): string | null {
    const want = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    const got = [0, 1, 2, 3, 4, 5, 6].map(weekLetter);
    if (got.join('') !== want.join('')) {
        return 'weekday initials read ' + got.join(' ') + ' but must read ' + want.join(' ');
    }
    const sunday = new Date(2026, 11, 13);
    if (sunday.getDay() !== 0 || weekLetter(sunday.getDay()) !== 'ح') {
        return 'Sunday does not map to ح';
    }
    return null;
}

const problem = checkWeekLetters();
if (problem) throw new Error('FluentMe weekday initials: ' + problem);

export function streakText(n: number): string {
    if (n <= 0) return 'لم تبدأ بعد';
    if (n === 1) return 'يوم واحد متتابع';
    if (n === 2) return 'يومان متتابعان';
    if (n <= 10) return fmt(n) + ' أيام متتابعة';
    return fmt(n) + ' يوم متتابع';
}

export function lessonsLeftText(n: number): string {
    if (n <= 0) return 'أتممت مهمة اليوم';
    if (n === 1) return 'يتبقى درس واحد لإتمام مهمة اليوم';
    if (n === 2) return 'يتبقى درسان لإتمام مهمة اليوم';
    if (n <= 10) return 'يتبقى ' + fmt(n) + ' دروس لإتمام مهمة اليوم';
    return 'يتبقى ' + fmt(n) + ' درسًا لإتمام مهمة اليوم';
}

// Review card wording. Words and grammar points are counted apart, because
// calling a word "عنصر" reads like a spreadsheet.
export function wordNoun(n: number): string {
    if (n === 1) return 'كلمة واحدة';
    if (n === 2) return 'كلمتان';
    if (n <= 10) return fmt(n) + ' كلمات';
    return fmt(n) + ' كلمة';
}

function grammarNoun(n: number): string {
    if (n === 1) return 'قاعدة واحدة';
    if (n === 2) return 'قاعدتان';
    if (n <= 10) return fmt(n) + ' قواعد';
    return fmt(n) + ' قاعدة';
}

export function dueText(words: number, grammar: number): string {
    if (words <= 0 && grammar <= 0) return 'لا مراجعة اليوم';
    // Only the dual takes the plural verb; the 3-10 and 11+ forms take the
    // feminine singular, and the verb follows whatever came last.
    const verb = 'بانتظارك';
    if (words > 0 && grammar > 0) return wordNoun(words) + ' و' + grammarNoun(grammar) + ' ' + verb;
    if (words > 0) return wordNoun(words) + ' ' + verb;
    return grammarNoun(grammar) + ' ' + verb;
}

// Missed listening questions. The number, the noun and the pronoun have to
// agree for every count, not just the one that happens to be on screen.
export function missCardText(n: number): string {
    if (n === 1) return 'سؤال واحد أخطأت فيه، قبل أي حوار جديد.';
    if (n === 2) return 'سؤالان أخطأت فيهما، قبل أي حوار جديد.';
    if (n <= 10) return fmt(n) + ' أسئلة أخطأت فيها، قبل أي حوار جديد.';
    return fmt(n) + ' سؤالًا أخطأت فيها، قبل أي حوار جديد.';
}

export function missLeftText(n: number): string {
    if (n <= 0) return 'أتممت';
    if (n === 1) return 'يتبقى سؤال واحد';
    if (n === 2) return 'يتبقى سؤالان';
    if (n <= 10) return 'يتبقى ' + fmt(n) + ' أسئلة';
    return 'يتبقى ' + fmt(n) + ' سؤالًا';
}

// The tile is 12.5px wide text; a parenthetical there is four pixels of curve
// and reads as noise. The tile shows the plain gloss and the word card, which
// has room, keeps the whole thing.
export function glossPlain(s: string): string {
    return String(s || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
}
