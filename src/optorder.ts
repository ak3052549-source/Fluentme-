// Every stored answer index in the data is 0, so any screen that shows the
// options in stored order puts the right answer first on every question and
// teaches the learner to tap the top button. This orders them from a key:
// the same item looks the same on every render and every visit, but two
// items do not share an order, so position says nothing about the answer.
//
// Not used for the unit exam: that one shuffles per attempt on purpose, so a
// retake is not the same paper. This is for the screens the learner returns to.
export function orderOptions(key: string, options: string[], answer: number): { opts: string[]; ans: number } {
    if (!Array.isArray(options) || options.length < 2 || answer < 0 || answer >= options.length) {
        return { opts: options || [], ans: answer };
    }
    const idx = options.map((_: string, n: number) => n);
    let h = 2166136261 >>> 0;
    for (let n = 0; n < key.length; n += 1) {
        h = (h ^ key.charCodeAt(n)) >>> 0;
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
