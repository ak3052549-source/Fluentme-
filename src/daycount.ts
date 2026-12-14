// The course day counter. A learner sets the day they started, and the app says
// which day of the course they are on. It never guesses: no start date means the
// app asks, because a wrong day one is worse than no day one.
//
// Dates are local day keys ("2026-12-14"), the same shape progress uses for the
// streak, and the arithmetic is done on local noon so a daylight-saving change
// cannot move a day.

export function dayNumber(start: string, now: Date = new Date()): number | null {
    if (!start) return null;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(start);
    if (!m) return null;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    if (!y || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    const from = new Date(y, mo - 1, d, 12, 0, 0, 0);
    if (from.getFullYear() !== y || from.getMonth() !== mo - 1 || from.getDate() !== d) return null;
    const to = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
    const days = Math.round((to.getTime() - from.getTime()) / 86400000);
    if (days < 0) return null;
    return days + 1;
}

export function startLabel(start: string): string {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(start);
    if (!m) return start;
    return Number(m[3]) + '/' + Number(m[2]) + '/' + m[1];
}

export function todayKey(now: Date = new Date()): string {
    return now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
}
