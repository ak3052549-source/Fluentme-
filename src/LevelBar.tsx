// The level bar: six levels across the bottom of the path, so reaching C1 does not mean scrolling
// through every unit of every level to find it.
//
// The order is Latin and ascending - A1 at the far left, C2 at the far right - so the bar sets its
// own direction rather than inheriting the page's. An Arabic page reads right to left; a strip of
// Latin level codes reading A1..C2 does not, and flipping it would put C2 where a learner looks
// first. The icons are inside the buttons, so they follow their own label when the direction flips.
//
// The lock is derived, never stored: a level is complete when every one of its units has its exam
// passed, the level he is on is the one holding the first unit that is not passed, and anything
// after that is locked. Switching levels moves the path, it does not change progress.
import { useEffect, useRef } from 'react';
import { D } from './data';
import { finishedMap, levelPassed } from './finish';
import { Icon } from './icons';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function levelState(progress: any) {
    const units = ((D.units || []) as any[]).slice();
    const fin = finishedMap(progress);
    const done: Record<string, boolean> = {};
    const firstUnit: Record<string, string> = {};
    LEVELS.forEach((lv) => {
        const mine = units.filter((u) => (u.level || 'A1') === lv);
        // Where a tap lands: the first unit of that level he has not passed, which for the level he
        // is on is the unit he is actually in. A finished level lands on its first unit, because
        // there is nothing left to continue. The point of the bar is that this is one action with
        // no scrolling afterwards.
        const open = mine.find((u) => !fin[u.id]);
        firstUnit[lv] = (open || mine[0] || { id: '' }).id;
        // The record, not a second count: a level is done when progress.levels
        // says so, which is written when its last unit closes or its exam is
        // passed. An older save has no levels field, so the units answer once
        // and the app writes the record the next time a unit closes.
        // Both, not either: every unit of the level finished and its paper
        // passed. Ahmed, 27 December - passing the paper alone used to open the
        // next level and that is the loophole he closed.
        // levelPassed is the derived rule now, and the tick still asks the units on top of it. That
        // is not a second derivation of the same question: the rule answers "is this level behind
        // him", which is what the padlock needs, and the tick answers "did he do the work", which a
        // record from before the rule cannot tell us. A tick over units a learner can see unplayed is
        // a lie he can check - levelbar_test's legacy case is exactly that learner, and it failed
        // when this line trusted the rule alone.
        done[lv] = levelPassed(progress, lv) && mine.every((u) => fin[u.id]);
    });
    // The level he tested into is a floor: units below it count as done for the bar, so the level he
    // is on is the one holding his first real unit, not A1 because he has not done A1's lessons.
    const floor = LEVELS.indexOf(String((progress && progress.placement) || '').toUpperCase());
    LEVELS.forEach((lv, i) => {
        if (floor > 0 && i < floor) done[lv] = true;
    });
    // The level he is on is the first one that is not done, and done[] already
    // reads both ways a level can be finished: its record (an exam pass, or the
    // last unit closing) and its own units. This used to be the first unit not
    // passed, which meant an exam pass wrote levels.A1 and moved nothing: the
    // result screen said the next level was open and the bar kept it locked.
    // The padlock asks one question, and it is not the tick's: has this level's record been written?
    // A record is only written when the level's units were finished and its paper passed, so it means
    // "this level is behind you" - and a learner who holds records from before that rule existed keeps
    // the promise the app made them. The tick keeps asking the units, because a tick over units that
    // are visibly unplayed is a lie a learner can see.
    let currentAt = LEVELS.findIndex((lv, i) => i >= Math.max(floor, 0) && !levelPassed(progress, lv));
    if (currentAt < 0) currentAt = LEVELS.length - 1;
    const current = LEVELS[currentAt];
    return { current, done, firstUnit, currentAt };
}

export function LevelBar({ progress, onLevel, fetching }: { progress: any; onLevel?: (lv: string) => void; fetching?: string | null }) {
    const { current, done, firstUnit, currentAt } = levelState(progress);
    // His place is remembered per level, so going to A2 and coming back to B1 puts him where he was
    // rather than back at B1's first unit. The first visit to a level lands on its open unit.
    const where = useRef<Record<string, number>>({});
    const here = useRef<string>(current);
    useEffect(() => {
        here.current = current;
    }, [current]);
    function go(lv: string) {
        const app = document.querySelector('.fm-app') as HTMLElement | null;
        if (!app) return;
        // The path now shows one level at a time, so a tap on the bar switches
        // what the path draws; the path itself lands on his step, so the bar
        // does not also scroll.
        if (onLevel) {
            onLevel(lv);
            return;
        }
        const from = here.current;
        if (from !== lv) where.current[from] = app.scrollTop;
        const id = firstUnit[lv];
        // Tapping the level he is already on takes him to the unit he is in; tapping another level
        // returns him to where he last was in it, and only a level he has not opened lands on its
        // open unit.
        const saved = lv === from ? undefined : where.current[lv];
        if (saved !== undefined) {
            app.scrollTop = saved;
        } else if (id) {
            const el = document.querySelector('[data-unit="' + id + '"]') as HTMLElement | null;
            if (el) {
                // offsetTop is relative to the nearest positioned ancestor, which is not the
                // scroller, so the landing point is measured against the scroller itself.
                const top = el.getBoundingClientRect().top - app.getBoundingClientRect().top + app.scrollTop;
                app.scrollTop = Math.max(0, top - 8);
            }
        }
        here.current = lv;
    }
    return (
        <nav className="fm-levelbar" dir="ltr" aria-label="المستويات">
            {LEVELS.map((lv, i) => {
                const locked = i > currentAt;
                const cls = 'fm-lvbtn' + (i === currentAt ? ' fm-lvbtn-cur' : '') + (done[lv] ? ' fm-lvbtn-done' : '') + (locked ? ' fm-lvbtn-lock' : '');
                return (
                    <button
                        type="button"
                        key={lv}
                        className={cls}
                        disabled={locked}
                        aria-label={'مستوى ' + lv + (locked ? ' مغلق' : '')}
                        onClick={() => go(lv)}
                    >
                        <span className="fm-lvname">{lv}</span>
                        {/* Three states, three marks, and no state shares a look with another:
                            finished carries a check, locked carries a lock, current carries neither
                            because the fill says it. A tint alone never says "finished" - it says
                            "a colour", and a locked level with a tint reads as a status it has not
                            earned. */}
                        {fetching === lv ? <i className="fm-lvfetch" />
                            : locked ? <Icon name="lock" /> : done[lv] ? <Icon name="check" /> : null}
                    </button>
                );
            })}
        </nav>
    );
}
