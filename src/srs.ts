// Spaced repetition: a small SM-2 style schedule for every word and grammar
// point the learner answers. Intervals are in days, dates are day keys.

import { Progress } from './progress';

export type Grade = 'again' | 'hard' | 'good' | 'easy';
export type Card = { due: string; ivl: number; ease: number; reps: number };
export type Kind = 'word' | 'grammar';

export function cardKey(kind: Kind, id: string): string {
    return (kind === 'word' ? 'w:' : 'g:') + id;
}

export function splitKey(key: string): { kind: Kind; id: string } {
    return { kind: key.slice(0, 1) === 'w' ? 'word' : 'grammar', id: key.slice(2) };
}

export function addDays(key: string, n: number): string {
    const parts = key.split('-').map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2] + n);
    return dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate();
}

export function freshCard(today: string): Card {
    return { due: today, ivl: 0, ease: 2.5, reps: 0 };
}

export function gradeCard(card: Card | undefined, g: Grade, today: string): Card {
    const c = card || freshCard(today);
    let ease = c.ease || 2.5;
    let ivl = c.ivl || 0;
    let reps = c.reps || 0;

    if (g === 'again') {
        ease = Math.max(1.3, ease - 0.2);
        ivl = 0;
        reps = 0;
    } else if (g === 'hard') {
        ease = Math.max(1.3, ease - 0.15);
        ivl = Math.max(1, Math.round((ivl || 1) * 1.2));
        reps += 1;
    } else if (g === 'good') {
        ivl = ivl === 0 ? 1 : Math.max(1, Math.round(ivl * ease));
        reps += 1;
    } else {
        ease = Math.min(2.9, ease + 0.15);
        ivl = ivl === 0 ? 3 : Math.max(2, Math.round(ivl * ease * 1.3));
        reps += 1;
    }

    return { due: addDays(today, ivl), ivl, ease, reps };
}

export function dueList(p: Progress, today: string): string[] {
    const srs = p.srs || {};
    const left = (p as any).left || {};
    return Object.keys(srs)
        .filter((k) => srs[k].due <= today)
        // Due date first, then whether the card was already opened and left
        // unanswered: an exited card goes behind the ones not yet seen today.
        // Without that, closing a rule card you did not mean to open left it at
        // the head of the queue for ever and locked the words out of the review.
        .sort((a, b) => {
            if (srs[a].due !== srs[b].due) return srs[a].due < srs[b].due ? -1 : 1;
            return (left[a] || 0) - (left[b] || 0);
        });
}

export function dueCount(p: Progress, today: string): number {
    return dueList(p, today).length;
}

// Words and grammar points are shown apart on the home card.
export function dueSplit(p: Progress, today: string): { words: number; grammar: number } {
    const keys = dueList(p, today);
    let words = 0;
    for (const k of keys) if (k.slice(0, 1) === 'w') words += 1;
    return { words, grammar: keys.length - words };
}

// Records an answer: correct answers push the card out, wrong ones bring it
// back today.
export function recordAnswer(p: Progress, kind: Kind, id: string, ok: boolean, today: string): Progress {
    const key = cardKey(kind, id);
    const srs = { ...(p.srs || {}) };
    srs[key] = gradeCard(srs[key], ok ? 'good' : 'again', today);
    return { ...p, srs };
}

export function recordGrade(p: Progress, key: string, g: Grade, today: string): Progress {
    const srs = { ...(p.srs || {}) };
    srs[key] = gradeCard(srs[key], g, today);
    return { ...p, srs };
}
