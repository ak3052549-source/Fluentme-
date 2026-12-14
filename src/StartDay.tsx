// The course day. A learner says when they started and the app answers with the
// day they are on, so opening the app on day nine says day nine instead of
// nothing. It never fills the date in for them: an unset start shows the
// question, because a wrong day one is worse than no day one.
//
// The field asks for the date the way it is written here - day, month, year -
// rather than handing the job to the browser's own date picker, which shows
// whatever order the phone's locale happens to use and can put the month first.
// Digits follow the interface: Arabic-Indic in the Arabic interface, Latin when
// the interface is English, and both are accepted on the way in.
import React, { useState } from 'react';
import { fmt } from './ar';
import { Icon } from './icons';
import { dayNumber, parseDMY, startLabel, todayKey } from './daycount';

export function StartDay({ start, onSet }: { start: string; onSet: (day: string) => void }) {
    const [open, setOpen] = useState(false);
    const [pick, setPick] = useState('');
    const day = dayNumber(start);
    const key = parseDMY(pick);
    const typed = pick.trim().length > 0;

    if (!start || open) {
        return (
            <section className="fm-bigcard" data-rev>
                <p className="fm-kicker">عدّاد الأيام</p>
                <h2 className="fm-bigh">متى بدأت؟</h2>
                <p className="fm-dim fm-small">
                    اختر اليوم الذي بدأت فيه، وسيخبرك التطبيق بأي يوم من الدورة أنت في كل مرة تفتحه.
                </p>
                <input
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    className="fm-input fm-datefield"
                    placeholder="يوم/شهر/سنة"
                    value={pick}
                    onChange={(e) => setPick(e.target.value)}
                    aria-label="يوم البداية"
                />
                <p className="fm-dim fm-small fm-datehint">
                    {typed && key === null
                        ? 'تاريخ غير صحيح. اكتبه هكذا: ' + fmt('06/12/2026')
                        : 'اكتبه هكذا: ' + fmt(startLabel(todayKey()))}
                </p>
                <button
                    type="button"
                    className={'fm-cta' + (key ? '' : ' fm-cta-off')}
                    disabled={!key}
                    onClick={() => { if (key) { onSet(key); setOpen(false); setPick(''); } }}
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
                بدأت في <bdi>{fmt(startLabel(start))}</bdi>. في كل مرة تفتح التطبيق تجد نفسك في اليوم الصحيح.
            </p>
            <button type="button" className="fm-slow fm-drillbtn" onClick={() => { setPick(startLabel(start)); setOpen(true); }}>
                <Icon name="progress" /> غيّر يوم البداية
            </button>
        </section>
    );
}
