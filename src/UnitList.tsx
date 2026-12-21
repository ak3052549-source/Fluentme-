// The unit list: one tap opens the current level's units, one tap lands on a unit, so a long path
// stops being a scrolling problem. The path itself is left alone - the list answers its length, it
// is not a reason to redesign it.
//
// Three states, and they are the level bar's three states, so the learner learns the language once:
// finished carries the level's own quiet tint and a check, the unit he is in is the solid accent,
// and locked is one muted surface for all of them with a lock - never a per-unit colour, because a
// colour on a locked thing reads as a status it has not earned.
import { useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';

export function unitRows(progress: any, level: string) {
    const units = ((D.units || []) as any[]).filter((u: any) => (u.level || 'A1') === level);
    // A unit he was placed past is done as far as the path is concerned, and the sheet says so
    // rather than showing it as work he did.
    const passed = (id: string) => !!(progress.units && progress.units[id] && progress.units[id].passed);
    const firstOpen = units.findIndex((u: any) => !passed(u.id));
    return units.map((u: any, i: number) => ({
        id: u.id,
        n: i + 1,
        // The title the path shows, taken from the same unit record the path reads, so the sheet
        // cannot drift into being a second source of truth for what a unit is called.
        title: u.title_ar,
        state: passed(u.id) ? 'done' : i === firstOpen ? 'cur' : 'lock',
    }));
}

// The level in view, read from the path itself rather than from a second copy of the answer: the
// first unit node whose bottom is below the top of the scroller is the level he is looking at.
function levelInView(progress?: any): string {
    const app = document.querySelector('.fm-app') as HTMLElement | null;
    if (!app) return 'A1';
    const top = app.getBoundingClientRect().top + 8;
    const nodes = Array.from(document.querySelectorAll('[data-unit]')) as HTMLElement[];
    const seen = nodes.find((n) => n.getBoundingClientRect().bottom > top);
    const id = seen ? seen.getAttribute('data-unit') || '' : '';
    const u = ((D.units || []) as any[]).find((x: any) => x.id === id);
    const inView = (u && u.level) || 'A1';
    // A learner who tested into a level is not on A1 whatever the path has scrolled to yet: the
    // sheet opens the level he is on, not the level at the top of the page.
    const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const floor = order.indexOf(String((progress && progress.placement) || '').toUpperCase());
    if (floor > order.indexOf(inView)) return order[floor];
    return inView;
}

// The same landing the bar uses: the unit's own top, measured against the scroller, because
// offsetTop is relative to the nearest positioned ancestor and that is not the element that scrolls.
function land(unitId: string) {
    const app = document.querySelector('.fm-app') as HTMLElement | null;
    const el = document.querySelector('[data-unit="' + unitId + '"]') as HTMLElement | null;
    if (!app || !el) return;
    const top = el.getBoundingClientRect().top - app.getBoundingClientRect().top + app.scrollTop;
    app.scrollTop = Math.max(0, top - 8);
}

export function UnitList({ progress }: { progress: any }) {
    const [level, setLevel] = useState<string | null>(null);
    const rows = level ? unitRows(progress, level) : [];
    const lvN = level ? 'A1 A2 B1 B2 C1 C2'.split(' ').indexOf(level) + 1 : 0;
    return (
        <>
            <div className="fm-pathbar">
                <span className="fm-pathbar-t">وحدات المستوى</span>
                <button type="button" className="fm-unitsbtn" onClick={() => setLevel(levelInView(progress))}>
                    <Icon name="library" /> الوحدات
                </button>
            </div>
            {level ? (
                <div className="fm-uoverlay" role="dialog" aria-modal="true" aria-label={'وحدات المستوى ' + level}>
                    {/* The gesture he already knows from the word card: tap outside the sheet, or the cross. */}
                    <button type="button" className="fm-uback" onClick={() => setLevel(null)} aria-label="إغلاق" />
                    <div className={'fm-usheet fm-usheet-lv' + lvN}>
                        <div className="fm-uhead">
                            <span className="fm-ulevel" dir="ltr">{level}</span>
                            <span className="fm-uht">وحدات المستوى</span>
                            <button type="button" className="fm-x" onClick={() => setLevel(null)} aria-label="إغلاق"><Icon name="cross" /></button>
                        </div>
                        <div className="fm-ulist">
                            {rows.map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    className={'fm-urow fm-urow-' + r.state}
                                    disabled={r.state === 'lock'}
                                    onClick={() => {
                                        setLevel(null);
                                        land(r.id);
                                    }}
                                >
                                    <span className="fm-unum">{fmt(r.n)}</span>
                                    <span className="fm-utitle">{r.title}</span>
                                    <span className="fm-umark">{r.state === 'done' ? <Icon name="check" /> : r.state === 'lock' ? <Icon name="lock" /> : null}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : null}
        </>
    );
}
