// The unit drills and the level marathons.
//
// A drill is one unit's words, played straight through: the word, its Arabic
// gloss, the example sentence, two seconds, the sentence again, two seconds.
// `start` is where each entry begins, so a screen can show the word while it
// plays. Durations are the measured length of the mp3.
//
// A marathon is one level, unit by unit: that unit's listening texts, then that
// unit's drill, three seconds between everything. The words arrive first inside
// a scene and then again on their own, which is the point of the format.
//
// Voices: word and sentence are Charon, the same voice as the 731 word clips;
// the gloss is Orus, which appears nowhere else in the app so the ear separates
// the two languages. See docs/drill-audio.md.

export type DrillEntry = { i: number; id: string; start: number };
export type DrillUnit = { duration: number; entries: DrillEntry[] };

export const DRILL_GAP_SHORT = 0.35;
export const DRILL_GAP_LONG = 2;

export const DRILL: Record<string, DrillUnit> = {
    A2U1: {
        duration: 389.01,
        entries: [
            { i: 1, id: "A2U1-1", start: 0.0 },
            { i: 2, id: "A2U1-2", start: 9.21 },
            { i: 3, id: "A2U1-3", start: 18.6 },
            { i: 4, id: "A2U1-4", start: 28.25 },
            { i: 5, id: "A2U1-5", start: 37.39 },
            { i: 6, id: "A2U1-6", start: 46.26 },
            { i: 7, id: "A2U1-7", start: 55.7 },
            { i: 8, id: "A2U1-8", start: 65.35 },
            { i: 9, id: "A2U1-9", start: 74.7 },
            { i: 10, id: "A2U1-10", start: 84.14 },
            { i: 11, id: "A2U1-11", start: 94.06 },
            { i: 12, id: "A2U1-12", start: 102.21 },
            { i: 13, id: "A2U1-13", start: 112.88 },
            { i: 14, id: "A2U1-14", start: 122.26 },
            { i: 15, id: "A2U1-15", start: 129.9 },
            { i: 16, id: "A2U1-16", start: 138.6 },
            { i: 17, id: "A2U1-17", start: 148.08 },
            { i: 18, id: "A2U1-18", start: 156.82 },
            { i: 19, id: "A2U1-19", start: 164.71 },
            { i: 20, id: "A2U1-20", start: 174.12 },
            { i: 21, id: "A2U1-21", start: 184.34 },
            { i: 22, id: "A2U1-22", start: 192.75 },
            { i: 23, id: "A2U1-23", start: 202.02 },
            { i: 24, id: "A2U1-24", start: 210.46 },
            { i: 25, id: "A2U1-25", start: 218.87 },
            { i: 26, id: "A2U1-26", start: 227.5 },
            { i: 27, id: "A2U1-27", start: 236.48 },
            { i: 28, id: "A2U1-28", start: 244.93 },
            { i: 29, id: "A2U1-29", start: 253.46 },
            { i: 30, id: "A2U1-30", start: 261.54 },
            { i: 31, id: "A2U1-31", start: 268.75 },
            { i: 32, id: "A2U1-32", start: 278.86 },
            { i: 33, id: "A2U1-33", start: 287.75 },
            { i: 34, id: "A2U1-34", start: 295.25 },
            { i: 35, id: "A2U1-35", start: 303.94 },
            { i: 36, id: "A2U1-36", start: 313.16 },
            { i: 37, id: "A2U1-37", start: 321.96 },
            { i: 38, id: "A2U1-38", start: 330.04 },
            { i: 39, id: "A2U1-39", start: 338.34 },
            { i: 40, id: "A2U1-40", start: 347.21 },
            { i: 41, id: "A2U1-41", start: 355.68 },
            { i: 42, id: "A2U1-42", start: 365.52 },
            { i: 43, id: "A2U1-43", start: 375.0 },
            { i: 44, id: "A2U1-44", start: 383.53 },
        ],
    },
    A2U2: {
        duration: 391.09,
        entries: [
            { i: 1, id: "A2U2-1", start: 0.0 },
            { i: 2, id: "A2U2-2", start: 9.87 },
            { i: 3, id: "A2U2-3", start: 19.7 },
            { i: 4, id: "A2U2-4", start: 29.37 },
            { i: 5, id: "A2U2-5", start: 39.39 },
            { i: 6, id: "A2U2-6", start: 47.71 },
            { i: 7, id: "A2U2-7", start: 55.73 },
            { i: 8, id: "A2U2-8", start: 64.53 },
            { i: 9, id: "A2U2-9", start: 74.64 },
            { i: 10, id: "A2U2-10", start: 85.06 },
            { i: 11, id: "A2U2-11", start: 93.5 },
            { i: 12, id: "A2U2-12", start: 102.15 },
            { i: 13, id: "A2U2-13", start: 111.51 },
            { i: 14, id: "A2U2-14", start: 120.94 },
            { i: 15, id: "A2U2-15", start: 130.39 },
            { i: 16, id: "A2U2-16", start: 138.92 },
            { i: 17, id: "A2U2-17", start: 147.42 },
            { i: 18, id: "A2U2-18", start: 155.29 },
            { i: 19, id: "A2U2-19", start: 163.96 },
            { i: 20, id: "A2U2-20", start: 173.39 },
            { i: 21, id: "A2U2-21", start: 182.29 },
            { i: 22, id: "A2U2-22", start: 191.48 },
            { i: 23, id: "A2U2-23", start: 200.79 },
            { i: 24, id: "A2U2-24", start: 209.03 },
            { i: 25, id: "A2U2-25", start: 218.22 },
            { i: 26, id: "A2U2-26", start: 226.92 },
            { i: 27, id: "A2U2-27", start: 235.39 },
            { i: 28, id: "A2U2-28", start: 244.43 },
            { i: 29, id: "A2U2-29", start: 253.59 },
            { i: 30, id: "A2U2-30", start: 264.1 },
            { i: 31, id: "A2U2-31", start: 273.07 },
            { i: 32, id: "A2U2-32", start: 282.36 },
            { i: 33, id: "A2U2-33", start: 291.21 },
            { i: 34, id: "A2U2-34", start: 300.96 },
            { i: 35, id: "A2U2-35", start: 309.5 },
            { i: 36, id: "A2U2-36", start: 317.68 },
            { i: 37, id: "A2U2-37", start: 325.91 },
            { i: 38, id: "A2U2-38", start: 334.25 },
            { i: 39, id: "A2U2-39", start: 343.35 },
            { i: 40, id: "A2U2-40", start: 352.2 },
            { i: 41, id: "A2U2-41", start: 360.06 },
            { i: 42, id: "A2U2-42", start: 369.26 },
            { i: 43, id: "A2U2-43", start: 376.47 },
            { i: 44, id: "A2U2-44", start: 384.35 },
        ],
    },
    A2U3: {
        duration: 255.24,
        entries: [
            { i: 1, id: "A2U3-1", start: 0.0 },
            { i: 2, id: "A2U3-3", start: 9.55 },
            { i: 3, id: "A2U3-4", start: 18.74 },
            { i: 4, id: "A2U3-7", start: 27.87 },
            { i: 5, id: "A2U3-8", start: 36.3 },
            { i: 6, id: "A2U3-10", start: 45.68 },
            { i: 7, id: "A2U3-11", start: 53.55 },
            { i: 8, id: "A2U3-12", start: 61.13 },
            { i: 9, id: "A2U3-13", start: 69.68 },
            { i: 10, id: "A2U3-16", start: 77.23 },
            { i: 11, id: "A2U3-17", start: 85.64 },
            { i: 12, id: "A2U3-19", start: 93.23 },
            { i: 13, id: "A2U3-20", start: 101.72 },
            { i: 14, id: "A2U3-21", start: 109.74 },
            { i: 15, id: "A2U3-22", start: 118.66 },
            { i: 16, id: "A2U3-23", start: 127.32 },
            { i: 17, id: "A2U3-24", start: 136.27 },
            { i: 18, id: "A2U3-26", start: 145.67 },
            { i: 19, id: "A2U3-27", start: 154.75 },
            { i: 20, id: "A2U3-28", start: 164.76 },
            { i: 21, id: "A2U3-29", start: 173.53 },
            { i: 22, id: "A2U3-30", start: 181.35 },
            { i: 23, id: "A2U3-32", start: 189.81 },
            { i: 24, id: "A2U3-36", start: 197.98 },
            { i: 25, id: "A2U3-37", start: 205.8 },
            { i: 26, id: "A2U3-38", start: 214.11 },
            { i: 27, id: "A2U3-40", start: 222.84 },
            { i: 28, id: "A2U3-42", start: 231.75 },
            { i: 29, id: "A2U3-43", start: 240.21 },
            { i: 30, id: "A2U3-44", start: 248.69 },
        ],
    },
    A2U4: {
        duration: 374.63,
        entries: [
            { i: 1, id: "A2U4-1", start: 0.0 },
            { i: 2, id: "A2U4-2", start: 9.86 },
            { i: 3, id: "A2U4-3", start: 18.81 },
            { i: 4, id: "A2U4-4", start: 27.53 },
            { i: 5, id: "A2U4-5", start: 36.27 },
            { i: 6, id: "A2U4-6", start: 45.51 },
            { i: 7, id: "A2U4-7", start: 54.34 },
            { i: 8, id: "A2U4-8", start: 63.2 },
            { i: 9, id: "A2U4-9", start: 71.91 },
            { i: 10, id: "A2U4-10", start: 81.19 },
            { i: 11, id: "A2U4-11", start: 91.14 },
            { i: 12, id: "A2U4-12", start: 100.2 },
            { i: 13, id: "A2U4-13", start: 110.07 },
            { i: 14, id: "A2U4-14", start: 118.53 },
            { i: 15, id: "A2U4-15", start: 127.43 },
            { i: 16, id: "A2U4-16", start: 135.75 },
            { i: 17, id: "A2U4-17", start: 144.53 },
            { i: 18, id: "A2U4-18", start: 152.75 },
            { i: 19, id: "A2U4-19", start: 161.08 },
            { i: 20, id: "A2U4-20", start: 169.61 },
            { i: 21, id: "A2U4-21", start: 177.48 },
            { i: 22, id: "A2U4-22", start: 186.42 },
            { i: 23, id: "A2U4-23", start: 194.99 },
            { i: 24, id: "A2U4-24", start: 203.58 },
            { i: 25, id: "A2U4-25", start: 211.66 },
            { i: 26, id: "A2U4-26", start: 220.57 },
            { i: 27, id: "A2U4-27", start: 229.37 },
            { i: 28, id: "A2U4-28", start: 237.29 },
            { i: 29, id: "A2U4-29", start: 246.33 },
            { i: 30, id: "A2U4-31", start: 255.65 },
            { i: 31, id: "A2U4-32", start: 264.38 },
            { i: 32, id: "A2U4-33", start: 272.66 },
            { i: 33, id: "A2U4-34", start: 281.17 },
            { i: 34, id: "A2U4-35", start: 290.23 },
            { i: 35, id: "A2U4-36", start: 298.32 },
            { i: 36, id: "A2U4-37", start: 306.6 },
            { i: 37, id: "A2U4-38", start: 315.12 },
            { i: 38, id: "A2U4-39", start: 323.71 },
            { i: 39, id: "A2U4-40", start: 333.69 },
            { i: 40, id: "A2U4-41", start: 342.66 },
            { i: 41, id: "A2U4-42", start: 350.99 },
            { i: 42, id: "A2U4-43", start: 359.19 },
            { i: 43, id: "A2U4-44", start: 368.06 },
        ],
    },
    A2U5: {
        duration: 392.69,
        entries: [
            { i: 1, id: "A2U5-1", start: 0.0 },
            { i: 2, id: "A2U5-2", start: 10.67 },
            { i: 3, id: "A2U5-3", start: 20.08 },
            { i: 4, id: "A2U5-4", start: 30.11 },
            { i: 5, id: "A2U5-5", start: 38.36 },
            { i: 6, id: "A2U5-6", start: 47.39 },
            { i: 7, id: "A2U5-7", start: 56.67 },
            { i: 8, id: "A2U5-8", start: 65.17 },
            { i: 9, id: "A2U5-9", start: 73.76 },
            { i: 10, id: "A2U5-10", start: 83.65 },
            { i: 11, id: "A2U5-11", start: 92.79 },
            { i: 12, id: "A2U5-12", start: 101.28 },
            { i: 13, id: "A2U5-13", start: 109.19 },
            { i: 14, id: "A2U5-14", start: 118.01 },
            { i: 15, id: "A2U5-15", start: 126.93 },
            { i: 16, id: "A2U5-16", start: 135.95 },
            { i: 17, id: "A2U5-17", start: 145.73 },
            { i: 18, id: "A2U5-18", start: 154.85 },
            { i: 19, id: "A2U5-19", start: 164.53 },
            { i: 20, id: "A2U5-20", start: 173.24 },
            { i: 21, id: "A2U5-21", start: 182.72 },
            { i: 22, id: "A2U5-22", start: 191.07 },
            { i: 23, id: "A2U5-23", start: 199.18 },
            { i: 24, id: "A2U5-24", start: 209.05 },
            { i: 25, id: "A2U5-25", start: 218.0 },
            { i: 26, id: "A2U5-26", start: 226.2 },
            { i: 27, id: "A2U5-27", start: 235.05 },
            { i: 28, id: "A2U5-28", start: 245.32 },
            { i: 29, id: "A2U5-29", start: 253.84 },
            { i: 30, id: "A2U5-30", start: 262.26 },
            { i: 31, id: "A2U5-31", start: 272.02 },
            { i: 32, id: "A2U5-32", start: 280.47 },
            { i: 33, id: "A2U5-33", start: 289.25 },
            { i: 34, id: "A2U5-34", start: 298.59 },
            { i: 35, id: "A2U5-35", start: 307.33 },
            { i: 36, id: "A2U5-36", start: 315.16 },
            { i: 37, id: "A2U5-37", start: 324.27 },
            { i: 38, id: "A2U5-38", start: 333.21 },
            { i: 39, id: "A2U5-39", start: 342.46 },
            { i: 40, id: "A2U5-40", start: 352.92 },
            { i: 41, id: "A2U5-41", start: 361.33 },
            { i: 42, id: "A2U5-42", start: 369.56 },
            { i: 43, id: "A2U5-43", start: 377.9 },
            { i: 44, id: "A2U5-44", start: 386.97 },
        ],
    },
    A2U6: {
        duration: 373.53,
        entries: [
            { i: 1, id: "A2U6-1", start: 0.0 },
            { i: 2, id: "A2U6-2", start: 9.68 },
            { i: 3, id: "A2U6-3", start: 19.26 },
            { i: 4, id: "A2U6-4", start: 27.84 },
            { i: 5, id: "A2U6-5", start: 37.0 },
            { i: 6, id: "A2U6-6", start: 45.84 },
            { i: 7, id: "A2U6-7", start: 54.63 },
            { i: 8, id: "A2U6-8", start: 62.69 },
            { i: 9, id: "A2U6-9", start: 71.92 },
            { i: 10, id: "A2U6-10", start: 80.56 },
            { i: 11, id: "A2U6-11", start: 89.76 },
            { i: 12, id: "A2U6-12", start: 99.39 },
            { i: 13, id: "A2U6-13", start: 108.64 },
            { i: 14, id: "A2U6-14", start: 117.5 },
            { i: 15, id: "A2U6-15", start: 127.17 },
            { i: 16, id: "A2U6-16", start: 135.95 },
            { i: 17, id: "A2U6-17", start: 144.91 },
            { i: 18, id: "A2U6-18", start: 153.8 },
            { i: 19, id: "A2U6-19", start: 162.55 },
            { i: 20, id: "A2U6-20", start: 170.93 },
            { i: 21, id: "A2U6-21", start: 179.94 },
            { i: 22, id: "A2U6-22", start: 188.81 },
            { i: 23, id: "A2U6-23", start: 197.68 },
            { i: 24, id: "A2U6-24", start: 207.07 },
            { i: 25, id: "A2U6-25", start: 216.37 },
            { i: 26, id: "A2U6-26", start: 223.59 },
            { i: 27, id: "A2U6-27", start: 233.46 },
            { i: 28, id: "A2U6-28", start: 243.1 },
            { i: 29, id: "A2U6-29", start: 252.75 },
            { i: 30, id: "A2U6-30", start: 261.69 },
            { i: 31, id: "A2U6-31", start: 271.64 },
            { i: 32, id: "A2U6-32", start: 279.5 },
            { i: 33, id: "A2U6-33", start: 287.08 },
            { i: 34, id: "A2U6-34", start: 295.83 },
            { i: 35, id: "A2U6-35", start: 305.08 },
            { i: 36, id: "A2U6-36", start: 313.81 },
            { i: 37, id: "A2U6-37", start: 322.44 },
            { i: 38, id: "A2U6-38", start: 330.93 },
            { i: 39, id: "A2U6-39", start: 339.52 },
            { i: 40, id: "A2U6-40", start: 349.14 },
            { i: 41, id: "A2U6-41", start: 358.03 },
            { i: 42, id: "A2U6-42", start: 367.16 },
        ],
    },
    U1: {
        duration: 169.62,
        entries: [
            { i: 1, id: "U1-1", start: 0.0 },
            { i: 2, id: "U1-2", start: 8.8 },
            { i: 3, id: "U1-3", start: 16.56 },
            { i: 4, id: "U1-4", start: 24.76 },
            { i: 5, id: "U1-5", start: 35.13 },
            { i: 6, id: "U1-6", start: 44.0 },
            { i: 7, id: "U1-7", start: 52.32 },
            { i: 8, id: "U1-8", start: 60.05 },
            { i: 9, id: "U1-9", start: 68.9 },
            { i: 10, id: "U1-10", start: 78.7 },
            { i: 11, id: "U1-11", start: 87.34 },
            { i: 12, id: "U1-12", start: 94.27 },
            { i: 13, id: "U1-13", start: 104.01 },
            { i: 14, id: "U1-14", start: 112.11 },
            { i: 15, id: "U1-15", start: 120.24 },
            { i: 16, id: "U1-16", start: 127.59 },
            { i: 17, id: "U1-17", start: 135.18 },
            { i: 18, id: "U1-18", start: 146.0 },
            { i: 19, id: "U1-19", start: 155.32 },
            { i: 20, id: "U1-20", start: 162.85 },
        ],
    },
    U2: {
        duration: 183.03,
        entries: [
            { i: 1, id: "U2-1", start: 0.0 },
            { i: 2, id: "U2-2", start: 8.46 },
            { i: 3, id: "U2-3", start: 16.93 },
            { i: 4, id: "U2-4", start: 27.33 },
            { i: 5, id: "U2-5", start: 36.03 },
            { i: 6, id: "U2-6", start: 45.0 },
            { i: 7, id: "U2-7", start: 53.08 },
            { i: 8, id: "U2-8", start: 62.28 },
            { i: 9, id: "U2-9", start: 71.33 },
            { i: 10, id: "U2-10", start: 82.17 },
            { i: 11, id: "U2-11", start: 93.68 },
            { i: 12, id: "U2-12", start: 102.61 },
            { i: 13, id: "U2-13", start: 111.34 },
            { i: 14, id: "U2-14", start: 123.9 },
            { i: 15, id: "U2-15", start: 133.33 },
            { i: 16, id: "U2-16", start: 141.45 },
            { i: 17, id: "U2-17", start: 151.04 },
            { i: 18, id: "U2-18", start: 160.48 },
            { i: 19, id: "U2-19", start: 169.36 },
            { i: 20, id: "U2-20", start: 176.92 },
        ],
    },
    U3: {
        duration: 133.4,
        entries: [
            { i: 1, id: "U3-5", start: 0.0 },
            { i: 2, id: "U3-6", start: 8.75 },
            { i: 3, id: "U3-7", start: 17.01 },
            { i: 4, id: "U3-8", start: 24.45 },
            { i: 5, id: "U3-9", start: 34.05 },
            { i: 6, id: "U3-10", start: 42.05 },
            { i: 7, id: "U3-11", start: 49.92 },
            { i: 8, id: "U3-12", start: 58.63 },
            { i: 9, id: "U3-13", start: 66.93 },
            { i: 10, id: "U3-14", start: 76.03 },
            { i: 11, id: "U3-15", start: 84.3 },
            { i: 12, id: "U3-16", start: 93.68 },
            { i: 13, id: "U3-17", start: 102.43 },
            { i: 14, id: "U3-18", start: 111.21 },
            { i: 15, id: "U3-19", start: 118.97 },
            { i: 16, id: "U3-20", start: 126.71 },
        ],
    },
    U4: {
        duration: 205.04,
        entries: [
            { i: 1, id: "U4-1", start: 0.0 },
            { i: 2, id: "U4-2", start: 9.54 },
            { i: 3, id: "U4-3", start: 18.84 },
            { i: 4, id: "U4-4", start: 26.34 },
            { i: 5, id: "U4-5", start: 35.06 },
            { i: 6, id: "U4-6", start: 45.43 },
            { i: 7, id: "U4-7", start: 55.29 },
            { i: 8, id: "U4-8", start: 63.55 },
            { i: 9, id: "U4-9", start: 72.59 },
            { i: 10, id: "U4-10", start: 81.96 },
            { i: 11, id: "U4-11", start: 90.49 },
            { i: 12, id: "U4-12", start: 100.18 },
            { i: 13, id: "U4-13", start: 108.37 },
            { i: 14, id: "U4-14", start: 118.0 },
            { i: 15, id: "U4-15", start: 126.75 },
            { i: 16, id: "U4-16", start: 135.91 },
            { i: 17, id: "U4-17", start: 144.96 },
            { i: 18, id: "U4-18", start: 152.9 },
            { i: 19, id: "U4-19", start: 161.56 },
            { i: 20, id: "U4-20", start: 171.08 },
            { i: 21, id: "U4-21", start: 181.05 },
            { i: 22, id: "U4-22", start: 190.31 },
            { i: 23, id: "U4-23", start: 198.89 },
        ],
    },
    U5: {
        duration: 172.15,
        entries: [
            { i: 1, id: "U5-1", start: 0.0 },
            { i: 2, id: "U5-2", start: 9.79 },
            { i: 3, id: "U5-3", start: 19.29 },
            { i: 4, id: "U5-4", start: 27.36 },
            { i: 5, id: "U5-5", start: 35.96 },
            { i: 6, id: "U5-6", start: 44.54 },
            { i: 7, id: "U5-7", start: 52.41 },
            { i: 8, id: "U5-8", start: 61.65 },
            { i: 9, id: "U5-9", start: 70.07 },
            { i: 10, id: "U5-10", start: 78.2 },
            { i: 11, id: "U5-11", start: 88.44 },
            { i: 12, id: "U5-12", start: 97.71 },
            { i: 13, id: "U5-13", start: 105.54 },
            { i: 14, id: "U5-14", start: 113.7 },
            { i: 15, id: "U5-15", start: 123.63 },
            { i: 16, id: "U5-16", start: 132.74 },
            { i: 17, id: "U5-17", start: 140.88 },
            { i: 18, id: "U5-18", start: 149.12 },
            { i: 19, id: "U5-19", start: 157.82 },
            { i: 20, id: "U5-20", start: 166.81 },
        ],
    },
    U6: {
        duration: 172.14,
        entries: [
            { i: 1, id: "U6-1", start: 0.0 },
            { i: 2, id: "U6-2", start: 9.9 },
            { i: 3, id: "U6-3", start: 19.8 },
            { i: 4, id: "U6-4", start: 29.35 },
            { i: 5, id: "U6-5", start: 39.24 },
            { i: 6, id: "U6-6", start: 49.18 },
            { i: 7, id: "U6-7", start: 58.77 },
            { i: 8, id: "U6-8", start: 66.5 },
            { i: 9, id: "U6-9", start: 74.61 },
            { i: 10, id: "U6-10", start: 82.77 },
            { i: 11, id: "U6-11", start: 91.32 },
            { i: 12, id: "U6-12", start: 99.04 },
            { i: 13, id: "U6-13", start: 107.13 },
            { i: 14, id: "U6-14", start: 115.87 },
            { i: 15, id: "U6-15", start: 124.5 },
            { i: 16, id: "U6-16", start: 132.71 },
            { i: 17, id: "U6-17", start: 140.29 },
            { i: 18, id: "U6-18", start: 149.19 },
            { i: 19, id: "U6-19", start: 157.88 },
            { i: 20, id: "U6-20", start: 165.91 },
        ],
    },
    U7: {
        duration: 151.1,
        entries: [
            { i: 1, id: "U7-1", start: 0.0 },
            { i: 2, id: "U7-2", start: 8.64 },
            { i: 3, id: "U7-3", start: 16.99 },
            { i: 4, id: "U7-4", start: 25.85 },
            { i: 5, id: "U7-5", start: 36.44 },
            { i: 6, id: "U7-6", start: 44.58 },
            { i: 7, id: "U7-7", start: 53.48 },
            { i: 8, id: "U7-8", start: 61.63 },
            { i: 9, id: "U7-9", start: 69.91 },
            { i: 10, id: "U7-10", start: 77.89 },
            { i: 11, id: "U7-11", start: 87.52 },
            { i: 12, id: "U7-12", start: 96.62 },
            { i: 13, id: "U7-13", start: 104.76 },
            { i: 14, id: "U7-14", start: 112.53 },
            { i: 15, id: "U7-15", start: 120.85 },
            { i: 16, id: "U7-16", start: 128.76 },
            { i: 17, id: "U7-17", start: 137.11 },
            { i: 18, id: "U7-18", start: 145.19 },
        ],
    },
    U8: {
        duration: 248.25,
        entries: [
            { i: 1, id: "U8-1", start: 0.0 },
            { i: 2, id: "U8-2", start: 11.88 },
            { i: 3, id: "U8-3", start: 20.66 },
            { i: 4, id: "U8-4", start: 29.54 },
            { i: 5, id: "U8-5", start: 37.23 },
            { i: 6, id: "U8-6", start: 45.92 },
            { i: 7, id: "U8-8", start: 54.82 },
            { i: 8, id: "U8-9", start: 63.77 },
            { i: 9, id: "U8-10", start: 72.79 },
            { i: 10, id: "U8-11", start: 81.35 },
            { i: 11, id: "U8-12", start: 89.2 },
            { i: 12, id: "U8-13", start: 98.33 },
            { i: 13, id: "U8-14", start: 107.57 },
            { i: 14, id: "U8-15", start: 116.24 },
            { i: 15, id: "U8-16", start: 124.51 },
            { i: 16, id: "U8-17", start: 132.22 },
            { i: 17, id: "U8-18", start: 141.16 },
            { i: 18, id: "U8-19", start: 150.05 },
            { i: 19, id: "U8-20", start: 158.63 },
            { i: 20, id: "U8-21", start: 166.51 },
            { i: 21, id: "U8-22", start: 175.75 },
            { i: 22, id: "U8-23", start: 184.94 },
            { i: 23, id: "U8-24", start: 194.98 },
            { i: 24, id: "U8-25", start: 203.94 },
            { i: 25, id: "U8-26", start: 212.51 },
            { i: 26, id: "U8-27", start: 222.42 },
            { i: 27, id: "U8-28", start: 232.02 },
            { i: 28, id: "U8-29", start: 241.06 },
        ],
    },
    U9: {
        duration: 181.17,
        entries: [
            { i: 1, id: "U9-1", start: 0.0 },
            { i: 2, id: "U9-2", start: 9.85 },
            { i: 3, id: "U9-3", start: 17.58 },
            { i: 4, id: "U9-4", start: 27.09 },
            { i: 5, id: "U9-5", start: 36.15 },
            { i: 6, id: "U9-6", start: 44.27 },
            { i: 7, id: "U9-7", start: 53.09 },
            { i: 8, id: "U9-8", start: 61.9 },
            { i: 9, id: "U9-11", start: 71.14 },
            { i: 10, id: "U9-12", start: 80.46 },
            { i: 11, id: "U9-13", start: 88.62 },
            { i: 12, id: "U9-14", start: 97.66 },
            { i: 13, id: "U9-15", start: 105.98 },
            { i: 14, id: "U9-16", start: 114.17 },
            { i: 15, id: "U9-17", start: 123.29 },
            { i: 16, id: "U9-18", start: 131.82 },
            { i: 17, id: "U9-19", start: 140.02 },
            { i: 18, id: "U9-20", start: 148.23 },
            { i: 19, id: "U9-21", start: 156.06 },
            { i: 20, id: "U9-22", start: 165.31 },
            { i: 21, id: "U9-23", start: 174.25 },
        ],
    },
    A2U7: {
        duration: 390.27,
        entries: [
            { i: 1, id: "A2U7-1", start: 0.0 },
            { i: 2, id: "A2U7-2", start: 10.26 },
            { i: 3, id: "A2U7-3", start: 19.22 },
            { i: 4, id: "A2U7-4", start: 28.35 },
            { i: 5, id: "A2U7-5", start: 36.96 },
            { i: 6, id: "A2U7-6", start: 46.37 },
            { i: 7, id: "A2U7-7", start: 54.55 },
            { i: 8, id: "A2U7-8", start: 64.26 },
            { i: 9, id: "A2U7-9", start: 72.68 },
            { i: 10, id: "A2U7-10", start: 82.36 },
            { i: 11, id: "A2U7-11", start: 90.88 },
            { i: 12, id: "A2U7-12", start: 99.63 },
            { i: 13, id: "A2U7-13", start: 108.55 },
            { i: 14, id: "A2U7-14", start: 117.22 },
            { i: 15, id: "A2U7-15", start: 125.2 },
            { i: 16, id: "A2U7-16", start: 134.54 },
            { i: 17, id: "A2U7-17", start: 142.38 },
            { i: 18, id: "A2U7-18", start: 150.67 },
            { i: 19, id: "A2U7-19", start: 158.77 },
            { i: 20, id: "A2U7-20", start: 169.07 },
            { i: 21, id: "A2U7-21", start: 177.54 },
            { i: 22, id: "A2U7-22", start: 189.12 },
            { i: 23, id: "A2U7-23", start: 198.01 },
            { i: 24, id: "A2U7-24", start: 207.12 },
            { i: 25, id: "A2U7-25", start: 214.62 },
            { i: 26, id: "A2U7-26", start: 223.87 },
            { i: 27, id: "A2U7-27", start: 232.51 },
            { i: 28, id: "A2U7-28", start: 241.89 },
            { i: 29, id: "A2U7-29", start: 250.62 },
            { i: 30, id: "A2U7-30", start: 259.19 },
            { i: 31, id: "A2U7-31", start: 268.42 },
            { i: 32, id: "A2U7-32", start: 278.21 },
            { i: 33, id: "A2U7-33", start: 287.16 },
            { i: 34, id: "A2U7-34", start: 296.73 },
            { i: 35, id: "A2U7-35", start: 306.43 },
            { i: 36, id: "A2U7-36", start: 315.68 },
            { i: 37, id: "A2U7-37", start: 325.03 },
            { i: 38, id: "A2U7-38", start: 333.92 },
            { i: 39, id: "A2U7-39", start: 343.54 },
            { i: 40, id: "A2U7-40", start: 350.99 },
            { i: 41, id: "A2U7-41", start: 359.35 },
            { i: 42, id: "A2U7-42", start: 367.93 },
            { i: 43, id: "A2U7-43", start: 376.53 },
            { i: 44, id: "A2U7-44", start: 384.23 },
        ],
    },
    A2U8: {
        duration: 421.20,
        entries: [
            { i: 1, id: "A2U8-1", start: 0.0 },
            { i: 2, id: "A2U8-2", start: 10.93 },
            { i: 3, id: "A2U8-3", start: 20.05 },
            { i: 4, id: "A2U8-4", start: 31.14 },
            { i: 5, id: "A2U8-5", start: 41.6 },
            { i: 6, id: "A2U8-6", start: 53.47 },
            { i: 7, id: "A2U8-7", start: 63.76 },
            { i: 8, id: "A2U8-8", start: 73.61 },
            { i: 9, id: "A2U8-9", start: 82.54 },
            { i: 10, id: "A2U8-10", start: 92.34 },
            { i: 11, id: "A2U8-11", start: 102.05 },
            { i: 12, id: "A2U8-12", start: 111.24 },
            { i: 13, id: "A2U8-13", start: 119.98 },
            { i: 14, id: "A2U8-14", start: 130.82 },
            { i: 15, id: "A2U8-15", start: 141.75 },
            { i: 16, id: "A2U8-16", start: 150.47 },
            { i: 17, id: "A2U8-17", start: 160.41 },
            { i: 18, id: "A2U8-18", start: 169.82 },
            { i: 19, id: "A2U8-19", start: 179.1 },
            { i: 20, id: "A2U8-20", start: 188.01 },
            { i: 21, id: "A2U8-21", start: 197.71 },
            { i: 22, id: "A2U8-22", start: 206.9 },
            { i: 23, id: "A2U8-23", start: 216.41 },
            { i: 24, id: "A2U8-24", start: 225.77 },
            { i: 25, id: "A2U8-25", start: 235.48 },
            { i: 26, id: "A2U8-26", start: 245.56 },
            { i: 27, id: "A2U8-27", start: 255.37 },
            { i: 28, id: "A2U8-28", start: 265.25 },
            { i: 29, id: "A2U8-29", start: 275.1 },
            { i: 30, id: "A2U8-30", start: 283.92 },
            { i: 31, id: "A2U8-31", start: 293.82 },
            { i: 32, id: "A2U8-32", start: 304.28 },
            { i: 33, id: "A2U8-33", start: 312.56 },
            { i: 34, id: "A2U8-34", start: 321.89 },
            { i: 35, id: "A2U8-35", start: 331.55 },
            { i: 36, id: "A2U8-36", start: 340.9 },
            { i: 37, id: "A2U8-37", start: 349.91 },
            { i: 38, id: "A2U8-38", start: 359.1 },
            { i: 39, id: "A2U8-39", start: 368.3 },
            { i: 40, id: "A2U8-40", start: 377.56 },
            { i: 41, id: "A2U8-41", start: 387.48 },
            { i: 42, id: "A2U8-42", start: 396.87 },
            { i: 43, id: "A2U8-43", start: 405.72 },
            { i: 44, id: "A2U8-44", start: 414.69 },
        ],
    },
B1U1: {
        duration: 422.03,
        entries: [
            { i: 1, id: "B1U1-1", start: 0.0 },
            { i: 2, id: "B1U1-2", start: 12.07 },
            { i: 3, id: "B1U1-3", start: 24.96 },
            { i: 4, id: "B1U1-4", start: 37.6 },
            { i: 5, id: "B1U1-5", start: 49.53 },
            { i: 6, id: "B1U1-6", start: 61.43 },
            { i: 7, id: "B1U1-7", start: 71.89 },
            { i: 8, id: "B1U1-8", start: 83.65 },
            { i: 9, id: "B1U1-9", start: 95.23 },
            { i: 10, id: "B1U1-10", start: 106.4 },
            { i: 11, id: "B1U1-11", start: 118.8 },
            { i: 12, id: "B1U1-12", start: 131.72 },
            { i: 13, id: "B1U1-13", start: 142.61 },
            { i: 14, id: "B1U1-14", start: 155.01 },
            { i: 15, id: "B1U1-15", start: 166.98 },
            { i: 16, id: "B1U1-16", start: 180.69 },
            { i: 17, id: "B1U1-17", start: 191.81 },
            { i: 18, id: "B1U1-18", start: 203.33 },
            { i: 19, id: "B1U1-19", start: 213.35 },
            { i: 20, id: "B1U1-20", start: 225.12 },
            { i: 21, id: "B1U1-21", start: 236.27 },
            { i: 22, id: "B1U1-22", start: 248.77 },
            { i: 23, id: "B1U1-23", start: 259.4 },
            { i: 24, id: "B1U1-24", start: 271.08 },
            { i: 25, id: "B1U1-25", start: 283.39 },
            { i: 26, id: "B1U1-26", start: 294.03 },
            { i: 27, id: "B1U1-27", start: 307.14 },
            { i: 28, id: "B1U1-28", start: 319.82 },
            { i: 29, id: "B1U1-29", start: 332.2 },
            { i: 30, id: "B1U1-30", start: 343.42 },
            { i: 31, id: "B1U1-31", start: 354.75 },
            { i: 32, id: "B1U1-32", start: 366.53 },
            { i: 33, id: "B1U1-33", start: 378.77 },
            { i: 34, id: "B1U1-34", start: 390.73 },
            { i: 35, id: "B1U1-35", start: 402.46 },
            { i: 36, id: "B1U1-36", start: 413.47 },
        ],
    },
B1U2: {
        duration: 379.20,
        entries: [
            { i: 1, id: "B1U2-1", start: 0.0 },
            { i: 2, id: "B1U2-2", start: 11.61 },
            { i: 3, id: "B1U2-3", start: 22.34 },
            { i: 4, id: "B1U2-4", start: 32.5 },
            { i: 5, id: "B1U2-5", start: 42.14 },
            { i: 6, id: "B1U2-6", start: 51.96 },
            { i: 7, id: "B1U2-7", start: 61.99 },
            { i: 8, id: "B1U2-8", start: 73.39 },
            { i: 9, id: "B1U2-9", start: 84.48 },
            { i: 10, id: "B1U2-10", start: 94.83 },
            { i: 11, id: "B1U2-11", start: 104.58 },
            { i: 12, id: "B1U2-12", start: 115.01 },
            { i: 13, id: "B1U2-13", start: 124.59 },
            { i: 14, id: "B1U2-14", start: 136.73 },
            { i: 15, id: "B1U2-15", start: 148.94 },
            { i: 16, id: "B1U2-16", start: 159.63 },
            { i: 17, id: "B1U2-17", start: 170.56 },
            { i: 18, id: "B1U2-18", start: 180.38 },
            { i: 19, id: "B1U2-19", start: 191.57 },
            { i: 20, id: "B1U2-20", start: 203.33 },
            { i: 21, id: "B1U2-21", start: 213.1 },
            { i: 22, id: "B1U2-22", start: 224.16 },
            { i: 23, id: "B1U2-23", start: 234.25 },
            { i: 24, id: "B1U2-24", start: 244.81 },
            { i: 25, id: "B1U2-25", start: 256.94 },
            { i: 26, id: "B1U2-26", start: 267.96 },
            { i: 27, id: "B1U2-27", start: 278.8 },
            { i: 28, id: "B1U2-28", start: 289.16 },
            { i: 29, id: "B1U2-29", start: 299.83 },
            { i: 30, id: "B1U2-30", start: 309.49 },
            { i: 31, id: "B1U2-31", start: 319.43 },
            { i: 32, id: "B1U2-32", start: 330.8 },
            { i: 33, id: "B1U2-33", start: 340.97 },
            { i: 34, id: "B1U2-34", start: 350.7 },
            { i: 35, id: "B1U2-35", start: 360.83 },
            { i: 36, id: "B1U2-36", start: 371.03 },
        ],
    },
    B1U3: {
        duration: 380.59,
        entries: [
            { i: 1, id: "B1U3-1", start: 0.0 },
            { i: 2, id: "B1U3-2", start: 9.82 },
            { i: 3, id: "B1U3-3", start: 21.11 },
            { i: 4, id: "B1U3-4", start: 31.65 },
            { i: 5, id: "B1U3-5", start: 42.4 },
            { i: 6, id: "B1U3-6", start: 53.32 },
            { i: 7, id: "B1U3-7", start: 63.62 },
            { i: 8, id: "B1U3-8", start: 73.77 },
            { i: 9, id: "B1U3-9", start: 84.93 },
            { i: 10, id: "B1U3-10", start: 95.23 },
            { i: 11, id: "B1U3-11", start: 106.27 },
            { i: 12, id: "B1U3-12", start: 117.04 },
            { i: 13, id: "B1U3-13", start: 127.24 },
            { i: 14, id: "B1U3-14", start: 139.99 },
            { i: 15, id: "B1U3-15", start: 151.07 },
            { i: 16, id: "B1U3-16", start: 162.14 },
            { i: 17, id: "B1U3-17", start: 172.5 },
            { i: 18, id: "B1U3-18", start: 184.35 },
            { i: 19, id: "B1U3-19", start: 195.04 },
            { i: 20, id: "B1U3-20", start: 206.1 },
            { i: 21, id: "B1U3-21", start: 215.87 },
            { i: 22, id: "B1U3-22", start: 225.98 },
            { i: 23, id: "B1U3-23", start: 237.17 },
            { i: 24, id: "B1U3-24", start: 247.54 },
            { i: 25, id: "B1U3-25", start: 258.43 },
            { i: 26, id: "B1U3-26", start: 269.19 },
            { i: 27, id: "B1U3-27", start: 279.82 },
            { i: 28, id: "B1U3-28", start: 290.45 },
            { i: 29, id: "B1U3-29", start: 299.73 },
            { i: 30, id: "B1U3-30", start: 309.65 },
            { i: 31, id: "B1U3-31", start: 320.06 },
            { i: 32, id: "B1U3-32", start: 330.17 },
            { i: 33, id: "B1U3-33", start: 340.1 },
            { i: 34, id: "B1U3-34", start: 351.23 },
            { i: 35, id: "B1U3-35", start: 361.38 },
            { i: 36, id: "B1U3-36", start: 371.58 },
        ],
    },
    B1U4: {
        duration: 394.93,
        entries: [
            { i: 1, id: "B1U4-1", start: 0.0 },
            { i: 2, id: "B1U4-2", start: 11.72 },
            { i: 3, id: "B1U4-3", start: 22.74 },
            { i: 4, id: "B1U4-4", start: 33.54 },
            { i: 5, id: "B1U4-5", start: 44.22 },
            { i: 6, id: "B1U4-6", start: 55.64 },
            { i: 7, id: "B1U4-7", start: 66.15 },
            { i: 8, id: "B1U4-8", start: 77.16 },
            { i: 9, id: "B1U4-9", start: 86.62 },
            { i: 10, id: "B1U4-10", start: 98.1 },
            { i: 11, id: "B1U4-11", start: 109.01 },
            { i: 12, id: "B1U4-12", start: 119.09 },
            { i: 13, id: "B1U4-13", start: 129.65 },
            { i: 14, id: "B1U4-14", start: 141.2 },
            { i: 15, id: "B1U4-15", start: 152.55 },
            { i: 16, id: "B1U4-16", start: 163.22 },
            { i: 17, id: "B1U4-17", start: 175.01 },
            { i: 18, id: "B1U4-18", start: 186.52 },
            { i: 19, id: "B1U4-19", start: 198.96 },
            { i: 20, id: "B1U4-20", start: 210.11 },
            { i: 21, id: "B1U4-21", start: 221.46 },
            { i: 22, id: "B1U4-22", start: 231.97 },
            { i: 23, id: "B1U4-23", start: 241.9 },
            { i: 24, id: "B1U4-24", start: 253.68 },
            { i: 25, id: "B1U4-25", start: 265.96 },
            { i: 26, id: "B1U4-26", start: 276.33 },
            { i: 27, id: "B1U4-27", start: 287.12 },
            { i: 28, id: "B1U4-28", start: 297.77 },
            { i: 29, id: "B1U4-29", start: 308.49 },
            { i: 30, id: "B1U4-30", start: 319.8 },
            { i: 31, id: "B1U4-31", start: 329.64 },
            { i: 32, id: "B1U4-32", start: 340.08 },
            { i: 33, id: "B1U4-33", start: 351.64 },
            { i: 34, id: "B1U4-34", start: 363.79 },
            { i: 35, id: "B1U4-35", start: 375.86 },
            { i: 36, id: "B1U4-36", start: 386.1 },
        ],
    },
    B1U5: {
        duration: 424.57,
        entries: [
            { i: 1, id: "B1U5-1", start: 0.0 },
            { i: 2, id: "B1U5-2", start: 13.42 },
            { i: 3, id: "B1U5-3", start: 28.35 },
            { i: 4, id: "B1U5-4", start: 40.42 },
            { i: 5, id: "B1U5-5", start: 53.05 },
            { i: 6, id: "B1U5-6", start: 63.48 },
            { i: 7, id: "B1U5-7", start: 73.92 },
            { i: 8, id: "B1U5-8", start: 86.53 },
            { i: 9, id: "B1U5-9", start: 97.6 },
            { i: 10, id: "B1U5-10", start: 109.87 },
            { i: 11, id: "B1U5-11", start: 121.07 },
            { i: 12, id: "B1U5-12", start: 133.95 },
            { i: 13, id: "B1U5-13", start: 145.41 },
            { i: 14, id: "B1U5-14", start: 156.48 },
            { i: 15, id: "B1U5-15", start: 168.63 },
            { i: 16, id: "B1U5-16", start: 181.17 },
            { i: 17, id: "B1U5-17", start: 192.3 },
            { i: 18, id: "B1U5-18", start: 203.25 },
            { i: 19, id: "B1U5-19", start: 216.25 },
            { i: 20, id: "B1U5-20", start: 228.76 },
            { i: 21, id: "B1U5-21", start: 241.01 },
            { i: 22, id: "B1U5-22", start: 252.37 },
            { i: 23, id: "B1U5-23", start: 263.83 },
            { i: 24, id: "B1U5-24", start: 274.57 },
            { i: 25, id: "B1U5-25", start: 286.02 },
            { i: 26, id: "B1U5-26", start: 297.35 },
            { i: 27, id: "B1U5-27", start: 309.77 },
            { i: 28, id: "B1U5-28", start: 320.75 },
            { i: 29, id: "B1U5-29", start: 334.72 },
            { i: 30, id: "B1U5-30", start: 345.12 },
            { i: 31, id: "B1U5-31", start: 356.93 },
            { i: 32, id: "B1U5-32", start: 369.56 },
            { i: 33, id: "B1U5-33", start: 382.08 },
            { i: 34, id: "B1U5-34", start: 393.47 },
            { i: 35, id: "B1U5-35", start: 405.22 },
            { i: 36, id: "B1U5-36", start: 414.92 },
        ],
    },
    B1U6: {
        duration: 422.00,
        entries: [
            { i: 1, id: "B1U6-1", start: 0.0 },
            { i: 2, id: "B1U6-2", start: 13.94 },
            { i: 3, id: "B1U6-3", start: 25.6 },
            { i: 4, id: "B1U6-4", start: 37.56 },
            { i: 5, id: "B1U6-5", start: 50.37 },
            { i: 6, id: "B1U6-6", start: 64.15 },
            { i: 7, id: "B1U6-7", start: 79.12 },
            { i: 8, id: "B1U6-8", start: 91.86 },
            { i: 9, id: "B1U6-9", start: 102.18 },
            { i: 10, id: "B1U6-10", start: 113.25 },
            { i: 11, id: "B1U6-11", start: 124.87 },
            { i: 12, id: "B1U6-12", start: 137.44 },
            { i: 13, id: "B1U6-13", start: 149.53 },
            { i: 14, id: "B1U6-14", start: 163.13 },
            { i: 15, id: "B1U6-15", start: 174.89 },
            { i: 16, id: "B1U6-16", start: 186.17 },
            { i: 17, id: "B1U6-17", start: 198.38 },
            { i: 18, id: "B1U6-18", start: 209.87 },
            { i: 19, id: "B1U6-19", start: 222.19 },
            { i: 20, id: "B1U6-20", start: 233.59 },
            { i: 21, id: "B1U6-21", start: 246.36 },
            { i: 22, id: "B1U6-22", start: 259.1 },
            { i: 23, id: "B1U6-23", start: 271.05 },
            { i: 24, id: "B1U6-24", start: 284.08 },
            { i: 25, id: "B1U6-25", start: 294.29 },
            { i: 26, id: "B1U6-26", start: 306.89 },
            { i: 27, id: "B1U6-27", start: 317.6 },
            { i: 28, id: "B1U6-28", start: 329.07 },
            { i: 29, id: "B1U6-29", start: 340.61 },
            { i: 30, id: "B1U6-30", start: 352.27 },
            { i: 31, id: "B1U6-31", start: 364.66 },
            { i: 32, id: "B1U6-32", start: 375.37 },
            { i: 33, id: "B1U6-33", start: 385.95 },
            { i: 34, id: "B1U6-34", start: 397.35 },
            { i: 35, id: "B1U6-35", start: 411.56 },
        ],
    },
B1U7: {
        duration: 391.16,
        entries: [
            { i: 1, id: "B1U7-1", start: 0.0 },
            { i: 2, id: "B1U7-2", start: 11.71 },
            { i: 3, id: "B1U7-3", start: 23.97 },
            { i: 4, id: "B1U7-4", start: 36.25 },
            { i: 5, id: "B1U7-5", start: 47.72 },
            { i: 6, id: "B1U7-6", start: 58.55 },
            { i: 7, id: "B1U7-7", start: 69.06 },
            { i: 8, id: "B1U7-8", start: 79.8 },
            { i: 9, id: "B1U7-9", start: 92.45 },
            { i: 10, id: "B1U7-10", start: 105.14 },
            { i: 11, id: "B1U7-11", start: 117.79 },
            { i: 12, id: "B1U7-12", start: 130.69 },
            { i: 13, id: "B1U7-13", start: 142.92 },
            { i: 14, id: "B1U7-14", start: 154.44 },
            { i: 15, id: "B1U7-15", start: 166.37 },
            { i: 16, id: "B1U7-16", start: 177.96 },
            { i: 17, id: "B1U7-17", start: 188.85 },
            { i: 18, id: "B1U7-18", start: 200.64 },
            { i: 19, id: "B1U7-19", start: 213.03 },
            { i: 20, id: "B1U7-20", start: 222.82 },
            { i: 21, id: "B1U7-21", start: 236.66 },
            { i: 22, id: "B1U7-22", start: 247.37 },
            { i: 23, id: "B1U7-23", start: 258.75 },
            { i: 24, id: "B1U7-24", start: 269.38 },
            { i: 25, id: "B1U7-25", start: 280.62 },
            { i: 26, id: "B1U7-26", start: 291.35 },
            { i: 27, id: "B1U7-27", start: 302.28 },
            { i: 28, id: "B1U7-28", start: 312.56 },
            { i: 29, id: "B1U7-29", start: 323.96 },
            { i: 30, id: "B1U7-30", start: 335.73 },
            { i: 31, id: "B1U7-31", start: 347.66 },
            { i: 32, id: "B1U7-32", start: 359.22 },
            { i: 33, id: "B1U7-33", start: 369.58 },
            { i: 34, id: "B1U7-34", start: 380.53 },
        ],
    },
};

export function drillUrl(unit: string): string {
    return '/drill/' + unit + '.mp3';
}

export type MarathonLine = { i: number; who: string; start: number };
export type MarathonPart =
    | { kind: 'talk'; dialogue: string; start: number; duration: number; lines: MarathonLine[] }
    | { kind: 'drill'; start: number; duration: number; entries: DrillEntry[] };
export type MarathonUnit = { unit: string; start: number; duration: number; parts: MarathonPart[] };
export type Marathon = { duration: number; gap: number; units: MarathonUnit[] };

export const MARATHONS: Record<'A1' | 'A2' | 'B1', Marathon> = {
    A1: {
        duration: 1841.63,
        gap: 3.0,
        units: [
            {
                unit: "U1",
                start: 0.0,
                duration: 200.57,
                parts: [
                    { kind: 'talk', dialogue: "D1", start: 0.0, duration: 27.95, lines: [
                        { i: 0, who: "B", start: 0.0 },
                        { i: 1, who: "A", start: 2.4 },
                        { i: 2, who: "B", start: 5.63 },
                        { i: 3, who: "A", start: 9.6 },
                        { i: 4, who: "B", start: 12.66 },
                        { i: 5, who: "A", start: 16.25 },
                        { i: 6, who: "B", start: 19.79 },
                        { i: 7, who: "A", start: 23.29 },
                        { i: 8, who: "B", start: 25.64 },
                    ] },
                    { kind: 'drill', start: 30.95, duration: 169.62, entries: [
                        { i: 1, id: "U1-1", start: 30.95 },
                        { i: 2, id: "U1-2", start: 39.75 },
                        { i: 3, id: "U1-3", start: 47.51 },
                        { i: 4, id: "U1-4", start: 55.71 },
                        { i: 5, id: "U1-5", start: 66.08 },
                        { i: 6, id: "U1-6", start: 74.95 },
                        { i: 7, id: "U1-7", start: 83.27 },
                        { i: 8, id: "U1-8", start: 91.0 },
                        { i: 9, id: "U1-9", start: 99.85 },
                        { i: 10, id: "U1-10", start: 109.65 },
                        { i: 11, id: "U1-11", start: 118.29 },
                        { i: 12, id: "U1-12", start: 125.22 },
                        { i: 13, id: "U1-13", start: 134.96 },
                        { i: 14, id: "U1-14", start: 143.06 },
                        { i: 15, id: "U1-15", start: 151.19 },
                        { i: 16, id: "U1-16", start: 158.54 },
                        { i: 17, id: "U1-17", start: 166.13 },
                        { i: 18, id: "U1-18", start: 176.95 },
                        { i: 19, id: "U1-19", start: 186.27 },
                        { i: 20, id: "U1-20", start: 193.8 },
                    ] },
                ],
            },
            {
                unit: "U2",
                start: 203.57,
                duration: 200.11,
                parts: [
                    { kind: 'talk', dialogue: "D31", start: 203.57, duration: 14.08, lines: [
                        { i: 0, who: "A", start: 203.57 },
                        { i: 1, who: "B", start: 206.6 },
                        { i: 2, who: "A", start: 209.06 },
                        { i: 3, who: "B", start: 210.67 },
                        { i: 4, who: "A", start: 213.42 },
                        { i: 5, who: "B", start: 215.99 },
                    ] },
                    { kind: 'drill', start: 220.65, duration: 183.03, entries: [
                        { i: 1, id: "U2-1", start: 220.65 },
                        { i: 2, id: "U2-2", start: 229.11 },
                        { i: 3, id: "U2-3", start: 237.58 },
                        { i: 4, id: "U2-4", start: 247.98 },
                        { i: 5, id: "U2-5", start: 256.68 },
                        { i: 6, id: "U2-6", start: 265.65 },
                        { i: 7, id: "U2-7", start: 273.73 },
                        { i: 8, id: "U2-8", start: 282.93 },
                        { i: 9, id: "U2-9", start: 291.98 },
                        { i: 10, id: "U2-10", start: 302.82 },
                        { i: 11, id: "U2-11", start: 314.33 },
                        { i: 12, id: "U2-12", start: 323.26 },
                        { i: 13, id: "U2-13", start: 331.99 },
                        { i: 14, id: "U2-14", start: 344.55 },
                        { i: 15, id: "U2-15", start: 353.98 },
                        { i: 16, id: "U2-16", start: 362.1 },
                        { i: 17, id: "U2-17", start: 371.69 },
                        { i: 18, id: "U2-18", start: 381.13 },
                        { i: 19, id: "U2-19", start: 390.01 },
                        { i: 20, id: "U2-20", start: 397.57 },
                    ] },
                ],
            },
            {
                unit: "U3",
                start: 406.68,
                duration: 146.21,
                parts: [
                    { kind: 'talk', dialogue: "D20", start: 406.68, duration: 9.81, lines: [
                        { i: 0, who: "A", start: 406.68 },
                        { i: 1, who: "B", start: 408.9 },
                        { i: 2, who: "A", start: 410.68 },
                        { i: 3, who: "B", start: 413.62 },
                        { i: 4, who: "A", start: 415.17 },
                    ] },
                    { kind: 'drill', start: 419.49, duration: 133.4, entries: [
                        { i: 1, id: "U3-5", start: 419.49 },
                        { i: 2, id: "U3-6", start: 428.24 },
                        { i: 3, id: "U3-7", start: 436.5 },
                        { i: 4, id: "U3-8", start: 443.94 },
                        { i: 5, id: "U3-9", start: 453.54 },
                        { i: 6, id: "U3-10", start: 461.54 },
                        { i: 7, id: "U3-11", start: 469.41 },
                        { i: 8, id: "U3-12", start: 478.12 },
                        { i: 9, id: "U3-13", start: 486.42 },
                        { i: 10, id: "U3-14", start: 495.52 },
                        { i: 11, id: "U3-15", start: 503.79 },
                        { i: 12, id: "U3-16", start: 513.17 },
                        { i: 13, id: "U3-17", start: 521.92 },
                        { i: 14, id: "U3-18", start: 530.7 },
                        { i: 15, id: "U3-19", start: 538.46 },
                        { i: 16, id: "U3-20", start: 546.2 },
                    ] },
                ],
            },
            {
                unit: "U4",
                start: 555.89,
                duration: 223.77,
                parts: [
                    { kind: 'talk', dialogue: "D14", start: 555.89, duration: 15.73, lines: [
                        { i: 0, who: "B", start: 555.89 },
                        { i: 1, who: "A", start: 557.39 },
                        { i: 2, who: "B", start: 560.42 },
                        { i: 3, who: "A", start: 562.5 },
                        { i: 4, who: "B", start: 565.45 },
                        { i: 5, who: "A", start: 566.85 },
                        { i: 6, who: "B", start: 569.02 },
                    ] },
                    { kind: 'drill', start: 574.62, duration: 205.04, entries: [
                        { i: 1, id: "U4-1", start: 574.62 },
                        { i: 2, id: "U4-2", start: 584.16 },
                        { i: 3, id: "U4-3", start: 593.46 },
                        { i: 4, id: "U4-4", start: 600.96 },
                        { i: 5, id: "U4-5", start: 609.68 },
                        { i: 6, id: "U4-6", start: 620.05 },
                        { i: 7, id: "U4-7", start: 629.91 },
                        { i: 8, id: "U4-8", start: 638.17 },
                        { i: 9, id: "U4-9", start: 647.21 },
                        { i: 10, id: "U4-10", start: 656.58 },
                        { i: 11, id: "U4-11", start: 665.11 },
                        { i: 12, id: "U4-12", start: 674.8 },
                        { i: 13, id: "U4-13", start: 682.99 },
                        { i: 14, id: "U4-14", start: 692.62 },
                        { i: 15, id: "U4-15", start: 701.37 },
                        { i: 16, id: "U4-16", start: 710.53 },
                        { i: 17, id: "U4-17", start: 719.58 },
                        { i: 18, id: "U4-18", start: 727.52 },
                        { i: 19, id: "U4-19", start: 736.18 },
                        { i: 20, id: "U4-20", start: 745.7 },
                        { i: 21, id: "U4-21", start: 755.67 },
                        { i: 22, id: "U4-22", start: 764.93 },
                        { i: 23, id: "U4-23", start: 773.51 },
                    ] },
                ],
            },
            {
                unit: "U5",
                start: 782.66,
                duration: 192.84,
                parts: [
                    { kind: 'talk', dialogue: "D36", start: 782.66, duration: 17.69, lines: [
                        { i: 0, who: "A", start: 782.66 },
                        { i: 1, who: "B", start: 786.05 },
                        { i: 2, who: "A", start: 787.75 },
                        { i: 3, who: "B", start: 789.38 },
                        { i: 4, who: "A", start: 792.31 },
                        { i: 5, who: "B", start: 795.26 },
                        { i: 6, who: "A", start: 798.85 },
                    ] },
                    { kind: 'drill', start: 803.35, duration: 172.15, entries: [
                        { i: 1, id: "U5-1", start: 803.35 },
                        { i: 2, id: "U5-2", start: 813.14 },
                        { i: 3, id: "U5-3", start: 822.64 },
                        { i: 4, id: "U5-4", start: 830.71 },
                        { i: 5, id: "U5-5", start: 839.31 },
                        { i: 6, id: "U5-6", start: 847.89 },
                        { i: 7, id: "U5-7", start: 855.76 },
                        { i: 8, id: "U5-8", start: 865.0 },
                        { i: 9, id: "U5-9", start: 873.42 },
                        { i: 10, id: "U5-10", start: 881.55 },
                        { i: 11, id: "U5-11", start: 891.79 },
                        { i: 12, id: "U5-12", start: 901.06 },
                        { i: 13, id: "U5-13", start: 908.89 },
                        { i: 14, id: "U5-14", start: 917.05 },
                        { i: 15, id: "U5-15", start: 926.98 },
                        { i: 16, id: "U5-16", start: 936.09 },
                        { i: 17, id: "U5-17", start: 944.23 },
                        { i: 18, id: "U5-18", start: 952.47 },
                        { i: 19, id: "U5-19", start: 961.17 },
                        { i: 20, id: "U5-20", start: 970.16 },
                    ] },
                ],
            },
            {
                unit: "U6",
                start: 978.5,
                duration: 202.51,
                parts: [
                    { kind: 'talk', dialogue: "D3", start: 978.5, duration: 27.37, lines: [
                        { i: 0, who: "A", start: 978.5 },
                        { i: 1, who: "B", start: 980.96 },
                        { i: 2, who: "A", start: 982.55 },
                        { i: 3, who: "B", start: 984.92 },
                        { i: 4, who: "A", start: 987.62 },
                        { i: 5, who: "B", start: 989.14 },
                        { i: 6, who: "A", start: 991.69 },
                        { i: 7, who: "B", start: 994.03 },
                        { i: 8, who: "A", start: 995.46 },
                        { i: 9, who: "B", start: 998.52 },
                        { i: 10, who: "A", start: 1001.02 },
                        { i: 11, who: "B", start: 1003.61 },
                    ] },
                    { kind: 'drill', start: 1008.87, duration: 172.14, entries: [
                        { i: 1, id: "U6-1", start: 1008.87 },
                        { i: 2, id: "U6-2", start: 1018.77 },
                        { i: 3, id: "U6-3", start: 1028.67 },
                        { i: 4, id: "U6-4", start: 1038.22 },
                        { i: 5, id: "U6-5", start: 1048.11 },
                        { i: 6, id: "U6-6", start: 1058.05 },
                        { i: 7, id: "U6-7", start: 1067.64 },
                        { i: 8, id: "U6-8", start: 1075.37 },
                        { i: 9, id: "U6-9", start: 1083.48 },
                        { i: 10, id: "U6-10", start: 1091.64 },
                        { i: 11, id: "U6-11", start: 1100.19 },
                        { i: 12, id: "U6-12", start: 1107.91 },
                        { i: 13, id: "U6-13", start: 1116.0 },
                        { i: 14, id: "U6-14", start: 1124.74 },
                        { i: 15, id: "U6-15", start: 1133.37 },
                        { i: 16, id: "U6-16", start: 1141.58 },
                        { i: 17, id: "U6-17", start: 1149.16 },
                        { i: 18, id: "U6-18", start: 1158.06 },
                        { i: 19, id: "U6-19", start: 1166.75 },
                        { i: 20, id: "U6-20", start: 1174.78 },
                    ] },
                ],
            },
            {
                unit: "U7",
                start: 1184.02,
                duration: 167.43,
                parts: [
                    { kind: 'talk', dialogue: "D5", start: 1184.02, duration: 13.33, lines: [
                        { i: 0, who: "B", start: 1184.02 },
                        { i: 1, who: "A", start: 1186.16 },
                        { i: 2, who: "B", start: 1188.66 },
                        { i: 3, who: "A", start: 1189.92 },
                        { i: 4, who: "B", start: 1191.36 },
                        { i: 5, who: "A", start: 1192.82 },
                        { i: 6, who: "B", start: 1194.51 },
                    ] },
                    { kind: 'drill', start: 1200.35, duration: 151.1, entries: [
                        { i: 1, id: "U7-1", start: 1200.35 },
                        { i: 2, id: "U7-2", start: 1208.99 },
                        { i: 3, id: "U7-3", start: 1217.34 },
                        { i: 4, id: "U7-4", start: 1226.2 },
                        { i: 5, id: "U7-5", start: 1236.79 },
                        { i: 6, id: "U7-6", start: 1244.93 },
                        { i: 7, id: "U7-7", start: 1253.83 },
                        { i: 8, id: "U7-8", start: 1261.98 },
                        { i: 9, id: "U7-9", start: 1270.26 },
                        { i: 10, id: "U7-10", start: 1278.24 },
                        { i: 11, id: "U7-11", start: 1287.87 },
                        { i: 12, id: "U7-12", start: 1296.97 },
                        { i: 13, id: "U7-13", start: 1305.11 },
                        { i: 14, id: "U7-14", start: 1312.88 },
                        { i: 15, id: "U7-15", start: 1321.2 },
                        { i: 16, id: "U7-16", start: 1329.11 },
                        { i: 17, id: "U7-17", start: 1337.46 },
                        { i: 18, id: "U7-18", start: 1345.54 },
                    ] },
                ],
            },
            {
                unit: "U8",
                start: 1354.45,
                duration: 267.95,
                parts: [
                    { kind: 'talk', dialogue: "D12", start: 1354.45, duration: 16.7, lines: [
                        { i: 0, who: "A", start: 1354.45 },
                        { i: 1, who: "B", start: 1357.14 },
                        { i: 2, who: "A", start: 1359.96 },
                        { i: 3, who: "B", start: 1361.51 },
                        { i: 4, who: "A", start: 1363.84 },
                        { i: 5, who: "B", start: 1365.59 },
                        { i: 6, who: "A", start: 1367.08 },
                        { i: 7, who: "B", start: 1369.37 },
                    ] },
                    { kind: 'drill', start: 1374.15, duration: 248.25, entries: [
                        { i: 1, id: "U8-1", start: 1374.15 },
                        { i: 2, id: "U8-2", start: 1386.03 },
                        { i: 3, id: "U8-3", start: 1394.81 },
                        { i: 4, id: "U8-4", start: 1403.69 },
                        { i: 5, id: "U8-5", start: 1411.38 },
                        { i: 6, id: "U8-6", start: 1420.07 },
                        { i: 7, id: "U8-8", start: 1428.97 },
                        { i: 8, id: "U8-9", start: 1437.92 },
                        { i: 9, id: "U8-10", start: 1446.94 },
                        { i: 10, id: "U8-11", start: 1455.5 },
                        { i: 11, id: "U8-12", start: 1463.35 },
                        { i: 12, id: "U8-13", start: 1472.48 },
                        { i: 13, id: "U8-14", start: 1481.72 },
                        { i: 14, id: "U8-15", start: 1490.39 },
                        { i: 15, id: "U8-16", start: 1498.66 },
                        { i: 16, id: "U8-17", start: 1506.37 },
                        { i: 17, id: "U8-18", start: 1515.31 },
                        { i: 18, id: "U8-19", start: 1524.2 },
                        { i: 19, id: "U8-20", start: 1532.78 },
                        { i: 20, id: "U8-21", start: 1540.66 },
                        { i: 21, id: "U8-22", start: 1549.9 },
                        { i: 22, id: "U8-23", start: 1559.09 },
                        { i: 23, id: "U8-24", start: 1569.13 },
                        { i: 24, id: "U8-25", start: 1578.09 },
                        { i: 25, id: "U8-26", start: 1586.66 },
                        { i: 26, id: "U8-27", start: 1596.57 },
                        { i: 27, id: "U8-28", start: 1606.17 },
                        { i: 28, id: "U8-29", start: 1615.21 },
                    ] },
                ],
            },
            {
                unit: "U9",
                start: 1625.39,
                duration: 216.24,
                parts: [
                    { kind: 'talk', dialogue: "D44", start: 1625.39, duration: 32.07, lines: [
                        { i: 0, who: "B", start: 1625.39 },
                        { i: 1, who: "A", start: 1628.66 },
                        { i: 2, who: "B", start: 1631.61 },
                        { i: 3, who: "A", start: 1634.04 },
                        { i: 4, who: "B", start: 1638.47 },
                        { i: 5, who: "A", start: 1640.7 },
                        { i: 6, who: "B", start: 1644.93 },
                        { i: 7, who: "A", start: 1648.2 },
                        { i: 8, who: "B", start: 1650.27 },
                        { i: 9, who: "A", start: 1653.82 },
                    ] },
                    { kind: 'drill', start: 1660.46, duration: 181.17, entries: [
                        { i: 1, id: "U9-1", start: 1660.46 },
                        { i: 2, id: "U9-2", start: 1670.31 },
                        { i: 3, id: "U9-3", start: 1678.04 },
                        { i: 4, id: "U9-4", start: 1687.55 },
                        { i: 5, id: "U9-5", start: 1696.61 },
                        { i: 6, id: "U9-6", start: 1704.73 },
                        { i: 7, id: "U9-7", start: 1713.55 },
                        { i: 8, id: "U9-8", start: 1722.36 },
                        { i: 9, id: "U9-11", start: 1731.6 },
                        { i: 10, id: "U9-12", start: 1740.92 },
                        { i: 11, id: "U9-13", start: 1749.08 },
                        { i: 12, id: "U9-14", start: 1758.12 },
                        { i: 13, id: "U9-15", start: 1766.44 },
                        { i: 14, id: "U9-16", start: 1774.63 },
                        { i: 15, id: "U9-17", start: 1783.75 },
                        { i: 16, id: "U9-18", start: 1792.28 },
                        { i: 17, id: "U9-19", start: 1800.48 },
                        { i: 18, id: "U9-20", start: 1808.69 },
                        { i: 19, id: "U9-21", start: 1816.52 },
                        { i: 20, id: "U9-22", start: 1825.77 },
                        { i: 21, id: "U9-23", start: 1834.71 },
                    ] },
                ],
            },
        ],
    },
    A2: {
        "duration": 4792.29,
        "gap": 3.0,
        "units": [
            {
                "unit": "A2U1",
                "start": 0.0,
                "duration": 609.0,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D45",
                        "start": 0.0,
                        "duration": 54.51,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 0.0
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 3.59
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 8.37
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 13.95
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 18.61
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 21.99
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 26.93
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 30.69
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 35.5
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 42.32
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 50.09
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D46",
                        "start": 57.51,
                        "duration": 92.39,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 57.51
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 62.86
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 68.42
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 73.52
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 77.03
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 83.03
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 86.02
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 90.65
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 96.62
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 99.55
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 104.91
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 109.09
                            },
                            {
                                "i": 12,
                                "who": "B",
                                "start": 112.25
                            },
                            {
                                "i": 13,
                                "who": "A",
                                "start": 117.57
                            },
                            {
                                "i": 14,
                                "who": "B",
                                "start": 123.52
                            },
                            {
                                "i": 15,
                                "who": "A",
                                "start": 129.02
                            },
                            {
                                "i": 16,
                                "who": "B",
                                "start": 133.22
                            },
                            {
                                "i": 17,
                                "who": "A",
                                "start": 138.61
                            },
                            {
                                "i": 18,
                                "who": "B",
                                "start": 142.81
                            },
                            {
                                "i": 19,
                                "who": "A",
                                "start": 146.52
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D47",
                        "start": 152.9,
                        "duration": 64.09,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 152.9
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 156.22
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 158.97
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 162.53
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 165.7
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 173.71
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 178.28
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 182.34
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 186.39
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 189.95
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 194.78
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 200.01
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 203.65
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 208.87
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 219.99,
                        "duration": 389.01,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U1-1",
                                "start": 219.99
                            },
                            {
                                "i": 2,
                                "id": "A2U1-2",
                                "start": 229.2
                            },
                            {
                                "i": 3,
                                "id": "A2U1-3",
                                "start": 238.59
                            },
                            {
                                "i": 4,
                                "id": "A2U1-4",
                                "start": 248.24
                            },
                            {
                                "i": 5,
                                "id": "A2U1-5",
                                "start": 257.38
                            },
                            {
                                "i": 6,
                                "id": "A2U1-6",
                                "start": 266.25
                            },
                            {
                                "i": 7,
                                "id": "A2U1-7",
                                "start": 275.69
                            },
                            {
                                "i": 8,
                                "id": "A2U1-8",
                                "start": 285.34
                            },
                            {
                                "i": 9,
                                "id": "A2U1-9",
                                "start": 294.69
                            },
                            {
                                "i": 10,
                                "id": "A2U1-10",
                                "start": 304.13
                            },
                            {
                                "i": 11,
                                "id": "A2U1-11",
                                "start": 314.05
                            },
                            {
                                "i": 12,
                                "id": "A2U1-12",
                                "start": 322.2
                            },
                            {
                                "i": 13,
                                "id": "A2U1-13",
                                "start": 332.87
                            },
                            {
                                "i": 14,
                                "id": "A2U1-14",
                                "start": 342.25
                            },
                            {
                                "i": 15,
                                "id": "A2U1-15",
                                "start": 349.89
                            },
                            {
                                "i": 16,
                                "id": "A2U1-16",
                                "start": 358.59
                            },
                            {
                                "i": 17,
                                "id": "A2U1-17",
                                "start": 368.07
                            },
                            {
                                "i": 18,
                                "id": "A2U1-18",
                                "start": 376.81
                            },
                            {
                                "i": 19,
                                "id": "A2U1-19",
                                "start": 384.7
                            },
                            {
                                "i": 20,
                                "id": "A2U1-20",
                                "start": 394.11
                            },
                            {
                                "i": 21,
                                "id": "A2U1-21",
                                "start": 404.33
                            },
                            {
                                "i": 22,
                                "id": "A2U1-22",
                                "start": 412.74
                            },
                            {
                                "i": 23,
                                "id": "A2U1-23",
                                "start": 422.01
                            },
                            {
                                "i": 24,
                                "id": "A2U1-24",
                                "start": 430.45
                            },
                            {
                                "i": 25,
                                "id": "A2U1-25",
                                "start": 438.86
                            },
                            {
                                "i": 26,
                                "id": "A2U1-26",
                                "start": 447.49
                            },
                            {
                                "i": 27,
                                "id": "A2U1-27",
                                "start": 456.47
                            },
                            {
                                "i": 28,
                                "id": "A2U1-28",
                                "start": 464.92
                            },
                            {
                                "i": 29,
                                "id": "A2U1-29",
                                "start": 473.45
                            },
                            {
                                "i": 30,
                                "id": "A2U1-30",
                                "start": 481.53
                            },
                            {
                                "i": 31,
                                "id": "A2U1-31",
                                "start": 488.74
                            },
                            {
                                "i": 32,
                                "id": "A2U1-32",
                                "start": 498.85
                            },
                            {
                                "i": 33,
                                "id": "A2U1-33",
                                "start": 507.74
                            },
                            {
                                "i": 34,
                                "id": "A2U1-34",
                                "start": 515.24
                            },
                            {
                                "i": 35,
                                "id": "A2U1-35",
                                "start": 523.93
                            },
                            {
                                "i": 36,
                                "id": "A2U1-36",
                                "start": 533.15
                            },
                            {
                                "i": 37,
                                "id": "A2U1-37",
                                "start": 541.95
                            },
                            {
                                "i": 38,
                                "id": "A2U1-38",
                                "start": 550.03
                            },
                            {
                                "i": 39,
                                "id": "A2U1-39",
                                "start": 558.33
                            },
                            {
                                "i": 40,
                                "id": "A2U1-40",
                                "start": 567.2
                            },
                            {
                                "i": 41,
                                "id": "A2U1-41",
                                "start": 575.67
                            },
                            {
                                "i": 42,
                                "id": "A2U1-42",
                                "start": 585.51
                            },
                            {
                                "i": 43,
                                "id": "A2U1-43",
                                "start": 594.99
                            },
                            {
                                "i": 44,
                                "id": "A2U1-44",
                                "start": 603.52
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U2",
                "start": 612.0,
                "duration": 585.72,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D48",
                        "start": 612.0,
                        "duration": 40.6,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 612.0
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 617.23
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 622.54
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 628.69
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 632.76
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 636.83
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 640.22
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 643.33
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 649.76
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D49",
                        "start": 655.6,
                        "duration": 70.66,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 655.6
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 658.95
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 662.1
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 668.09
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 671.64
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 677.63
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 679.82
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 682.13
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 687.32
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 693.31
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 695.94
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 702.57
                            },
                            {
                                "i": 12,
                                "who": "B",
                                "start": 706.08
                            },
                            {
                                "i": 13,
                                "who": "A",
                                "start": 714.23
                            },
                            {
                                "i": 14,
                                "who": "B",
                                "start": 720.34
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D50",
                        "start": 729.26,
                        "duration": 74.37,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 729.26
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 733.49
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 735.4
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 741.43
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 747.42
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 753.17
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 761.84
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 767.75
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 775.38
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 781.01
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 786.16
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 793.07
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 806.63,
                        "duration": 391.09,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U2-1",
                                "start": 806.63
                            },
                            {
                                "i": 2,
                                "id": "A2U2-2",
                                "start": 816.5
                            },
                            {
                                "i": 3,
                                "id": "A2U2-3",
                                "start": 826.33
                            },
                            {
                                "i": 4,
                                "id": "A2U2-4",
                                "start": 836.0
                            },
                            {
                                "i": 5,
                                "id": "A2U2-5",
                                "start": 846.02
                            },
                            {
                                "i": 6,
                                "id": "A2U2-6",
                                "start": 854.34
                            },
                            {
                                "i": 7,
                                "id": "A2U2-7",
                                "start": 862.36
                            },
                            {
                                "i": 8,
                                "id": "A2U2-8",
                                "start": 871.16
                            },
                            {
                                "i": 9,
                                "id": "A2U2-9",
                                "start": 881.27
                            },
                            {
                                "i": 10,
                                "id": "A2U2-10",
                                "start": 891.69
                            },
                            {
                                "i": 11,
                                "id": "A2U2-11",
                                "start": 900.13
                            },
                            {
                                "i": 12,
                                "id": "A2U2-12",
                                "start": 908.78
                            },
                            {
                                "i": 13,
                                "id": "A2U2-13",
                                "start": 918.14
                            },
                            {
                                "i": 14,
                                "id": "A2U2-14",
                                "start": 927.57
                            },
                            {
                                "i": 15,
                                "id": "A2U2-15",
                                "start": 937.02
                            },
                            {
                                "i": 16,
                                "id": "A2U2-16",
                                "start": 945.55
                            },
                            {
                                "i": 17,
                                "id": "A2U2-17",
                                "start": 954.05
                            },
                            {
                                "i": 18,
                                "id": "A2U2-18",
                                "start": 961.92
                            },
                            {
                                "i": 19,
                                "id": "A2U2-19",
                                "start": 970.59
                            },
                            {
                                "i": 20,
                                "id": "A2U2-20",
                                "start": 980.02
                            },
                            {
                                "i": 21,
                                "id": "A2U2-21",
                                "start": 988.92
                            },
                            {
                                "i": 22,
                                "id": "A2U2-22",
                                "start": 998.11
                            },
                            {
                                "i": 23,
                                "id": "A2U2-23",
                                "start": 1007.42
                            },
                            {
                                "i": 24,
                                "id": "A2U2-24",
                                "start": 1015.66
                            },
                            {
                                "i": 25,
                                "id": "A2U2-25",
                                "start": 1024.85
                            },
                            {
                                "i": 26,
                                "id": "A2U2-26",
                                "start": 1033.55
                            },
                            {
                                "i": 27,
                                "id": "A2U2-27",
                                "start": 1042.02
                            },
                            {
                                "i": 28,
                                "id": "A2U2-28",
                                "start": 1051.06
                            },
                            {
                                "i": 29,
                                "id": "A2U2-29",
                                "start": 1060.22
                            },
                            {
                                "i": 30,
                                "id": "A2U2-30",
                                "start": 1070.73
                            },
                            {
                                "i": 31,
                                "id": "A2U2-31",
                                "start": 1079.7
                            },
                            {
                                "i": 32,
                                "id": "A2U2-32",
                                "start": 1088.99
                            },
                            {
                                "i": 33,
                                "id": "A2U2-33",
                                "start": 1097.84
                            },
                            {
                                "i": 34,
                                "id": "A2U2-34",
                                "start": 1107.59
                            },
                            {
                                "i": 35,
                                "id": "A2U2-35",
                                "start": 1116.13
                            },
                            {
                                "i": 36,
                                "id": "A2U2-36",
                                "start": 1124.31
                            },
                            {
                                "i": 37,
                                "id": "A2U2-37",
                                "start": 1132.54
                            },
                            {
                                "i": 38,
                                "id": "A2U2-38",
                                "start": 1140.88
                            },
                            {
                                "i": 39,
                                "id": "A2U2-39",
                                "start": 1149.98
                            },
                            {
                                "i": 40,
                                "id": "A2U2-40",
                                "start": 1158.83
                            },
                            {
                                "i": 41,
                                "id": "A2U2-41",
                                "start": 1166.69
                            },
                            {
                                "i": 42,
                                "id": "A2U2-42",
                                "start": 1175.89
                            },
                            {
                                "i": 43,
                                "id": "A2U2-43",
                                "start": 1183.1
                            },
                            {
                                "i": 44,
                                "id": "A2U2-44",
                                "start": 1190.98
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U3",
                "start": 1200.72,
                "duration": 442.69,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D51",
                        "start": 1200.72,
                        "duration": 41.62,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 1200.72
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 1203.71
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 1205.98
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 1209.33
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 1214.84
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 1216.75
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 1220.26
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 1224.29
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 1229.72
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 1232.63
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 1237.98
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D52",
                        "start": 1245.34,
                        "duration": 81.54,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 1245.34
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 1247.97
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 1252.48
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 1259.79
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 1267.3
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 1270.53
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 1278.28
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 1283.63
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 1288.14
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 1292.61
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 1298.44
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 1303.75
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 1310.42
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 1312.81
                            },
                            {
                                "i": 14,
                                "who": "A",
                                "start": 1322.52
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D53",
                        "start": 1329.88,
                        "duration": 55.29,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 1329.88
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 1333.79
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 1336.5
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 1340.93
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 1343.8
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 1348.99
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 1352.62
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 1358.09
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 1362.92
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 1368.71
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 1375.9
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 1381.41
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 1388.17,
                        "duration": 255.24,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U3-1",
                                "start": 1388.17
                            },
                            {
                                "i": 2,
                                "id": "A2U3-3",
                                "start": 1397.72
                            },
                            {
                                "i": 3,
                                "id": "A2U3-4",
                                "start": 1406.91
                            },
                            {
                                "i": 4,
                                "id": "A2U3-7",
                                "start": 1416.04
                            },
                            {
                                "i": 5,
                                "id": "A2U3-8",
                                "start": 1424.47
                            },
                            {
                                "i": 6,
                                "id": "A2U3-10",
                                "start": 1433.85
                            },
                            {
                                "i": 7,
                                "id": "A2U3-11",
                                "start": 1441.72
                            },
                            {
                                "i": 8,
                                "id": "A2U3-12",
                                "start": 1449.3
                            },
                            {
                                "i": 9,
                                "id": "A2U3-13",
                                "start": 1457.85
                            },
                            {
                                "i": 10,
                                "id": "A2U3-16",
                                "start": 1465.4
                            },
                            {
                                "i": 11,
                                "id": "A2U3-17",
                                "start": 1473.81
                            },
                            {
                                "i": 12,
                                "id": "A2U3-19",
                                "start": 1481.4
                            },
                            {
                                "i": 13,
                                "id": "A2U3-20",
                                "start": 1489.89
                            },
                            {
                                "i": 14,
                                "id": "A2U3-21",
                                "start": 1497.91
                            },
                            {
                                "i": 15,
                                "id": "A2U3-22",
                                "start": 1506.83
                            },
                            {
                                "i": 16,
                                "id": "A2U3-23",
                                "start": 1515.49
                            },
                            {
                                "i": 17,
                                "id": "A2U3-24",
                                "start": 1524.44
                            },
                            {
                                "i": 18,
                                "id": "A2U3-26",
                                "start": 1533.84
                            },
                            {
                                "i": 19,
                                "id": "A2U3-27",
                                "start": 1542.92
                            },
                            {
                                "i": 20,
                                "id": "A2U3-28",
                                "start": 1552.93
                            },
                            {
                                "i": 21,
                                "id": "A2U3-29",
                                "start": 1561.7
                            },
                            {
                                "i": 22,
                                "id": "A2U3-30",
                                "start": 1569.52
                            },
                            {
                                "i": 23,
                                "id": "A2U3-32",
                                "start": 1577.98
                            },
                            {
                                "i": 24,
                                "id": "A2U3-36",
                                "start": 1586.15
                            },
                            {
                                "i": 25,
                                "id": "A2U3-37",
                                "start": 1593.97
                            },
                            {
                                "i": 26,
                                "id": "A2U3-38",
                                "start": 1602.28
                            },
                            {
                                "i": 27,
                                "id": "A2U3-40",
                                "start": 1611.01
                            },
                            {
                                "i": 28,
                                "id": "A2U3-42",
                                "start": 1619.92
                            },
                            {
                                "i": 29,
                                "id": "A2U3-43",
                                "start": 1628.38
                            },
                            {
                                "i": 30,
                                "id": "A2U3-44",
                                "start": 1636.86
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U4",
                "start": 1646.41,
                "duration": 611.03,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D54",
                        "start": 1646.41,
                        "duration": 54.85,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 1646.41
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 1651.88
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 1655.02
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 1659.45
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 1663.67
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 1669.03
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 1673.92
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 1677.99
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 1684.82
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 1688.0
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 1692.37
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D55",
                        "start": 1704.26,
                        "duration": 115.61,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 1704.26
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 1708.97
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 1713.0
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 1718.81
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 1724.25
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 1728.84
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 1734.28
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 1738.25
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 1741.87
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 1748.83
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 1752.4
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 1758.91
                            },
                            {
                                "i": 12,
                                "who": "B",
                                "start": 1762.95
                            },
                            {
                                "i": 13,
                                "who": "A",
                                "start": 1770.68
                            },
                            {
                                "i": 14,
                                "who": "B",
                                "start": 1777.74
                            },
                            {
                                "i": 15,
                                "who": "A",
                                "start": 1786.15
                            },
                            {
                                "i": 16,
                                "who": "B",
                                "start": 1791.9
                            },
                            {
                                "i": 17,
                                "who": "A",
                                "start": 1799.65
                            },
                            {
                                "i": 18,
                                "who": "B",
                                "start": 1801.98
                            },
                            {
                                "i": 19,
                                "who": "A",
                                "start": 1810.28
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D56",
                        "start": 1822.87,
                        "duration": 56.94,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 1822.87
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 1828.84
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 1831.62
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 1835.33
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 1837.09
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 1841.19
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 1845.27
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 1849.29
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 1852.72
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 1855.65
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 1861.32
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 1864.48
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 1870.9
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 1873.38
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 1882.81,
                        "duration": 374.63,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U4-1",
                                "start": 1882.81
                            },
                            {
                                "i": 2,
                                "id": "A2U4-2",
                                "start": 1892.67
                            },
                            {
                                "i": 3,
                                "id": "A2U4-3",
                                "start": 1901.62
                            },
                            {
                                "i": 4,
                                "id": "A2U4-4",
                                "start": 1910.34
                            },
                            {
                                "i": 5,
                                "id": "A2U4-5",
                                "start": 1919.08
                            },
                            {
                                "i": 6,
                                "id": "A2U4-6",
                                "start": 1928.32
                            },
                            {
                                "i": 7,
                                "id": "A2U4-7",
                                "start": 1937.15
                            },
                            {
                                "i": 8,
                                "id": "A2U4-8",
                                "start": 1946.01
                            },
                            {
                                "i": 9,
                                "id": "A2U4-9",
                                "start": 1954.72
                            },
                            {
                                "i": 10,
                                "id": "A2U4-10",
                                "start": 1964.0
                            },
                            {
                                "i": 11,
                                "id": "A2U4-11",
                                "start": 1973.95
                            },
                            {
                                "i": 12,
                                "id": "A2U4-12",
                                "start": 1983.01
                            },
                            {
                                "i": 13,
                                "id": "A2U4-13",
                                "start": 1992.88
                            },
                            {
                                "i": 14,
                                "id": "A2U4-14",
                                "start": 2001.34
                            },
                            {
                                "i": 15,
                                "id": "A2U4-15",
                                "start": 2010.24
                            },
                            {
                                "i": 16,
                                "id": "A2U4-16",
                                "start": 2018.56
                            },
                            {
                                "i": 17,
                                "id": "A2U4-17",
                                "start": 2027.34
                            },
                            {
                                "i": 18,
                                "id": "A2U4-18",
                                "start": 2035.56
                            },
                            {
                                "i": 19,
                                "id": "A2U4-19",
                                "start": 2043.89
                            },
                            {
                                "i": 20,
                                "id": "A2U4-20",
                                "start": 2052.42
                            },
                            {
                                "i": 21,
                                "id": "A2U4-21",
                                "start": 2060.29
                            },
                            {
                                "i": 22,
                                "id": "A2U4-22",
                                "start": 2069.23
                            },
                            {
                                "i": 23,
                                "id": "A2U4-23",
                                "start": 2077.8
                            },
                            {
                                "i": 24,
                                "id": "A2U4-24",
                                "start": 2086.39
                            },
                            {
                                "i": 25,
                                "id": "A2U4-25",
                                "start": 2094.47
                            },
                            {
                                "i": 26,
                                "id": "A2U4-26",
                                "start": 2103.38
                            },
                            {
                                "i": 27,
                                "id": "A2U4-27",
                                "start": 2112.18
                            },
                            {
                                "i": 28,
                                "id": "A2U4-28",
                                "start": 2120.1
                            },
                            {
                                "i": 29,
                                "id": "A2U4-29",
                                "start": 2129.14
                            },
                            {
                                "i": 30,
                                "id": "A2U4-31",
                                "start": 2138.46
                            },
                            {
                                "i": 31,
                                "id": "A2U4-32",
                                "start": 2147.19
                            },
                            {
                                "i": 32,
                                "id": "A2U4-33",
                                "start": 2155.47
                            },
                            {
                                "i": 33,
                                "id": "A2U4-34",
                                "start": 2163.98
                            },
                            {
                                "i": 34,
                                "id": "A2U4-35",
                                "start": 2173.04
                            },
                            {
                                "i": 35,
                                "id": "A2U4-36",
                                "start": 2181.13
                            },
                            {
                                "i": 36,
                                "id": "A2U4-37",
                                "start": 2189.41
                            },
                            {
                                "i": 37,
                                "id": "A2U4-38",
                                "start": 2197.93
                            },
                            {
                                "i": 38,
                                "id": "A2U4-39",
                                "start": 2206.52
                            },
                            {
                                "i": 39,
                                "id": "A2U4-40",
                                "start": 2216.5
                            },
                            {
                                "i": 40,
                                "id": "A2U4-41",
                                "start": 2225.47
                            },
                            {
                                "i": 41,
                                "id": "A2U4-42",
                                "start": 2233.8
                            },
                            {
                                "i": 42,
                                "id": "A2U4-43",
                                "start": 2242.0
                            },
                            {
                                "i": 43,
                                "id": "A2U4-44",
                                "start": 2250.87
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U5",
                "start": 2260.44,
                "duration": 634.52,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D57",
                        "start": 2260.44,
                        "duration": 63.95,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 2260.44
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 2262.53
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 2265.47
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 2270.97
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 2274.34
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 2275.78
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 2280.53
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 2288.41
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 2297.61
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 2301.58
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 2313.65
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 2322.39
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D58",
                        "start": 2327.39,
                        "duration": 108.59,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 2327.39
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 2331.01
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 2334.95
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 2340.47
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 2343.72
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 2346.45
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 2350.18
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 2355.74
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 2363.63
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 2369.59
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 2376.49
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 2381.38
                            },
                            {
                                "i": 12,
                                "who": "B",
                                "start": 2387.58
                            },
                            {
                                "i": 13,
                                "who": "A",
                                "start": 2391.61
                            },
                            {
                                "i": 14,
                                "who": "B",
                                "start": 2398.14
                            },
                            {
                                "i": 15,
                                "who": "A",
                                "start": 2404.97
                            },
                            {
                                "i": 16,
                                "who": "B",
                                "start": 2410.44
                            },
                            {
                                "i": 17,
                                "who": "A",
                                "start": 2415.63
                            },
                            {
                                "i": 18,
                                "who": "B",
                                "start": 2422.76
                            },
                            {
                                "i": 19,
                                "who": "A",
                                "start": 2427.48
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D59",
                        "start": 2438.98,
                        "duration": 60.29,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 2438.98
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 2441.05
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 2443.49
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 2448.55
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 2453.11
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 2458.99
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 2463.57
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 2469.48
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 2473.62
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 2478.51
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 2483.62
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 2487.8
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 2492.33
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 2496.84
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 2502.27,
                        "duration": 392.69,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U5-1",
                                "start": 2502.27
                            },
                            {
                                "i": 2,
                                "id": "A2U5-2",
                                "start": 2512.94
                            },
                            {
                                "i": 3,
                                "id": "A2U5-3",
                                "start": 2522.35
                            },
                            {
                                "i": 4,
                                "id": "A2U5-4",
                                "start": 2532.38
                            },
                            {
                                "i": 5,
                                "id": "A2U5-5",
                                "start": 2540.63
                            },
                            {
                                "i": 6,
                                "id": "A2U5-6",
                                "start": 2549.66
                            },
                            {
                                "i": 7,
                                "id": "A2U5-7",
                                "start": 2558.94
                            },
                            {
                                "i": 8,
                                "id": "A2U5-8",
                                "start": 2567.44
                            },
                            {
                                "i": 9,
                                "id": "A2U5-9",
                                "start": 2576.03
                            },
                            {
                                "i": 10,
                                "id": "A2U5-10",
                                "start": 2585.92
                            },
                            {
                                "i": 11,
                                "id": "A2U5-11",
                                "start": 2595.06
                            },
                            {
                                "i": 12,
                                "id": "A2U5-12",
                                "start": 2603.55
                            },
                            {
                                "i": 13,
                                "id": "A2U5-13",
                                "start": 2611.46
                            },
                            {
                                "i": 14,
                                "id": "A2U5-14",
                                "start": 2620.28
                            },
                            {
                                "i": 15,
                                "id": "A2U5-15",
                                "start": 2629.2
                            },
                            {
                                "i": 16,
                                "id": "A2U5-16",
                                "start": 2638.22
                            },
                            {
                                "i": 17,
                                "id": "A2U5-17",
                                "start": 2648.0
                            },
                            {
                                "i": 18,
                                "id": "A2U5-18",
                                "start": 2657.12
                            },
                            {
                                "i": 19,
                                "id": "A2U5-19",
                                "start": 2666.8
                            },
                            {
                                "i": 20,
                                "id": "A2U5-20",
                                "start": 2675.51
                            },
                            {
                                "i": 21,
                                "id": "A2U5-21",
                                "start": 2684.99
                            },
                            {
                                "i": 22,
                                "id": "A2U5-22",
                                "start": 2693.34
                            },
                            {
                                "i": 23,
                                "id": "A2U5-23",
                                "start": 2701.45
                            },
                            {
                                "i": 24,
                                "id": "A2U5-24",
                                "start": 2711.32
                            },
                            {
                                "i": 25,
                                "id": "A2U5-25",
                                "start": 2720.27
                            },
                            {
                                "i": 26,
                                "id": "A2U5-26",
                                "start": 2728.47
                            },
                            {
                                "i": 27,
                                "id": "A2U5-27",
                                "start": 2737.32
                            },
                            {
                                "i": 28,
                                "id": "A2U5-28",
                                "start": 2747.59
                            },
                            {
                                "i": 29,
                                "id": "A2U5-29",
                                "start": 2756.11
                            },
                            {
                                "i": 30,
                                "id": "A2U5-30",
                                "start": 2764.53
                            },
                            {
                                "i": 31,
                                "id": "A2U5-31",
                                "start": 2774.29
                            },
                            {
                                "i": 32,
                                "id": "A2U5-32",
                                "start": 2782.74
                            },
                            {
                                "i": 33,
                                "id": "A2U5-33",
                                "start": 2791.52
                            },
                            {
                                "i": 34,
                                "id": "A2U5-34",
                                "start": 2800.86
                            },
                            {
                                "i": 35,
                                "id": "A2U5-35",
                                "start": 2809.6
                            },
                            {
                                "i": 36,
                                "id": "A2U5-36",
                                "start": 2817.43
                            },
                            {
                                "i": 37,
                                "id": "A2U5-37",
                                "start": 2826.54
                            },
                            {
                                "i": 38,
                                "id": "A2U5-38",
                                "start": 2835.48
                            },
                            {
                                "i": 39,
                                "id": "A2U5-39",
                                "start": 2844.73
                            },
                            {
                                "i": 40,
                                "id": "A2U5-40",
                                "start": 2855.19
                            },
                            {
                                "i": 41,
                                "id": "A2U5-41",
                                "start": 2863.6
                            },
                            {
                                "i": 42,
                                "id": "A2U5-42",
                                "start": 2871.83
                            },
                            {
                                "i": 43,
                                "id": "A2U5-43",
                                "start": 2880.17
                            },
                            {
                                "i": 44,
                                "id": "A2U5-44",
                                "start": 2889.24
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U6",
                "start": 2897.96,
                "duration": 617.41,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D60",
                        "start": 2897.96,
                        "duration": 79.03,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 2897.96
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 2903.04
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 2909.44
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 2914.61
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 2922.27
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 2925.98
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 2932.99
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 2935.46
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 2946.23
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 2950.68
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 2961.03
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 2970.1
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D61",
                        "start": 2979.99,
                        "duration": 102.84,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 2979.99
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 2983.65
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 2988.01
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 2992.36
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 2998.6
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 3003.43
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 3009.85
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 3016.09
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 3024.26
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 3028.02
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 3033.33
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 3035.81
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 3039.7
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 3042.32
                            },
                            {
                                "i": 14,
                                "who": "A",
                                "start": 3049.48
                            },
                            {
                                "i": 15,
                                "who": "B",
                                "start": 3052.25
                            },
                            {
                                "i": 16,
                                "who": "A",
                                "start": 3058.69
                            },
                            {
                                "i": 17,
                                "who": "B",
                                "start": 3065.62
                            },
                            {
                                "i": 18,
                                "who": "A",
                                "start": 3070.03
                            },
                            {
                                "i": 19,
                                "who": "B",
                                "start": 3074.83
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D62",
                        "start": 3085.83,
                        "duration": 53.02,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 3085.83
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 3088.18
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 3093.9
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 3095.25
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 3099.32
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 3104.61
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 3107.83
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 3110.18
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 3115.23
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 3119.64
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 3124.82
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 3126.67
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 3129.64
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 3134.94
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 3141.84,
                        "duration": 373.53,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U6-1",
                                "start": 3141.84
                            },
                            {
                                "i": 2,
                                "id": "A2U6-2",
                                "start": 3151.52
                            },
                            {
                                "i": 3,
                                "id": "A2U6-3",
                                "start": 3161.1
                            },
                            {
                                "i": 4,
                                "id": "A2U6-4",
                                "start": 3169.68
                            },
                            {
                                "i": 5,
                                "id": "A2U6-5",
                                "start": 3178.84
                            },
                            {
                                "i": 6,
                                "id": "A2U6-6",
                                "start": 3187.68
                            },
                            {
                                "i": 7,
                                "id": "A2U6-7",
                                "start": 3196.47
                            },
                            {
                                "i": 8,
                                "id": "A2U6-8",
                                "start": 3204.53
                            },
                            {
                                "i": 9,
                                "id": "A2U6-9",
                                "start": 3213.76
                            },
                            {
                                "i": 10,
                                "id": "A2U6-10",
                                "start": 3222.4
                            },
                            {
                                "i": 11,
                                "id": "A2U6-11",
                                "start": 3231.6
                            },
                            {
                                "i": 12,
                                "id": "A2U6-12",
                                "start": 3241.23
                            },
                            {
                                "i": 13,
                                "id": "A2U6-13",
                                "start": 3250.48
                            },
                            {
                                "i": 14,
                                "id": "A2U6-14",
                                "start": 3259.34
                            },
                            {
                                "i": 15,
                                "id": "A2U6-15",
                                "start": 3269.01
                            },
                            {
                                "i": 16,
                                "id": "A2U6-16",
                                "start": 3277.79
                            },
                            {
                                "i": 17,
                                "id": "A2U6-17",
                                "start": 3286.75
                            },
                            {
                                "i": 18,
                                "id": "A2U6-18",
                                "start": 3295.64
                            },
                            {
                                "i": 19,
                                "id": "A2U6-19",
                                "start": 3304.39
                            },
                            {
                                "i": 20,
                                "id": "A2U6-20",
                                "start": 3312.77
                            },
                            {
                                "i": 21,
                                "id": "A2U6-21",
                                "start": 3321.78
                            },
                            {
                                "i": 22,
                                "id": "A2U6-22",
                                "start": 3330.65
                            },
                            {
                                "i": 23,
                                "id": "A2U6-23",
                                "start": 3339.52
                            },
                            {
                                "i": 24,
                                "id": "A2U6-24",
                                "start": 3348.91
                            },
                            {
                                "i": 25,
                                "id": "A2U6-25",
                                "start": 3358.21
                            },
                            {
                                "i": 26,
                                "id": "A2U6-26",
                                "start": 3365.43
                            },
                            {
                                "i": 27,
                                "id": "A2U6-27",
                                "start": 3375.3
                            },
                            {
                                "i": 28,
                                "id": "A2U6-28",
                                "start": 3384.94
                            },
                            {
                                "i": 29,
                                "id": "A2U6-29",
                                "start": 3394.59
                            },
                            {
                                "i": 30,
                                "id": "A2U6-30",
                                "start": 3403.53
                            },
                            {
                                "i": 31,
                                "id": "A2U6-31",
                                "start": 3413.48
                            },
                            {
                                "i": 32,
                                "id": "A2U6-32",
                                "start": 3421.34
                            },
                            {
                                "i": 33,
                                "id": "A2U6-33",
                                "start": 3428.92
                            },
                            {
                                "i": 34,
                                "id": "A2U6-34",
                                "start": 3437.67
                            },
                            {
                                "i": 35,
                                "id": "A2U6-35",
                                "start": 3446.92
                            },
                            {
                                "i": 36,
                                "id": "A2U6-36",
                                "start": 3455.65
                            },
                            {
                                "i": 37,
                                "id": "A2U6-37",
                                "start": 3464.28
                            },
                            {
                                "i": 38,
                                "id": "A2U6-38",
                                "start": 3472.77
                            },
                            {
                                "i": 39,
                                "id": "A2U6-39",
                                "start": 3481.36
                            },
                            {
                                "i": 40,
                                "id": "A2U6-40",
                                "start": 3490.98
                            },
                            {
                                "i": 41,
                                "id": "A2U6-41",
                                "start": 3499.87
                            },
                            {
                                "i": 42,
                                "id": "A2U6-42",
                                "start": 3509.0
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U7",
                "start": 3518.37,
                "duration": 619.14,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D63",
                        "start": 3518.37,
                        "duration": 55.59,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 3518.37
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 3521.01
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 3525.95
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 3527.36
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 3532.81
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 3534.46
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 3543.37
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 3545.23
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 3552.75
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 3553.7
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 3558.18
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 3566.14
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 3568.19
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D64",
                        "start": 3576.96,
                        "duration": 100.11,
                        "lines": [
                            {
                                "i": 0,
                                "who": "B",
                                "start": 3576.96
                            },
                            {
                                "i": 1,
                                "who": "A",
                                "start": 3580.02
                            },
                            {
                                "i": 2,
                                "who": "B",
                                "start": 3586.67
                            },
                            {
                                "i": 3,
                                "who": "A",
                                "start": 3587.74
                            },
                            {
                                "i": 4,
                                "who": "B",
                                "start": 3592.66
                            },
                            {
                                "i": 5,
                                "who": "A",
                                "start": 3593.94
                            },
                            {
                                "i": 6,
                                "who": "B",
                                "start": 3599.89
                            },
                            {
                                "i": 7,
                                "who": "A",
                                "start": 3604.06
                            },
                            {
                                "i": 8,
                                "who": "B",
                                "start": 3611.96
                            },
                            {
                                "i": 9,
                                "who": "A",
                                "start": 3613.41
                            },
                            {
                                "i": 10,
                                "who": "B",
                                "start": 3620.32
                            },
                            {
                                "i": 11,
                                "who": "A",
                                "start": 3622.39
                            },
                            {
                                "i": 12,
                                "who": "B",
                                "start": 3631.56
                            },
                            {
                                "i": 13,
                                "who": "A",
                                "start": 3632.83
                            },
                            {
                                "i": 14,
                                "who": "B",
                                "start": 3637.97
                            },
                            {
                                "i": 15,
                                "who": "A",
                                "start": 3639.47
                            },
                            {
                                "i": 16,
                                "who": "B",
                                "start": 3650.6
                            },
                            {
                                "i": 17,
                                "who": "A",
                                "start": 3652.21
                            },
                            {
                                "i": 18,
                                "who": "B",
                                "start": 3659.95
                            },
                            {
                                "i": 19,
                                "who": "A",
                                "start": 3665.23
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D65",
                        "start": 3680.08,
                        "duration": 64.17,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 3680.08
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 3682.42
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 3685.28
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 3686.8
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 3692.53
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 3694.87
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 3698.53
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 3699.72
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 3706.85
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 3708.23
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 3715.63
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 3716.75
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 3727.69
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 3731.21
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 3747.25,
                        "duration": 390.27,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U7-1",
                                "start": 3747.25
                            },
                            {
                                "i": 2,
                                "id": "A2U7-2",
                                "start": 3757.51
                            },
                            {
                                "i": 3,
                                "id": "A2U7-3",
                                "start": 3766.47
                            },
                            {
                                "i": 4,
                                "id": "A2U7-4",
                                "start": 3775.6
                            },
                            {
                                "i": 5,
                                "id": "A2U7-5",
                                "start": 3784.21
                            },
                            {
                                "i": 6,
                                "id": "A2U7-6",
                                "start": 3793.62
                            },
                            {
                                "i": 7,
                                "id": "A2U7-7",
                                "start": 3801.8
                            },
                            {
                                "i": 8,
                                "id": "A2U7-8",
                                "start": 3811.51
                            },
                            {
                                "i": 9,
                                "id": "A2U7-9",
                                "start": 3819.93
                            },
                            {
                                "i": 10,
                                "id": "A2U7-10",
                                "start": 3829.61
                            },
                            {
                                "i": 11,
                                "id": "A2U7-11",
                                "start": 3838.13
                            },
                            {
                                "i": 12,
                                "id": "A2U7-12",
                                "start": 3846.88
                            },
                            {
                                "i": 13,
                                "id": "A2U7-13",
                                "start": 3855.8
                            },
                            {
                                "i": 14,
                                "id": "A2U7-14",
                                "start": 3864.47
                            },
                            {
                                "i": 15,
                                "id": "A2U7-15",
                                "start": 3872.45
                            },
                            {
                                "i": 16,
                                "id": "A2U7-16",
                                "start": 3881.79
                            },
                            {
                                "i": 17,
                                "id": "A2U7-17",
                                "start": 3889.63
                            },
                            {
                                "i": 18,
                                "id": "A2U7-18",
                                "start": 3897.92
                            },
                            {
                                "i": 19,
                                "id": "A2U7-19",
                                "start": 3906.02
                            },
                            {
                                "i": 20,
                                "id": "A2U7-20",
                                "start": 3916.32
                            },
                            {
                                "i": 21,
                                "id": "A2U7-21",
                                "start": 3924.79
                            },
                            {
                                "i": 22,
                                "id": "A2U7-22",
                                "start": 3936.37
                            },
                            {
                                "i": 23,
                                "id": "A2U7-23",
                                "start": 3945.26
                            },
                            {
                                "i": 24,
                                "id": "A2U7-24",
                                "start": 3954.37
                            },
                            {
                                "i": 25,
                                "id": "A2U7-25",
                                "start": 3961.87
                            },
                            {
                                "i": 26,
                                "id": "A2U7-26",
                                "start": 3971.12
                            },
                            {
                                "i": 27,
                                "id": "A2U7-27",
                                "start": 3979.76
                            },
                            {
                                "i": 28,
                                "id": "A2U7-28",
                                "start": 3989.14
                            },
                            {
                                "i": 29,
                                "id": "A2U7-29",
                                "start": 3997.87
                            },
                            {
                                "i": 30,
                                "id": "A2U7-30",
                                "start": 4006.44
                            },
                            {
                                "i": 31,
                                "id": "A2U7-31",
                                "start": 4015.67
                            },
                            {
                                "i": 32,
                                "id": "A2U7-32",
                                "start": 4025.46
                            },
                            {
                                "i": 33,
                                "id": "A2U7-33",
                                "start": 4034.41
                            },
                            {
                                "i": 34,
                                "id": "A2U7-34",
                                "start": 4043.98
                            },
                            {
                                "i": 35,
                                "id": "A2U7-35",
                                "start": 4053.68
                            },
                            {
                                "i": 36,
                                "id": "A2U7-36",
                                "start": 4062.93
                            },
                            {
                                "i": 37,
                                "id": "A2U7-37",
                                "start": 4072.28
                            },
                            {
                                "i": 38,
                                "id": "A2U7-38",
                                "start": 4081.17
                            },
                            {
                                "i": 39,
                                "id": "A2U7-39",
                                "start": 4090.79
                            },
                            {
                                "i": 40,
                                "id": "A2U7-40",
                                "start": 4098.24
                            },
                            {
                                "i": 41,
                                "id": "A2U7-41",
                                "start": 4106.6
                            },
                            {
                                "i": 42,
                                "id": "A2U7-42",
                                "start": 4115.18
                            },
                            {
                                "i": 43,
                                "id": "A2U7-43",
                                "start": 4123.78
                            },
                            {
                                "i": 44,
                                "id": "A2U7-44",
                                "start": 4131.48
                            }
                        ]
                    }
                ]
            },
            {
                "unit": "A2U8",
                "start": 4140.51,
                "duration": 651.78,
                "parts": [
                    {
                        "kind": "talk",
                        "dialogue": "D66",
                        "start": 4140.51,
                        "duration": 51.88,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 4140.51
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 4145.2
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 4148.09
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 4155.61
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 4160.1
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 4164.5
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 4169.89
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 4172.83
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 4176.63
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 4181.28
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 4186.14
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 4189.08
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D67",
                        "start": 4195.39,
                        "duration": 104.13,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 4195.39
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 4199.65
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 4201.84
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 4207.54
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 4212.83
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 4218.47
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 4223.19
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 4229.66
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 4233.67
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 4238.54
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 4240.29
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 4245.96
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 4250.21
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 4255.95
                            },
                            {
                                "i": 14,
                                "who": "A",
                                "start": 4261.1
                            },
                            {
                                "i": 15,
                                "who": "B",
                                "start": 4265.34
                            },
                            {
                                "i": 16,
                                "who": "A",
                                "start": 4269.76
                            },
                            {
                                "i": 17,
                                "who": "B",
                                "start": 4275.36
                            },
                            {
                                "i": 18,
                                "who": "A",
                                "start": 4285.93
                            },
                            {
                                "i": 19,
                                "who": "B",
                                "start": 4293.65
                            }
                        ]
                    },
                    {
                        "kind": "talk",
                        "dialogue": "D68",
                        "start": 4302.52,
                        "duration": 65.56,
                        "lines": [
                            {
                                "i": 0,
                                "who": "A",
                                "start": 4302.52
                            },
                            {
                                "i": 1,
                                "who": "B",
                                "start": 4307.32
                            },
                            {
                                "i": 2,
                                "who": "A",
                                "start": 4313.55
                            },
                            {
                                "i": 3,
                                "who": "B",
                                "start": 4316.53
                            },
                            {
                                "i": 4,
                                "who": "A",
                                "start": 4322.89
                            },
                            {
                                "i": 5,
                                "who": "B",
                                "start": 4325.19
                            },
                            {
                                "i": 6,
                                "who": "A",
                                "start": 4328.93
                            },
                            {
                                "i": 7,
                                "who": "B",
                                "start": 4332.61
                            },
                            {
                                "i": 8,
                                "who": "A",
                                "start": 4336.42
                            },
                            {
                                "i": 9,
                                "who": "B",
                                "start": 4339.17
                            },
                            {
                                "i": 10,
                                "who": "A",
                                "start": 4343.3
                            },
                            {
                                "i": 11,
                                "who": "B",
                                "start": 4346.18
                            },
                            {
                                "i": 12,
                                "who": "A",
                                "start": 4354.87
                            },
                            {
                                "i": 13,
                                "who": "B",
                                "start": 4361.4
                            }
                        ]
                    },
                    {
                        "kind": "drill",
                        "start": 4371.09,
                        "duration": 421.2,
                        "entries": [
                            {
                                "i": 1,
                                "id": "A2U8-1",
                                "start": 4371.09
                            },
                            {
                                "i": 2,
                                "id": "A2U8-2",
                                "start": 4382.02
                            },
                            {
                                "i": 3,
                                "id": "A2U8-3",
                                "start": 4391.14
                            },
                            {
                                "i": 4,
                                "id": "A2U8-4",
                                "start": 4402.23
                            },
                            {
                                "i": 5,
                                "id": "A2U8-5",
                                "start": 4412.69
                            },
                            {
                                "i": 6,
                                "id": "A2U8-6",
                                "start": 4424.56
                            },
                            {
                                "i": 7,
                                "id": "A2U8-7",
                                "start": 4434.85
                            },
                            {
                                "i": 8,
                                "id": "A2U8-8",
                                "start": 4444.7
                            },
                            {
                                "i": 9,
                                "id": "A2U8-9",
                                "start": 4453.63
                            },
                            {
                                "i": 10,
                                "id": "A2U8-10",
                                "start": 4463.43
                            },
                            {
                                "i": 11,
                                "id": "A2U8-11",
                                "start": 4473.14
                            },
                            {
                                "i": 12,
                                "id": "A2U8-12",
                                "start": 4482.33
                            },
                            {
                                "i": 13,
                                "id": "A2U8-13",
                                "start": 4491.07
                            },
                            {
                                "i": 14,
                                "id": "A2U8-14",
                                "start": 4501.91
                            },
                            {
                                "i": 15,
                                "id": "A2U8-15",
                                "start": 4512.84
                            },
                            {
                                "i": 16,
                                "id": "A2U8-16",
                                "start": 4521.56
                            },
                            {
                                "i": 17,
                                "id": "A2U8-17",
                                "start": 4531.5
                            },
                            {
                                "i": 18,
                                "id": "A2U8-18",
                                "start": 4540.91
                            },
                            {
                                "i": 19,
                                "id": "A2U8-19",
                                "start": 4550.19
                            },
                            {
                                "i": 20,
                                "id": "A2U8-20",
                                "start": 4559.1
                            },
                            {
                                "i": 21,
                                "id": "A2U8-21",
                                "start": 4568.8
                            },
                            {
                                "i": 22,
                                "id": "A2U8-22",
                                "start": 4577.99
                            },
                            {
                                "i": 23,
                                "id": "A2U8-23",
                                "start": 4587.5
                            },
                            {
                                "i": 24,
                                "id": "A2U8-24",
                                "start": 4596.86
                            },
                            {
                                "i": 25,
                                "id": "A2U8-25",
                                "start": 4606.57
                            },
                            {
                                "i": 26,
                                "id": "A2U8-26",
                                "start": 4616.65
                            },
                            {
                                "i": 27,
                                "id": "A2U8-27",
                                "start": 4626.46
                            },
                            {
                                "i": 28,
                                "id": "A2U8-28",
                                "start": 4636.34
                            },
                            {
                                "i": 29,
                                "id": "A2U8-29",
                                "start": 4646.19
                            },
                            {
                                "i": 30,
                                "id": "A2U8-30",
                                "start": 4655.01
                            },
                            {
                                "i": 31,
                                "id": "A2U8-31",
                                "start": 4664.91
                            },
                            {
                                "i": 32,
                                "id": "A2U8-32",
                                "start": 4675.37
                            },
                            {
                                "i": 33,
                                "id": "A2U8-33",
                                "start": 4683.65
                            },
                            {
                                "i": 34,
                                "id": "A2U8-34",
                                "start": 4692.98
                            },
                            {
                                "i": 35,
                                "id": "A2U8-35",
                                "start": 4702.64
                            },
                            {
                                "i": 36,
                                "id": "A2U8-36",
                                "start": 4711.99
                            },
                            {
                                "i": 37,
                                "id": "A2U8-37",
                                "start": 4721.0
                            },
                            {
                                "i": 38,
                                "id": "A2U8-38",
                                "start": 4730.19
                            },
                            {
                                "i": 39,
                                "id": "A2U8-39",
                                "start": 4739.39
                            },
                            {
                                "i": 40,
                                "id": "A2U8-40",
                                "start": 4748.65
                            },
                            {
                                "i": 41,
                                "id": "A2U8-41",
                                "start": 4758.57
                            },
                            {
                                "i": 42,
                                "id": "A2U8-42",
                                "start": 4767.96
                            },
                            {
                                "i": 43,
                                "id": "A2U8-43",
                                "start": 4776.81
                            },
                            {
                                "i": 44,
                                "id": "A2U8-44",
                                "start": 4785.78
                            }
                        ]
                    }
                ]
            }
        ]
    },
    B1: {
    duration: 5382.25,
    gap: 3.0,
    units: [
        {
            unit: "B1U1",
            start: 0.0,
            duration: 725.56,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D69",
                    start: 0.0,
                    duration: 103.53,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 0.0
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 1.87
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 6.22
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 10.69
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 15.16
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 20.79
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 24.22
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 27.57
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 32.28
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 34.47
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 38.98
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 43.33
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 46.36
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 50.51
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 53.74
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 58.41
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 62.28
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 66.63
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 72.86
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 77.05
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 81.6
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 87.03
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 92.46
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 97.29
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D70",
                    start: 106.53,
                    duration: 112.61,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 106.53
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 108.52
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 113.87
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 116.26
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 120.93
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 124.6
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 129.35
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 132.42
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 136.73
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 139.04
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 143.31
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 146.18
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 148.93
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 151.36
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 155.91
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 158.22
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 162.93
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 165.36
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 169.75
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 171.54
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 176.85
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 179.68
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 184.63
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 187.98
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 192.65
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 195.52
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 198.95
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 201.26
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 205.53
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 208.72
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 213.15
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 215.66
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D71",
                    start: 222.14,
                    duration: 78.39,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 222.14
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 224.25
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 228.4
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 230.75
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 235.94
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 238.89
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 243.36
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 245.47
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 249.82
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 252.77
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 256.56
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 259.75
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 264.42
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 266.41
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 269.96
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 273.67
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 276.82
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 279.77
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 284.08
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 287.51
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 293.14
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 295.41
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 303.53,
                    duration: 422.03,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U1-1",
                            start: 303.53
                        },
                        {
                            i: 2,
                            "id": "B1U1-2",
                            start: 315.6
                        },
                        {
                            i: 3,
                            "id": "B1U1-3",
                            start: 328.49
                        },
                        {
                            i: 4,
                            "id": "B1U1-4",
                            start: 341.13
                        },
                        {
                            i: 5,
                            "id": "B1U1-5",
                            start: 353.06
                        },
                        {
                            i: 6,
                            "id": "B1U1-6",
                            start: 364.96
                        },
                        {
                            i: 7,
                            "id": "B1U1-7",
                            start: 375.42
                        },
                        {
                            i: 8,
                            "id": "B1U1-8",
                            start: 387.18
                        },
                        {
                            i: 9,
                            "id": "B1U1-9",
                            start: 398.76
                        },
                        {
                            i: 10,
                            "id": "B1U1-10",
                            start: 409.93
                        },
                        {
                            i: 11,
                            "id": "B1U1-11",
                            start: 422.33
                        },
                        {
                            i: 12,
                            "id": "B1U1-12",
                            start: 435.25
                        },
                        {
                            i: 13,
                            "id": "B1U1-13",
                            start: 446.14
                        },
                        {
                            i: 14,
                            "id": "B1U1-14",
                            start: 458.54
                        },
                        {
                            i: 15,
                            "id": "B1U1-15",
                            start: 470.51
                        },
                        {
                            i: 16,
                            "id": "B1U1-16",
                            start: 484.22
                        },
                        {
                            i: 17,
                            "id": "B1U1-17",
                            start: 495.34
                        },
                        {
                            i: 18,
                            "id": "B1U1-18",
                            start: 506.86
                        },
                        {
                            i: 19,
                            "id": "B1U1-19",
                            start: 516.88
                        },
                        {
                            i: 20,
                            "id": "B1U1-20",
                            start: 528.65
                        },
                        {
                            i: 21,
                            "id": "B1U1-21",
                            start: 539.8
                        },
                        {
                            i: 22,
                            "id": "B1U1-22",
                            start: 552.3
                        },
                        {
                            i: 23,
                            "id": "B1U1-23",
                            start: 562.93
                        },
                        {
                            i: 24,
                            "id": "B1U1-24",
                            start: 574.61
                        },
                        {
                            i: 25,
                            "id": "B1U1-25",
                            start: 586.92
                        },
                        {
                            i: 26,
                            "id": "B1U1-26",
                            start: 597.56
                        },
                        {
                            i: 27,
                            "id": "B1U1-27",
                            start: 610.67
                        },
                        {
                            i: 28,
                            "id": "B1U1-28",
                            start: 623.35
                        },
                        {
                            i: 29,
                            "id": "B1U1-29",
                            start: 635.73
                        },
                        {
                            i: 30,
                            "id": "B1U1-30",
                            start: 646.95
                        },
                        {
                            i: 31,
                            "id": "B1U1-31",
                            start: 658.28
                        },
                        {
                            i: 32,
                            "id": "B1U1-32",
                            start: 670.06
                        },
                        {
                            i: 33,
                            "id": "B1U1-33",
                            start: 682.3
                        },
                        {
                            i: 34,
                            "id": "B1U1-34",
                            start: 694.26
                        },
                        {
                            i: 35,
                            "id": "B1U1-35",
                            start: 705.99
                        },
                        {
                            i: 36,
                            "id": "B1U1-36",
                            start: 717.0
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U2",
            start: 728.56,
            duration: 615.07,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D72",
                    start: 728.56,
                    duration: 74.35,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 728.56
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 731.03
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 734.74
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 738.21
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 741.92
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 745.07
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 748.82
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 751.49
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 755.04
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 758.39
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 762.54
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 765.45
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 768.8
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 771.55
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 775.18
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 779.49
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 784.16
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 788.03
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 791.1
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 793.41
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 796.28
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 800.11
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D73",
                    start: 805.91,
                    duration: 88.23,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 805.91
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 808.3
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 810.69
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 812.88
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 815.07
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 817.38
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 822.85
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 825.36
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 828.95
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 831.22
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 834.25
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 836.44
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 841.59
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 843.62
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 847.53
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 849.72
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 853.23
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 854.86
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 857.81
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 859.92
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 863.11
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 865.38
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 867.93
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 870.56
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 873.55
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 876.02
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 880.93
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 883.32
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 888.35
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 890.58
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D74",
                    start: 897.14,
                    duration: 64.29,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 897.14
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 899.89
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 902.68
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 904.59
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 908.98
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 911.57
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 914.4
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 916.39
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 922.54
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 926.81
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 930.88
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 933.55
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 936.46
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 938.81
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 942.08
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 945.95
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 950.5
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 952.97
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 955.92
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 958.19
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 964.43,
                    duration: 379.2,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U2-1",
                            start: 964.43
                        },
                        {
                            i: 2,
                            "id": "B1U2-2",
                            start: 976.04
                        },
                        {
                            i: 3,
                            "id": "B1U2-3",
                            start: 986.77
                        },
                        {
                            i: 4,
                            "id": "B1U2-4",
                            start: 996.93
                        },
                        {
                            i: 5,
                            "id": "B1U2-5",
                            start: 1006.57
                        },
                        {
                            i: 6,
                            "id": "B1U2-6",
                            start: 1016.39
                        },
                        {
                            i: 7,
                            "id": "B1U2-7",
                            start: 1026.42
                        },
                        {
                            i: 8,
                            "id": "B1U2-8",
                            start: 1037.82
                        },
                        {
                            i: 9,
                            "id": "B1U2-9",
                            start: 1048.91
                        },
                        {
                            i: 10,
                            "id": "B1U2-10",
                            start: 1059.26
                        },
                        {
                            i: 11,
                            "id": "B1U2-11",
                            start: 1069.01
                        },
                        {
                            i: 12,
                            "id": "B1U2-12",
                            start: 1079.44
                        },
                        {
                            i: 13,
                            "id": "B1U2-13",
                            start: 1089.02
                        },
                        {
                            i: 14,
                            "id": "B1U2-14",
                            start: 1101.16
                        },
                        {
                            i: 15,
                            "id": "B1U2-15",
                            start: 1113.37
                        },
                        {
                            i: 16,
                            "id": "B1U2-16",
                            start: 1124.06
                        },
                        {
                            i: 17,
                            "id": "B1U2-17",
                            start: 1134.99
                        },
                        {
                            i: 18,
                            "id": "B1U2-18",
                            start: 1144.81
                        },
                        {
                            i: 19,
                            "id": "B1U2-19",
                            start: 1156.0
                        },
                        {
                            i: 20,
                            "id": "B1U2-20",
                            start: 1167.76
                        },
                        {
                            i: 21,
                            "id": "B1U2-21",
                            start: 1177.53
                        },
                        {
                            i: 22,
                            "id": "B1U2-22",
                            start: 1188.59
                        },
                        {
                            i: 23,
                            "id": "B1U2-23",
                            start: 1198.68
                        },
                        {
                            i: 24,
                            "id": "B1U2-24",
                            start: 1209.24
                        },
                        {
                            i: 25,
                            "id": "B1U2-25",
                            start: 1221.37
                        },
                        {
                            i: 26,
                            "id": "B1U2-26",
                            start: 1232.39
                        },
                        {
                            i: 27,
                            "id": "B1U2-27",
                            start: 1243.23
                        },
                        {
                            i: 28,
                            "id": "B1U2-28",
                            start: 1253.59
                        },
                        {
                            i: 29,
                            "id": "B1U2-29",
                            start: 1264.26
                        },
                        {
                            i: 30,
                            "id": "B1U2-30",
                            start: 1273.92
                        },
                        {
                            i: 31,
                            "id": "B1U2-31",
                            start: 1283.86
                        },
                        {
                            i: 32,
                            "id": "B1U2-32",
                            start: 1295.23
                        },
                        {
                            i: 33,
                            "id": "B1U2-33",
                            start: 1305.4
                        },
                        {
                            i: 34,
                            "id": "B1U2-34",
                            start: 1315.13
                        },
                        {
                            i: 35,
                            "id": "B1U2-35",
                            start: 1325.26
                        },
                        {
                            i: 36,
                            "id": "B1U2-36",
                            start: 1335.46
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U3",
            start: 1346.63,
            duration: 650.7,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D75",
                    start: 1346.63,
                    duration: 70.83,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 1346.63
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 1349.9
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 1353.45
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 1355.64
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 1358.39
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 1360.86
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 1366.85
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 1369.24
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 1374.47
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 1376.5
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 1378.65
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 1380.4
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 1387.55
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 1390.82
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 1393.69
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 1396.28
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 1401.43
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 1403.14
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 1406.05
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 1408.24
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 1413.23
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 1415.02
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D76",
                    start: 1420.46,
                    duration: 108.87,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 1420.46
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 1422.77
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 1427.16
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 1428.83
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 1432.42
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 1435.49
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 1439.84
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 1442.03
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 1445.94
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 1448.89
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 1453.0
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 1454.91
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 1459.62
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 1461.65
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 1465.28
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 1467.23
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 1469.7
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 1471.93
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 1478.76
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 1481.51
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 1486.58
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 1489.41
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 1493.12
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 1498.87
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 1504.74
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 1510.89
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 1515.44
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 1518.19
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 1521.78
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 1523.17
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D77",
                    start: 1532.33,
                    duration: 81.41,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 1532.33
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 1538.44
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 1541.51
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 1546.54
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 1550.85
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 1552.84
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 1556.03
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 1558.74
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 1564.01
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 1566.4
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 1570.99
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 1576.74
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 1580.57
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 1585.36
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 1588.55
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 1593.78
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 1599.77
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 1603.92
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 1606.59
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 1609.86
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 1616.74,
                    duration: 380.59,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U3-1",
                            start: 1616.74
                        },
                        {
                            i: 2,
                            "id": "B1U3-2",
                            start: 1626.56
                        },
                        {
                            i: 3,
                            "id": "B1U3-3",
                            start: 1637.85
                        },
                        {
                            i: 4,
                            "id": "B1U3-4",
                            start: 1648.39
                        },
                        {
                            i: 5,
                            "id": "B1U3-5",
                            start: 1659.14
                        },
                        {
                            i: 6,
                            "id": "B1U3-6",
                            start: 1670.06
                        },
                        {
                            i: 7,
                            "id": "B1U3-7",
                            start: 1680.36
                        },
                        {
                            i: 8,
                            "id": "B1U3-8",
                            start: 1690.51
                        },
                        {
                            i: 9,
                            "id": "B1U3-9",
                            start: 1701.67
                        },
                        {
                            i: 10,
                            "id": "B1U3-10",
                            start: 1711.97
                        },
                        {
                            i: 11,
                            "id": "B1U3-11",
                            start: 1723.01
                        },
                        {
                            i: 12,
                            "id": "B1U3-12",
                            start: 1733.78
                        },
                        {
                            i: 13,
                            "id": "B1U3-13",
                            start: 1743.98
                        },
                        {
                            i: 14,
                            "id": "B1U3-14",
                            start: 1756.73
                        },
                        {
                            i: 15,
                            "id": "B1U3-15",
                            start: 1767.81
                        },
                        {
                            i: 16,
                            "id": "B1U3-16",
                            start: 1778.88
                        },
                        {
                            i: 17,
                            "id": "B1U3-17",
                            start: 1789.24
                        },
                        {
                            i: 18,
                            "id": "B1U3-18",
                            start: 1801.09
                        },
                        {
                            i: 19,
                            "id": "B1U3-19",
                            start: 1811.78
                        },
                        {
                            i: 20,
                            "id": "B1U3-20",
                            start: 1822.84
                        },
                        {
                            i: 21,
                            "id": "B1U3-21",
                            start: 1832.61
                        },
                        {
                            i: 22,
                            "id": "B1U3-22",
                            start: 1842.72
                        },
                        {
                            i: 23,
                            "id": "B1U3-23",
                            start: 1853.91
                        },
                        {
                            i: 24,
                            "id": "B1U3-24",
                            start: 1864.28
                        },
                        {
                            i: 25,
                            "id": "B1U3-25",
                            start: 1875.17
                        },
                        {
                            i: 26,
                            "id": "B1U3-26",
                            start: 1885.93
                        },
                        {
                            i: 27,
                            "id": "B1U3-27",
                            start: 1896.56
                        },
                        {
                            i: 28,
                            "id": "B1U3-28",
                            start: 1907.19
                        },
                        {
                            i: 29,
                            "id": "B1U3-29",
                            start: 1916.47
                        },
                        {
                            i: 30,
                            "id": "B1U3-30",
                            start: 1926.39
                        },
                        {
                            i: 31,
                            "id": "B1U3-31",
                            start: 1936.8
                        },
                        {
                            i: 32,
                            "id": "B1U3-32",
                            start: 1946.91
                        },
                        {
                            i: 33,
                            "id": "B1U3-33",
                            start: 1956.84
                        },
                        {
                            i: 34,
                            "id": "B1U3-34",
                            start: 1967.97
                        },
                        {
                            i: 35,
                            "id": "B1U3-35",
                            start: 1978.12
                        },
                        {
                            i: 36,
                            "id": "B1U3-36",
                            start: 1988.32
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U4",
            start: 2000.33,
            duration: 773.03,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D78",
                    start: 2000.33,
                    duration: 101.79,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 2000.33
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 2003.8
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 2007.63
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 2009.62
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 2013.89
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 2015.44
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 2019.27
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 2021.9
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 2025.69
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 2029.36
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 2032.71
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 2037.34
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 2041.61
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 2046.6
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 2049.95
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 2056.38
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 2060.69
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 2066.28
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 2072.03
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 2077.46
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 2079.17
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 2083.52
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 2088.59
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 2093.26
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 2097.97
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 2099.96
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D79",
                    start: 2105.12,
                    duration: 129.31,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 2105.12
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 2109.07
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 2112.5
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 2115.45
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 2120.68
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 2123.15
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 2128.5
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 2133.09
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 2138.72
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 2141.59
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 2145.54
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 2149.37
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 2156.2
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 2160.31
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 2164.02
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 2166.01
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 2170.32
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 2173.03
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 2177.66
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 2185.89
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 2188.64
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 2196.59
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 2200.66
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 2205.57
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 2211.56
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 2214.87
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 2219.02
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 2223.13
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 2226.56
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 2230.43
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D80",
                    start: 2237.43,
                    duration: 138.0,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 2237.43
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 2241.02
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 2245.45
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 2249.48
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 2251.59
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 2253.82
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 2256.49
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 2262.56
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 2268.35
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 2270.7
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 2275.25
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 2279.12
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 2282.47
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 2290.98
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 2295.89
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 2299.44
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 2303.15
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 2307.7
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 2311.77
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 2315.56
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 2320.71
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 2324.34
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 2330.41
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 2334.6
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 2338.87
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 2342.58
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 2348.09
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 2349.32
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 2353.75
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 2357.94
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 2361.01
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 2367.84
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 2372.75
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 2378.43,
                    duration: 394.93,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U4-1",
                            start: 2378.43
                        },
                        {
                            i: 2,
                            "id": "B1U4-2",
                            start: 2390.15
                        },
                        {
                            i: 3,
                            "id": "B1U4-3",
                            start: 2401.17
                        },
                        {
                            i: 4,
                            "id": "B1U4-4",
                            start: 2411.97
                        },
                        {
                            i: 5,
                            "id": "B1U4-5",
                            start: 2422.65
                        },
                        {
                            i: 6,
                            "id": "B1U4-6",
                            start: 2434.07
                        },
                        {
                            i: 7,
                            "id": "B1U4-7",
                            start: 2444.58
                        },
                        {
                            i: 8,
                            "id": "B1U4-8",
                            start: 2455.59
                        },
                        {
                            i: 9,
                            "id": "B1U4-9",
                            start: 2465.05
                        },
                        {
                            i: 10,
                            "id": "B1U4-10",
                            start: 2476.53
                        },
                        {
                            i: 11,
                            "id": "B1U4-11",
                            start: 2487.44
                        },
                        {
                            i: 12,
                            "id": "B1U4-12",
                            start: 2497.52
                        },
                        {
                            i: 13,
                            "id": "B1U4-13",
                            start: 2508.08
                        },
                        {
                            i: 14,
                            "id": "B1U4-14",
                            start: 2519.63
                        },
                        {
                            i: 15,
                            "id": "B1U4-15",
                            start: 2530.98
                        },
                        {
                            i: 16,
                            "id": "B1U4-16",
                            start: 2541.65
                        },
                        {
                            i: 17,
                            "id": "B1U4-17",
                            start: 2553.44
                        },
                        {
                            i: 18,
                            "id": "B1U4-18",
                            start: 2564.95
                        },
                        {
                            i: 19,
                            "id": "B1U4-19",
                            start: 2577.39
                        },
                        {
                            i: 20,
                            "id": "B1U4-20",
                            start: 2588.54
                        },
                        {
                            i: 21,
                            "id": "B1U4-21",
                            start: 2599.89
                        },
                        {
                            i: 22,
                            "id": "B1U4-22",
                            start: 2610.4
                        },
                        {
                            i: 23,
                            "id": "B1U4-23",
                            start: 2620.33
                        },
                        {
                            i: 24,
                            "id": "B1U4-24",
                            start: 2632.11
                        },
                        {
                            i: 25,
                            "id": "B1U4-25",
                            start: 2644.39
                        },
                        {
                            i: 26,
                            "id": "B1U4-26",
                            start: 2654.76
                        },
                        {
                            i: 27,
                            "id": "B1U4-27",
                            start: 2665.55
                        },
                        {
                            i: 28,
                            "id": "B1U4-28",
                            start: 2676.2
                        },
                        {
                            i: 29,
                            "id": "B1U4-29",
                            start: 2686.92
                        },
                        {
                            i: 30,
                            "id": "B1U4-30",
                            start: 2698.23
                        },
                        {
                            i: 31,
                            "id": "B1U4-31",
                            start: 2708.07
                        },
                        {
                            i: 32,
                            "id": "B1U4-32",
                            start: 2718.51
                        },
                        {
                            i: 33,
                            "id": "B1U4-33",
                            start: 2730.07
                        },
                        {
                            i: 34,
                            "id": "B1U4-34",
                            start: 2742.22
                        },
                        {
                            i: 35,
                            "id": "B1U4-35",
                            start: 2754.29
                        },
                        {
                            i: 36,
                            "id": "B1U4-36",
                            start: 2764.53
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U5",
            start: 2776.36,
            duration: 838.44,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D81",
                    start: 2776.36,
                    duration: 139.23,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 2776.36
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 2781.19
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 2787.1
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 2791.57
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 2795.0
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 2799.19
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 2803.1
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 2808.49
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 2813.68
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 2819.39
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 2823.38
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 2826.49
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 2831.48
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 2835.55
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 2840.42
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 2844.61
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 2849.08
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 2852.07
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 2855.26
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 2859.97
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 2864.32
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 2869.83
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 2875.18
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 2878.85
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 2889.08
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 2892.11
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 2897.22
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 2901.33
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 2906.6
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 2909.11
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D82",
                    start: 2918.59,
                    duration: 143.25,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 2918.59
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 2921.22
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 2925.33
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 2929.24
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 2932.23
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 2937.22
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 2941.33
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 2946.52
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 2950.35
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 2952.46
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 2958.29
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 2961.28
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 2966.39
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 2968.26
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 2973.65
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 2979.08
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 2983.39
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 2988.38
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 2992.53
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 2995.08
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 3000.43
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 3005.22
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 3009.93
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 3012.8
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 3018.51
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 3021.22
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 3025.13
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 3027.92
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 3031.67
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 3034.82
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 3038.69
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 3042.16
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 3045.91
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 3049.18
                        },
                        {
                            i: 34,
                            who: "A",
                            start: 3054.01
                        },
                        {
                            i: 35,
                            who: "B",
                            start: 3057.88
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D83",
                    start: 3064.84,
                    duration: 122.39,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 3064.84
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 3067.03
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 3071.06
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 3075.37
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 3083.4
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 3086.63
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 3089.82
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 3092.17
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 3097.32
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 3100.67
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 3104.94
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 3108.17
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 3113.96
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 3115.95
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 3121.22
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 3124.05
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 3128.04
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 3130.99
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 3136.14
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 3139.33
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 3143.84
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 3147.55
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 3153.82
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 3155.45
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 3160.68
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 3164.27
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 3171.86
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 3176.97
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 3180.0
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 3183.35
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 3190.23,
                    duration: 424.57,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U5-1",
                            start: 3190.23
                        },
                        {
                            i: 2,
                            "id": "B1U5-2",
                            start: 3203.65
                        },
                        {
                            i: 3,
                            "id": "B1U5-3",
                            start: 3218.58
                        },
                        {
                            i: 4,
                            "id": "B1U5-4",
                            start: 3230.65
                        },
                        {
                            i: 5,
                            "id": "B1U5-5",
                            start: 3243.28
                        },
                        {
                            i: 6,
                            "id": "B1U5-6",
                            start: 3253.71
                        },
                        {
                            i: 7,
                            "id": "B1U5-7",
                            start: 3264.15
                        },
                        {
                            i: 8,
                            "id": "B1U5-8",
                            start: 3276.76
                        },
                        {
                            i: 9,
                            "id": "B1U5-9",
                            start: 3287.83
                        },
                        {
                            i: 10,
                            "id": "B1U5-10",
                            start: 3300.1
                        },
                        {
                            i: 11,
                            "id": "B1U5-11",
                            start: 3311.3
                        },
                        {
                            i: 12,
                            "id": "B1U5-12",
                            start: 3324.18
                        },
                        {
                            i: 13,
                            "id": "B1U5-13",
                            start: 3335.64
                        },
                        {
                            i: 14,
                            "id": "B1U5-14",
                            start: 3346.71
                        },
                        {
                            i: 15,
                            "id": "B1U5-15",
                            start: 3358.86
                        },
                        {
                            i: 16,
                            "id": "B1U5-16",
                            start: 3371.4
                        },
                        {
                            i: 17,
                            "id": "B1U5-17",
                            start: 3382.53
                        },
                        {
                            i: 18,
                            "id": "B1U5-18",
                            start: 3393.48
                        },
                        {
                            i: 19,
                            "id": "B1U5-19",
                            start: 3406.48
                        },
                        {
                            i: 20,
                            "id": "B1U5-20",
                            start: 3418.99
                        },
                        {
                            i: 21,
                            "id": "B1U5-21",
                            start: 3431.24
                        },
                        {
                            i: 22,
                            "id": "B1U5-22",
                            start: 3442.6
                        },
                        {
                            i: 23,
                            "id": "B1U5-23",
                            start: 3454.06
                        },
                        {
                            i: 24,
                            "id": "B1U5-24",
                            start: 3464.8
                        },
                        {
                            i: 25,
                            "id": "B1U5-25",
                            start: 3476.25
                        },
                        {
                            i: 26,
                            "id": "B1U5-26",
                            start: 3487.58
                        },
                        {
                            i: 27,
                            "id": "B1U5-27",
                            start: 3500.0
                        },
                        {
                            i: 28,
                            "id": "B1U5-28",
                            start: 3510.98
                        },
                        {
                            i: 29,
                            "id": "B1U5-29",
                            start: 3524.95
                        },
                        {
                            i: 30,
                            "id": "B1U5-30",
                            start: 3535.35
                        },
                        {
                            i: 31,
                            "id": "B1U5-31",
                            start: 3547.16
                        },
                        {
                            i: 32,
                            "id": "B1U5-32",
                            start: 3559.79
                        },
                        {
                            i: 33,
                            "id": "B1U5-33",
                            start: 3572.31
                        },
                        {
                            i: 34,
                            "id": "B1U5-34",
                            start: 3583.7
                        },
                        {
                            i: 35,
                            "id": "B1U5-35",
                            start: 3595.45
                        },
                        {
                            i: 36,
                            "id": "B1U5-36",
                            start: 3605.15
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U6",
            start: 3617.8,
            duration: 830.13,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D84",
                    start: 3617.8,
                    duration: 116.75,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 3617.8
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 3621.55
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 3625.94
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 3630.93
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 3635.92
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 3638.19
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 3642.62
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 3645.05
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 3649.24
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 3651.75
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 3655.3
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 3656.93
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 3659.64
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 3663.27
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 3667.54
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 3670.41
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 3674.36
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 3676.27
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 3680.86
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 3683.09
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 3687.28
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 3689.95
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 3694.82
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 3697.25
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 3701.68
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 3705.95
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 3708.62
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 3710.81
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 3715.12
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 3720.39
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 3724.66
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 3726.37
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 3729.52
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 3732.51
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D85",
                    start: 3737.55,
                    duration: 120.25,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 3737.55
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 3740.22
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 3742.29
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 3745.32
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 3747.03
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 3750.82
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 3754.17
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 3757.92
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 3760.87
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 3765.34
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 3768.45
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 3771.8
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 3775.83
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 3780.26
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 3782.57
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 3786.04
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 3790.51
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 3794.62
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 3797.45
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 3801.6
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 3803.71
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 3807.22
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 3810.81
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 3813.2
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 3815.55
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 3818.58
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 3821.97
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 3824.92
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 3827.15
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 3829.98
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 3832.73
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 3836.6
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 3839.47
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 3844.1
                        },
                        {
                            i: 34,
                            who: "A",
                            start: 3847.85
                        },
                        {
                            i: 35,
                            who: "B",
                            start: 3855.48
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D86",
                    start: 3860.8,
                    duration: 162.13,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 3860.8
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 3863.43
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 3866.1
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 3869.77
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 3872.24
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 3876.27
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 3879.22
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 3883.85
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 3886.0
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 3890.31
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 3896.22
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 3900.09
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 3903.24
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 3907.31
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 3908.94
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 3912.53
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 3916.76
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 3920.91
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 3924.06
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 3928.69
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 3931.2
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 3934.55
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 3937.66
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 3940.01
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 3943.32
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 3946.63
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 3948.9
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 3952.73
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 3956.48
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 3960.43
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 3961.74
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 3968.01
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 3971.88
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 3978.27
                        },
                        {
                            i: 34,
                            who: "A",
                            start: 3985.46
                        },
                        {
                            i: 35,
                            who: "B",
                            start: 3987.81
                        },
                        {
                            i: 36,
                            who: "A",
                            start: 3994.28
                        },
                        {
                            i: 37,
                            who: "B",
                            start: 3999.55
                        },
                        {
                            i: 38,
                            who: "A",
                            start: 4001.62
                        },
                        {
                            i: 39,
                            who: "B",
                            start: 4003.69
                        },
                        {
                            i: 40,
                            who: "A",
                            start: 4008.12
                        },
                        {
                            i: 41,
                            who: "B",
                            start: 4011.67
                        },
                        {
                            i: 42,
                            who: "A",
                            start: 4015.7
                        },
                        {
                            i: 43,
                            who: "B",
                            start: 4020.29
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 4025.93,
                    duration: 422.0,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U6-1",
                            start: 4025.93
                        },
                        {
                            i: 2,
                            "id": "B1U6-2",
                            start: 4039.87
                        },
                        {
                            i: 3,
                            "id": "B1U6-3",
                            start: 4051.53
                        },
                        {
                            i: 4,
                            "id": "B1U6-4",
                            start: 4063.49
                        },
                        {
                            i: 5,
                            "id": "B1U6-5",
                            start: 4076.3
                        },
                        {
                            i: 6,
                            "id": "B1U6-6",
                            start: 4090.08
                        },
                        {
                            i: 7,
                            "id": "B1U6-7",
                            start: 4105.05
                        },
                        {
                            i: 8,
                            "id": "B1U6-8",
                            start: 4117.79
                        },
                        {
                            i: 9,
                            "id": "B1U6-9",
                            start: 4128.11
                        },
                        {
                            i: 10,
                            "id": "B1U6-10",
                            start: 4139.18
                        },
                        {
                            i: 11,
                            "id": "B1U6-11",
                            start: 4150.8
                        },
                        {
                            i: 12,
                            "id": "B1U6-12",
                            start: 4163.37
                        },
                        {
                            i: 13,
                            "id": "B1U6-13",
                            start: 4175.46
                        },
                        {
                            i: 14,
                            "id": "B1U6-14",
                            start: 4189.06
                        },
                        {
                            i: 15,
                            "id": "B1U6-15",
                            start: 4200.82
                        },
                        {
                            i: 16,
                            "id": "B1U6-16",
                            start: 4212.1
                        },
                        {
                            i: 17,
                            "id": "B1U6-17",
                            start: 4224.31
                        },
                        {
                            i: 18,
                            "id": "B1U6-18",
                            start: 4235.8
                        },
                        {
                            i: 19,
                            "id": "B1U6-19",
                            start: 4248.12
                        },
                        {
                            i: 20,
                            "id": "B1U6-20",
                            start: 4259.52
                        },
                        {
                            i: 21,
                            "id": "B1U6-21",
                            start: 4272.29
                        },
                        {
                            i: 22,
                            "id": "B1U6-22",
                            start: 4285.03
                        },
                        {
                            i: 23,
                            "id": "B1U6-23",
                            start: 4296.98
                        },
                        {
                            i: 24,
                            "id": "B1U6-24",
                            start: 4310.01
                        },
                        {
                            i: 25,
                            "id": "B1U6-25",
                            start: 4320.22
                        },
                        {
                            i: 26,
                            "id": "B1U6-26",
                            start: 4332.82
                        },
                        {
                            i: 27,
                            "id": "B1U6-27",
                            start: 4343.53
                        },
                        {
                            i: 28,
                            "id": "B1U6-28",
                            start: 4355.0
                        },
                        {
                            i: 29,
                            "id": "B1U6-29",
                            start: 4366.54
                        },
                        {
                            i: 30,
                            "id": "B1U6-30",
                            start: 4378.2
                        },
                        {
                            i: 31,
                            "id": "B1U6-31",
                            start: 4390.59
                        },
                        {
                            i: 32,
                            "id": "B1U6-32",
                            start: 4401.3
                        },
                        {
                            i: 33,
                            "id": "B1U6-33",
                            start: 4411.88
                        },
                        {
                            i: 34,
                            "id": "B1U6-34",
                            start: 4423.28
                        },
                        {
                            i: 35,
                            "id": "B1U6-35",
                            start: 4437.49
                        }
                    ]
                }
            ]
        },
        {
            unit: "B1U7",
            start: 4450.93,
            duration: 931.32,
            parts: [
                {
                    kind: 'talk',
                    dialogue: "D87",
                    start: 4450.93,
                    duration: 211.44,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 4450.93
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 4453.28
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 4457.27
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 4459.98
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 4465.57
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 4467.92
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 4474.11
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 4476.58
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 4480.21
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 4482.8
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 4487.23
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 4490.5
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 4495.05
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 4497.6
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 4502.43
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 4504.74
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 4509.97
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 4512.48
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 4517.79
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 4520.5
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 4526.17
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 4528.28
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 4533.11
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 4535.1
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 4539.61
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 4542.64
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 4547.39
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 4550.02
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 4556.17
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 4558.28
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 4563.43
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 4565.82
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 4570.77
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 4573.44
                        },
                        {
                            i: 34,
                            who: "A",
                            start: 4578.55
                        },
                        {
                            i: 35,
                            who: "B",
                            start: 4581.7
                        },
                        {
                            i: 36,
                            who: "A",
                            start: 4588.93
                        },
                        {
                            i: 37,
                            who: "B",
                            start: 4591.76
                        },
                        {
                            i: 38,
                            who: "A",
                            start: 4597.07
                        },
                        {
                            i: 39,
                            who: "B",
                            start: 4601.22
                        },
                        {
                            i: 40,
                            who: "A",
                            start: 4604.65
                        },
                        {
                            i: 41,
                            who: "B",
                            start: 4607.72
                        },
                        {
                            i: 42,
                            who: "A",
                            start: 4612.67
                        },
                        {
                            i: 43,
                            who: "B",
                            start: 4615.06
                        },
                        {
                            i: 44,
                            who: "A",
                            start: 4618.29
                        },
                        {
                            i: 45,
                            who: "B",
                            start: 4620.72
                        },
                        {
                            i: 46,
                            who: "A",
                            start: 4624.27
                        },
                        {
                            i: 47,
                            who: "B",
                            start: 4627.02
                        },
                        {
                            i: 48,
                            who: "A",
                            start: 4630.77
                        },
                        {
                            i: 49,
                            who: "B",
                            start: 4633.4
                        },
                        {
                            i: 50,
                            who: "A",
                            start: 4638.55
                        },
                        {
                            i: 51,
                            who: "B",
                            start: 4641.34
                        },
                        {
                            i: 52,
                            who: "A",
                            start: 4643.41
                        },
                        {
                            i: 53,
                            who: "B",
                            start: 4646.12
                        },
                        {
                            i: 54,
                            who: "A",
                            start: 4650.95
                        },
                        {
                            i: 55,
                            who: "B",
                            start: 4653.78
                        },
                        {
                            i: 56,
                            who: "A",
                            start: 4658.57
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D88",
                    start: 4665.37,
                    duration: 133.51,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 4665.37
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 4668.0
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 4669.83
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 4674.18
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 4675.73
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 4679.12
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 4681.43
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 4684.9
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 4688.93
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 4696.52
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 4698.67
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 4705.62
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 4709.61
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 4712.76
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 4715.47
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 4720.9
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 4723.85
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 4730.52
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 4736.35
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 4738.78
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 4743.33
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 4746.88
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 4751.55
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 4753.98
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 4757.33
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 4760.44
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 4764.67
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 4767.54
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 4772.05
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 4775.0
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 4780.99
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 4787.38
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 4791.33
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 4794.28
                        }
                    ]
                },
                {
                    kind: 'talk',
                    dialogue: "D89",
                    start: 4801.88,
                    duration: 186.21,
                    lines: [
                        {
                            i: 0,
                            who: "A",
                            start: 4801.88
                        },
                        {
                            i: 1,
                            who: "B",
                            start: 4804.07
                        },
                        {
                            i: 2,
                            who: "A",
                            start: 4806.78
                        },
                        {
                            i: 3,
                            who: "B",
                            start: 4810.57
                        },
                        {
                            i: 4,
                            who: "A",
                            start: 4812.6
                        },
                        {
                            i: 5,
                            who: "B",
                            start: 4816.91
                        },
                        {
                            i: 6,
                            who: "A",
                            start: 4822.82
                        },
                        {
                            i: 7,
                            who: "B",
                            start: 4824.69
                        },
                        {
                            i: 8,
                            who: "A",
                            start: 4827.6
                        },
                        {
                            i: 9,
                            who: "B",
                            start: 4829.87
                        },
                        {
                            i: 10,
                            who: "A",
                            start: 4834.7
                        },
                        {
                            i: 11,
                            who: "B",
                            start: 4837.69
                        },
                        {
                            i: 12,
                            who: "A",
                            start: 4843.16
                        },
                        {
                            i: 13,
                            who: "B",
                            start: 4846.51
                        },
                        {
                            i: 14,
                            who: "A",
                            start: 4854.78
                        },
                        {
                            i: 15,
                            who: "B",
                            start: 4857.13
                        },
                        {
                            i: 16,
                            who: "A",
                            start: 4865.52
                        },
                        {
                            i: 17,
                            who: "B",
                            start: 4867.31
                        },
                        {
                            i: 18,
                            who: "A",
                            start: 4872.5
                        },
                        {
                            i: 19,
                            who: "B",
                            start: 4875.45
                        },
                        {
                            i: 20,
                            who: "A",
                            start: 4879.64
                        },
                        {
                            i: 21,
                            who: "B",
                            start: 4882.23
                        },
                        {
                            i: 22,
                            who: "A",
                            start: 4886.94
                        },
                        {
                            i: 23,
                            who: "B",
                            start: 4888.57
                        },
                        {
                            i: 24,
                            who: "A",
                            start: 4893.84
                        },
                        {
                            i: 25,
                            who: "B",
                            start: 4896.71
                        },
                        {
                            i: 26,
                            who: "A",
                            start: 4902.5
                        },
                        {
                            i: 27,
                            who: "B",
                            start: 4904.53
                        },
                        {
                            i: 28,
                            who: "A",
                            start: 4912.64
                        },
                        {
                            i: 29,
                            who: "B",
                            start: 4915.27
                        },
                        {
                            i: 30,
                            who: "A",
                            start: 4921.1
                        },
                        {
                            i: 31,
                            who: "B",
                            start: 4925.05
                        },
                        {
                            i: 32,
                            who: "A",
                            start: 4929.28
                        },
                        {
                            i: 33,
                            who: "B",
                            start: 4931.31
                        },
                        {
                            i: 34,
                            who: "A",
                            start: 4936.06
                        },
                        {
                            i: 35,
                            who: "B",
                            start: 4938.17
                        },
                        {
                            i: 36,
                            who: "A",
                            start: 4943.16
                        },
                        {
                            i: 37,
                            who: "B",
                            start: 4946.71
                        },
                        {
                            i: 38,
                            who: "A",
                            start: 4951.3
                        },
                        {
                            i: 39,
                            who: "B",
                            start: 4953.01
                        },
                        {
                            i: 40,
                            who: "A",
                            start: 4958.72
                        },
                        {
                            i: 41,
                            who: "B",
                            start: 4960.71
                        },
                        {
                            i: 42,
                            who: "A",
                            start: 4964.38
                        },
                        {
                            i: 43,
                            who: "B",
                            start: 4966.81
                        },
                        {
                            i: 44,
                            who: "A",
                            start: 4972.72
                        },
                        {
                            i: 45,
                            who: "B",
                            start: 4975.27
                        },
                        {
                            i: 46,
                            who: "A",
                            start: 4979.46
                        },
                        {
                            i: 47,
                            who: "B",
                            start: 4982.49
                        }
                    ]
                },
                {
                    kind: 'drill',
                    start: 4991.09,
                    duration: 391.16,
                    entries: [
                        {
                            i: 1,
                            "id": "B1U7-1",
                            start: 4991.09
                        },
                        {
                            i: 2,
                            "id": "B1U7-2",
                            start: 5002.8
                        },
                        {
                            i: 3,
                            "id": "B1U7-3",
                            start: 5015.06
                        },
                        {
                            i: 4,
                            "id": "B1U7-4",
                            start: 5027.34
                        },
                        {
                            i: 5,
                            "id": "B1U7-5",
                            start: 5038.81
                        },
                        {
                            i: 6,
                            "id": "B1U7-6",
                            start: 5049.64
                        },
                        {
                            i: 7,
                            "id": "B1U7-7",
                            start: 5060.15
                        },
                        {
                            i: 8,
                            "id": "B1U7-8",
                            start: 5070.89
                        },
                        {
                            i: 9,
                            "id": "B1U7-9",
                            start: 5083.54
                        },
                        {
                            i: 10,
                            "id": "B1U7-10",
                            start: 5096.23
                        },
                        {
                            i: 11,
                            "id": "B1U7-11",
                            start: 5108.88
                        },
                        {
                            i: 12,
                            "id": "B1U7-12",
                            start: 5121.78
                        },
                        {
                            i: 13,
                            "id": "B1U7-13",
                            start: 5134.01
                        },
                        {
                            i: 14,
                            "id": "B1U7-14",
                            start: 5145.53
                        },
                        {
                            i: 15,
                            "id": "B1U7-15",
                            start: 5157.46
                        },
                        {
                            i: 16,
                            "id": "B1U7-16",
                            start: 5169.05
                        },
                        {
                            i: 17,
                            "id": "B1U7-17",
                            start: 5179.94
                        },
                        {
                            i: 18,
                            "id": "B1U7-18",
                            start: 5191.73
                        },
                        {
                            i: 19,
                            "id": "B1U7-19",
                            start: 5204.12
                        },
                        {
                            i: 20,
                            "id": "B1U7-20",
                            start: 5213.91
                        },
                        {
                            i: 21,
                            "id": "B1U7-21",
                            start: 5227.75
                        },
                        {
                            i: 22,
                            "id": "B1U7-22",
                            start: 5238.46
                        },
                        {
                            i: 23,
                            "id": "B1U7-23",
                            start: 5249.84
                        },
                        {
                            i: 24,
                            "id": "B1U7-24",
                            start: 5260.47
                        },
                        {
                            i: 25,
                            "id": "B1U7-25",
                            start: 5271.71
                        },
                        {
                            i: 26,
                            "id": "B1U7-26",
                            start: 5282.44
                        },
                        {
                            i: 27,
                            "id": "B1U7-27",
                            start: 5293.37
                        },
                        {
                            i: 28,
                            "id": "B1U7-28",
                            start: 5303.65
                        },
                        {
                            i: 29,
                            "id": "B1U7-29",
                            start: 5315.05
                        },
                        {
                            i: 30,
                            "id": "B1U7-30",
                            start: 5326.82
                        },
                        {
                            i: 31,
                            "id": "B1U7-31",
                            start: 5338.75
                        },
                        {
                            i: 32,
                            "id": "B1U7-32",
                            start: 5350.31
                        },
                        {
                            i: 33,
                            "id": "B1U7-33",
                            start: 5360.67
                        },
                        {
                            i: 34,
                            "id": "B1U7-34",
                            start: 5371.62
                        }
                    ]
                }
            ]
        }
    ]
}
};

export function marathonUrl(level: 'A1' | 'A2' | 'B1'): string {
    return '/drill/marathon-' + level.toLowerCase() + '.mp3';
}
