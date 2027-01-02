// Every stored answer index in the data is 0, so any screen that shows the
// options in stored order puts the right answer first on every question and
// teaches the learner to tap the top button. This orders them from a key.
//
// Two properties, and they pull in opposite directions:
//   within a session, one item keeps one order - options must never reorder
//     under a learner who is mid-answer;
//   across sessions, the arrangement is fresh - a fixed order per item is a
//     position a class sharing notes can write down.
// So the seed is the item's key plus a salt made once per browser session and
// kept in sessionStorage. The salt is read once and held in memory, so a render
// cannot change it.
//
// The diagnostic behind this: the data puts the correct answer first in 799 of
// 885 lesson rows, 90.3 per cent. This helper is what makes that harmless, and a
// surface that shows options without it - a static build, a print view, a test
// harness - hands the learner that 90.3 per cent. If the shuffle is ever off,
// that number is what is behind the door.
//
// Not used for the unit exam: that one shuffles per attempt on purpose, so a
// retake is not the same paper. This is for the screens the learner returns to.
const SALT_KEY = 'fm.opt.salt';
let held: string | null = null;

export function sessionSalt(): string {
    if (held !== null) return held;
    try {
        const store = window.sessionStorage;
        const got = store.getItem(SALT_KEY);
        if (got) {
            held = got;
            return got;
        }
        const fresh = Math.random().toString(36).slice(2) + '.' + Date.now().toString(36);
        store.setItem(SALT_KEY, fresh);
        held = fresh;
        return fresh;
    } catch (e) {
        // No storage (a static build, a test harness): fall back to a salt that
        // is stable for the life of the page rather than to none at all.
        held = 'no-storage.' + Math.random().toString(36).slice(2);
        return held;
    }
}

export function orderOptions(key: string, options: string[], answer: number): { opts: string[]; ans: number } {
    if (!Array.isArray(options) || options.length < 2 || answer < 0 || answer >= options.length) {
        return { opts: options || [], ans: answer };
    }
    const seed = key + '#' + sessionSalt();
    const idx = options.map((_: string, n: number) => n);
    let h = 2166136261 >>> 0;
    for (let n = 0; n < seed.length; n += 1) {
        h = (h ^ seed.charCodeAt(n)) >>> 0;
        h = Math.imul(h, 16777619) >>> 0;
    }
    for (let n = idx.length - 1; n > 0; n -= 1) {
        h = (Math.imul(h ^ (h >>> 13), 2654435761) + 0x9e3779b9) >>> 0;
        const j = h % (n + 1);
        const t = idx[n];
        idx[n] = idx[j];
        idx[j] = t;
    }
    return { opts: idx.map((k: number) => options[k]), ans: idx.indexOf(answer) };
}
