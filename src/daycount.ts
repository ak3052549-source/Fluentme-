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

// The learner writes a date the way a person writes one here: day, month, year.
// The label pads to two digits so 6/12 and 06/12 never look like two different
// shapes of the same day.
export function startLabel(start: string): string {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(start);
    if (!m) return start;
    const two = (n: string) => (n.length < 2 ? '0' + n : n);
    return two(m[3]) + '/' + two(m[2]) + '/' + m[1];
}

// The date field takes day/month/year, in either digit set: the interface writes
// Arabic-Indic digits and a phone keyboard may send Latin ones, and a pasted
// date may carry dashes or dots instead of slashes. It returns the day key the
// counter uses, or null for anything that is not a real day up to today -
// dayNumber is the one place that knows what a real, non-future day is.
export function parseDMY(text: string, now: Date = new Date()): string | null {
    const latin = String(text || '').replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
    const m = /^\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{4})\s*$/.exec(latin);
    if (!m) return null;
    const d = Number(m[1]);
    const mo = Number(m[2]);
    const y = Number(m[3]);
    if (y < 1900 || y > 2200) return null;
    const key = y + '-' + mo + '-' + d;
    return dayNumber(key, now) === null ? null : key;
}

export function todayKey(now: Date = new Date()): string {
    return now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
}
