// Starting a listening clip on the press, not after it.
//
// The first press used to be silent. The element was given its source and
// play() was called in the same tick, while the clip was still fetching, so the
// promise rejected - NotSupportedError before any data, AbortError when the
// learner pressed again - and nothing was heard until they pressed a second
// time. The learner cannot tell a slow clip from a broken one, and the screen
// said nothing either way.
//
// This starts the load on the press and plays as soon as the element says it has
// enough to play. A paused clip still resumes where it was: only a clip that
// ended, or a different clip, starts from zero.

const FAILED = 'تعذّر تشغيل التسجيل على هذا الجهاز.';

export function startClip(a: HTMLAudioElement, url: string, onErr: (msg: string) => void) {
    // A new press replaces whatever the previous one was waiting for.
    a.oncanplay = null;
    const fresh = a.getAttribute('src') !== url || a.ended;
    if (fresh) {
        a.src = url;
        a.currentTime = 0;
    }
    const go = () => {
        a.oncanplay = null;
        const started = a.play();
        if (started && started.catch) {
            started.catch((err: any) => {
                // A second press interrupts the first with AbortError; that is
                // the learner pressing again, not a broken clip.
                if (err && err.name === 'AbortError') return;
                onErr(FAILED);
            });
        }
    };
    // Enough already buffered (or paused mid-clip): play now, the buffer catches
    // up. Otherwise wait for the element to say it can play.
    if (a.readyState >= 2) {
        go();
        return;
    }
    a.oncanplay = go;
    if (fresh) a.load();
}
