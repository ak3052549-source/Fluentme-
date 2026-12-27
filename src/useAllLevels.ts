// The library and the picture shelf read across levels by design: every grammar point,
// every topic word. They ask for every bank on open, and this hook lets them draw what
// has arrived instead of holding the screen until all six are in - so a learner on a weak
// connection sees A1's entries immediately and the rest appear underneath.
import { useEffect, useState } from 'react';
import { ensureAllLevels, levelLoaded, onLevelLoaded } from './data';

const LEVELS = ['A2', 'B1', 'B2', 'C1', 'C2'];

export function useAllLevels(): { pending: string[]; failed: boolean } {
    const [tick, setTick] = useState(0);
    const [failed, setFailed] = useState(false);
    useEffect(() => onLevelLoaded(() => setTick((n) => n + 1)), []);
    useEffect(() => {
        let live = true;
        ensureAllLevels().catch(() => { if (live) setFailed(true); });
        return () => { live = false; };
    }, []);
    const pending = LEVELS.filter((lv) => !levelLoaded(lv));
    void tick;
    return { pending, failed };
}
