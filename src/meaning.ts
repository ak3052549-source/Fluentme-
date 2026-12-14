// Two words that mean the same thing must never sit in one option set.
//
// The fault this prevents: "hello" offered with both مرحبًا and أهلًا, where a
// learner who picks the other right answer is marked wrong. It is the worst
// thing a quiz can do, and it is invisible to a check that only compares the
// strings, because the two glosses are written differently.
//
// So the distractors are drawn through this file: a candidate whose meaning is
// the same as the key's is skipped. Two ways of being the same are covered -
// the same gloss written two ways (أهلاً / أهلاً (غير رسمية)), and two different
// words that carry one meaning (hello / hi, bye / goodbye, please / لو سمحت).
import { D } from './data';

// Words that mean the same, recorded as families. The bank records a gloss per
// word, not a meaning, so the families the bank cannot express live here.
const EN_FAMILIES: string[][] = [
    ['hello', 'hi', 'hey'],
    ['bye', 'goodbye', 'farewell'],
    ['please', 'kindly'],
    ['sorry', 'excuse me', 'pardon'],
    ['thanks', 'thank you'],
    ['big', 'large'],
    ['small', 'little'],
    ['fast', 'quick'],
    ['begin', 'start'],
    ['end', 'finish'],
    ['buy', 'purchase'],
    ['speak', 'talk'],
    ['look', 'see', 'watch'],
    ['shop', 'store'],
    ['flat', 'apartment'],
    ['film', 'movie'],
    ['taxi', 'cab'],
    ['phone', 'telephone'],
    ['sick', 'ill'],
    ['near', 'close'],
    ['under', 'below'],
    ['almost', 'nearly'],
    ['choose', 'pick'],
    ['wrong', 'mistake'],
    ['too', 'also'],
    ['well', 'fine'],
    ['home', 'house'],
    ['road', 'way'],
    ['sport', 'exercise'],
    ['hot', 'spicy'],
    ['long', 'tall'],
    ['ice', 'snow'],
    ['class', 'row'],
    ['desk', 'office'],
    ['no', 'not'],
    ['past', 'after'],
    ['before', 'ago'],
    ['pair', 'husband'],
    ['all', 'every'],
    ['any', 'which'],
    ['arrange', 'reschedule'],
    ['reply', 'answer'],
];

// The same, on the Arabic side, written the way the bank writes a gloss.
const AR_FAMILIES: string[][] = [
    ['مرحبا', 'اهلا', 'اهلا وسهلا'],
    ['مع السلامه', 'وداعا', 'الى اللقاء'],
    ['من فضلك', 'لو سمحت'],
    ['اسف', 'معذره'],
    ['شكرا', 'شكرا لك'],
    ['نقود', 'مال'],
    ['هاتف', 'تليفون'],
    ['بيت', 'منزل'],
    ['عمل', 'وظيفه'],
    ['طعام', 'اكل'],
];

export function normGloss(s: string): string {
    let out = String(s || '').normalize('NFKD');
    // every combining mark, not only the harakat: the hamza above in أهلاً is
    // U+0654, and it changes the string without changing the word.
    out = out.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
    out = out.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    out = out.replace(/[^\w\u0600-\u06FF]+/g, ' ').replace(/\s+/g, ' ').trim();
    return out;
}

function normEn(s: string): string {
    return String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function inFamily(list: string[][], key: string): string[] {
    for (const f of list) {
        if (f.indexOf(key) >= 0) return f;
    }
    return [];
}

/** Do these two glosses mean the same thing? */
export function sameGloss(a: string, b: string): boolean {
    const na = normGloss(a);
    const nb = normGloss(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    const fa = inFamily(AR_FAMILIES, na);
    return fa.length > 0 && fa.indexOf(nb) >= 0;
}

/** Do these two English headwords mean the same thing? */
export function sameEnglish(a: string, b: string): boolean {
    const na = normEn(a);
    const nb = normEn(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    const fa = inFamily(EN_FAMILIES, na);
    return fa.length > 0 && fa.indexOf(nb) >= 0;
}

/** Two headwords whose bank glosses mean the same thing. */
export function sameWord(a: any, b: any): boolean {
    if (!a || !b) return false;
    return sameEnglish(a.en, b.en) || sameGloss(a.ar, b.ar);
}

/** The glosses a distractor may not repeat: the key's own meaning. */
export function avoidGlosses(w: any): string[] {
    const out: string[] = [];
    for (const x of (D.vocab || []) as any[]) {
        if (!x || x.id === w.id) continue;
        if (sameWord(x, w)) out.push(x.ar);
    }
    return out;
}
