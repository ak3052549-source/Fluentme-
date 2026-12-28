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
        record(err, info);
    }

    render() {
        if (this.state.err) {
            return (
                <div className="fm-screen fm-fill">
                    <div className="fm-body">
                        <div className="fm-bigcard fm-center">
                            <h2 className="fm-bigh">حدث خطأ</h2>
                            <p className="fm-dim">تقدّمك محفوظ. جرّب فتح الشاشة مرة أخرى.</p>
                            <button
                                type="button"
                                className="fm-cta"
                                onClick={() => this.setState({ err: null, nonce: this.state.nonce + 1 })}
                            >
                                حاول مرة أخرى
                            </button>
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
