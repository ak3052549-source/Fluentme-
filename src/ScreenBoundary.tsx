import React from 'react';

// A crash must never leave a learner looking at nothing. Three times now a
// first mount of a fresh screen rendered a white page: unit 9's words row, the
// review row's تم, and unit 12's words row. Each cleared on reload with the
// progress intact, which is the signature of a render crash rather than bad
// data. This is the floor: whatever else is wrong, the screen says so and
// offers a way back.
//
// The error is also recorded, because a blank page tells us nothing and the
// learner's next report is all we would have. The record keeps the message, the
// component stack and the screen it happened on, newest first, in the same
// storage the progress uses. It is a diagnostic, not a feature: nothing reads
// it in the app.
type BoundaryState = { err: any; nonce: number };

// A tab that stays open across a deploy asks for a lazy chunk that the new
// deploy has replaced, and the old document cannot fetch it: "Failed to fetch
// dynamically imported module". Offering "حاول مرة أخرى" there is a button that
// cannot work - the document is still the old one. The only recovery is to
// reload, which fetches the new document and its chunks.
export function isChunkError(message: string): boolean {
    return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError/i.test(
        message || ''
    );
}

const RELOAD_KEY = 'fm.chunkreload';
const RELOAD_WINDOW_MS = 30000;

// Reload once. The guard is what stops a genuine, repeatable chunk failure from
// becoming a reload loop: a second failure inside the window means reloading did
// not help, so the card is shown instead of trying again.
export function reloadForChunk(): boolean {
    try {
        const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
        if (Date.now() - last < RELOAD_WINDOW_MS) return false;
        sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    } catch {
        /* no session storage: reload anyway, the window guard is best effort */
    }
    window.location.reload();
    return true;
}

function record(err: any, info: any) {
    try {
        const key = 'fm.err';
        const prev = JSON.parse(localStorage.getItem(key) || '[]');
        const row = {
            at: new Date().toISOString(),
            message: String((err && err.message) || err),
            stack: String((err && err.stack) || '').slice(0, 900),
            component: String((info && info.componentStack) || '').slice(0, 900),
            where: (() => {
                try {
                    const o = JSON.parse(localStorage.getItem('fm3') || '{}');
                    const p = o.p || {};
                    return { steps: Object.keys(p.steps || {}).length, xp: p.xp };
                } catch {
                    return null;
                }
            })(),
        };
        localStorage.setItem(key, JSON.stringify([row, ...prev].slice(0, 8)));
    } catch {
        /* storage may be unavailable; the message on screen still shows */
    }
    // Also to the console, so a walker or a developer sees it without digging.
    // eslint-disable-next-line no-console
    console.error('fm screen crash:', err, info);
}

export class ScreenBoundary extends React.Component<{ children: React.ReactNode }, BoundaryState> {
    state: BoundaryState = { err: null, nonce: 0 };

    static getDerivedStateFromError(err: any): Partial<BoundaryState> {
        return { err };
    }

    componentDidCatch(err: any, info: any) {
        const message = String((err && err.message) || err || '');
        if (isChunkError(message) && reloadForChunk()) {
            // The page is reloading with the new document; nothing to draw.
            return;
        }
        record(err, info);
    }

    render() {
        if (this.state.err) {
            const chunk = isChunkError(String((this.state.err && this.state.err.message) || this.state.err || ''));
            return (
                <div className="fm-screen fm-fill">
                    <div className="fm-body">
                        <div className="fm-bigcard fm-center">
                            <h2 className="fm-bigh">حدث خطأ</h2>
                            {chunk ? (
                                <>
                                    {/* Reloading did not fix it a moment ago, so a
                                        button that reloads again would fail the same
                                        way. Say what to do instead. */}
                                    <p className="fm-dim">تعذّر تحميل هذه الشاشة. تقدّمك محفوظ. أغلق التطبيق وافتحه من جديد.</p>
                                </>
                            ) : (
                                <>
                                    <p className="fm-dim">تقدّمك محفوظ. جرّب فتح الشاشة مرة أخرى.</p>
                                    <button
                                        type="button"
                                        className="fm-cta"
                                        onClick={() => this.setState({ err: null, nonce: this.state.nonce + 1 })}
                                    >
                                        حاول مرة أخرى
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            );
        }
        // A new key remounts the whole app on retry, which is what cleared the
        // white screen every time it happened: a warm second mount.
        return <React.Fragment key={this.state.nonce}>{this.props.children}</React.Fragment>;
    }
}
