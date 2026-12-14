// The course day. A learner says when they started and the app answers with the
// day they are on, so opening the app on day nine says day nine instead of
// nothing. It never fills the date in for them: an unset start shows the
// question, because a wrong day one is worse than no day one.
import React, { useState } from 'react';
import { fmt } from './ar';
import { Icon } from './icons';
import { dayNumber, startLabel, todayKey } from './daycount';

export function StartDay({ start, onSet }: { start: string; onSet: (day: string) => void }) {
    const [open, setOpen] = useState(false);
    const [pick, setPick] = useState('');
    const day = dayNumber(start);

    if (!start || open) {
        return (
            <section className="fm-bigcard" data-rev>
                <p className="fm-kicker">عدّاد الأيام</p>
                <h2 className="fm-bigh">إمتى بدأت؟</h2>
                <p className="fm-dim fm-small">
                    اختار اليوم اللي بدأت فيه، والتطبيق يقولك إنت في أنهي يوم من الدورة كل مرة تفتحه.
                </p>
                <input
                    type="date"
                    lang="ar"
                    dir="ltr"
                    className="fm-input"
                    max={todayKey()}
                    value={pick}
                    onChange={(e) => setPick(e.target.value)}
                    aria-label="يوم البداية"
                />
                <button
                    type="button"
                    className="fm-cta"
                    disabled={!pick || dayNumber(pick) === null}
                    onClick={() => { onSet(pick); setOpen(false); setPick(''); }}
                >
                    سجّل يوم البداية
                </button>
                {start ? (
                    <button type="button" className="fm-slow fm-drillbtn" onClick={() => setOpen(false)}>رجوع</button>
                ) : null}
            </section>
        );
    }

    return (
        <section className="fm-bigcard" data-rev>
            <p className="fm-kicker">عدّاد الأيام</p>
            <h2 className="fm-bigh">اليوم {fmt(day || 1)}</h2>
            <p className="fm-dim fm-small">
                بدأت في {fmt(startLabel(start))}. كل مرة تفتح التطبيق تلاقي نفسك في اليوم الصح.
            </p>
            <button type="button" className="fm-slow fm-drillbtn" onClick={() => { setPick(start); setOpen(true); }}>
                <Icon name="progress" /> غيّر يوم البداية
            </button>
        </section>
    );
}
