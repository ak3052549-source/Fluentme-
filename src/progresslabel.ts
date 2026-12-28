// The level and percentage in the home header, as one function, so the label and
// the number cannot come from different places.
//
// The header read "A1 · 51%" whatever level was open, because the level in it was
// the learner's placement (p.placement || 'A1') rather than the level on screen.
// The walker saw A1 printed while B1 was selected and the numbers beside it were
// B1's. The label was the only part that was not derived.
export function progressLabel(shownLevel: string | null, placement: string | undefined,
                              doneInLevel: number, totalInLevel: number): { level: string; pct: number } {
    const level = shownLevel || (placement ? String(placement).toUpperCase() : 'A1');
    const pct = totalInLevel > 0 ? Math.round((doneInLevel / totalInLevel) * 100) : 0;
    return { level, pct };
}
