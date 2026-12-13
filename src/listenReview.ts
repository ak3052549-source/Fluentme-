// Missed listening questions. Every wrong answer is remembered with the
// dialogue it came from, so opening listening again starts with his own
// mistakes. A question leaves the list only when he answers it right, and
// answering it wrong again keeps it. localStorage throws inside sandboxed
// frames, so this falls back to memory and still works for the session.

export type Miss = { d: string; q: number; day: string };

const KEY = 'fm-listen-miss';
let memory: Miss[] | null = null;

export function loadMisses(): Miss[] {
    if (memory) return memory.slice();
    try {
        const raw = window.localStorage.getItem(KEY);
        const list = raw ? (JSON.parse(raw) as Miss[]) : [];
        memory = Array.isArray(list) ? list : [];
    } catch (e) {
        memory = [];
    }
    return memory.slice();
}

function save(list: Miss[]) {
    memory = list;
    try {
        window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
        /* memory only */
    }
}

export function addMiss(d: string, q: number) {
    const list = loadMisses();
    if (list.some((m) => m.d === d && m.q === q)) return;
    save([...list, { d, q, day: new Date().toISOString().slice(0, 10) }]);
}

export function clearMiss(d: string, q: number) {
    save(loadMisses().filter((m) => !(m.d === d && m.q === q)));
}

export function missCount(): number {
    return loadMisses().length;
}
