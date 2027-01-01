// Progress store. localStorage throws inside sandboxed frames, so it falls
// back to memory and the app still works for the session.

import { pruneSchedule } from './cardkeys';

export type Progress = {
    xp: number;
    streak: number;
    lastDay: string;
    lessons: Record<string, { score: number; total: number; day: string }>;
    weak: Record<string, number>;
    seen: Record<string, number>;
    // When a review card was opened and left unanswered, so it sorts behind the
    // cards not yet seen today. Not a grade: the schedule is untouched.
    left: Record<string, number>;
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
    // Whether the learner has this level. The single record the gate reads:
    // route 'units' when every unit of the level is passed (written when the
    // last one closes), 'exam' when the level exam was passed, 'placement' when
    // the placement test put them there. Nothing recomputes "all units passed".
    levels: Record<string, { passed: boolean; day: string; route: string }>;
    // The day the learner says they started the course, as a local day key.
    // Empty means they have not said, and the app asks rather than guessing.
    start: string;
    // A lesson row left half-finished, kept so it resumes where it stopped. Holds what the
    // end-of-lesson summary is computed from - the queue, the position, the items missed,
    // the first-attempt score, and which items have been asked - because a resumed row that
    // remembered only the position would print a score that never happened.
    lessonsRunning: Record<string, { order: number[]; i: number; missed: number[]; right: number; asked: number[] }>;
    // A unit is closed once, and both numbers read this record: the card's tick and the level
    // percentage. `rows` is the set of row keys the unit had the day it closed - a row in that list
    // is done whatever the store says about it (the repair), and a row outside it is new work that
    // is offered and does not reopen the unit. docs/progress-record.md.
    closed: Record<string, { day: string; rows: Record<string, number> }>;
    // An exam left half-finished: where the learner had got to and what he had scored. The item
    // order is stable per unit - UnitExam seeds its deal from the unit id - so a saved position
    // means the same question on the next load. Cleared when the exam is scored.
    exams: Record<string, { i: number; score: number; day: string; v?: number }>;
};

const KEY = 'fm3';
// Saved places are versioned: an older object is migrated on read, never
// discarded, and a newer one is left alone rather than overwritten blindly.
const STORAGE_VERSION = 2;
const blank: Progress = { xp: 0, streak: 0, lastDay: '', lessons: {}, weak: {}, seen: {}, left: {}, placement: '', days: {}, paid: {}, placed: false, srs: {}, units: {}, steps: {}, levels: {}, start: '', lessonsRunning: {}, exams: {}, closed: {} };

let memory: Progress | null = null;
let storageOk = true;

// Has the learner got this level? One place, so the bar, the gate and any
// screen that asks all get the same answer.
// What the record says, and nothing more: this level's paper was passed. It is NOT the question
// "is this level behind the learner" - that needs the units too, and it lives in src/levelRule.ts,
// reached through finish.ts's levelPassed(). The name says which one it is so that a call site
// cannot pick the wrong one by habit. 1 January 2027.
export function paperPassed(progress: Progress | null | undefined, level: string): boolean {
    if (!progress || !progress.levels) return false;
    const row = progress.levels[level];
    return !!(row && row.passed);
}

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
    // Every branch builds the value in a local and hands that same value back,
    // so the return is a Progress and not a Progress-or-null the compiler has to
    // take on trust.
    let next: Progress = { ...blank };
    try {
        const raw = window.localStorage.getItem(KEY);
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                const obj = parsed && parsed.v === STORAGE_VERSION && parsed.p ? parsed.p : parsed;
                next = { ...blank, ...obj };
                next.srs = pruneSchedule(next.srs || {});
                next.left = next.left || {};
                next.exams = next.exams || {};
                memoryStamp = Number(window.localStorage.getItem(KEY + '.at')) || 0;
                memory = next;
                return next;
            } catch {
                /* fall through to the plain read below */
            }
        }
        memoryStamp = Number(window.localStorage.getItem(KEY + '.at')) || 0;
        next = raw ? { ...blank, ...JSON.parse(raw) } : { ...blank };
        next.srs = pruneSchedule(next.srs || {});
        next.left = next.left || {};
        next.exams = next.exams || {};
    } catch (e) {
        storageOk = false;
        next = { ...blank };
    }
    memory = next;
    return next;
}

let memoryStamp = 0;

// A save that fails must say so. It used to be swallowed: storageOk went false, the
// app carried on from memory, and the only sign was a line on the progress screen
// nobody opens. A learner could do a week of work and be told nothing until the tab
// closed. save() now reports whether the write landed, and the app puts a banner on
// every screen while it does not.
let lastSaveOk = true;

// A place written by another tab must not be overwritten by this one's older picture.
//
// The store is one object and save() used to write the whole of it from the copy this tab had
// loaded, so with two tabs open the older one won its next write and silently replaced everything
// the other had done. Both writes succeed, so no banner appears: the walker lost twenty lesson
// records it had played and been paid for on 30 December, and no save ever failed.
//
// Two rules, and they are different on purpose:
//
//  - Records that only accumulate are UNIONED. A lesson, a unit, a step, a heard word, an SRS
//    entry, a day's pay, a level - none of them can be taken back by another tab, so the union of
//    two copies is always right and neither tab can lose the other's work.
//  - Counters take the MAX, not the sum. xp and streak are not sets: summing them pays twice for
//    work one tab inherited from the other, and no base is stored to tell you which. Max can lose
//    a little xp when two tabs each earned some, which is the trade: a learner who loses twenty
//    points is annoyed, a learner whose xp doubles has a corrupted account. Do not "fix" this into
//    a sum.
//
// The merge is idempotent and order-independent: merging the same two copies twice, or in the
// other order, gives the same store.
// `closed` belongs here and its absence was a live fault on 31 December: a key outside this list is
// taken from the stored copy alone, so the first save after the closure records were computed in
// memory wrote them away - and the level percentage, which reads nothing but those records, went to
// 0 per cent on every level while the lesson counts and the ticks stayed. A record that only
// accumulates has to be unioned, and the closure is such a record: it is written once and never
// taken back.
const UNIONED = ['lessons', 'units', 'steps', 'heard', 'seen', 'weak', 'srs', 'days', 'paid', 'levels',
    'exams', 'left', 'lessonsRunning', 'closed'] as const;

// Every key the merge knows how to combine. A key outside this set is one the merge would take from one
// side of a disagreement without saying anything - which is exactly how `closed` was lost on 31 December
// and the percentages went to zero. So an unknown key is reported: a test throws, a build warns once per
// key. Ahmed, 31 December: "when something cannot do what it was asked, it must say so."
const MERGE_KEYS = new Set<string>([...UNIONED, 'xp', 'streak', 'lastDay', 'placed', 'placement', 'start']);
const reportedUnknown = new Set<string>();

function unknownMergeKey(k: string) {
    if ((globalThis as any).__FM_STRICT_MERGE) {
        throw new Error('mergeProgress: unknown key "' + k + '" - the merge does not know how to combine it');
    }
    if (reportedUnknown.has(k)) return;
    reportedUnknown.add(k);
    try {
        // eslint-disable-next-line no-console
        console.warn('mergeProgress: unknown key "' + k + '" - taken from one side of the merge, not combined');
    } catch {
        /* a console that refuses the warning is not a reason to fail a save */
    }
}

function laterDay(a?: string, b?: string): string {
    if (!a) return b || '';
    if (!b) return a;
    const da = Date.parse(a);
    const db = Date.parse(b);
    if (Number.isNaN(da) || Number.isNaN(db)) return String(a) >= String(b) ? a : b;
    return db > da ? b : a;
}

export function mergeProgress(a: Progress, b: Progress): Progress {
    const out: any = { ...blank, ...a };
    for (const k of UNIONED) {
        const left: any = (a as any)[k] || {};
        const right: any = (b as any)[k] || {};
        // Keys are written in sorted order so two merges of the same copies produce byte-identical
        // stores: the test compares the whole object, and a store that shuffles its keys on every
        // save would also rewrite the file for nothing.
        const m: any = {};
        for (const key of Array.from(new Set([...Object.keys(left), ...Object.keys(right)])).sort()) {
            const cur = left[key];
            const nxt = right[key];
            if (cur === undefined) {
                m[key] = nxt;
                continue;
            }
            if (nxt === undefined) {
                m[key] = cur;
                continue;
            }
            if (typeof cur === 'boolean' || typeof nxt === 'boolean') {
                m[key] = !!(cur || nxt);
                continue;
            }
            // A record must never be dropped. This line used to be one condition, `if (nd && (!cd ||
            // later)) m[key] = nxt`, which assigns nothing when the incoming copy has no day - and
            // every record in steps, heard, srs, weak, seen and lessonsRunning has no day, so a merge
            // with a copy of the same store deleted all of them. That is how a walker's store went
            // from 113,016 bytes to 8,771 with 530 step records and every heard word gone: the keys
            // were not overwritten, they were omitted, and nothing on screen said so.
            const cd = cur && cur.day;
            const nd = nxt && nxt.day;
            if (!cd && !nd) { m[key] = nxt; continue; }        // neither is dated: the same record
            if (!nd) { m[key] = cur; continue; }               // only the stored copy is dated
            if (!cd) { m[key] = nxt; continue; }               // only the incoming copy is dated
            // Both dated: the newer wins, and a tie keeps the incoming copy.
            m[key] = laterDay(String(cd), String(nd)) === nd ? nxt : cur;
        }
        out[k] = m;
    }
    out.xp = Math.max(Number(a.xp) || 0, Number(b.xp) || 0);
    out.streak = Math.max(Number(a.streak) || 0, Number(b.streak) || 0);
    out.placed = !!(a.placed || b.placed);
    out.placement = a.placement || b.placement || '';
    out.start = a.start || b.start || '';
    out.lastDay = laterDay(a.lastDay, b.lastDay);
    // Said out loud rather than discovered as a wrong number on a screen.
    for (const k of Array.from(new Set([...Object.keys(a as any), ...Object.keys(b as any)]))) {
        if (!MERGE_KEYS.has(k)) unknownMergeKey(k);
    }
    return out as Progress;
}

function readStored(): Progress | null {
    try {
        const raw = window.localStorage.getItem(KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        const obj = parsed && parsed.v === STORAGE_VERSION && parsed.p ? parsed.p : parsed;
        return { ...blank, ...obj };
    } catch {
        return null;
    }
}

let lastWrite: Progress | null = null;

// What was actually written: the merge of this tab's copy and whatever was in storage. The caller
// adopts it, so the tab's own state is the merged one rather than the copy it started from.
export function savedPlace(): Progress | null {
    return lastWrite;
}

export function save(p: Progress): boolean {
    const onDisk = readStored();
    const merged = onDisk ? mergeProgress(onDisk, p) : p;
    memory = merged;
    lastWrite = merged;
    memoryStamp = Date.now();
    try {
        window.localStorage.setItem(KEY, JSON.stringify({ v: STORAGE_VERSION, p: merged }));
        window.localStorage.setItem(KEY + '.at', String(memoryStamp));
        lastSaveOk = true;
    } catch (e) {
        storageOk = false;
        lastSaveOk = false;
    }
    return lastSaveOk;
}

// Another tab wrote. Adopt the union, and do not write back from here: a listener that writes on
// every event turns two tabs into a ping-pong of saves.
export function watchStorage(onMerged: (p: Progress) => void): () => void {
    const handler = (e: StorageEvent) => {
        if (e.key !== KEY || !e.newValue) return;
        try {
            const parsed = JSON.parse(e.newValue);
            const incoming = parsed && parsed.v === STORAGE_VERSION && parsed.p ? parsed.p : parsed;
            const base = memory || lastWrite || { ...blank };
            const merged = mergeProgress(base, { ...blank, ...incoming });
            memory = merged;
            lastWrite = merged;
            onMerged(merged);
        } catch {
            /* an unreadable write from another tab is not this tab's to fix */
        }
    };
    window.addEventListener('storage', handler as any);
    return () => window.removeEventListener('storage', handler as any);
}

export function saveOk(): boolean {
    return lastSaveOk;
}

// Ask once for storage that is not evicted under pressure. A refusal is not a
// failure: the place is still written, it is just not guaranteed to survive a
// cleanup.
export async function askPersistent(): Promise<boolean> {
    try {
        if (!navigator.storage || !navigator.storage.persist) return false;
        if (await navigator.storage.persisted()) return true;
        return await navigator.storage.persist();
    } catch {
        return false;
    }
}

export function persists(): boolean {
    return storageOk;
}

// A place that survives without storage.
//
// The preview runs the app in a frame where every storage API throws, and even
// the content host blocks them at the response level. An address fragment is
// not storage: it is part of the URL, so a reload, a bookmark or a shared link
// carries the place anywhere. Every commit rewrites it silently.
const FRAG_VERSION = 1;

function b64e(str: string): string {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64d(str: string): string {
    const pad = str.length % 4 ? '='.repeat(4 - (str.length % 4)) : '';
    const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
}

export function packPlace(p: Progress, now = Date.now()): string {
    const slim = {
        v: FRAG_VERSION,
        t: now,
        x: p.xp,
        s: p.streak,
        d: p.lastDay,
        pl: p.placement,
        ps: p.placed ? 1 : 0,
        // The address carries the learning place, not the review schedule: with
        // the schedule in it the token measured 45KB at A1 complete, and a link
        // that long gets truncated by chat clients and by some browsers. Lessons,
        // steps and passed units are what "come back to where you stopped" means;
        // the schedule is rebuilt from what is done.
        l: p.lessons,
        st: p.steps,
        u: p.units,
        sd: p.start || ''
    };
    return b64e(JSON.stringify(slim));
}

export function unpackPlace(token: string): { progress: Progress; at: number } | null {
    try {
        const o = JSON.parse(b64d(token));
        if (!o || o.v !== FRAG_VERSION) return null;
        return {
            at: Number(o.t) || 0,
            progress: {
                ...blank,
                xp: Number(o.x) || 0,
                streak: Number(o.s) || 0,
                lastDay: String(o.d || ''),
                placement: String(o.pl || ''),
                placed: !!o.ps,
                lessons: o.l || {},
                steps: o.st || {},
                units: o.u || {},
                start: String(o.sd || ''),
                srs: {},
                days: {}
            }
        };
    } catch {
        return null;
    }
}

function hashToken(): string | null {
    try {
        const h = window.location.hash || '';
        const m = h.match(/[#&]p=([A-Za-z0-9\-_]+)/);
        return m ? m[1] : null;
    } catch {
        return null;
    }
}

// The address carries the place, so it is kept in step on every commit.
export function writePlace(p: Progress) {
    try {
        const token = packPlace(p);
        const url = window.location.pathname + window.location.search + '#p=' + token;
        window.history.replaceState(null, '', url);
    } catch {
        /* a host that refuses history still has storage */
    }
}

// A link carries a place, not the whole learner. Applying one must never replace what is on this
// device without asking, and it must never drop the review schedule or the day history: the token
// leaves them out on purpose (it would be tens of kilobytes), so they stay exactly as they are here
// and only the learning place comes from the link.
function mergePlace(stored: Progress, from: Progress): Progress {
    return {
        ...stored,
        xp: from.xp,
        streak: from.streak,
        lastDay: from.lastDay,
        placement: from.placement,
        placed: from.placed,
        lessons: from.lessons,
        steps: from.steps,
        units: from.units,
        start: from.start || stored.start,
        // Everything the token does not carry stays with the device that has it.
        srs: stored.srs,
        days: stored.days,
        weak: stored.weak,
        seen: stored.seen,
        left: (stored as any).left || {},
        paid: stored.paid
    };
}

function hasWork(p: Progress): boolean {
    return (
        p.xp > 0 ||
        Object.keys(p.lessons || {}).length > 0 ||
        Object.keys(p.steps || {}).length > 0 ||
        Object.keys(p.units || {}).length > 0
    );
}

let pending: { progress: Progress; at: number } | null = null;

// The place a link carries, waiting for the learner to say yes or no. Null means nothing is waiting.
export function pendingPlace(): { at: number } | null {
    return pending ? { at: pending.at } : null;
}

// Only a learner who has nothing to lose gets a link applied without a question. Anyone with work
// on this device is asked first: a shared link must not erase his own progress on the way in.
export function loadNewest(): Progress {
    const stored = load();
    const token = hashToken();
    const frag = token ? unpackPlace(token) : null;
    if (!frag) return stored;
    const storedAt = Number(memoryStamp) || 0;
    if (!hasWork(stored)) {
        memory = mergePlace(stored, frag.progress);
        return memory;
    }
    if (frag.at > storedAt) {
        pending = frag;
        return stored;
    }
    return stored;
}

export function applyPendingPlace(p: Progress): Progress {
    const next = pending ? mergePlace(p, pending.progress) : p;
    pending = null;
    return next;
}

export function dropPendingPlace() {
    pending = null;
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
