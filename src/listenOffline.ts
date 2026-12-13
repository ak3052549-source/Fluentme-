// Offline dialogue audio. The files are fetched once and kept in the browser's
// own IndexedDB store, so after the download playback needs no network at all.
// Sandboxed frames block IndexedDB, so this falls back to memory and the files
// last the session instead of the device. No service worker is involved.

const DB = 'fm-listen';
const STORE = 'audio';

let mem = new Map<string, Blob>();
let dbp: Promise<IDBDatabase | null> | null = null;
let persistent = true;

function open(): Promise<IDBDatabase | null> {
    if (dbp) return dbp;
    dbp = new Promise((res) => {
        try {
            const req = window.indexedDB.open(DB, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
            };
            req.onsuccess = () => res(req.result);
            req.onerror = () => {
                persistent = false;
                res(null);
            };
            req.onblocked = () => {
                persistent = false;
                res(null);
            };
        } catch (e) {
            persistent = false;
            res(null);
        }
    });
    return dbp;
}

function tx(db: IDBDatabase, mode: IDBTransactionMode) {
    return db.transaction(STORE, mode).objectStore(STORE);
}

export function isPersistent(): boolean {
    return persistent;
}

export async function savedIds(): Promise<string[]> {
    const out: string[] = [];
    const db = await open();
    if (!db) return Array.from(mem.keys());
    await new Promise<void>((res) => {
        try {
            const req = tx(db, 'readonly').getAllKeys();
            req.onsuccess = () => {
                (req.result || []).forEach((k) => out.push(String(k)));
                res();
            };
            req.onerror = () => res();
        } catch (e) {
            res();
        }
    });
    return out;
}

async function read(id: string): Promise<Blob | null> {
    if (mem.has(id)) return mem.get(id) as Blob;
    const db = await open();
    if (!db) return null;
    return new Promise((res) => {
        try {
            const req = tx(db, 'readonly').get(id);
            req.onsuccess = () => res((req.result as Blob) || null);
            req.onerror = () => res(null);
        } catch (e) {
            res(null);
        }
    });
}

async function write(id: string, blob: Blob) {
    mem.set(id, blob);
    const db = await open();
    if (!db) return;
    await new Promise<void>((res) => {
        try {
            const t = db.transaction(STORE, 'readwrite');
            t.objectStore(STORE).put(blob, id);
            t.oncomplete = () => res();
            t.onerror = () => res();
            t.onabort = () => res();
        } catch (e) {
            res();
        }
    });
}

// Object URLs for everything already on the device, so playback can point at
// the stored copy instead of the network.
export async function urls(): Promise<Record<string, string>> {
    const out: Record<string, string> = {};
    for (const id of await savedIds()) {
        const b = await read(id);
        if (b) out[id] = URL.createObjectURL(b);
    }
    return out;
}

export type Progress = { done: number; total: number; bytes: number };

// Fetch every file once, store it, and report progress as each one lands.
export async function downloadAll(
    urlsById: Record<string, string>,
    onProgress: (p: Progress) => void,
): Promise<{ urls: Record<string, string>; bytes: number; failed: string[] }> {
    const ids = Object.keys(urlsById);
    const out: Record<string, string> = {};
    const failed: string[] = [];
    let bytes = 0;
    let done = 0;
    // Four at a time: one file at a time left a learner watching a bar that
    // barely moved on a slow connection.
    const LANES = 4;
    let next = 0;
    const lane = async () => {
        for (;;) {
            const i = next++;
            if (i >= ids.length) return;
            const id = ids[i];
            try {
                const res = await fetch(urlsById[id], { cache: 'force-cache' });
                if (!res.ok) throw new Error(String(res.status));
                const blob = await res.blob();
                bytes += blob.size;
                await write(id, blob);
                out[id] = URL.createObjectURL(blob);
            } catch (e) {
                failed.push(id);
            }
            done += 1;
            onProgress({ done, total: ids.length, bytes });
        }
    };
    await Promise.all(Array.from({ length: Math.min(LANES, ids.length) }, lane));
    return { urls: out, bytes, failed };
}
