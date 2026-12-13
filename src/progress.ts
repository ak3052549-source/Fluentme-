// Progress store. localStorage throws inside sandboxed frames, so it falls
// back to memory and the app still works for the session.

export type Progress = {
    xp: number;
    streak: number;
    lastDay: string;
    lessons: Record<string, { score: number; total: number; day: string }>;
    weak: Record<string, number>;
    seen: Record<string, number>;
    placement: string;
    days: Record<string, number>;
    paid: Record<string, number>;
    placed: boolean;
    srs: Record<string, { due: string; ivl: number; ease: number; reps: number }>;
    // A unit's exam is the gate: the next unit opens only when this is passed.
    units: Record<string, { passed: boolean; day: string }>;
    // Steps finished inside a unit: a grammar point's id, or "D:<unit>" for its
    // conversation. The exam is read from units, not from here.
    steps: Record<string, number>;
};

const KEY = 'fm3';
const blank: Progress = { xp: 0, streak: 0, lastDay: '', lessons: {}, weak: {}, seen: {}, placement: '', days: {}, paid: {}, placed: false, srs: {}, units: {}, steps: {} };

let memory: Progress | null = null;
let storageOk = true;

export function dayKey(back = 0): string {
    const d = new Date();
    d.setDate(d.getDate() - back);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

export function today(): string {
    return dayKey(0);
}

export function load(): Progress {
    if (memory) return memory;
    try {
        const raw = window.localStorage.getItem(KEY);
        memory = raw ? { ...blank, ...JSON.parse(raw) } : { ...blank };
    } catch (e) {
        storageOk = false;
        memory = { ...blank };
    }
    return memory;
}

export function save(p: Progress) {
    memory = p;
    try {
        window.localStorage.setItem(KEY, JSON.stringify(p));
    } catch (e) {
        storageOk = false;
    }
}

export function persists(): boolean {
    return storageOk;
}

export function touchDay(p: Progress): Progress {
    const t = today();
    if (p.lastDay === t) return p;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yst = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    const streak = p.lastDay === yst ? p.streak + 1 : 1;
    const days = { ...(p.days || {}) };
    days[t] = (days[t] || 0) + 1;
    return { ...p, lastDay: t, streak, days };
}

export function markWord(p: Progress, id: string, ok: boolean): Progress {
    const weak = { ...p.weak };
    if (ok) {
        if (weak[id]) {
            weak[id] = weak[id] - 1;
            if (weak[id] <= 0) delete weak[id];
        }
    } else {
        weak[id] = (weak[id] || 0) + 1;
    }
    const seen = { ...p.seen, [id]: (p.seen[id] || 0) + 1 };
    return { ...p, weak, seen };
}

export function weakList(p: Progress): string[] {
    return Object.keys(p.weak)
        .filter((k) => p.weak[k] > 0)
        .sort((a, b) => p.weak[b] - p.weak[a]);
}
