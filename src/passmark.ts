// What a pass is, in one place.
//
// Ahmed, 31 December: the unit exam passes at 80 per cent of its items, the same as the level paper -
// «لا ٨٠ زي المستوي». Before this the unit exam passed at 70 per cent and the paper at 80, in two files,
// as two literals: the same word meaning two different marks, and nothing anywhere that could notice if
// they drifted again. tests/pass_mark_test.py fails if either consumer stops using this function or if a
// threshold literal reappears in them.
export const PASS_RATE = 0.8;

// The smallest whole number of items that reaches the rate: 8 of 10, 11 of 13, 32 of 40. Rounded up and
// never down, because a mark below the rate is not the rate. The epsilon is for the float, not for the
// rule: 0.8 * 15 is 12.000000000000002 in binary, and without it 15 items would need 13.
export function passCount(total: number): number {
    if (!(total > 0)) return 0;
    return Math.ceil(total * PASS_RATE - 1e-9);
}
