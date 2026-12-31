// Preview switch. "home" fills in a few finished lessons so the path shows
// completed, next and locked nodes; "celebrate" opens straight on the end of
// a lesson. null is the real app: progress comes from the learner.
import { Progress, dayKey, today } from './progress';
import { buildLessons } from './Lesson';
import { D } from './data';

export const DEMO: 'home' | 'celebrate' | null = null;

export function seeded(): Progress {
    const done: Progress['lessons'] = {};
    buildLessons()
        .slice(0, 3)
        .forEach((l) => {
            done[l.id] = { score: 8, total: 8, day: today() };
        });
    const days: Record<string, number> = {};
    [0, 1, 2, 3, 4, 5, 6].forEach((back) => {
        days[dayKey(back)] = 1;
    });
    const srs: Progress['srs'] = {};
    D.vocab.slice(0, 9).forEach((w: any) => {
        srs['w:' + w.id] = { due: today(), ivl: 1, ease: 2.5, reps: 1 };
    });
    srs['g:G2'] = { due: today(), ivl: 1, ease: 2.5, reps: 1 };
    srs['g:G6'] = { due: today(), ivl: 1, ease: 2.5, reps: 1 };
    return { xp: 240, streak: 7, lastDay: today(), lessons: done, weak: {}, seen: {}, placement: 'A1', days, paid: {}, placed: true, srs, units: {}, steps: {}, levels: {}, start: '', lessonsRunning: {}, left: {}, exams: {}, closed: {} };
}
