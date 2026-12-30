// One seeded shuffle, so an item drawn twice is the same item.
export function shuffle<T>(a: T[], seed: number): T[] {
    const arr = a.slice();
    let s = seed;
    for (let i = arr.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        const t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
    }
    return arr;
}
