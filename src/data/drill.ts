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
        duration: 390.45,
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
            { i: 20, id: "A2U7-20", start: 169.26 },
            { i: 21, id: "A2U7-21", start: 177.73 },
            { i: 22, id: "A2U7-22", start: 189.31 },
            { i: 23, id: "A2U7-23", start: 198.2 },
            { i: 24, id: "A2U7-24", start: 207.31 },
            { i: 25, id: "A2U7-25", start: 214.81 },
            { i: 26, id: "A2U7-26", start: 224.06 },
            { i: 27, id: "A2U7-27", start: 232.7 },
            { i: 28, id: "A2U7-28", start: 242.08 },
            { i: 29, id: "A2U7-29", start: 250.81 },
            { i: 30, id: "A2U7-30", start: 259.38 },
            { i: 31, id: "A2U7-31", start: 268.61 },
            { i: 32, id: "A2U7-32", start: 278.4 },
            { i: 33, id: "A2U7-33", start: 287.35 },
            { i: 34, id: "A2U7-34", start: 296.92 },
            { i: 35, id: "A2U7-35", start: 306.62 },
            { i: 36, id: "A2U7-36", start: 315.87 },
            { i: 37, id: "A2U7-37", start: 325.22 },
            { i: 38, id: "A2U7-38", start: 334.11 },
            { i: 39, id: "A2U7-39", start: 343.73 },
            { i: 40, id: "A2U7-40", start: 351.18 },
            { i: 41, id: "A2U7-41", start: 359.54 },
            { i: 42, id: "A2U7-42", start: 368.12 },
            { i: 43, id: "A2U7-43", start: 376.72 },
            { i: 44, id: "A2U7-44", start: 384.42 },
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
        duration: 422.48,
        entries: [
            { i: 1, id: "B1U1-1", start: 0.0 },
            { i: 2, id: "B1U1-2", start: 12.07 },
            { i: 3, id: "B1U1-3", start: 24.96 },
            { i: 4, id: "B1U1-4", start: 38.05 },
            { i: 5, id: "B1U1-5", start: 49.98 },
            { i: 6, id: "B1U1-6", start: 61.88 },
            { i: 7, id: "B1U1-7", start: 72.34 },
            { i: 8, id: "B1U1-8", start: 84.1 },
            { i: 9, id: "B1U1-9", start: 95.68 },
            { i: 10, id: "B1U1-10", start: 106.85 },
            { i: 11, id: "B1U1-11", start: 119.25 },
            { i: 12, id: "B1U1-12", start: 132.17 },
            { i: 13, id: "B1U1-13", start: 143.06 },
            { i: 14, id: "B1U1-14", start: 155.46 },
            { i: 15, id: "B1U1-15", start: 167.43 },
            { i: 16, id: "B1U1-16", start: 181.14 },
            { i: 17, id: "B1U1-17", start: 192.26 },
            { i: 18, id: "B1U1-18", start: 203.78 },
            { i: 19, id: "B1U1-19", start: 213.8 },
            { i: 20, id: "B1U1-20", start: 225.57 },
            { i: 21, id: "B1U1-21", start: 236.72 },
            { i: 22, id: "B1U1-22", start: 249.22 },
            { i: 23, id: "B1U1-23", start: 259.85 },
            { i: 24, id: "B1U1-24", start: 271.53 },
            { i: 25, id: "B1U1-25", start: 283.84 },
            { i: 26, id: "B1U1-26", start: 294.48 },
            { i: 27, id: "B1U1-27", start: 307.59 },
            { i: 28, id: "B1U1-28", start: 320.27 },
            { i: 29, id: "B1U1-29", start: 332.65 },
            { i: 30, id: "B1U1-30", start: 343.87 },
            { i: 31, id: "B1U1-31", start: 355.2 },
            { i: 32, id: "B1U1-32", start: 366.98 },
            { i: 33, id: "B1U1-33", start: 379.22 },
            { i: 34, id: "B1U1-34", start: 391.18 },
            { i: 35, id: "B1U1-35", start: 402.91 },
            { i: 36, id: "B1U1-36", start: 413.92 },
        ],
    },
B1U2: {
        duration: 379.11,
        entries: [
            { i: 1, id: "B1U2-1", start: 0.0 },
            { i: 2, id: "B1U2-2", start: 11.61 },
            { i: 3, id: "B1U2-3", start: 22.34 },
            { i: 4, id: "B1U2-4", start: 32.5 },
            { i: 5, id: "B1U2-5", start: 42.14 },
            { i: 6, id: "B1U2-6", start: 51.96 },
            { i: 7, id: "B1U2-7", start: 61.99 },
            { i: 8, id: "B1U2-8", start: 73.39 },
            { i: 9, id: "B1U2-9", start: 84.39 },
            { i: 10, id: "B1U2-10", start: 94.74 },
            { i: 11, id: "B1U2-11", start: 104.49 },
            { i: 12, id: "B1U2-12", start: 114.92 },
            { i: 13, id: "B1U2-13", start: 124.5 },
            { i: 14, id: "B1U2-14", start: 136.64 },
            { i: 15, id: "B1U2-15", start: 148.85 },
            { i: 16, id: "B1U2-16", start: 159.54 },
            { i: 17, id: "B1U2-17", start: 170.47 },
            { i: 18, id: "B1U2-18", start: 180.29 },
            { i: 19, id: "B1U2-19", start: 191.48 },
            { i: 20, id: "B1U2-20", start: 203.24 },
            { i: 21, id: "B1U2-21", start: 213.01 },
            { i: 22, id: "B1U2-22", start: 224.07 },
            { i: 23, id: "B1U2-23", start: 234.16 },
            { i: 24, id: "B1U2-24", start: 244.72 },
            { i: 25, id: "B1U2-25", start: 256.85 },
            { i: 26, id: "B1U2-26", start: 267.87 },
            { i: 27, id: "B1U2-27", start: 278.71 },
            { i: 28, id: "B1U2-28", start: 289.07 },
            { i: 29, id: "B1U2-29", start: 299.74 },
            { i: 30, id: "B1U2-30", start: 309.4 },
            { i: 31, id: "B1U2-31", start: 319.34 },
            { i: 32, id: "B1U2-32", start: 330.71 },
            { i: 33, id: "B1U2-33", start: 340.88 },
            { i: 34, id: "B1U2-34", start: 350.61 },
            { i: 35, id: "B1U2-35", start: 360.74 },
            { i: 36, id: "B1U2-36", start: 370.94 },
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
        duration: 395.13,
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
            { i: 28, id: "B1U4-28", start: 297.97 },
            { i: 29, id: "B1U4-29", start: 308.69 },
            { i: 30, id: "B1U4-30", start: 320.0 },
            { i: 31, id: "B1U4-31", start: 329.84 },
            { i: 32, id: "B1U4-32", start: 340.28 },
            { i: 33, id: "B1U4-33", start: 351.84 },
            { i: 34, id: "B1U4-34", start: 363.99 },
            { i: 35, id: "B1U4-35", start: 376.06 },
            { i: 36, id: "B1U4-36", start: 386.3 },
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
        duration: 422.30,
        entries: [
            { i: 1, id: "B1U6-1", start: 0.0 },
            { i: 2, id: "B1U6-2", start: 13.94 },
            { i: 3, id: "B1U6-3", start: 25.6 },
            { i: 4, id: "B1U6-4", start: 37.56 },
            { i: 5, id: "B1U6-5", start: 50.37 },
            { i: 6, id: "B1U6-6", start: 64.15 },
            { i: 7, id: "B1U6-7", start: 79.12 },
            { i: 8, id: "B1U6-8", start: 91.88 },
            { i: 9, id: "B1U6-9", start: 102.2 },
            { i: 10, id: "B1U6-10", start: 113.27 },
            { i: 11, id: "B1U6-11", start: 124.89 },
            { i: 12, id: "B1U6-12", start: 137.46 },
            { i: 13, id: "B1U6-13", start: 149.55 },
            { i: 14, id: "B1U6-14", start: 163.15 },
            { i: 15, id: "B1U6-15", start: 174.91 },
            { i: 16, id: "B1U6-16", start: 186.19 },
            { i: 17, id: "B1U6-17", start: 198.4 },
            { i: 18, id: "B1U6-18", start: 209.89 },
            { i: 19, id: "B1U6-19", start: 222.21 },
            { i: 20, id: "B1U6-20", start: 233.61 },
            { i: 21, id: "B1U6-21", start: 246.38 },
            { i: 22, id: "B1U6-22", start: 259.12 },
            { i: 23, id: "B1U6-23", start: 271.07 },
            { i: 24, id: "B1U6-24", start: 284.38 },
            { i: 25, id: "B1U6-25", start: 294.59 },
            { i: 26, id: "B1U6-26", start: 307.19 },
            { i: 27, id: "B1U6-27", start: 317.9 },
            { i: 28, id: "B1U6-28", start: 329.37 },
            { i: 29, id: "B1U6-29", start: 340.91 },
            { i: 30, id: "B1U6-30", start: 352.57 },
            { i: 31, id: "B1U6-31", start: 364.96 },
            { i: 32, id: "B1U6-32", start: 375.67 },
            { i: 33, id: "B1U6-33", start: 386.25 },
            { i: 34, id: "B1U6-34", start: 397.65 },
            { i: 35, id: "B1U6-35", start: 411.86 },
        ],
    },
    B1U7: {
        duration: 390.86,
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
            { i: 25, id: "B1U7-25", start: 280.49 },
            { i: 26, id: "B1U7-26", start: 291.22 },
            { i: 27, id: "B1U7-27", start: 302.15 },
            { i: 28, id: "B1U7-28", start: 312.43 },
            { i: 29, id: "B1U7-29", start: 323.83 },
            { i: 30, id: "B1U7-30", start: 335.6 },
            { i: 31, id: "B1U7-31", start: 347.53 },
            { i: 32, id: "B1U7-32", start: 359.09 },
            { i: 33, id: "B1U7-33", start: 369.45 },
            { i: 34, id: "B1U7-34", start: 380.23 },
        ],
    },
B1U8: {
        duration: 390.35,
        entries: [
            { i: 1, id: "B1U8-1", start: 0.0 },
            { i: 2, id: "B1U8-2", start: 11.92 },
            { i: 3, id: "B1U8-3", start: 21.81 },
            { i: 4, id: "B1U8-4", start: 32.11 },
            { i: 5, id: "B1U8-5", start: 42.52 },
            { i: 6, id: "B1U8-6", start: 52.87 },
            { i: 7, id: "B1U8-7", start: 63.13 },
            { i: 8, id: "B1U8-8", start: 73.24 },
            { i: 9, id: "B1U8-9", start: 84.07 },
            { i: 10, id: "B1U8-10", start: 94.75 },
            { i: 11, id: "B1U8-11", start: 106.21 },
            { i: 12, id: "B1U8-12", start: 117.0 },
            { i: 13, id: "B1U8-13", start: 126.5 },
            { i: 14, id: "B1U8-14", start: 138.17 },
            { i: 15, id: "B1U8-15", start: 150.72 },
            { i: 16, id: "B1U8-16", start: 161.19 },
            { i: 17, id: "B1U8-17", start: 171.69 },
            { i: 18, id: "B1U8-18", start: 182.36 },
            { i: 19, id: "B1U8-19", start: 193.62 },
            { i: 20, id: "B1U8-20", start: 204.19 },
            { i: 21, id: "B1U8-21", start: 215.37 },
            { i: 22, id: "B1U8-22", start: 227.6 },
            { i: 23, id: "B1U8-23", start: 236.62 },
            { i: 24, id: "B1U8-24", start: 248.36 },
            { i: 25, id: "B1U8-25", start: 258.5 },
            { i: 26, id: "B1U8-26", start: 269.32 },
            { i: 27, id: "B1U8-27", start: 281.21 },
            { i: 28, id: "B1U8-28", start: 291.71 },
            { i: 29, id: "B1U8-29", start: 303.33 },
            { i: 30, id: "B1U8-30", start: 314.99 },
            { i: 31, id: "B1U8-31", start: 325.73 },
            { i: 32, id: "B1U8-32", start: 337.02 },
            { i: 33, id: "B1U8-33", start: 347.77 },
            { i: 34, id: "B1U8-34", start: 359.16 },
            { i: 35, id: "B1U8-35", start: 369.44 },
            { i: 36, id: "B1U8-36", start: 381.3 },
        ],
    },

    B1U9: {
        duration: 412.68,
        entries: [
            { i: 1, id: "B1U9-1", start: 0.0 },
            { i: 2, id: "B1U9-2", start: 10.62 },
            { i: 3, id: "B1U9-3", start: 21.76 },
            { i: 4, id: "B1U9-4", start: 34.52 },
            { i: 5, id: "B1U9-5", start: 45.67 },
            { i: 6, id: "B1U9-6", start: 56.63 },
            { i: 7, id: "B1U9-7", start: 67.33 },
            { i: 8, id: "B1U9-8", start: 79.08 },
            { i: 9, id: "B1U9-9", start: 91.34 },
            { i: 10, id: "B1U9-10", start: 102.6 },
            { i: 11, id: "B1U9-11", start: 115.46 },
            { i: 12, id: "B1U9-12", start: 128.36 },
            { i: 13, id: "B1U9-13", start: 140.05 },
            { i: 14, id: "B1U9-14", start: 149.82 },
            { i: 15, id: "B1U9-15", start: 161.02 },
            { i: 16, id: "B1U9-16", start: 172.67 },
            { i: 17, id: "B1U9-17", start: 183.99 },
            { i: 18, id: "B1U9-18", start: 196.27 },
            { i: 19, id: "B1U9-19", start: 206.94 },
            { i: 20, id: "B1U9-20", start: 218.29 },
            { i: 21, id: "B1U9-21", start: 229.72 },
            { i: 22, id: "B1U9-22", start: 241.2 },
            { i: 23, id: "B1U9-23", start: 251.08 },
            { i: 24, id: "B1U9-24", start: 261.93 },
            { i: 25, id: "B1U9-25", start: 273.39 },
            { i: 26, id: "B1U9-26", start: 285.05 },
            { i: 27, id: "B1U9-27", start: 297.31 },
            { i: 28, id: "B1U9-28", start: 311.92 },
            { i: 29, id: "B1U9-29", start: 323.33 },
            { i: 30, id: "B1U9-30", start: 333.57 },
            { i: 31, id: "B1U9-31", start: 346.68 },
            { i: 32, id: "B1U9-32", start: 358.6 },
            { i: 33, id: "B1U9-33", start: 369.83 },
            { i: 34, id: "B1U9-34", start: 380.99 },
            { i: 35, id: "B1U9-35", start: 391.64 },
            { i: 36, id: "B1U9-36", start: 402.91 },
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
        duration: 2569.61,
        gap: 3.0,
        units: [
            {
                unit: "U1",
                start: 0.0,
                duration: 284.48,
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
                    { kind: 'talk', dialogue: "D16", start: 30.95, duration: 18.31, lines: [
                        { i: 0, who: "B", start: 30.95 },
                        { i: 1, who: "A", start: 32.76 },
                        { i: 2, who: "B", start: 35.44 },
                        { i: 3, who: "A", start: 39.42 },
                        { i: 4, who: "B", start: 40.94 },
                        { i: 5, who: "A", start: 43.23 },
                        { i: 6, who: "B", start: 46.17 },
                    ] },
                    { kind: 'talk', dialogue: "D17", start: 52.26, duration: 17.73, lines: [
                        { i: 0, who: "A", start: 52.26 },
                        { i: 1, who: "B", start: 53.73 },
                        { i: 2, who: "A", start: 56.01 },
                        { i: 3, who: "B", start: 59.6 },
                        { i: 4, who: "A", start: 62.98 },
                        { i: 5, who: "B", start: 65.18 },
                        { i: 6, who: "A", start: 67.34 },
                    ] },
                    { kind: 'talk', dialogue: "D40", start: 72.99, duration: 18.8, lines: [
                        { i: 0, who: "A", start: 72.99 },
                        { i: 1, who: "B", start: 76.87 },
                        { i: 2, who: "A", start: 78.97 },
                        { i: 3, who: "B", start: 81.43 },
                        { i: 4, who: "A", start: 84.93 },
                        { i: 5, who: "B", start: 87.38 },
                    ] },
                    { kind: 'talk', dialogue: "D43", start: 94.78, duration: 17.08, lines: [
                        { i: 0, who: "B", start: 94.78 },
                        { i: 1, who: "A", start: 97.85 },
                        { i: 2, who: "B", start: 100.01 },
                        { i: 3, who: "A", start: 102.7 },
                        { i: 4, who: "B", start: 105.46 },
                        { i: 5, who: "A", start: 107.56 },
                        { i: 6, who: "B", start: 110.04 },
                    ] },
                    { kind: 'drill', start: 114.86, duration: 169.62, entries: [
                        { i: 1, id: "U1-1", start: 114.86 },
                        { i: 2, id: "U1-2", start: 123.66 },
                        { i: 3, id: "U1-3", start: 131.42 },
                        { i: 4, id: "U1-4", start: 139.62 },
                        { i: 5, id: "U1-5", start: 149.99 },
                        { i: 6, id: "U1-6", start: 158.86 },
                        { i: 7, id: "U1-7", start: 167.18 },
                        { i: 8, id: "U1-8", start: 174.91 },
                        { i: 9, id: "U1-9", start: 183.76 },
                        { i: 10, id: "U1-10", start: 193.56 },
                        { i: 11, id: "U1-11", start: 202.2 },
                        { i: 12, id: "U1-12", start: 209.13 },
                        { i: 13, id: "U1-13", start: 218.87 },
                        { i: 14, id: "U1-14", start: 226.97 },
                        { i: 15, id: "U1-15", start: 235.1 },
                        { i: 16, id: "U1-16", start: 242.45 },
                        { i: 17, id: "U1-17", start: 250.04 },
                        { i: 18, id: "U1-18", start: 260.86 },
                        { i: 19, id: "U1-19", start: 270.18 },
                        { i: 20, id: "U1-20", start: 277.71 },
                    ] },
                ],
            },
            {
                unit: "U2",
                start: 287.48,
                duration: 275.75,
                parts: [
                    { kind: 'talk', dialogue: "D31", start: 287.48, duration: 14.08, lines: [
                        { i: 0, who: "A", start: 287.48 },
                        { i: 1, who: "B", start: 290.51 },
                        { i: 2, who: "A", start: 292.98 },
                        { i: 3, who: "B", start: 294.58 },
                        { i: 4, who: "A", start: 297.33 },
                        { i: 5, who: "B", start: 299.9 },
                    ] },
                    { kind: 'talk', dialogue: "D18", start: 304.56, duration: 18.53, lines: [
                        { i: 0, who: "B", start: 304.56 },
                        { i: 1, who: "A", start: 306.72 },
                        { i: 2, who: "B", start: 307.76 },
                        { i: 3, who: "A", start: 309.68 },
                        { i: 4, who: "B", start: 313.78 },
                        { i: 5, who: "A", start: 315.55 },
                        { i: 6, who: "B", start: 319.1 },
                        { i: 7, who: "A", start: 321.58 },
                    ] },
                    { kind: 'talk', dialogue: "D27", start: 326.09, duration: 13.86, lines: [
                        { i: 0, who: "B", start: 326.09 },
                        { i: 1, who: "A", start: 328.35 },
                        { i: 2, who: "B", start: 330.76 },
                        { i: 3, who: "A", start: 333.42 },
                        { i: 4, who: "B", start: 335.86 },
                        { i: 5, who: "A", start: 337.69 },
                    ] },
                    { kind: 'talk', dialogue: "D28", start: 342.95, duration: 16.88, lines: [
                        { i: 0, who: "A", start: 342.95 },
                        { i: 1, who: "B", start: 344.85 },
                        { i: 2, who: "A", start: 347.5 },
                        { i: 3, who: "B", start: 350.16 },
                        { i: 4, who: "A", start: 352.32 },
                        { i: 5, who: "B", start: 354.28 },
                        { i: 6, who: "A", start: 358.01 },
                    ] },
                    { kind: 'talk', dialogue: "D29", start: 362.84, duration: 14.36, lines: [
                        { i: 0, who: "A", start: 362.84 },
                        { i: 1, who: "B", start: 365.82 },
                        { i: 2, who: "A", start: 368.55 },
                        { i: 3, who: "B", start: 370.47 },
                        { i: 4, who: "A", start: 372.88 },
                        { i: 5, who: "B", start: 375.68 },
                    ] },
                    { kind: 'drill', start: 380.2, duration: 183.03, entries: [
                        { i: 1, id: "U2-1", start: 380.2 },
                        { i: 2, id: "U2-2", start: 388.66 },
                        { i: 3, id: "U2-3", start: 397.13 },
                        { i: 4, id: "U2-4", start: 407.53 },
                        { i: 5, id: "U2-5", start: 416.23 },
                        { i: 6, id: "U2-6", start: 425.2 },
                        { i: 7, id: "U2-7", start: 433.28 },
                        { i: 8, id: "U2-8", start: 442.48 },
                        { i: 9, id: "U2-9", start: 451.53 },
                        { i: 10, id: "U2-10", start: 462.37 },
                        { i: 11, id: "U2-11", start: 473.88 },
                        { i: 12, id: "U2-12", start: 482.81 },
                        { i: 13, id: "U2-13", start: 491.54 },
                        { i: 14, id: "U2-14", start: 504.1 },
                        { i: 15, id: "U2-15", start: 513.53 },
                        { i: 16, id: "U2-16", start: 521.65 },
                        { i: 17, id: "U2-17", start: 531.24 },
                        { i: 18, id: "U2-18", start: 540.68 },
                        { i: 19, id: "U2-19", start: 549.56 },
                        { i: 20, id: "U2-20", start: 557.12 },
                    ] },
                ],
            },
            {
                unit: "U3",
                start: 566.23,
                duration: 209.8,
                parts: [
                    { kind: 'talk', dialogue: "D20", start: 566.23, duration: 9.81, lines: [
                        { i: 0, who: "A", start: 566.23 },
                        { i: 1, who: "B", start: 568.45 },
                        { i: 2, who: "A", start: 570.23 },
                        { i: 3, who: "B", start: 573.16 },
                        { i: 4, who: "A", start: 574.72 },
                    ] },
                    { kind: 'talk', dialogue: "D11", start: 579.04, duration: 19.69, lines: [
                        { i: 0, who: "A", start: 579.04 },
                        { i: 1, who: "B", start: 581.97 },
                        { i: 2, who: "A", start: 583.85 },
                        { i: 3, who: "B", start: 586.52 },
                        { i: 4, who: "A", start: 588.27 },
                        { i: 5, who: "B", start: 592.16 },
                        { i: 6, who: "A", start: 595.2 },
                        { i: 7, who: "B", start: 597.34 },
                    ] },
                    { kind: 'talk', dialogue: "D13", start: 601.73, duration: 20.6, lines: [
                        { i: 0, who: "A", start: 601.73 },
                        { i: 1, who: "B", start: 603.64 },
                        { i: 2, who: "A", start: 605.28 },
                        { i: 3, who: "B", start: 607.87 },
                        { i: 4, who: "A", start: 611.01 },
                        { i: 5, who: "B", start: 615.31 },
                        { i: 6, who: "A", start: 618.46 },
                        { i: 7, who: "B", start: 620.9 },
                    ] },
                    { kind: 'talk', dialogue: "D19", start: 625.33, duration: 14.3, lines: [
                        { i: 0, who: "A", start: 625.33 },
                        { i: 1, who: "B", start: 627.97 },
                        { i: 2, who: "A", start: 630.99 },
                        { i: 3, who: "B", start: 632.91 },
                        { i: 4, who: "A", start: 635.36 },
                        { i: 5, who: "B", start: 638.02 },
                    ] },
                    { kind: 'drill', start: 642.63, duration: 133.4, entries: [
                        { i: 1, id: "U3-5", start: 642.63 },
                        { i: 2, id: "U3-6", start: 651.38 },
                        { i: 3, id: "U3-7", start: 659.64 },
                        { i: 4, id: "U3-8", start: 667.08 },
                        { i: 5, id: "U3-9", start: 676.68 },
                        { i: 6, id: "U3-10", start: 684.68 },
                        { i: 7, id: "U3-11", start: 692.55 },
                        { i: 8, id: "U3-12", start: 701.26 },
                        { i: 9, id: "U3-13", start: 709.56 },
                        { i: 10, id: "U3-14", start: 718.66 },
                        { i: 11, id: "U3-15", start: 726.93 },
                        { i: 12, id: "U3-16", start: 736.31 },
                        { i: 13, id: "U3-17", start: 745.06 },
                        { i: 14, id: "U3-18", start: 753.84 },
                        { i: 15, id: "U3-19", start: 761.6 },
                        { i: 16, id: "U3-20", start: 769.34 },
                    ] },
                ],
            },
            {
                unit: "U4",
                start: 779.03,
                duration: 296.09,
                parts: [
                    { kind: 'talk', dialogue: "D14", start: 779.03, duration: 15.73, lines: [
                        { i: 0, who: "B", start: 779.03 },
                        { i: 1, who: "A", start: 780.53 },
                        { i: 2, who: "B", start: 783.56 },
                        { i: 3, who: "A", start: 785.64 },
                        { i: 4, who: "B", start: 788.59 },
                        { i: 5, who: "A", start: 789.99 },
                        { i: 6, who: "B", start: 792.16 },
                    ] },
                    { kind: 'talk', dialogue: "D2", start: 797.76, duration: 22.87, lines: [
                        { i: 0, who: "B", start: 797.76 },
                        { i: 1, who: "A", start: 799.87 },
                        { i: 2, who: "B", start: 802.83 },
                        { i: 3, who: "A", start: 804.61 },
                        { i: 4, who: "B", start: 808.18 },
                        { i: 5, who: "A", start: 810.44 },
                        { i: 6, who: "B", start: 812.82 },
                        { i: 7, who: "A", start: 814.72 },
                        { i: 8, who: "B", start: 815.86 },
                        { i: 9, who: "A", start: 818.28 },
                    ] },
                    { kind: 'talk', dialogue: "D32", start: 823.63, duration: 11.59, lines: [
                        { i: 0, who: "B", start: 823.63 },
                        { i: 1, who: "A", start: 825.1 },
                        { i: 2, who: "B", start: 827.08 },
                        { i: 3, who: "A", start: 829.1 },
                        { i: 4, who: "B", start: 831.31 },
                        { i: 5, who: "A", start: 833.11 },
                    ] },
                    { kind: 'talk', dialogue: "D35", start: 838.21, duration: 28.86, lines: [
                        { i: 0, who: "A", start: 838.21 },
                        { i: 1, who: "B", start: 841.58 },
                        { i: 2, who: "A", start: 846.35 },
                        { i: 3, who: "B", start: 847.99 },
                        { i: 4, who: "A", start: 850.61 },
                        { i: 5, who: "B", start: 851.87 },
                        { i: 6, who: "A", start: 855.97 },
                        { i: 7, who: "B", start: 860.47 },
                    ] },
                    { kind: 'drill', start: 870.08, duration: 205.04, entries: [
                        { i: 1, id: "U4-1", start: 870.08 },
                        { i: 2, id: "U4-2", start: 879.62 },
                        { i: 3, id: "U4-3", start: 888.92 },
                        { i: 4, id: "U4-4", start: 896.42 },
                        { i: 5, id: "U4-5", start: 905.14 },
                        { i: 6, id: "U4-6", start: 915.51 },
                        { i: 7, id: "U4-7", start: 925.37 },
                        { i: 8, id: "U4-8", start: 933.63 },
                        { i: 9, id: "U4-9", start: 942.67 },
                        { i: 10, id: "U4-10", start: 952.04 },
                        { i: 11, id: "U4-11", start: 960.57 },
                        { i: 12, id: "U4-12", start: 970.26 },
                        { i: 13, id: "U4-13", start: 978.45 },
                        { i: 14, id: "U4-14", start: 988.08 },
                        { i: 15, id: "U4-15", start: 996.83 },
                        { i: 16, id: "U4-16", start: 1005.99 },
                        { i: 17, id: "U4-17", start: 1015.04 },
                        { i: 18, id: "U4-18", start: 1022.98 },
                        { i: 19, id: "U4-19", start: 1031.64 },
                        { i: 20, id: "U4-20", start: 1041.16 },
                        { i: 21, id: "U4-21", start: 1051.13 },
                        { i: 22, id: "U4-22", start: 1060.39 },
                        { i: 23, id: "U4-23", start: 1068.97 },
                    ] },
                ],
            },
            {
                unit: "U5",
                start: 1078.12,
                duration: 272.73,
                parts: [
                    { kind: 'talk', dialogue: "D36", start: 1078.12, duration: 17.69, lines: [
                        { i: 0, who: "A", start: 1078.12 },
                        { i: 1, who: "B", start: 1081.51 },
                        { i: 2, who: "A", start: 1083.21 },
                        { i: 3, who: "B", start: 1084.84 },
                        { i: 4, who: "A", start: 1087.78 },
                        { i: 5, who: "B", start: 1090.73 },
                        { i: 6, who: "A", start: 1094.32 },
                    ] },
                    { kind: 'talk', dialogue: "D23", start: 1098.82, duration: 18.11, lines: [
                        { i: 0, who: "A", start: 1098.82 },
                        { i: 1, who: "B", start: 1102.39 },
                        { i: 2, who: "A", start: 1104.97 },
                        { i: 3, who: "B", start: 1106.51 },
                        { i: 4, who: "A", start: 1109.07 },
                        { i: 5, who: "B", start: 1110.47 },
                        { i: 6, who: "A", start: 1112.89 },
                        { i: 7, who: "B", start: 1114.67 },
                    ] },
                    { kind: 'talk', dialogue: "D37", start: 1119.93, duration: 14.14, lines: [
                        { i: 0, who: "A", start: 1119.93 },
                        { i: 1, who: "B", start: 1121.52 },
                        { i: 2, who: "A", start: 1123.97 },
                        { i: 3, who: "B", start: 1125.08 },
                        { i: 4, who: "A", start: 1127.83 },
                        { i: 5, who: "B", start: 1130.53 },
                    ] },
                    { kind: 'talk', dialogue: "D38", start: 1137.07, duration: 16.09, lines: [
                        { i: 0, who: "A", start: 1137.07 },
                        { i: 1, who: "B", start: 1138.94 },
                        { i: 2, who: "A", start: 1141.08 },
                        { i: 3, who: "B", start: 1145.05 },
                        { i: 4, who: "A", start: 1148.26 },
                        { i: 5, who: "B", start: 1149.63 },
                        { i: 6, who: "A", start: 1151.58 },
                    ] },
                    { kind: 'talk', dialogue: "D41", start: 1156.16, duration: 19.54, lines: [
                        { i: 0, who: "A", start: 1156.16 },
                        { i: 1, who: "B", start: 1159.67 },
                        { i: 2, who: "A", start: 1163.11 },
                        { i: 3, who: "B", start: 1165.59 },
                        { i: 4, who: "A", start: 1168.67 },
                        { i: 5, who: "B", start: 1172.47 },
                    ] },
                    { kind: 'drill', start: 1178.7, duration: 172.15, entries: [
                        { i: 1, id: "U5-1", start: 1178.7 },
                        { i: 2, id: "U5-2", start: 1188.49 },
                        { i: 3, id: "U5-3", start: 1197.99 },
                        { i: 4, id: "U5-4", start: 1206.06 },
                        { i: 5, id: "U5-5", start: 1214.66 },
                        { i: 6, id: "U5-6", start: 1223.24 },
                        { i: 7, id: "U5-7", start: 1231.11 },
                        { i: 8, id: "U5-8", start: 1240.35 },
                        { i: 9, id: "U5-9", start: 1248.77 },
                        { i: 10, id: "U5-10", start: 1256.9 },
                        { i: 11, id: "U5-11", start: 1267.14 },
                        { i: 12, id: "U5-12", start: 1276.41 },
                        { i: 13, id: "U5-13", start: 1284.24 },
                        { i: 14, id: "U5-14", start: 1292.4 },
                        { i: 15, id: "U5-15", start: 1302.33 },
                        { i: 16, id: "U5-16", start: 1311.44 },
                        { i: 17, id: "U5-17", start: 1319.58 },
                        { i: 18, id: "U5-18", start: 1327.82 },
                        { i: 19, id: "U5-19", start: 1336.52 },
                        { i: 20, id: "U5-20", start: 1345.51 },
                    ] },
                ],
            },
            {
                unit: "U6",
                start: 1353.85,
                duration: 260.29,
                parts: [
                    { kind: 'talk', dialogue: "D3", start: 1353.85, duration: 27.37, lines: [
                        { i: 0, who: "A", start: 1353.85 },
                        { i: 1, who: "B", start: 1356.32 },
                        { i: 2, who: "A", start: 1357.91 },
                        { i: 3, who: "B", start: 1360.28 },
                        { i: 4, who: "A", start: 1362.98 },
                        { i: 5, who: "B", start: 1364.5 },
                        { i: 6, who: "A", start: 1367.04 },
                        { i: 7, who: "B", start: 1369.39 },
                        { i: 8, who: "A", start: 1370.82 },
                        { i: 9, who: "B", start: 1373.87 },
                        { i: 10, who: "A", start: 1376.37 },
                        { i: 11, who: "B", start: 1378.96 },
                    ] },
                    { kind: 'talk', dialogue: "D25", start: 1384.23, duration: 12.36, lines: [
                        { i: 0, who: "B", start: 1384.23 },
                        { i: 1, who: "A", start: 1385.73 },
                        { i: 2, who: "B", start: 1389.73 },
                        { i: 3, who: "A", start: 1391.47 },
                        { i: 4, who: "B", start: 1393.79 },
                        { i: 5, who: "A", start: 1395.16 },
                    ] },
                    { kind: 'talk', dialogue: "D34", start: 1399.59, duration: 22.59, lines: [
                        { i: 0, who: "A", start: 1399.59 },
                        { i: 1, who: "B", start: 1404.21 },
                        { i: 2, who: "A", start: 1405.68 },
                        { i: 3, who: "B", start: 1407.37 },
                        { i: 4, who: "A", start: 1410.53 },
                        { i: 5, who: "B", start: 1414.81 },
                        { i: 6, who: "A", start: 1417.58 },
                        { i: 7, who: "B", start: 1419.73 },
                    ] },
                    { kind: 'talk', dialogue: "D42", start: 1425.19, duration: 13.83, lines: [
                        { i: 0, who: "A", start: 1425.19 },
                        { i: 1, who: "B", start: 1428.07 },
                        { i: 2, who: "A", start: 1430.89 },
                        { i: 3, who: "B", start: 1432.25 },
                        { i: 4, who: "A", start: 1434.41 },
                        { i: 5, who: "B", start: 1436.08 },
                    ] },
                    { kind: 'drill', start: 1442.01, duration: 172.14, entries: [
                        { i: 1, id: "U6-1", start: 1442.01 },
                        { i: 2, id: "U6-2", start: 1451.91 },
                        { i: 3, id: "U6-3", start: 1461.81 },
                        { i: 4, id: "U6-4", start: 1471.36 },
                        { i: 5, id: "U6-5", start: 1481.25 },
                        { i: 6, id: "U6-6", start: 1491.19 },
                        { i: 7, id: "U6-7", start: 1500.78 },
                        { i: 8, id: "U6-8", start: 1508.51 },
                        { i: 9, id: "U6-9", start: 1516.62 },
                        { i: 10, id: "U6-10", start: 1524.78 },
                        { i: 11, id: "U6-11", start: 1533.33 },
                        { i: 12, id: "U6-12", start: 1541.05 },
                        { i: 13, id: "U6-13", start: 1549.14 },
                        { i: 14, id: "U6-14", start: 1557.88 },
                        { i: 15, id: "U6-15", start: 1566.51 },
                        { i: 16, id: "U6-16", start: 1574.72 },
                        { i: 17, id: "U6-17", start: 1582.3 },
                        { i: 18, id: "U6-18", start: 1591.2 },
                        { i: 19, id: "U6-19", start: 1599.89 },
                        { i: 20, id: "U6-20", start: 1607.92 },
                    ] },
                ],
            },
            {
                unit: "U7",
                start: 1617.15,
                duration: 233.27,
                parts: [
                    { kind: 'talk', dialogue: "D5", start: 1617.15, duration: 13.33, lines: [
                        { i: 0, who: "B", start: 1617.15 },
                        { i: 1, who: "A", start: 1619.29 },
                        { i: 2, who: "B", start: 1621.78 },
                        { i: 3, who: "A", start: 1623.05 },
                        { i: 4, who: "B", start: 1624.49 },
                        { i: 5, who: "A", start: 1625.94 },
                        { i: 6, who: "B", start: 1627.64 },
                    ] },
                    { kind: 'talk', dialogue: "D6", start: 1633.48, duration: 19.41, lines: [
                        { i: 0, who: "A", start: 1633.48 },
                        { i: 1, who: "B", start: 1636.34 },
                        { i: 2, who: "A", start: 1640.99 },
                        { i: 3, who: "B", start: 1642.77 },
                        { i: 4, who: "A", start: 1645.37 },
                        { i: 5, who: "B", start: 1647.25 },
                        { i: 6, who: "A", start: 1649.4 },
                        { i: 7, who: "B", start: 1651.34 },
                    ] },
                    { kind: 'talk', dialogue: "D21", start: 1655.89, duration: 22.47, lines: [
                        { i: 0, who: "B", start: 1655.89 },
                        { i: 1, who: "A", start: 1658.78 },
                        { i: 2, who: "B", start: 1662.34 },
                        { i: 3, who: "A", start: 1663.98 },
                        { i: 4, who: "B", start: 1666.45 },
                        { i: 5, who: "A", start: 1668.77 },
                        { i: 6, who: "B", start: 1670.83 },
                        { i: 7, who: "A", start: 1672.68 },
                    ] },
                    { kind: 'talk', dialogue: "D39", start: 1681.36, duration: 14.96, lines: [
                        { i: 0, who: "A", start: 1681.36 },
                        { i: 1, who: "B", start: 1684.98 },
                        { i: 2, who: "A", start: 1686.17 },
                        { i: 3, who: "B", start: 1688.79 },
                        { i: 4, who: "A", start: 1690.22 },
                        { i: 5, who: "B", start: 1693.15 },
                    ] },
                    { kind: 'drill', start: 1699.32, duration: 151.1, entries: [
                        { i: 1, id: "U7-1", start: 1699.32 },
                        { i: 2, id: "U7-2", start: 1707.96 },
                        { i: 3, id: "U7-3", start: 1716.31 },
                        { i: 4, id: "U7-4", start: 1725.17 },
                        { i: 5, id: "U7-5", start: 1735.76 },
                        { i: 6, id: "U7-6", start: 1743.9 },
                        { i: 7, id: "U7-7", start: 1752.8 },
                        { i: 8, id: "U7-8", start: 1760.95 },
                        { i: 9, id: "U7-9", start: 1769.23 },
                        { i: 10, id: "U7-10", start: 1777.21 },
                        { i: 11, id: "U7-11", start: 1786.84 },
                        { i: 12, id: "U7-12", start: 1795.94 },
                        { i: 13, id: "U7-13", start: 1804.08 },
                        { i: 14, id: "U7-14", start: 1811.85 },
                        { i: 15, id: "U7-15", start: 1820.17 },
                        { i: 16, id: "U7-16", start: 1828.08 },
                        { i: 17, id: "U7-17", start: 1836.43 },
                        { i: 18, id: "U7-18", start: 1844.51 },
                    ] },
                ],
            },
            {
                unit: "U8",
                start: 1853.42,
                duration: 385.46,
                parts: [
                    { kind: 'talk', dialogue: "D12", start: 1853.42, duration: 16.7, lines: [
                        { i: 0, who: "A", start: 1853.42 },
                        { i: 1, who: "B", start: 1856.11 },
                        { i: 2, who: "A", start: 1858.92 },
                        { i: 3, who: "B", start: 1860.48 },
                        { i: 4, who: "A", start: 1862.8 },
                        { i: 5, who: "B", start: 1864.56 },
                        { i: 6, who: "A", start: 1866.05 },
                        { i: 7, who: "B", start: 1868.34 },
                    ] },
                    { kind: 'talk', dialogue: "D4", start: 1873.11, duration: 19.62, lines: [
                        { i: 0, who: "A", start: 1873.11 },
                        { i: 1, who: "B", start: 1876.11 },
                        { i: 2, who: "A", start: 1882.88 },
                        { i: 3, who: "B", start: 1884.14 },
                        { i: 4, who: "A", start: 1886.51 },
                        { i: 5, who: "B", start: 1888.69 },
                        { i: 6, who: "A", start: 1891.01 },
                    ] },
                    { kind: 'talk', dialogue: "D7", start: 1895.73, duration: 21.14, lines: [
                        { i: 0, who: "A", start: 1895.73 },
                        { i: 1, who: "B", start: 1898.08 },
                        { i: 2, who: "A", start: 1901.31 },
                        { i: 3, who: "B", start: 1904.51 },
                        { i: 4, who: "A", start: 1906.82 },
                        { i: 5, who: "B", start: 1909.15 },
                        { i: 6, who: "A", start: 1912.4 },
                        { i: 7, who: "B", start: 1914.73 },
                    ] },
                    { kind: 'talk', dialogue: "D8", start: 1919.88, duration: 13.78, lines: [
                        { i: 0, who: "B", start: 1919.88 },
                        { i: 1, who: "A", start: 1921.98 },
                        { i: 2, who: "B", start: 1923.11 },
                        { i: 3, who: "A", start: 1925.15 },
                        { i: 4, who: "B", start: 1927.69 },
                        { i: 5, who: "A", start: 1929.12 },
                        { i: 6, who: "B", start: 1931.22 },
                    ] },
                    { kind: 'talk', dialogue: "D26", start: 1936.66, duration: 15.82, lines: [
                        { i: 0, who: "A", start: 1936.66 },
                        { i: 1, who: "B", start: 1939.64 },
                        { i: 2, who: "A", start: 1941.81 },
                        { i: 3, who: "B", start: 1944.38 },
                        { i: 4, who: "A", start: 1946.3 },
                        { i: 5, who: "B", start: 1947.78 },
                        { i: 6, who: "A", start: 1950.21 },
                    ] },
                    { kind: 'talk', dialogue: "D30", start: 1955.48, duration: 15.17, lines: [
                        { i: 0, who: "A", start: 1955.48 },
                        { i: 1, who: "B", start: 1959.34 },
                        { i: 2, who: "A", start: 1960.44 },
                        { i: 3, who: "B", start: 1962.93 },
                        { i: 4, who: "A", start: 1965.21 },
                        { i: 5, who: "B", start: 1966.31 },
                        { i: 6, who: "A", start: 1969.66 },
                    ] },
                    { kind: 'talk', dialogue: "D33", start: 1973.66, duration: 13.97, lines: [
                        { i: 0, who: "A", start: 1973.66 },
                        { i: 1, who: "B", start: 1975.62 },
                        { i: 2, who: "A", start: 1976.81 },
                        { i: 3, who: "B", start: 1979.35 },
                        { i: 4, who: "A", start: 1981.45 },
                        { i: 5, who: "B", start: 1982.95 },
                        { i: 6, who: "A", start: 1984.66 },
                    ] },
                    { kind: 'drill', start: 1990.62, duration: 248.25, entries: [
                        { i: 1, id: "U8-1", start: 1990.62 },
                        { i: 2, id: "U8-2", start: 2002.5 },
                        { i: 3, id: "U8-3", start: 2011.28 },
                        { i: 4, id: "U8-4", start: 2020.16 },
                        { i: 5, id: "U8-5", start: 2027.85 },
                        { i: 6, id: "U8-6", start: 2036.54 },
                        { i: 7, id: "U8-8", start: 2045.44 },
                        { i: 8, id: "U8-9", start: 2054.39 },
                        { i: 9, id: "U8-10", start: 2063.41 },
                        { i: 10, id: "U8-11", start: 2071.97 },
                        { i: 11, id: "U8-12", start: 2079.82 },
                        { i: 12, id: "U8-13", start: 2088.95 },
                        { i: 13, id: "U8-14", start: 2098.19 },
                        { i: 14, id: "U8-15", start: 2106.86 },
                        { i: 15, id: "U8-16", start: 2115.13 },
                        { i: 16, id: "U8-17", start: 2122.84 },
                        { i: 17, id: "U8-18", start: 2131.78 },
                        { i: 18, id: "U8-19", start: 2140.67 },
                        { i: 19, id: "U8-20", start: 2149.25 },
                        { i: 20, id: "U8-21", start: 2157.13 },
                        { i: 21, id: "U8-22", start: 2166.37 },
                        { i: 22, id: "U8-23", start: 2175.56 },
                        { i: 23, id: "U8-24", start: 2185.6 },
                        { i: 24, id: "U8-25", start: 2194.56 },
                        { i: 25, id: "U8-26", start: 2203.13 },
                        { i: 26, id: "U8-27", start: 2213.04 },
                        { i: 27, id: "U8-28", start: 2222.64 },
                        { i: 28, id: "U8-29", start: 2231.68 },
                    ] },
                ],
            },
            {
                unit: "U9",
                start: 2241.88,
                duration: 327.73,
                parts: [
                    { kind: 'talk', dialogue: "D44", start: 2241.88, duration: 32.07, lines: [
                        { i: 0, who: "B", start: 2241.88 },
                        { i: 1, who: "A", start: 2245.15 },
                        { i: 2, who: "B", start: 2248.1 },
                        { i: 3, who: "A", start: 2250.53 },
                        { i: 4, who: "B", start: 2254.96 },
                        { i: 5, who: "A", start: 2257.19 },
                        { i: 6, who: "B", start: 2261.42 },
                        { i: 7, who: "A", start: 2264.69 },
                        { i: 8, who: "B", start: 2266.76 },
                        { i: 9, who: "A", start: 2270.31 },
                    ] },
                    { kind: 'talk', dialogue: "D9", start: 2276.95, duration: 21.79, lines: [
                        { i: 0, who: "A", start: 2276.95 },
                        { i: 1, who: "B", start: 2280.56 },
                        { i: 2, who: "A", start: 2284.1 },
                        { i: 3, who: "B", start: 2286.84 },
                        { i: 4, who: "A", start: 2288.98 },
                        { i: 5, who: "B", start: 2290.48 },
                        { i: 6, who: "A", start: 2294.86 },
                        { i: 7, who: "B", start: 2296.95 },
                    ] },
                    { kind: 'talk', dialogue: "D10", start: 2301.74, duration: 21.09, lines: [
                        { i: 0, who: "A", start: 2301.74 },
                        { i: 1, who: "B", start: 2304.52 },
                        { i: 2, who: "A", start: 2306.25 },
                        { i: 3, who: "B", start: 2308.16 },
                        { i: 4, who: "A", start: 2310.9 },
                        { i: 5, who: "B", start: 2313.91 },
                        { i: 6, who: "A", start: 2317.69 },
                        { i: 7, who: "B", start: 2319.28 },
                    ] },
                    { kind: 'talk', dialogue: "D15", start: 2325.83, duration: 17.59, lines: [
                        { i: 0, who: "A", start: 2325.83 },
                        { i: 1, who: "B", start: 2328.39 },
                        { i: 2, who: "A", start: 2331.35 },
                        { i: 3, who: "B", start: 2334.3 },
                        { i: 4, who: "A", start: 2336.83 },
                        { i: 5, who: "B", start: 2338.24 },
                        { i: 6, who: "A", start: 2340.83 },
                    ] },
                    { kind: 'talk', dialogue: "D22", start: 2346.42, duration: 21.7, lines: [
                        { i: 0, who: "A", start: 2346.42 },
                        { i: 1, who: "B", start: 2349.58 },
                        { i: 2, who: "A", start: 2351.12 },
                        { i: 3, who: "B", start: 2354.78 },
                        { i: 4, who: "A", start: 2356.25 },
                        { i: 5, who: "B", start: 2358.57 },
                        { i: 6, who: "A", start: 2362.32 },
                    ] },
                    { kind: 'talk', dialogue: "D24", start: 2371.12, duration: 14.33, lines: [
                        { i: 0, who: "A", start: 2371.12 },
                        { i: 1, who: "B", start: 2373.61 },
                        { i: 2, who: "A", start: 2375.62 },
                        { i: 3, who: "B", start: 2378.62 },
                        { i: 4, who: "A", start: 2381.01 },
                        { i: 5, who: "B", start: 2384.0 },
                    ] },
                    { kind: 'drill', start: 2388.44, duration: 181.17, entries: [
                        { i: 1, id: "U9-1", start: 2388.44 },
                        { i: 2, id: "U9-2", start: 2398.29 },
                        { i: 3, id: "U9-3", start: 2406.02 },
                        { i: 4, id: "U9-4", start: 2415.53 },
                        { i: 5, id: "U9-5", start: 2424.59 },
                        { i: 6, id: "U9-6", start: 2432.71 },
                        { i: 7, id: "U9-7", start: 2441.53 },
                        { i: 8, id: "U9-8", start: 2450.34 },
                        { i: 9, id: "U9-11", start: 2459.58 },
                        { i: 10, id: "U9-12", start: 2468.9 },
                        { i: 11, id: "U9-13", start: 2477.06 },
                        { i: 12, id: "U9-14", start: 2486.1 },
                        { i: 13, id: "U9-15", start: 2494.42 },
                        { i: 14, id: "U9-16", start: 2502.61 },
                        { i: 15, id: "U9-17", start: 2511.73 },
                        { i: 16, id: "U9-18", start: 2520.26 },
                        { i: 17, id: "U9-19", start: 2528.46 },
                        { i: 18, id: "U9-20", start: 2536.67 },
                        { i: 19, id: "U9-21", start: 2544.5 },
                        { i: 20, id: "U9-22", start: 2553.75 },
                        { i: 21, id: "U9-23", start: 2562.69 },
                    ] },
                ],
            },
        ],
    },
    A2: {
    "duration": 4792.48,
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
            "duration": 619.33,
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
                    "duration": 390.45,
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
                            "start": 3916.51
                        },
                        {
                            "i": 21,
                            "id": "A2U7-21",
                            "start": 3924.98
                        },
                        {
                            "i": 22,
                            "id": "A2U7-22",
                            "start": 3936.56
                        },
                        {
                            "i": 23,
                            "id": "A2U7-23",
                            "start": 3945.45
                        },
                        {
                            "i": 24,
                            "id": "A2U7-24",
                            "start": 3954.56
                        },
                        {
                            "i": 25,
                            "id": "A2U7-25",
                            "start": 3962.06
                        },
                        {
                            "i": 26,
                            "id": "A2U7-26",
                            "start": 3971.31
                        },
                        {
                            "i": 27,
                            "id": "A2U7-27",
                            "start": 3979.95
                        },
                        {
                            "i": 28,
                            "id": "A2U7-28",
                            "start": 3989.33
                        },
                        {
                            "i": 29,
                            "id": "A2U7-29",
                            "start": 3998.06
                        },
                        {
                            "i": 30,
                            "id": "A2U7-30",
                            "start": 4006.63
                        },
                        {
                            "i": 31,
                            "id": "A2U7-31",
                            "start": 4015.86
                        },
                        {
                            "i": 32,
                            "id": "A2U7-32",
                            "start": 4025.65
                        },
                        {
                            "i": 33,
                            "id": "A2U7-33",
                            "start": 4034.6
                        },
                        {
                            "i": 34,
                            "id": "A2U7-34",
                            "start": 4044.17
                        },
                        {
                            "i": 35,
                            "id": "A2U7-35",
                            "start": 4053.87
                        },
                        {
                            "i": 36,
                            "id": "A2U7-36",
                            "start": 4063.12
                        },
                        {
                            "i": 37,
                            "id": "A2U7-37",
                            "start": 4072.47
                        },
                        {
                            "i": 38,
                            "id": "A2U7-38",
                            "start": 4081.36
                        },
                        {
                            "i": 39,
                            "id": "A2U7-39",
                            "start": 4090.98
                        },
                        {
                            "i": 40,
                            "id": "A2U7-40",
                            "start": 4098.43
                        },
                        {
                            "i": 41,
                            "id": "A2U7-41",
                            "start": 4106.79
                        },
                        {
                            "i": 42,
                            "id": "A2U7-42",
                            "start": 4115.37
                        },
                        {
                            "i": 43,
                            "id": "A2U7-43",
                            "start": 4123.97
                        },
                        {
                            "i": 44,
                            "id": "A2U7-44",
                            "start": 4131.67
                        }
                    ]
                }
            ]
        },
        {
            "unit": "A2U8",
            "start": 4140.7,
            "duration": 651.78,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D66",
                    "start": 4140.7,
                    "duration": 51.88,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4140.7
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4145.39
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4148.28
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4155.8
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4160.29
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4164.69
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4170.08
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4173.02
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4176.82
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4181.47
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4186.33
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4189.27
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D67",
                    "start": 4195.58,
                    "duration": 104.13,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4195.58
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4199.84
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4202.03
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4207.73
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4213.02
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4218.66
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4223.38
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4229.85
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4233.86
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4238.73
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4240.48
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4246.15
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 4250.4
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 4256.14
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 4261.29
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 4265.53
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 4269.95
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 4275.55
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 4286.12
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 4293.84
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D68",
                    "start": 4302.71,
                    "duration": 65.56,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4302.71
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4307.51
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4313.74
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4316.72
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4323.08
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4325.38
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4329.12
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4332.8
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4336.61
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4339.36
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4343.49
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4346.37
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 4355.06
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 4361.59
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 4371.27,
                    "duration": 421.2,
                    "entries": [
                        {
                            "i": 1,
                            "id": "A2U8-1",
                            "start": 4371.27
                        },
                        {
                            "i": 2,
                            "id": "A2U8-2",
                            "start": 4382.2
                        },
                        {
                            "i": 3,
                            "id": "A2U8-3",
                            "start": 4391.32
                        },
                        {
                            "i": 4,
                            "id": "A2U8-4",
                            "start": 4402.41
                        },
                        {
                            "i": 5,
                            "id": "A2U8-5",
                            "start": 4412.87
                        },
                        {
                            "i": 6,
                            "id": "A2U8-6",
                            "start": 4424.74
                        },
                        {
                            "i": 7,
                            "id": "A2U8-7",
                            "start": 4435.03
                        },
                        {
                            "i": 8,
                            "id": "A2U8-8",
                            "start": 4444.88
                        },
                        {
                            "i": 9,
                            "id": "A2U8-9",
                            "start": 4453.81
                        },
                        {
                            "i": 10,
                            "id": "A2U8-10",
                            "start": 4463.61
                        },
                        {
                            "i": 11,
                            "id": "A2U8-11",
                            "start": 4473.32
                        },
                        {
                            "i": 12,
                            "id": "A2U8-12",
                            "start": 4482.51
                        },
                        {
                            "i": 13,
                            "id": "A2U8-13",
                            "start": 4491.25
                        },
                        {
                            "i": 14,
                            "id": "A2U8-14",
                            "start": 4502.09
                        },
                        {
                            "i": 15,
                            "id": "A2U8-15",
                            "start": 4513.02
                        },
                        {
                            "i": 16,
                            "id": "A2U8-16",
                            "start": 4521.74
                        },
                        {
                            "i": 17,
                            "id": "A2U8-17",
                            "start": 4531.68
                        },
                        {
                            "i": 18,
                            "id": "A2U8-18",
                            "start": 4541.09
                        },
                        {
                            "i": 19,
                            "id": "A2U8-19",
                            "start": 4550.37
                        },
                        {
                            "i": 20,
                            "id": "A2U8-20",
                            "start": 4559.28
                        },
                        {
                            "i": 21,
                            "id": "A2U8-21",
                            "start": 4568.98
                        },
                        {
                            "i": 22,
                            "id": "A2U8-22",
                            "start": 4578.17
                        },
                        {
                            "i": 23,
                            "id": "A2U8-23",
                            "start": 4587.68
                        },
                        {
                            "i": 24,
                            "id": "A2U8-24",
                            "start": 4597.04
                        },
                        {
                            "i": 25,
                            "id": "A2U8-25",
                            "start": 4606.75
                        },
                        {
                            "i": 26,
                            "id": "A2U8-26",
                            "start": 4616.83
                        },
                        {
                            "i": 27,
                            "id": "A2U8-27",
                            "start": 4626.64
                        },
                        {
                            "i": 28,
                            "id": "A2U8-28",
                            "start": 4636.52
                        },
                        {
                            "i": 29,
                            "id": "A2U8-29",
                            "start": 4646.37
                        },
                        {
                            "i": 30,
                            "id": "A2U8-30",
                            "start": 4655.19
                        },
                        {
                            "i": 31,
                            "id": "A2U8-31",
                            "start": 4665.09
                        },
                        {
                            "i": 32,
                            "id": "A2U8-32",
                            "start": 4675.55
                        },
                        {
                            "i": 33,
                            "id": "A2U8-33",
                            "start": 4683.83
                        },
                        {
                            "i": 34,
                            "id": "A2U8-34",
                            "start": 4693.16
                        },
                        {
                            "i": 35,
                            "id": "A2U8-35",
                            "start": 4702.82
                        },
                        {
                            "i": 36,
                            "id": "A2U8-36",
                            "start": 4712.17
                        },
                        {
                            "i": 37,
                            "id": "A2U8-37",
                            "start": 4721.18
                        },
                        {
                            "i": 38,
                            "id": "A2U8-38",
                            "start": 4730.37
                        },
                        {
                            "i": 39,
                            "id": "A2U8-39",
                            "start": 4739.57
                        },
                        {
                            "i": 40,
                            "id": "A2U8-40",
                            "start": 4748.83
                        },
                        {
                            "i": 41,
                            "id": "A2U8-41",
                            "start": 4758.75
                        },
                        {
                            "i": 42,
                            "id": "A2U8-42",
                            "start": 4768.14
                        },
                        {
                            "i": 43,
                            "id": "A2U8-43",
                            "start": 4776.99
                        },
                        {
                            "i": 44,
                            "id": "A2U8-44",
                            "start": 4785.96
                        }
                    ]
                }
            ]
        }
    ]
},
    B1: {
        duration: 7255.16,
        gap: 3.0,
        units: [
            {
                unit: "B1U1",
                start: 0.0,
                duration: 725.94,
                parts: [
                    { kind: 'talk', dialogue: "D69", start: 0.0, duration: 103.46, lines: [
                        { i: 0, who: "A", start: 0.0 },
                        { i: 1, who: "B", start: 1.87 },
                        { i: 2, who: "A", start: 6.22 },
                        { i: 3, who: "B", start: 10.69 },
                        { i: 4, who: "A", start: 15.16 },
                        { i: 5, who: "B", start: 20.79 },
                        { i: 6, who: "A", start: 24.22 },
                        { i: 7, who: "B", start: 27.57 },
                        { i: 8, who: "A", start: 32.28 },
                        { i: 9, who: "B", start: 34.47 },
                        { i: 10, who: "A", start: 38.98 },
                        { i: 11, who: "B", start: 43.33 },
                        { i: 12, who: "A", start: 46.36 },
                        { i: 13, who: "B", start: 50.51 },
                        { i: 14, who: "A", start: 53.74 },
                        { i: 15, who: "B", start: 58.41 },
                        { i: 16, who: "A", start: 62.28 },
                        { i: 17, who: "B", start: 66.63 },
                        { i: 18, who: "A", start: 72.86 },
                        { i: 19, who: "B", start: 77.05 },
                        { i: 20, who: "A", start: 81.6 },
                        { i: 21, who: "B", start: 87.03 },
                        { i: 22, who: "A", start: 92.46 },
                        { i: 23, who: "B", start: 97.22 },
                    ] },
                    { kind: 'talk', dialogue: "D70", start: 106.46, duration: 112.61, lines: [
                        { i: 0, who: "A", start: 106.46 },
                        { i: 1, who: "B", start: 108.45 },
                        { i: 2, who: "A", start: 113.8 },
                        { i: 3, who: "B", start: 116.19 },
                        { i: 4, who: "A", start: 120.86 },
                        { i: 5, who: "B", start: 124.53 },
                        { i: 6, who: "A", start: 129.28 },
                        { i: 7, who: "B", start: 132.35 },
                        { i: 8, who: "A", start: 136.66 },
                        { i: 9, who: "B", start: 138.97 },
                        { i: 10, who: "A", start: 143.24 },
                        { i: 11, who: "B", start: 146.11 },
                        { i: 12, who: "A", start: 148.86 },
                        { i: 13, who: "B", start: 151.29 },
                        { i: 14, who: "A", start: 155.84 },
                        { i: 15, who: "B", start: 158.15 },
                        { i: 16, who: "A", start: 162.86 },
                        { i: 17, who: "B", start: 165.29 },
                        { i: 18, who: "A", start: 169.68 },
                        { i: 19, who: "B", start: 171.47 },
                        { i: 20, who: "A", start: 176.78 },
                        { i: 21, who: "B", start: 179.61 },
                        { i: 22, who: "A", start: 184.56 },
                        { i: 23, who: "B", start: 187.91 },
                        { i: 24, who: "A", start: 192.58 },
                        { i: 25, who: "B", start: 195.45 },
                        { i: 26, who: "A", start: 198.88 },
                        { i: 27, who: "B", start: 201.19 },
                        { i: 28, who: "A", start: 205.46 },
                        { i: 29, who: "B", start: 208.65 },
                        { i: 30, who: "A", start: 213.08 },
                        { i: 31, who: "B", start: 215.59 },
                    ] },
                    { kind: 'talk', dialogue: "D71", start: 222.07, duration: 78.39, lines: [
                        { i: 0, who: "A", start: 222.07 },
                        { i: 1, who: "B", start: 224.18 },
                        { i: 2, who: "A", start: 228.33 },
                        { i: 3, who: "B", start: 230.68 },
                        { i: 4, who: "A", start: 235.87 },
                        { i: 5, who: "B", start: 238.82 },
                        { i: 6, who: "A", start: 243.29 },
                        { i: 7, who: "B", start: 245.4 },
                        { i: 8, who: "A", start: 249.75 },
                        { i: 9, who: "B", start: 252.7 },
                        { i: 10, who: "A", start: 256.49 },
                        { i: 11, who: "B", start: 259.68 },
                        { i: 12, who: "A", start: 264.35 },
                        { i: 13, who: "B", start: 266.34 },
                        { i: 14, who: "A", start: 269.89 },
                        { i: 15, who: "B", start: 273.6 },
                        { i: 16, who: "A", start: 276.75 },
                        { i: 17, who: "B", start: 279.7 },
                        { i: 18, who: "A", start: 284.01 },
                        { i: 19, who: "B", start: 287.44 },
                        { i: 20, who: "A", start: 293.07 },
                        { i: 21, who: "B", start: 295.34 },
                    ] },
                    { kind: 'drill', start: 303.46, duration: 422.48, entries: [
                        { i: 1, id: "B1U1-1", start: 303.46 },
                        { i: 2, id: "B1U1-2", start: 315.53 },
                        { i: 3, id: "B1U1-3", start: 328.42 },
                        { i: 4, id: "B1U1-4", start: 341.51 },
                        { i: 5, id: "B1U1-5", start: 353.44 },
                        { i: 6, id: "B1U1-6", start: 365.34 },
                        { i: 7, id: "B1U1-7", start: 375.8 },
                        { i: 8, id: "B1U1-8", start: 387.56 },
                        { i: 9, id: "B1U1-9", start: 399.14 },
                        { i: 10, id: "B1U1-10", start: 410.31 },
                        { i: 11, id: "B1U1-11", start: 422.71 },
                        { i: 12, id: "B1U1-12", start: 435.63 },
                        { i: 13, id: "B1U1-13", start: 446.52 },
                        { i: 14, id: "B1U1-14", start: 458.92 },
                        { i: 15, id: "B1U1-15", start: 470.89 },
                        { i: 16, id: "B1U1-16", start: 484.6 },
                        { i: 17, id: "B1U1-17", start: 495.72 },
                        { i: 18, id: "B1U1-18", start: 507.24 },
                        { i: 19, id: "B1U1-19", start: 517.26 },
                        { i: 20, id: "B1U1-20", start: 529.03 },
                        { i: 21, id: "B1U1-21", start: 540.18 },
                        { i: 22, id: "B1U1-22", start: 552.68 },
                        { i: 23, id: "B1U1-23", start: 563.31 },
                        { i: 24, id: "B1U1-24", start: 574.99 },
                        { i: 25, id: "B1U1-25", start: 587.3 },
                        { i: 26, id: "B1U1-26", start: 597.94 },
                        { i: 27, id: "B1U1-27", start: 611.05 },
                        { i: 28, id: "B1U1-28", start: 623.73 },
                        { i: 29, id: "B1U1-29", start: 636.11 },
                        { i: 30, id: "B1U1-30", start: 647.33 },
                        { i: 31, id: "B1U1-31", start: 658.66 },
                        { i: 32, id: "B1U1-32", start: 670.44 },
                        { i: 33, id: "B1U1-33", start: 682.68 },
                        { i: 34, id: "B1U1-34", start: 694.64 },
                        { i: 35, id: "B1U1-35", start: 706.37 },
                        { i: 36, id: "B1U1-36", start: 717.38 },
                    ] },
                ],
            },
            {
                unit: "B1U2",
                start: 728.94,
                duration: 614.98,
                parts: [
                    { kind: 'talk', dialogue: "D72", start: 728.94, duration: 74.35, lines: [
                        { i: 0, who: "A", start: 728.94 },
                        { i: 1, who: "B", start: 731.41 },
                        { i: 2, who: "A", start: 735.12 },
                        { i: 3, who: "B", start: 738.59 },
                        { i: 4, who: "A", start: 742.3 },
                        { i: 5, who: "B", start: 745.45 },
                        { i: 6, who: "A", start: 749.2 },
                        { i: 7, who: "B", start: 751.87 },
                        { i: 8, who: "A", start: 755.42 },
                        { i: 9, who: "B", start: 758.77 },
                        { i: 10, who: "A", start: 762.92 },
                        { i: 11, who: "B", start: 765.83 },
                        { i: 12, who: "A", start: 769.18 },
                        { i: 13, who: "B", start: 771.93 },
                        { i: 14, who: "A", start: 775.56 },
                        { i: 15, who: "B", start: 779.87 },
                        { i: 16, who: "A", start: 784.54 },
                        { i: 17, who: "B", start: 788.41 },
                        { i: 18, who: "A", start: 791.48 },
                        { i: 19, who: "B", start: 793.79 },
                        { i: 20, who: "A", start: 796.66 },
                        { i: 21, who: "B", start: 800.49 },
                    ] },
                    { kind: 'talk', dialogue: "D73", start: 806.29, duration: 88.23, lines: [
                        { i: 0, who: "A", start: 806.29 },
                        { i: 1, who: "B", start: 808.68 },
                        { i: 2, who: "A", start: 811.07 },
                        { i: 3, who: "B", start: 813.26 },
                        { i: 4, who: "A", start: 815.45 },
                        { i: 5, who: "B", start: 817.76 },
                        { i: 6, who: "A", start: 823.23 },
                        { i: 7, who: "B", start: 825.74 },
                        { i: 8, who: "A", start: 829.33 },
                        { i: 9, who: "B", start: 831.6 },
                        { i: 10, who: "A", start: 834.63 },
                        { i: 11, who: "B", start: 836.82 },
                        { i: 12, who: "A", start: 841.97 },
                        { i: 13, who: "B", start: 844.0 },
                        { i: 14, who: "A", start: 847.91 },
                        { i: 15, who: "B", start: 850.1 },
                        { i: 16, who: "A", start: 853.61 },
                        { i: 17, who: "B", start: 855.24 },
                        { i: 18, who: "A", start: 858.19 },
                        { i: 19, who: "B", start: 860.3 },
                        { i: 20, who: "A", start: 863.49 },
                        { i: 21, who: "B", start: 865.76 },
                        { i: 22, who: "A", start: 868.31 },
                        { i: 23, who: "B", start: 870.94 },
                        { i: 24, who: "A", start: 873.93 },
                        { i: 25, who: "B", start: 876.4 },
                        { i: 26, who: "A", start: 881.31 },
                        { i: 27, who: "B", start: 883.7 },
                        { i: 28, who: "A", start: 888.73 },
                        { i: 29, who: "B", start: 890.96 },
                    ] },
                    { kind: 'talk', dialogue: "D74", start: 897.52, duration: 64.29, lines: [
                        { i: 0, who: "A", start: 897.52 },
                        { i: 1, who: "B", start: 900.27 },
                        { i: 2, who: "A", start: 903.06 },
                        { i: 3, who: "B", start: 904.97 },
                        { i: 4, who: "A", start: 909.36 },
                        { i: 5, who: "B", start: 911.95 },
                        { i: 6, who: "A", start: 914.78 },
                        { i: 7, who: "B", start: 916.77 },
                        { i: 8, who: "A", start: 922.92 },
                        { i: 9, who: "B", start: 927.19 },
                        { i: 10, who: "A", start: 931.26 },
                        { i: 11, who: "B", start: 933.93 },
                        { i: 12, who: "A", start: 936.84 },
                        { i: 13, who: "B", start: 939.19 },
                        { i: 14, who: "A", start: 942.46 },
                        { i: 15, who: "B", start: 946.33 },
                        { i: 16, who: "A", start: 950.88 },
                        { i: 17, who: "B", start: 953.35 },
                        { i: 18, who: "A", start: 956.3 },
                        { i: 19, who: "B", start: 958.57 },
                    ] },
                    { kind: 'drill', start: 964.81, duration: 379.11, entries: [
                        { i: 1, id: "B1U2-1", start: 964.81 },
                        { i: 2, id: "B1U2-2", start: 976.42 },
                        { i: 3, id: "B1U2-3", start: 987.15 },
                        { i: 4, id: "B1U2-4", start: 997.31 },
                        { i: 5, id: "B1U2-5", start: 1006.95 },
                        { i: 6, id: "B1U2-6", start: 1016.77 },
                        { i: 7, id: "B1U2-7", start: 1026.8 },
                        { i: 8, id: "B1U2-8", start: 1038.2 },
                        { i: 9, id: "B1U2-9", start: 1049.2 },
                        { i: 10, id: "B1U2-10", start: 1059.55 },
                        { i: 11, id: "B1U2-11", start: 1069.3 },
                        { i: 12, id: "B1U2-12", start: 1079.73 },
                        { i: 13, id: "B1U2-13", start: 1089.31 },
                        { i: 14, id: "B1U2-14", start: 1101.45 },
                        { i: 15, id: "B1U2-15", start: 1113.66 },
                        { i: 16, id: "B1U2-16", start: 1124.35 },
                        { i: 17, id: "B1U2-17", start: 1135.28 },
                        { i: 18, id: "B1U2-18", start: 1145.1 },
                        { i: 19, id: "B1U2-19", start: 1156.29 },
                        { i: 20, id: "B1U2-20", start: 1168.05 },
                        { i: 21, id: "B1U2-21", start: 1177.82 },
                        { i: 22, id: "B1U2-22", start: 1188.88 },
                        { i: 23, id: "B1U2-23", start: 1198.97 },
                        { i: 24, id: "B1U2-24", start: 1209.53 },
                        { i: 25, id: "B1U2-25", start: 1221.66 },
                        { i: 26, id: "B1U2-26", start: 1232.68 },
                        { i: 27, id: "B1U2-27", start: 1243.52 },
                        { i: 28, id: "B1U2-28", start: 1253.88 },
                        { i: 29, id: "B1U2-29", start: 1264.55 },
                        { i: 30, id: "B1U2-30", start: 1274.21 },
                        { i: 31, id: "B1U2-31", start: 1284.15 },
                        { i: 32, id: "B1U2-32", start: 1295.52 },
                        { i: 33, id: "B1U2-33", start: 1305.69 },
                        { i: 34, id: "B1U2-34", start: 1315.42 },
                        { i: 35, id: "B1U2-35", start: 1325.55 },
                        { i: 36, id: "B1U2-36", start: 1335.75 },
                    ] },
                ],
            },
            {
                unit: "B1U3",
                start: 1346.92,
                duration: 648.08,
                parts: [
                    { kind: 'talk', dialogue: "D75", start: 1346.92, duration: 69.58, lines: [
                        { i: 0, who: "A", start: 1346.92 },
                        { i: 1, who: "B", start: 1350.19 },
                        { i: 2, who: "A", start: 1353.74 },
                        { i: 3, who: "B", start: 1355.93 },
                        { i: 4, who: "A", start: 1358.68 },
                        { i: 5, who: "B", start: 1361.15 },
                        { i: 6, who: "A", start: 1367.14 },
                        { i: 7, who: "B", start: 1369.53 },
                        { i: 8, who: "A", start: 1374.76 },
                        { i: 9, who: "B", start: 1376.79 },
                        { i: 10, who: "A", start: 1378.94 },
                        { i: 11, who: "B", start: 1380.69 },
                        { i: 12, who: "A", start: 1387.84 },
                        { i: 13, who: "B", start: 1391.11 },
                        { i: 14, who: "A", start: 1393.98 },
                        { i: 15, who: "B", start: 1396.57 },
                        { i: 16, who: "A", start: 1400.47 },
                        { i: 17, who: "B", start: 1402.18 },
                        { i: 18, who: "A", start: 1405.09 },
                        { i: 19, who: "B", start: 1407.28 },
                        { i: 20, who: "A", start: 1412.27 },
                        { i: 21, who: "B", start: 1414.06 },
                    ] },
                    { kind: 'talk', dialogue: "D76", start: 1419.49, duration: 107.5, lines: [
                        { i: 0, who: "A", start: 1419.49 },
                        { i: 1, who: "B", start: 1421.8 },
                        { i: 2, who: "A", start: 1426.19 },
                        { i: 3, who: "B", start: 1427.86 },
                        { i: 4, who: "A", start: 1431.45 },
                        { i: 5, who: "B", start: 1434.52 },
                        { i: 6, who: "A", start: 1438.87 },
                        { i: 7, who: "B", start: 1441.06 },
                        { i: 8, who: "A", start: 1444.97 },
                        { i: 9, who: "B", start: 1447.92 },
                        { i: 10, who: "A", start: 1452.03 },
                        { i: 11, who: "B", start: 1453.94 },
                        { i: 12, who: "A", start: 1458.65 },
                        { i: 13, who: "B", start: 1460.68 },
                        { i: 14, who: "A", start: 1464.31 },
                        { i: 15, who: "B", start: 1466.26 },
                        { i: 16, who: "A", start: 1468.73 },
                        { i: 17, who: "B", start: 1470.96 },
                        { i: 18, who: "A", start: 1477.79 },
                        { i: 19, who: "B", start: 1480.54 },
                        { i: 20, who: "A", start: 1485.61 },
                        { i: 21, who: "B", start: 1488.44 },
                        { i: 22, who: "A", start: 1492.15 },
                        { i: 23, who: "B", start: 1497.9 },
                        { i: 24, who: "A", start: 1503.77 },
                        { i: 25, who: "B", start: 1508.55 },
                        { i: 26, who: "A", start: 1513.1 },
                        { i: 27, who: "B", start: 1515.85 },
                        { i: 28, who: "A", start: 1519.44 },
                        { i: 29, who: "B", start: 1520.83 },
                    ] },
                    { kind: 'talk', dialogue: "D77", start: 1529.99, duration: 81.41, lines: [
                        { i: 0, who: "A", start: 1529.99 },
                        { i: 1, who: "B", start: 1536.1 },
                        { i: 2, who: "A", start: 1539.17 },
                        { i: 3, who: "B", start: 1544.2 },
                        { i: 4, who: "A", start: 1548.51 },
                        { i: 5, who: "B", start: 1550.5 },
                        { i: 6, who: "A", start: 1553.69 },
                        { i: 7, who: "B", start: 1556.4 },
                        { i: 8, who: "A", start: 1561.67 },
                        { i: 9, who: "B", start: 1564.06 },
                        { i: 10, who: "A", start: 1568.65 },
                        { i: 11, who: "B", start: 1574.4 },
                        { i: 12, who: "A", start: 1578.23 },
                        { i: 13, who: "B", start: 1583.02 },
                        { i: 14, who: "A", start: 1586.21 },
                        { i: 15, who: "B", start: 1591.44 },
                        { i: 16, who: "A", start: 1597.43 },
                        { i: 17, who: "B", start: 1601.58 },
                        { i: 18, who: "A", start: 1604.25 },
                        { i: 19, who: "B", start: 1607.52 },
                    ] },
                    { kind: 'drill', start: 1614.4, duration: 380.59, entries: [
                        { i: 1, id: "B1U3-1", start: 1614.4 },
                        { i: 2, id: "B1U3-2", start: 1624.22 },
                        { i: 3, id: "B1U3-3", start: 1635.51 },
                        { i: 4, id: "B1U3-4", start: 1646.05 },
                        { i: 5, id: "B1U3-5", start: 1656.8 },
                        { i: 6, id: "B1U3-6", start: 1667.72 },
                        { i: 7, id: "B1U3-7", start: 1678.02 },
                        { i: 8, id: "B1U3-8", start: 1688.17 },
                        { i: 9, id: "B1U3-9", start: 1699.33 },
                        { i: 10, id: "B1U3-10", start: 1709.63 },
                        { i: 11, id: "B1U3-11", start: 1720.67 },
                        { i: 12, id: "B1U3-12", start: 1731.44 },
                        { i: 13, id: "B1U3-13", start: 1741.64 },
                        { i: 14, id: "B1U3-14", start: 1754.39 },
                        { i: 15, id: "B1U3-15", start: 1765.47 },
                        { i: 16, id: "B1U3-16", start: 1776.54 },
                        { i: 17, id: "B1U3-17", start: 1786.9 },
                        { i: 18, id: "B1U3-18", start: 1798.75 },
                        { i: 19, id: "B1U3-19", start: 1809.44 },
                        { i: 20, id: "B1U3-20", start: 1820.5 },
                        { i: 21, id: "B1U3-21", start: 1830.27 },
                        { i: 22, id: "B1U3-22", start: 1840.38 },
                        { i: 23, id: "B1U3-23", start: 1851.57 },
                        { i: 24, id: "B1U3-24", start: 1861.94 },
                        { i: 25, id: "B1U3-25", start: 1872.83 },
                        { i: 26, id: "B1U3-26", start: 1883.59 },
                        { i: 27, id: "B1U3-27", start: 1894.22 },
                        { i: 28, id: "B1U3-28", start: 1904.85 },
                        { i: 29, id: "B1U3-29", start: 1914.13 },
                        { i: 30, id: "B1U3-30", start: 1924.05 },
                        { i: 31, id: "B1U3-31", start: 1934.46 },
                        { i: 32, id: "B1U3-32", start: 1944.57 },
                        { i: 33, id: "B1U3-33", start: 1954.5 },
                        { i: 34, id: "B1U3-34", start: 1965.63 },
                        { i: 35, id: "B1U3-35", start: 1975.78 },
                        { i: 36, id: "B1U3-36", start: 1985.98 },
                    ] },
                ],
            },
            {
                unit: "B1U4",
                start: 1997.99,
                duration: 773.26,
                parts: [
                    { kind: 'talk', dialogue: "D78", start: 1997.99, duration: 101.79, lines: [
                        { i: 0, who: "A", start: 1997.99 },
                        { i: 1, who: "B", start: 2001.46 },
                        { i: 2, who: "A", start: 2005.29 },
                        { i: 3, who: "B", start: 2007.28 },
                        { i: 4, who: "A", start: 2011.55 },
                        { i: 5, who: "B", start: 2013.1 },
                        { i: 6, who: "A", start: 2016.93 },
                        { i: 7, who: "B", start: 2019.56 },
                        { i: 8, who: "A", start: 2023.35 },
                        { i: 9, who: "B", start: 2027.02 },
                        { i: 10, who: "A", start: 2030.37 },
                        { i: 11, who: "B", start: 2035.0 },
                        { i: 12, who: "A", start: 2039.27 },
                        { i: 13, who: "B", start: 2044.26 },
                        { i: 14, who: "A", start: 2047.61 },
                        { i: 15, who: "B", start: 2054.04 },
                        { i: 16, who: "A", start: 2058.35 },
                        { i: 17, who: "B", start: 2063.94 },
                        { i: 18, who: "A", start: 2069.69 },
                        { i: 19, who: "B", start: 2075.12 },
                        { i: 20, who: "A", start: 2076.83 },
                        { i: 21, who: "B", start: 2081.18 },
                        { i: 22, who: "A", start: 2086.25 },
                        { i: 23, who: "B", start: 2090.92 },
                        { i: 24, who: "A", start: 2095.63 },
                        { i: 25, who: "B", start: 2097.62 },
                    ] },
                    { kind: 'talk', dialogue: "D79", start: 2102.78, duration: 129.31, lines: [
                        { i: 0, who: "A", start: 2102.78 },
                        { i: 1, who: "B", start: 2106.73 },
                        { i: 2, who: "A", start: 2110.16 },
                        { i: 3, who: "B", start: 2113.11 },
                        { i: 4, who: "A", start: 2118.34 },
                        { i: 5, who: "B", start: 2120.81 },
                        { i: 6, who: "A", start: 2126.16 },
                        { i: 7, who: "B", start: 2130.75 },
                        { i: 8, who: "A", start: 2136.38 },
                        { i: 9, who: "B", start: 2139.25 },
                        { i: 10, who: "A", start: 2143.2 },
                        { i: 11, who: "B", start: 2147.03 },
                        { i: 12, who: "A", start: 2153.86 },
                        { i: 13, who: "B", start: 2157.97 },
                        { i: 14, who: "A", start: 2161.68 },
                        { i: 15, who: "B", start: 2163.67 },
                        { i: 16, who: "A", start: 2167.98 },
                        { i: 17, who: "B", start: 2170.69 },
                        { i: 18, who: "A", start: 2175.32 },
                        { i: 19, who: "B", start: 2183.55 },
                        { i: 20, who: "A", start: 2186.3 },
                        { i: 21, who: "B", start: 2194.25 },
                        { i: 22, who: "A", start: 2198.32 },
                        { i: 23, who: "B", start: 2203.23 },
                        { i: 24, who: "A", start: 2209.22 },
                        { i: 25, who: "B", start: 2212.53 },
                        { i: 26, who: "A", start: 2216.68 },
                        { i: 27, who: "B", start: 2220.79 },
                        { i: 28, who: "A", start: 2224.22 },
                        { i: 29, who: "B", start: 2228.09 },
                    ] },
                    { kind: 'talk', dialogue: "D80", start: 2235.09, duration: 138.03, lines: [
                        { i: 0, who: "A", start: 2235.09 },
                        { i: 1, who: "B", start: 2238.68 },
                        { i: 2, who: "A", start: 2243.11 },
                        { i: 3, who: "B", start: 2247.14 },
                        { i: 4, who: "A", start: 2249.25 },
                        { i: 5, who: "B", start: 2251.48 },
                        { i: 6, who: "A", start: 2254.15 },
                        { i: 7, who: "B", start: 2260.22 },
                        { i: 8, who: "A", start: 2266.01 },
                        { i: 9, who: "B", start: 2268.36 },
                        { i: 10, who: "A", start: 2272.91 },
                        { i: 11, who: "B", start: 2276.78 },
                        { i: 12, who: "A", start: 2280.13 },
                        { i: 13, who: "B", start: 2288.64 },
                        { i: 14, who: "A", start: 2293.55 },
                        { i: 15, who: "B", start: 2297.1 },
                        { i: 16, who: "A", start: 2300.81 },
                        { i: 17, who: "B", start: 2305.36 },
                        { i: 18, who: "A", start: 2309.43 },
                        { i: 19, who: "B", start: 2313.22 },
                        { i: 20, who: "A", start: 2318.37 },
                        { i: 21, who: "B", start: 2322.0 },
                        { i: 22, who: "A", start: 2328.07 },
                        { i: 23, who: "B", start: 2331.88 },
                        { i: 24, who: "A", start: 2336.15 },
                        { i: 25, who: "B", start: 2339.86 },
                        { i: 26, who: "A", start: 2345.37 },
                        { i: 27, who: "B", start: 2346.6 },
                        { i: 28, who: "A", start: 2351.03 },
                        { i: 29, who: "B", start: 2355.22 },
                        { i: 30, who: "A", start: 2358.29 },
                        { i: 31, who: "B", start: 2365.12 },
                        { i: 32, who: "A", start: 2370.03 },
                    ] },
                    { kind: 'drill', start: 2376.12, duration: 395.13, entries: [
                        { i: 1, id: "B1U4-1", start: 2376.12 },
                        { i: 2, id: "B1U4-2", start: 2387.84 },
                        { i: 3, id: "B1U4-3", start: 2398.86 },
                        { i: 4, id: "B1U4-4", start: 2409.66 },
                        { i: 5, id: "B1U4-5", start: 2420.34 },
                        { i: 6, id: "B1U4-6", start: 2431.76 },
                        { i: 7, id: "B1U4-7", start: 2442.27 },
                        { i: 8, id: "B1U4-8", start: 2453.28 },
                        { i: 9, id: "B1U4-9", start: 2462.74 },
                        { i: 10, id: "B1U4-10", start: 2474.22 },
                        { i: 11, id: "B1U4-11", start: 2485.13 },
                        { i: 12, id: "B1U4-12", start: 2495.21 },
                        { i: 13, id: "B1U4-13", start: 2505.77 },
                        { i: 14, id: "B1U4-14", start: 2517.32 },
                        { i: 15, id: "B1U4-15", start: 2528.67 },
                        { i: 16, id: "B1U4-16", start: 2539.34 },
                        { i: 17, id: "B1U4-17", start: 2551.13 },
                        { i: 18, id: "B1U4-18", start: 2562.64 },
                        { i: 19, id: "B1U4-19", start: 2575.08 },
                        { i: 20, id: "B1U4-20", start: 2586.23 },
                        { i: 21, id: "B1U4-21", start: 2597.58 },
                        { i: 22, id: "B1U4-22", start: 2608.09 },
                        { i: 23, id: "B1U4-23", start: 2618.02 },
                        { i: 24, id: "B1U4-24", start: 2629.8 },
                        { i: 25, id: "B1U4-25", start: 2642.08 },
                        { i: 26, id: "B1U4-26", start: 2652.45 },
                        { i: 27, id: "B1U4-27", start: 2663.24 },
                        { i: 28, id: "B1U4-28", start: 2674.09 },
                        { i: 29, id: "B1U4-29", start: 2684.81 },
                        { i: 30, id: "B1U4-30", start: 2696.12 },
                        { i: 31, id: "B1U4-31", start: 2705.96 },
                        { i: 32, id: "B1U4-32", start: 2716.4 },
                        { i: 33, id: "B1U4-33", start: 2727.96 },
                        { i: 34, id: "B1U4-34", start: 2740.11 },
                        { i: 35, id: "B1U4-35", start: 2752.18 },
                        { i: 36, id: "B1U4-36", start: 2762.42 },
                    ] },
                ],
            },
            {
                unit: "B1U5",
                start: 2774.25,
                duration: 838.44,
                parts: [
                    { kind: 'talk', dialogue: "D81", start: 2774.25, duration: 139.23, lines: [
                        { i: 0, who: "A", start: 2774.25 },
                        { i: 1, who: "B", start: 2779.08 },
                        { i: 2, who: "A", start: 2784.99 },
                        { i: 3, who: "B", start: 2789.46 },
                        { i: 4, who: "A", start: 2792.89 },
                        { i: 5, who: "B", start: 2797.08 },
                        { i: 6, who: "A", start: 2800.99 },
                        { i: 7, who: "B", start: 2806.38 },
                        { i: 8, who: "A", start: 2811.57 },
                        { i: 9, who: "B", start: 2817.28 },
                        { i: 10, who: "A", start: 2821.27 },
                        { i: 11, who: "B", start: 2824.38 },
                        { i: 12, who: "A", start: 2829.37 },
                        { i: 13, who: "B", start: 2833.44 },
                        { i: 14, who: "A", start: 2838.31 },
                        { i: 15, who: "B", start: 2842.5 },
                        { i: 16, who: "A", start: 2846.97 },
                        { i: 17, who: "B", start: 2849.96 },
                        { i: 18, who: "A", start: 2853.15 },
                        { i: 19, who: "B", start: 2857.86 },
                        { i: 20, who: "A", start: 2862.21 },
                        { i: 21, who: "B", start: 2867.72 },
                        { i: 22, who: "A", start: 2873.07 },
                        { i: 23, who: "B", start: 2876.74 },
                        { i: 24, who: "A", start: 2886.97 },
                        { i: 25, who: "B", start: 2890.0 },
                        { i: 26, who: "A", start: 2895.11 },
                        { i: 27, who: "B", start: 2899.22 },
                        { i: 28, who: "A", start: 2904.49 },
                        { i: 29, who: "B", start: 2907.0 },
                    ] },
                    { kind: 'talk', dialogue: "D82", start: 2916.48, duration: 143.25, lines: [
                        { i: 0, who: "A", start: 2916.48 },
                        { i: 1, who: "B", start: 2919.11 },
                        { i: 2, who: "A", start: 2923.22 },
                        { i: 3, who: "B", start: 2927.13 },
                        { i: 4, who: "A", start: 2930.12 },
                        { i: 5, who: "B", start: 2935.11 },
                        { i: 6, who: "A", start: 2939.22 },
                        { i: 7, who: "B", start: 2944.41 },
                        { i: 8, who: "A", start: 2948.24 },
                        { i: 9, who: "B", start: 2950.35 },
                        { i: 10, who: "A", start: 2956.18 },
                        { i: 11, who: "B", start: 2959.17 },
                        { i: 12, who: "A", start: 2964.28 },
                        { i: 13, who: "B", start: 2966.15 },
                        { i: 14, who: "A", start: 2971.54 },
                        { i: 15, who: "B", start: 2976.97 },
                        { i: 16, who: "A", start: 2981.28 },
                        { i: 17, who: "B", start: 2986.27 },
                        { i: 18, who: "A", start: 2990.42 },
                        { i: 19, who: "B", start: 2992.97 },
                        { i: 20, who: "A", start: 2998.32 },
                        { i: 21, who: "B", start: 3003.11 },
                        { i: 22, who: "A", start: 3007.82 },
                        { i: 23, who: "B", start: 3010.69 },
                        { i: 24, who: "A", start: 3016.4 },
                        { i: 25, who: "B", start: 3019.11 },
                        { i: 26, who: "A", start: 3023.02 },
                        { i: 27, who: "B", start: 3025.81 },
                        { i: 28, who: "A", start: 3029.56 },
                        { i: 29, who: "B", start: 3032.71 },
                        { i: 30, who: "A", start: 3036.58 },
                        { i: 31, who: "B", start: 3040.05 },
                        { i: 32, who: "A", start: 3043.8 },
                        { i: 33, who: "B", start: 3047.07 },
                        { i: 34, who: "A", start: 3051.9 },
                        { i: 35, who: "B", start: 3055.77 },
                    ] },
                    { kind: 'talk', dialogue: "D83", start: 3062.73, duration: 122.39, lines: [
                        { i: 0, who: "A", start: 3062.73 },
                        { i: 1, who: "B", start: 3064.92 },
                        { i: 2, who: "A", start: 3068.95 },
                        { i: 3, who: "B", start: 3073.26 },
                        { i: 4, who: "A", start: 3081.29 },
                        { i: 5, who: "B", start: 3084.52 },
                        { i: 6, who: "A", start: 3087.71 },
                        { i: 7, who: "B", start: 3090.06 },
                        { i: 8, who: "A", start: 3095.21 },
                        { i: 9, who: "B", start: 3098.56 },
                        { i: 10, who: "A", start: 3102.83 },
                        { i: 11, who: "B", start: 3106.06 },
                        { i: 12, who: "A", start: 3111.85 },
                        { i: 13, who: "B", start: 3113.84 },
                        { i: 14, who: "A", start: 3119.11 },
                        { i: 15, who: "B", start: 3121.94 },
                        { i: 16, who: "A", start: 3125.93 },
                        { i: 17, who: "B", start: 3128.88 },
                        { i: 18, who: "A", start: 3134.03 },
                        { i: 19, who: "B", start: 3137.22 },
                        { i: 20, who: "A", start: 3141.73 },
                        { i: 21, who: "B", start: 3145.44 },
                        { i: 22, who: "A", start: 3151.71 },
                        { i: 23, who: "B", start: 3153.34 },
                        { i: 24, who: "A", start: 3158.57 },
                        { i: 25, who: "B", start: 3162.16 },
                        { i: 26, who: "A", start: 3169.75 },
                        { i: 27, who: "B", start: 3174.86 },
                        { i: 28, who: "A", start: 3177.89 },
                        { i: 29, who: "B", start: 3181.24 },
                    ] },
                    { kind: 'drill', start: 3188.12, duration: 424.57, entries: [
                        { i: 1, id: "B1U5-1", start: 3188.12 },
                        { i: 2, id: "B1U5-2", start: 3201.54 },
                        { i: 3, id: "B1U5-3", start: 3216.47 },
                        { i: 4, id: "B1U5-4", start: 3228.54 },
                        { i: 5, id: "B1U5-5", start: 3241.17 },
                        { i: 6, id: "B1U5-6", start: 3251.6 },
                        { i: 7, id: "B1U5-7", start: 3262.04 },
                        { i: 8, id: "B1U5-8", start: 3274.65 },
                        { i: 9, id: "B1U5-9", start: 3285.72 },
                        { i: 10, id: "B1U5-10", start: 3297.99 },
                        { i: 11, id: "B1U5-11", start: 3309.19 },
                        { i: 12, id: "B1U5-12", start: 3322.07 },
                        { i: 13, id: "B1U5-13", start: 3333.53 },
                        { i: 14, id: "B1U5-14", start: 3344.6 },
                        { i: 15, id: "B1U5-15", start: 3356.75 },
                        { i: 16, id: "B1U5-16", start: 3369.29 },
                        { i: 17, id: "B1U5-17", start: 3380.42 },
                        { i: 18, id: "B1U5-18", start: 3391.37 },
                        { i: 19, id: "B1U5-19", start: 3404.37 },
                        { i: 20, id: "B1U5-20", start: 3416.88 },
                        { i: 21, id: "B1U5-21", start: 3429.13 },
                        { i: 22, id: "B1U5-22", start: 3440.49 },
                        { i: 23, id: "B1U5-23", start: 3451.95 },
                        { i: 24, id: "B1U5-24", start: 3462.69 },
                        { i: 25, id: "B1U5-25", start: 3474.14 },
                        { i: 26, id: "B1U5-26", start: 3485.47 },
                        { i: 27, id: "B1U5-27", start: 3497.89 },
                        { i: 28, id: "B1U5-28", start: 3508.87 },
                        { i: 29, id: "B1U5-29", start: 3522.84 },
                        { i: 30, id: "B1U5-30", start: 3533.24 },
                        { i: 31, id: "B1U5-31", start: 3545.05 },
                        { i: 32, id: "B1U5-32", start: 3557.68 },
                        { i: 33, id: "B1U5-33", start: 3570.2 },
                        { i: 34, id: "B1U5-34", start: 3581.59 },
                        { i: 35, id: "B1U5-35", start: 3593.34 },
                        { i: 36, id: "B1U5-36", start: 3603.04 },
                    ] },
                ],
            },
            {
                unit: "B1U6",
                start: 3615.69,
                duration: 830.43,
                parts: [
                    { kind: 'talk', dialogue: "D84", start: 3615.69, duration: 116.75, lines: [
                        { i: 0, who: "A", start: 3615.69 },
                        { i: 1, who: "B", start: 3619.44 },
                        { i: 2, who: "A", start: 3623.83 },
                        { i: 3, who: "B", start: 3628.82 },
                        { i: 4, who: "A", start: 3633.81 },
                        { i: 5, who: "B", start: 3636.08 },
                        { i: 6, who: "A", start: 3640.51 },
                        { i: 7, who: "B", start: 3642.94 },
                        { i: 8, who: "A", start: 3647.13 },
                        { i: 9, who: "B", start: 3649.64 },
                        { i: 10, who: "A", start: 3653.19 },
                        { i: 11, who: "B", start: 3654.82 },
                        { i: 12, who: "A", start: 3657.53 },
                        { i: 13, who: "B", start: 3661.16 },
                        { i: 14, who: "A", start: 3665.43 },
                        { i: 15, who: "B", start: 3668.3 },
                        { i: 16, who: "A", start: 3672.25 },
                        { i: 17, who: "B", start: 3674.16 },
                        { i: 18, who: "A", start: 3678.75 },
                        { i: 19, who: "B", start: 3680.98 },
                        { i: 20, who: "A", start: 3685.17 },
                        { i: 21, who: "B", start: 3687.84 },
                        { i: 22, who: "A", start: 3692.71 },
                        { i: 23, who: "B", start: 3695.14 },
                        { i: 24, who: "A", start: 3699.57 },
                        { i: 25, who: "B", start: 3703.84 },
                        { i: 26, who: "A", start: 3706.51 },
                        { i: 27, who: "B", start: 3708.7 },
                        { i: 28, who: "A", start: 3713.01 },
                        { i: 29, who: "B", start: 3718.28 },
                        { i: 30, who: "A", start: 3722.55 },
                        { i: 31, who: "B", start: 3724.26 },
                        { i: 32, who: "A", start: 3727.41 },
                        { i: 33, who: "B", start: 3730.4 },
                    ] },
                    { kind: 'talk', dialogue: "D85", start: 3735.44, duration: 120.25, lines: [
                        { i: 0, who: "A", start: 3735.44 },
                        { i: 1, who: "B", start: 3738.11 },
                        { i: 2, who: "A", start: 3740.18 },
                        { i: 3, who: "B", start: 3743.21 },
                        { i: 4, who: "A", start: 3744.92 },
                        { i: 5, who: "B", start: 3748.71 },
                        { i: 6, who: "A", start: 3752.06 },
                        { i: 7, who: "B", start: 3755.81 },
                        { i: 8, who: "A", start: 3758.76 },
                        { i: 9, who: "B", start: 3763.23 },
                        { i: 10, who: "A", start: 3766.34 },
                        { i: 11, who: "B", start: 3769.69 },
                        { i: 12, who: "A", start: 3773.72 },
                        { i: 13, who: "B", start: 3778.15 },
                        { i: 14, who: "A", start: 3780.46 },
                        { i: 15, who: "B", start: 3783.93 },
                        { i: 16, who: "A", start: 3788.4 },
                        { i: 17, who: "B", start: 3792.51 },
                        { i: 18, who: "A", start: 3795.34 },
                        { i: 19, who: "B", start: 3799.49 },
                        { i: 20, who: "A", start: 3801.6 },
                        { i: 21, who: "B", start: 3805.11 },
                        { i: 22, who: "A", start: 3808.7 },
                        { i: 23, who: "B", start: 3811.09 },
                        { i: 24, who: "A", start: 3813.44 },
                        { i: 25, who: "B", start: 3816.47 },
                        { i: 26, who: "A", start: 3819.86 },
                        { i: 27, who: "B", start: 3822.81 },
                        { i: 28, who: "A", start: 3825.04 },
                        { i: 29, who: "B", start: 3827.87 },
                        { i: 30, who: "A", start: 3830.62 },
                        { i: 31, who: "B", start: 3834.49 },
                        { i: 32, who: "A", start: 3837.36 },
                        { i: 33, who: "B", start: 3841.99 },
                        { i: 34, who: "A", start: 3845.74 },
                        { i: 35, who: "B", start: 3853.37 },
                    ] },
                    { kind: 'talk', dialogue: "D86", start: 3858.69, duration: 162.13, lines: [
                        { i: 0, who: "A", start: 3858.69 },
                        { i: 1, who: "B", start: 3861.32 },
                        { i: 2, who: "A", start: 3863.99 },
                        { i: 3, who: "B", start: 3867.66 },
                        { i: 4, who: "A", start: 3870.13 },
                        { i: 5, who: "B", start: 3874.16 },
                        { i: 6, who: "A", start: 3877.11 },
                        { i: 7, who: "B", start: 3881.74 },
                        { i: 8, who: "A", start: 3883.89 },
                        { i: 9, who: "B", start: 3888.2 },
                        { i: 10, who: "A", start: 3894.11 },
                        { i: 11, who: "B", start: 3897.98 },
                        { i: 12, who: "A", start: 3901.13 },
                        { i: 13, who: "B", start: 3905.2 },
                        { i: 14, who: "A", start: 3906.83 },
                        { i: 15, who: "B", start: 3910.42 },
                        { i: 16, who: "A", start: 3914.65 },
                        { i: 17, who: "B", start: 3918.8 },
                        { i: 18, who: "A", start: 3921.95 },
                        { i: 19, who: "B", start: 3926.58 },
                        { i: 20, who: "A", start: 3929.09 },
                        { i: 21, who: "B", start: 3932.44 },
                        { i: 22, who: "A", start: 3935.55 },
                        { i: 23, who: "B", start: 3937.9 },
                        { i: 24, who: "A", start: 3941.21 },
                        { i: 25, who: "B", start: 3944.52 },
                        { i: 26, who: "A", start: 3946.79 },
                        { i: 27, who: "B", start: 3950.62 },
                        { i: 28, who: "A", start: 3954.37 },
                        { i: 29, who: "B", start: 3958.32 },
                        { i: 30, who: "A", start: 3959.63 },
                        { i: 31, who: "B", start: 3965.9 },
                        { i: 32, who: "A", start: 3969.77 },
                        { i: 33, who: "B", start: 3976.16 },
                        { i: 34, who: "A", start: 3983.35 },
                        { i: 35, who: "B", start: 3985.7 },
                        { i: 36, who: "A", start: 3992.17 },
                        { i: 37, who: "B", start: 3997.44 },
                        { i: 38, who: "A", start: 3999.51 },
                        { i: 39, who: "B", start: 4001.58 },
                        { i: 40, who: "A", start: 4006.01 },
                        { i: 41, who: "B", start: 4009.56 },
                        { i: 42, who: "A", start: 4013.59 },
                        { i: 43, who: "B", start: 4018.18 },
                    ] },
                    { kind: 'drill', start: 4023.82, duration: 422.3, entries: [
                        { i: 1, id: "B1U6-1", start: 4023.82 },
                        { i: 2, id: "B1U6-2", start: 4037.76 },
                        { i: 3, id: "B1U6-3", start: 4049.42 },
                        { i: 4, id: "B1U6-4", start: 4061.38 },
                        { i: 5, id: "B1U6-5", start: 4074.19 },
                        { i: 6, id: "B1U6-6", start: 4087.97 },
                        { i: 7, id: "B1U6-7", start: 4102.94 },
                        { i: 8, id: "B1U6-8", start: 4115.7 },
                        { i: 9, id: "B1U6-9", start: 4126.02 },
                        { i: 10, id: "B1U6-10", start: 4137.09 },
                        { i: 11, id: "B1U6-11", start: 4148.71 },
                        { i: 12, id: "B1U6-12", start: 4161.28 },
                        { i: 13, id: "B1U6-13", start: 4173.37 },
                        { i: 14, id: "B1U6-14", start: 4186.97 },
                        { i: 15, id: "B1U6-15", start: 4198.73 },
                        { i: 16, id: "B1U6-16", start: 4210.01 },
                        { i: 17, id: "B1U6-17", start: 4222.22 },
                        { i: 18, id: "B1U6-18", start: 4233.71 },
                        { i: 19, id: "B1U6-19", start: 4246.03 },
                        { i: 20, id: "B1U6-20", start: 4257.43 },
                        { i: 21, id: "B1U6-21", start: 4270.2 },
                        { i: 22, id: "B1U6-22", start: 4282.94 },
                        { i: 23, id: "B1U6-23", start: 4294.89 },
                        { i: 24, id: "B1U6-24", start: 4308.2 },
                        { i: 25, id: "B1U6-25", start: 4318.41 },
                        { i: 26, id: "B1U6-26", start: 4331.01 },
                        { i: 27, id: "B1U6-27", start: 4341.72 },
                        { i: 28, id: "B1U6-28", start: 4353.19 },
                        { i: 29, id: "B1U6-29", start: 4364.73 },
                        { i: 30, id: "B1U6-30", start: 4376.39 },
                        { i: 31, id: "B1U6-31", start: 4388.78 },
                        { i: 32, id: "B1U6-32", start: 4399.49 },
                        { i: 33, id: "B1U6-33", start: 4410.07 },
                        { i: 34, id: "B1U6-34", start: 4421.47 },
                        { i: 35, id: "B1U6-35", start: 4435.68 },
                    ] },
                ],
            },
            {
                unit: "B1U7",
                start: 4449.12,
                duration: 931.02,
                parts: [
                    { kind: 'talk', dialogue: "D87", start: 4449.12, duration: 211.44, lines: [
                        { i: 0, who: "A", start: 4449.12 },
                        { i: 1, who: "B", start: 4451.47 },
                        { i: 2, who: "A", start: 4455.46 },
                        { i: 3, who: "B", start: 4458.17 },
                        { i: 4, who: "A", start: 4463.76 },
                        { i: 5, who: "B", start: 4466.11 },
                        { i: 6, who: "A", start: 4472.3 },
                        { i: 7, who: "B", start: 4474.77 },
                        { i: 8, who: "A", start: 4478.4 },
                        { i: 9, who: "B", start: 4480.99 },
                        { i: 10, who: "A", start: 4485.42 },
                        { i: 11, who: "B", start: 4488.69 },
                        { i: 12, who: "A", start: 4493.24 },
                        { i: 13, who: "B", start: 4495.79 },
                        { i: 14, who: "A", start: 4500.62 },
                        { i: 15, who: "B", start: 4502.93 },
                        { i: 16, who: "A", start: 4508.16 },
                        { i: 17, who: "B", start: 4510.67 },
                        { i: 18, who: "A", start: 4515.98 },
                        { i: 19, who: "B", start: 4518.69 },
                        { i: 20, who: "A", start: 4524.36 },
                        { i: 21, who: "B", start: 4526.47 },
                        { i: 22, who: "A", start: 4531.3 },
                        { i: 23, who: "B", start: 4533.29 },
                        { i: 24, who: "A", start: 4537.8 },
                        { i: 25, who: "B", start: 4540.83 },
                        { i: 26, who: "A", start: 4545.58 },
                        { i: 27, who: "B", start: 4548.21 },
                        { i: 28, who: "A", start: 4554.36 },
                        { i: 29, who: "B", start: 4556.47 },
                        { i: 30, who: "A", start: 4561.62 },
                        { i: 31, who: "B", start: 4564.01 },
                        { i: 32, who: "A", start: 4568.96 },
                        { i: 33, who: "B", start: 4571.63 },
                        { i: 34, who: "A", start: 4576.74 },
                        { i: 35, who: "B", start: 4579.89 },
                        { i: 36, who: "A", start: 4587.12 },
                        { i: 37, who: "B", start: 4589.95 },
                        { i: 38, who: "A", start: 4595.26 },
                        { i: 39, who: "B", start: 4599.41 },
                        { i: 40, who: "A", start: 4602.84 },
                        { i: 41, who: "B", start: 4605.91 },
                        { i: 42, who: "A", start: 4610.86 },
                        { i: 43, who: "B", start: 4613.25 },
                        { i: 44, who: "A", start: 4616.48 },
                        { i: 45, who: "B", start: 4618.91 },
                        { i: 46, who: "A", start: 4622.46 },
                        { i: 47, who: "B", start: 4625.21 },
                        { i: 48, who: "A", start: 4628.96 },
                        { i: 49, who: "B", start: 4631.59 },
                        { i: 50, who: "A", start: 4636.74 },
                        { i: 51, who: "B", start: 4639.53 },
                        { i: 52, who: "A", start: 4641.6 },
                        { i: 53, who: "B", start: 4644.31 },
                        { i: 54, who: "A", start: 4649.14 },
                        { i: 55, who: "B", start: 4651.97 },
                        { i: 56, who: "A", start: 4656.76 },
                    ] },
                    { kind: 'talk', dialogue: "D88", start: 4663.56, duration: 133.51, lines: [
                        { i: 0, who: "A", start: 4663.56 },
                        { i: 1, who: "B", start: 4666.19 },
                        { i: 2, who: "A", start: 4668.02 },
                        { i: 3, who: "B", start: 4672.37 },
                        { i: 4, who: "A", start: 4673.92 },
                        { i: 5, who: "B", start: 4677.31 },
                        { i: 6, who: "A", start: 4679.62 },
                        { i: 7, who: "B", start: 4683.09 },
                        { i: 8, who: "A", start: 4687.12 },
                        { i: 9, who: "B", start: 4694.71 },
                        { i: 10, who: "A", start: 4696.86 },
                        { i: 11, who: "B", start: 4703.81 },
                        { i: 12, who: "A", start: 4707.8 },
                        { i: 13, who: "B", start: 4710.95 },
                        { i: 14, who: "A", start: 4713.66 },
                        { i: 15, who: "B", start: 4719.09 },
                        { i: 16, who: "A", start: 4722.04 },
                        { i: 17, who: "B", start: 4728.71 },
                        { i: 18, who: "A", start: 4734.54 },
                        { i: 19, who: "B", start: 4736.97 },
                        { i: 20, who: "A", start: 4741.52 },
                        { i: 21, who: "B", start: 4745.07 },
                        { i: 22, who: "A", start: 4749.74 },
                        { i: 23, who: "B", start: 4752.17 },
                        { i: 24, who: "A", start: 4755.52 },
                        { i: 25, who: "B", start: 4758.63 },
                        { i: 26, who: "A", start: 4762.86 },
                        { i: 27, who: "B", start: 4765.73 },
                        { i: 28, who: "A", start: 4770.24 },
                        { i: 29, who: "B", start: 4773.19 },
                        { i: 30, who: "A", start: 4779.18 },
                        { i: 31, who: "B", start: 4785.57 },
                        { i: 32, who: "A", start: 4789.52 },
                        { i: 33, who: "B", start: 4792.47 },
                    ] },
                    { kind: 'talk', dialogue: "D89", start: 4800.07, duration: 186.21, lines: [
                        { i: 0, who: "A", start: 4800.07 },
                        { i: 1, who: "B", start: 4802.26 },
                        { i: 2, who: "A", start: 4804.97 },
                        { i: 3, who: "B", start: 4808.76 },
                        { i: 4, who: "A", start: 4810.79 },
                        { i: 5, who: "B", start: 4815.1 },
                        { i: 6, who: "A", start: 4821.01 },
                        { i: 7, who: "B", start: 4822.88 },
                        { i: 8, who: "A", start: 4825.79 },
                        { i: 9, who: "B", start: 4828.06 },
                        { i: 10, who: "A", start: 4832.89 },
                        { i: 11, who: "B", start: 4835.88 },
                        { i: 12, who: "A", start: 4841.35 },
                        { i: 13, who: "B", start: 4844.7 },
                        { i: 14, who: "A", start: 4852.97 },
                        { i: 15, who: "B", start: 4855.32 },
                        { i: 16, who: "A", start: 4863.71 },
                        { i: 17, who: "B", start: 4865.5 },
                        { i: 18, who: "A", start: 4870.69 },
                        { i: 19, who: "B", start: 4873.64 },
                        { i: 20, who: "A", start: 4877.83 },
                        { i: 21, who: "B", start: 4880.42 },
                        { i: 22, who: "A", start: 4885.13 },
                        { i: 23, who: "B", start: 4886.76 },
                        { i: 24, who: "A", start: 4892.03 },
                        { i: 25, who: "B", start: 4894.9 },
                        { i: 26, who: "A", start: 4900.69 },
                        { i: 27, who: "B", start: 4902.72 },
                        { i: 28, who: "A", start: 4910.83 },
                        { i: 29, who: "B", start: 4913.46 },
                        { i: 30, who: "A", start: 4919.29 },
                        { i: 31, who: "B", start: 4923.24 },
                        { i: 32, who: "A", start: 4927.47 },
                        { i: 33, who: "B", start: 4929.5 },
                        { i: 34, who: "A", start: 4934.25 },
                        { i: 35, who: "B", start: 4936.36 },
                        { i: 36, who: "A", start: 4941.35 },
                        { i: 37, who: "B", start: 4944.9 },
                        { i: 38, who: "A", start: 4949.49 },
                        { i: 39, who: "B", start: 4951.2 },
                        { i: 40, who: "A", start: 4956.91 },
                        { i: 41, who: "B", start: 4958.9 },
                        { i: 42, who: "A", start: 4962.57 },
                        { i: 43, who: "B", start: 4965.0 },
                        { i: 44, who: "A", start: 4970.91 },
                        { i: 45, who: "B", start: 4973.46 },
                        { i: 46, who: "A", start: 4977.65 },
                        { i: 47, who: "B", start: 4980.68 },
                    ] },
                    { kind: 'drill', start: 4989.28, duration: 390.86, entries: [
                        { i: 1, id: "B1U7-1", start: 4989.28 },
                        { i: 2, id: "B1U7-2", start: 5000.99 },
                        { i: 3, id: "B1U7-3", start: 5013.25 },
                        { i: 4, id: "B1U7-4", start: 5025.53 },
                        { i: 5, id: "B1U7-5", start: 5037.0 },
                        { i: 6, id: "B1U7-6", start: 5047.83 },
                        { i: 7, id: "B1U7-7", start: 5058.34 },
                        { i: 8, id: "B1U7-8", start: 5069.08 },
                        { i: 9, id: "B1U7-9", start: 5081.73 },
                        { i: 10, id: "B1U7-10", start: 5094.42 },
                        { i: 11, id: "B1U7-11", start: 5107.07 },
                        { i: 12, id: "B1U7-12", start: 5119.97 },
                        { i: 13, id: "B1U7-13", start: 5132.2 },
                        { i: 14, id: "B1U7-14", start: 5143.72 },
                        { i: 15, id: "B1U7-15", start: 5155.65 },
                        { i: 16, id: "B1U7-16", start: 5167.24 },
                        { i: 17, id: "B1U7-17", start: 5178.13 },
                        { i: 18, id: "B1U7-18", start: 5189.92 },
                        { i: 19, id: "B1U7-19", start: 5202.31 },
                        { i: 20, id: "B1U7-20", start: 5212.1 },
                        { i: 21, id: "B1U7-21", start: 5225.94 },
                        { i: 22, id: "B1U7-22", start: 5236.65 },
                        { i: 23, id: "B1U7-23", start: 5248.03 },
                        { i: 24, id: "B1U7-24", start: 5258.66 },
                        { i: 25, id: "B1U7-25", start: 5269.77 },
                        { i: 26, id: "B1U7-26", start: 5280.5 },
                        { i: 27, id: "B1U7-27", start: 5291.43 },
                        { i: 28, id: "B1U7-28", start: 5301.71 },
                        { i: 29, id: "B1U7-29", start: 5313.11 },
                        { i: 30, id: "B1U7-30", start: 5324.88 },
                        { i: 31, id: "B1U7-31", start: 5336.81 },
                        { i: 32, id: "B1U7-32", start: 5348.37 },
                        { i: 33, id: "B1U7-33", start: 5358.73 },
                        { i: 34, id: "B1U7-34", start: 5369.51 },
                    ] },
                ],
            },
            {
                unit: "B1U8",
                start: 5383.14,
                duration: 897.79,
                parts: [
                    { kind: 'talk', dialogue: "D90", start: 5383.14, duration: 161.51, lines: [
                        { i: 0, who: "A", start: 5383.14 },
                        { i: 1, who: "B", start: 5386.37 },
                        { i: 2, who: "A", start: 5390.12 },
                        { i: 3, who: "B", start: 5391.79 },
                        { i: 4, who: "A", start: 5396.74 },
                        { i: 5, who: "B", start: 5398.69 },
                        { i: 6, who: "A", start: 5402.68 },
                        { i: 7, who: "B", start: 5406.63 },
                        { i: 8, who: "A", start: 5410.5 },
                        { i: 9, who: "B", start: 5413.05 },
                        { i: 10, who: "A", start: 5417.56 },
                        { i: 11, who: "B", start: 5421.11 },
                        { i: 12, who: "A", start: 5425.42 },
                        { i: 13, who: "B", start: 5427.29 },
                        { i: 14, who: "A", start: 5431.72 },
                        { i: 15, who: "B", start: 5435.91 },
                        { i: 16, who: "A", start: 5442.02 },
                        { i: 17, who: "B", start: 5445.41 },
                        { i: 18, who: "A", start: 5449.8 },
                        { i: 19, who: "B", start: 5452.51 },
                        { i: 20, who: "A", start: 5456.02 },
                        { i: 21, who: "B", start: 5459.09 },
                        { i: 22, who: "A", start: 5463.36 },
                        { i: 23, who: "B", start: 5465.67 },
                        { i: 24, who: "A", start: 5469.7 },
                        { i: 25, who: "B", start: 5473.45 },
                        { i: 26, who: "A", start: 5477.44 },
                        { i: 27, who: "B", start: 5480.55 },
                        { i: 28, who: "A", start: 5483.74 },
                        { i: 29, who: "B", start: 5486.97 },
                        { i: 30, who: "A", start: 5490.84 },
                        { i: 31, who: "B", start: 5494.31 },
                        { i: 32, who: "A", start: 5498.42 },
                        { i: 33, who: "B", start: 5501.81 },
                        { i: 34, who: "A", start: 5504.4 },
                        { i: 35, who: "B", start: 5506.63 },
                        { i: 36, who: "A", start: 5510.74 },
                        { i: 37, who: "B", start: 5513.73 },
                        { i: 38, who: "A", start: 5517.36 },
                        { i: 39, who: "B", start: 5520.83 },
                        { i: 40, who: "A", start: 5524.98 },
                        { i: 41, who: "B", start: 5528.01 },
                        { i: 42, who: "A", start: 5530.96 },
                        { i: 43, who: "B", start: 5533.47 },
                        { i: 44, who: "A", start: 5537.38 },
                        { i: 45, who: "B", start: 5541.73 },
                    ] },
                    { kind: 'talk', dialogue: "D91", start: 5547.65, duration: 167.14, lines: [
                        { i: 0, who: "A", start: 5547.65 },
                        { i: 1, who: "B", start: 5551.36 },
                        { i: 2, who: "A", start: 5554.79 },
                        { i: 3, who: "B", start: 5557.82 },
                        { i: 4, who: "A", start: 5561.53 },
                        { i: 5, who: "B", start: 5565.28 },
                        { i: 6, who: "A", start: 5567.79 },
                        { i: 7, who: "B", start: 5571.94 },
                        { i: 8, who: "A", start: 5575.13 },
                        { i: 9, who: "B", start: 5578.28 },
                        { i: 10, who: "A", start: 5581.55 },
                        { i: 11, who: "B", start: 5584.46 },
                        { i: 12, who: "A", start: 5589.13 },
                        { i: 13, who: "B", start: 5592.92 },
                        { i: 14, who: "A", start: 5595.11 },
                        { i: 15, who: "B", start: 5598.06 },
                        { i: 16, who: "A", start: 5601.33 },
                        { i: 17, who: "B", start: 5602.92 },
                        { i: 18, who: "A", start: 5607.55 },
                        { i: 19, who: "B", start: 5611.86 },
                        { i: 20, who: "A", start: 5615.13 },
                        { i: 21, who: "B", start: 5617.24 },
                        { i: 22, who: "A", start: 5620.07 },
                        { i: 23, who: "B", start: 5623.7 },
                        { i: 24, who: "A", start: 5625.01 },
                        { i: 25, who: "B", start: 5629.64 },
                        { i: 26, who: "A", start: 5631.75 },
                        { i: 27, who: "B", start: 5634.94 },
                        { i: 28, who: "A", start: 5638.69 },
                        { i: 29, who: "B", start: 5643.08 },
                        { i: 30, who: "A", start: 5645.35 },
                        { i: 31, who: "B", start: 5649.1 },
                        { i: 32, who: "A", start: 5651.53 },
                        { i: 33, who: "B", start: 5653.52 },
                        { i: 34, who: "A", start: 5656.87 },
                        { i: 35, who: "B", start: 5662.06 },
                        { i: 36, who: "A", start: 5665.41 },
                        { i: 37, who: "B", start: 5669.32 },
                        { i: 38, who: "A", start: 5671.23 },
                        { i: 39, who: "B", start: 5673.94 },
                        { i: 40, who: "A", start: 5678.77 },
                        { i: 41, who: "B", start: 5682.36 },
                        { i: 42, who: "A", start: 5685.27 },
                        { i: 43, who: "B", start: 5689.1 },
                        { i: 44, who: "A", start: 5691.77 },
                        { i: 45, who: "B", start: 5694.96 },
                        { i: 46, who: "A", start: 5698.75 },
                        { i: 47, who: "B", start: 5700.46 },
                        { i: 48, who: "A", start: 5704.61 },
                        { i: 49, who: "B", start: 5708.8 },
                        { i: 50, who: "A", start: 5712.43 },
                    ] },
                    { kind: 'talk', dialogue: "D92", start: 5717.79, duration: 169.79, lines: [
                        { i: 0, who: "A", start: 5717.79 },
                        { i: 1, who: "B", start: 5721.98 },
                        { i: 2, who: "A", start: 5724.93 },
                        { i: 3, who: "B", start: 5727.68 },
                        { i: 4, who: "A", start: 5730.71 },
                        { i: 5, who: "B", start: 5734.74 },
                        { i: 6, who: "A", start: 5738.29 },
                        { i: 7, who: "B", start: 5742.56 },
                        { i: 8, who: "A", start: 5744.99 },
                        { i: 9, who: "B", start: 5747.42 },
                        { i: 10, who: "A", start: 5750.57 },
                        { i: 11, who: "B", start: 5754.6 },
                        { i: 12, who: "A", start: 5758.03 },
                        { i: 13, who: "B", start: 5761.34 },
                        { i: 14, who: "A", start: 5765.01 },
                        { i: 15, who: "B", start: 5768.08 },
                        { i: 16, who: "A", start: 5771.11 },
                        { i: 17, who: "B", start: 5775.14 },
                        { i: 18, who: "A", start: 5777.13 },
                        { i: 19, who: "B", start: 5781.36 },
                        { i: 20, who: "A", start: 5783.83 },
                        { i: 21, who: "B", start: 5786.62 },
                        { i: 22, who: "A", start: 5789.33 },
                        { i: 23, who: "B", start: 5794.28 },
                        { i: 24, who: "A", start: 5796.55 },
                        { i: 25, who: "B", start: 5800.58 },
                        { i: 26, who: "A", start: 5802.89 },
                        { i: 27, who: "B", start: 5806.32 },
                        { i: 28, who: "A", start: 5809.47 },
                        { i: 29, who: "B", start: 5813.06 },
                        { i: 30, who: "A", start: 5816.77 },
                        { i: 31, who: "B", start: 5819.52 },
                        { i: 32, who: "A", start: 5822.19 },
                        { i: 33, who: "B", start: 5826.66 },
                        { i: 34, who: "A", start: 5829.77 },
                        { i: 35, who: "B", start: 5833.84 },
                        { i: 36, who: "A", start: 5837.19 },
                        { i: 37, who: "B", start: 5841.42 },
                        { i: 38, who: "A", start: 5844.81 },
                        { i: 39, who: "B", start: 5848.16 },
                        { i: 40, who: "A", start: 5850.79 },
                        { i: 41, who: "B", start: 5853.86 },
                        { i: 42, who: "A", start: 5857.01 },
                        { i: 43, who: "B", start: 5859.52 },
                        { i: 44, who: "A", start: 5862.11 },
                        { i: 45, who: "B", start: 5868.22 },
                        { i: 46, who: "A", start: 5871.29 },
                        { i: 47, who: "B", start: 5874.88 },
                        { i: 48, who: "A", start: 5879.03 },
                        { i: 49, who: "B", start: 5884.74 },
                    ] },
                    { kind: 'drill', start: 5890.58, duration: 390.35, entries: [
                        { i: 1, id: "B1U8-1", start: 5890.58 },
                        { i: 2, id: "B1U8-2", start: 5902.5 },
                        { i: 3, id: "B1U8-3", start: 5912.39 },
                        { i: 4, id: "B1U8-4", start: 5922.69 },
                        { i: 5, id: "B1U8-5", start: 5933.1 },
                        { i: 6, id: "B1U8-6", start: 5943.45 },
                        { i: 7, id: "B1U8-7", start: 5953.71 },
                        { i: 8, id: "B1U8-8", start: 5963.82 },
                        { i: 9, id: "B1U8-9", start: 5974.65 },
                        { i: 10, id: "B1U8-10", start: 5985.33 },
                        { i: 11, id: "B1U8-11", start: 5996.79 },
                        { i: 12, id: "B1U8-12", start: 6007.58 },
                        { i: 13, id: "B1U8-13", start: 6017.08 },
                        { i: 14, id: "B1U8-14", start: 6028.75 },
                        { i: 15, id: "B1U8-15", start: 6041.3 },
                        { i: 16, id: "B1U8-16", start: 6051.77 },
                        { i: 17, id: "B1U8-17", start: 6062.27 },
                        { i: 18, id: "B1U8-18", start: 6072.94 },
                        { i: 19, id: "B1U8-19", start: 6084.2 },
                        { i: 20, id: "B1U8-20", start: 6094.77 },
                        { i: 21, id: "B1U8-21", start: 6105.95 },
                        { i: 22, id: "B1U8-22", start: 6118.18 },
                        { i: 23, id: "B1U8-23", start: 6127.2 },
                        { i: 24, id: "B1U8-24", start: 6138.94 },
                        { i: 25, id: "B1U8-25", start: 6149.08 },
                        { i: 26, id: "B1U8-26", start: 6159.9 },
                        { i: 27, id: "B1U8-27", start: 6171.79 },
                        { i: 28, id: "B1U8-28", start: 6182.29 },
                        { i: 29, id: "B1U8-29", start: 6193.91 },
                        { i: 30, id: "B1U8-30", start: 6205.57 },
                        { i: 31, id: "B1U8-31", start: 6216.31 },
                        { i: 32, id: "B1U8-32", start: 6227.6 },
                        { i: 33, id: "B1U8-33", start: 6238.35 },
                        { i: 34, id: "B1U8-34", start: 6249.74 },
                        { i: 35, id: "B1U8-35", start: 6260.02 },
                        { i: 36, id: "B1U8-36", start: 6271.88 },
                    ] },
                ],
            },
            {
                unit: "B1U9",
                start: 6283.93,
                duration: 971.23,
                parts: [
                    { kind: 'talk', dialogue: "D93", start: 6283.93, duration: 190.0, lines: [
                        { i: 0, who: "A", start: 6283.93 },
                        { i: 1, who: "B", start: 6286.76 },
                        { i: 2, who: "A", start: 6289.15 },
                        { i: 3, who: "B", start: 6293.86 },
                        { i: 4, who: "A", start: 6295.41 },
                        { i: 5, who: "B", start: 6299.64 },
                        { i: 6, who: "A", start: 6301.51 },
                        { i: 7, who: "B", start: 6304.7 },
                        { i: 8, who: "A", start: 6307.81 },
                        { i: 9, who: "B", start: 6311.28 },
                        { i: 10, who: "A", start: 6312.83 },
                        { i: 11, who: "B", start: 6316.38 },
                        { i: 12, who: "A", start: 6318.65 },
                        { i: 13, who: "B", start: 6323.04 },
                        { i: 14, who: "A", start: 6324.79 },
                        { i: 15, who: "B", start: 6328.66 },
                        { i: 16, who: "A", start: 6330.65 },
                        { i: 17, who: "B", start: 6334.48 },
                        { i: 18, who: "A", start: 6337.31 },
                        { i: 19, who: "B", start: 6341.9 },
                        { i: 20, who: "A", start: 6344.45 },
                        { i: 21, who: "B", start: 6350.08 },
                        { i: 22, who: "A", start: 6352.31 },
                        { i: 23, who: "B", start: 6358.58 },
                        { i: 24, who: "A", start: 6360.49 },
                        { i: 25, who: "B", start: 6363.8 },
                        { i: 26, who: "A", start: 6367.07 },
                        { i: 27, who: "B", start: 6372.74 },
                        { i: 28, who: "A", start: 6375.37 },
                        { i: 29, who: "B", start: 6378.88 },
                        { i: 30, who: "A", start: 6381.87 },
                        { i: 31, who: "B", start: 6386.74 },
                        { i: 32, who: "A", start: 6388.65 },
                        { i: 33, who: "B", start: 6392.4 },
                        { i: 34, who: "A", start: 6394.95 },
                        { i: 35, who: "B", start: 6398.82 },
                        { i: 36, who: "A", start: 6401.29 },
                        { i: 37, who: "B", start: 6405.96 },
                        { i: 38, who: "A", start: 6407.55 },
                        { i: 39, who: "B", start: 6410.94 },
                        { i: 40, who: "A", start: 6414.13 },
                        { i: 41, who: "B", start: 6417.72 },
                        { i: 42, who: "A", start: 6419.19 },
                        { i: 43, who: "B", start: 6423.18 },
                        { i: 44, who: "A", start: 6425.21 },
                        { i: 45, who: "B", start: 6430.4 },
                        { i: 46, who: "A", start: 6432.51 },
                        { i: 47, who: "B", start: 6435.9 },
                        { i: 48, who: "A", start: 6439.65 },
                        { i: 49, who: "B", start: 6443.4 },
                        { i: 50, who: "A", start: 6446.83 },
                        { i: 51, who: "B", start: 6450.58 },
                        { i: 52, who: "A", start: 6452.17 },
                        { i: 53, who: "B", start: 6459.28 },
                        { i: 54, who: "A", start: 6462.31 },
                        { i: 55, who: "B", start: 6468.62 },
                        { i: 56, who: "A", start: 6470.29 },
                    ] },
                    { kind: 'talk', dialogue: "D94", start: 6476.93, duration: 189.65, lines: [
                        { i: 0, who: "A", start: 6476.93 },
                        { i: 1, who: "B", start: 6479.12 },
                        { i: 2, who: "A", start: 6483.11 },
                        { i: 3, who: "B", start: 6485.5 },
                        { i: 4, who: "A", start: 6489.85 },
                        { i: 5, who: "B", start: 6491.68 },
                        { i: 6, who: "A", start: 6496.67 },
                        { i: 7, who: "B", start: 6498.58 },
                        { i: 8, who: "A", start: 6503.05 },
                        { i: 9, who: "B", start: 6505.28 },
                        { i: 10, who: "A", start: 6510.87 },
                        { i: 11, who: "B", start: 6513.06 },
                        { i: 12, who: "A", start: 6517.65 },
                        { i: 13, who: "B", start: 6520.24 },
                        { i: 14, who: "A", start: 6524.07 },
                        { i: 15, who: "B", start: 6526.82 },
                        { i: 16, who: "A", start: 6531.49 },
                        { i: 17, who: "B", start: 6534.24 },
                        { i: 18, who: "A", start: 6540.51 },
                        { i: 19, who: "B", start: 6543.9 },
                        { i: 20, who: "A", start: 6548.89 },
                        { i: 21, who: "B", start: 6550.92 },
                        { i: 22, who: "A", start: 6555.15 },
                        { i: 23, who: "B", start: 6557.66 },
                        { i: 24, who: "A", start: 6561.13 },
                        { i: 25, who: "B", start: 6562.84 },
                        { i: 26, who: "A", start: 6568.07 },
                        { i: 27, who: "B", start: 6570.82 },
                        { i: 28, who: "A", start: 6574.17 },
                        { i: 29, who: "B", start: 6575.96 },
                        { i: 30, who: "A", start: 6578.83 },
                        { i: 31, who: "B", start: 6581.22 },
                        { i: 32, who: "A", start: 6585.93 },
                        { i: 33, who: "B", start: 6587.44 },
                        { i: 34, who: "A", start: 6591.23 },
                        { i: 35, who: "B", start: 6595.26 },
                        { i: 36, who: "A", start: 6600.89 },
                        { i: 37, who: "B", start: 6602.68 },
                        { i: 38, who: "A", start: 6605.91 },
                        { i: 39, who: "B", start: 6608.54 },
                        { i: 40, who: "A", start: 6613.21 },
                        { i: 41, who: "B", start: 6616.64 },
                        { i: 42, who: "A", start: 6620.67 },
                        { i: 43, who: "B", start: 6623.22 },
                        { i: 44, who: "A", start: 6627.37 },
                        { i: 45, who: "B", start: 6629.0 },
                        { i: 46, who: "A", start: 6633.19 },
                        { i: 47, who: "B", start: 6635.3 },
                        { i: 48, who: "A", start: 6638.85 },
                        { i: 49, who: "B", start: 6640.72 },
                        { i: 50, who: "A", start: 6646.07 },
                        { i: 51, who: "B", start: 6649.18 },
                        { i: 52, who: "A", start: 6652.69 },
                        { i: 53, who: "B", start: 6656.0 },
                        { i: 54, who: "A", start: 6660.59 },
                        { i: 55, who: "B", start: 6662.1 },
                    ] },
                    { kind: 'talk', dialogue: "D95", start: 6669.58, duration: 169.9, lines: [
                        { i: 0, who: "A", start: 6669.58 },
                        { i: 1, who: "B", start: 6672.29 },
                        { i: 2, who: "A", start: 6674.12 },
                        { i: 3, who: "B", start: 6677.47 },
                        { i: 4, who: "A", start: 6681.7 },
                        { i: 5, who: "B", start: 6685.77 },
                        { i: 6, who: "A", start: 6688.52 },
                        { i: 7, who: "B", start: 6693.47 },
                        { i: 8, who: "A", start: 6696.54 },
                        { i: 9, who: "B", start: 6702.01 },
                        { i: 10, who: "A", start: 6704.12 },
                        { i: 11, who: "B", start: 6707.87 },
                        { i: 12, who: "A", start: 6710.74 },
                        { i: 13, who: "B", start: 6714.65 },
                        { i: 14, who: "A", start: 6717.4 },
                        { i: 15, who: "B", start: 6719.15 },
                        { i: 16, who: "A", start: 6722.18 },
                        { i: 17, who: "B", start: 6725.93 },
                        { i: 18, who: "A", start: 6729.68 },
                        { i: 19, who: "B", start: 6734.59 },
                        { i: 20, who: "A", start: 6736.66 },
                        { i: 21, who: "B", start: 6741.05 },
                        { i: 22, who: "A", start: 6743.64 },
                        { i: 23, who: "B", start: 6746.39 },
                        { i: 24, who: "A", start: 6749.38 },
                        { i: 25, who: "B", start: 6754.29 },
                        { i: 26, who: "A", start: 6756.6 },
                        { i: 27, who: "B", start: 6762.55 },
                        { i: 28, who: "A", start: 6764.86 },
                        { i: 29, who: "B", start: 6770.29 },
                        { i: 30, who: "A", start: 6773.6 },
                        { i: 31, who: "B", start: 6777.63 },
                        { i: 32, who: "A", start: 6780.22 },
                        { i: 33, who: "B", start: 6781.97 },
                        { i: 34, who: "A", start: 6784.76 },
                        { i: 35, who: "B", start: 6788.63 },
                        { i: 36, who: "A", start: 6791.7 },
                        { i: 37, who: "B", start: 6794.89 },
                        { i: 38, who: "A", start: 6797.48 },
                        { i: 39, who: "B", start: 6799.07 },
                        { i: 40, who: "A", start: 6804.58 },
                        { i: 41, who: "B", start: 6806.69 },
                        { i: 42, who: "A", start: 6809.52 },
                        { i: 43, who: "B", start: 6812.47 },
                        { i: 44, who: "A", start: 6815.78 },
                        { i: 45, who: "B", start: 6819.97 },
                        { i: 46, who: "A", start: 6823.0 },
                        { i: 47, who: "B", start: 6824.31 },
                        { i: 48, who: "A", start: 6828.7 },
                        { i: 49, who: "B", start: 6833.77 },
                        { i: 50, who: "A", start: 6837.6 },
                    ] },
                    { kind: 'drill', start: 6842.48, duration: 412.68, entries: [
                        { i: 1, id: "B1U9-1", start: 6842.48 },
                        { i: 2, id: "B1U9-2", start: 6853.1 },
                        { i: 3, id: "B1U9-3", start: 6864.24 },
                        { i: 4, id: "B1U9-4", start: 6877.0 },
                        { i: 5, id: "B1U9-5", start: 6888.15 },
                        { i: 6, id: "B1U9-6", start: 6899.11 },
                        { i: 7, id: "B1U9-7", start: 6909.81 },
                        { i: 8, id: "B1U9-8", start: 6921.56 },
                        { i: 9, id: "B1U9-9", start: 6933.82 },
                        { i: 10, id: "B1U9-10", start: 6945.08 },
                        { i: 11, id: "B1U9-11", start: 6957.94 },
                        { i: 12, id: "B1U9-12", start: 6970.84 },
                        { i: 13, id: "B1U9-13", start: 6982.53 },
                        { i: 14, id: "B1U9-14", start: 6992.3 },
                        { i: 15, id: "B1U9-15", start: 7003.5 },
                        { i: 16, id: "B1U9-16", start: 7015.15 },
                        { i: 17, id: "B1U9-17", start: 7026.47 },
                        { i: 18, id: "B1U9-18", start: 7038.75 },
                        { i: 19, id: "B1U9-19", start: 7049.42 },
                        { i: 20, id: "B1U9-20", start: 7060.77 },
                        { i: 21, id: "B1U9-21", start: 7072.2 },
                        { i: 22, id: "B1U9-22", start: 7083.68 },
                        { i: 23, id: "B1U9-23", start: 7093.56 },
                        { i: 24, id: "B1U9-24", start: 7104.41 },
                        { i: 25, id: "B1U9-25", start: 7115.87 },
                        { i: 26, id: "B1U9-26", start: 7127.53 },
                        { i: 27, id: "B1U9-27", start: 7139.79 },
                        { i: 28, id: "B1U9-28", start: 7154.4 },
                        { i: 29, id: "B1U9-29", start: 7165.81 },
                        { i: 30, id: "B1U9-30", start: 7176.05 },
                        { i: 31, id: "B1U9-31", start: 7189.16 },
                        { i: 32, id: "B1U9-32", start: 7201.08 },
                        { i: 33, id: "B1U9-33", start: 7212.31 },
                        { i: 34, id: "B1U9-34", start: 7223.47 },
                        { i: 35, id: "B1U9-35", start: 7234.12 },
                        { i: 36, id: "B1U9-36", start: 7245.39 },
                    ] },
                ],
            },
        ],
    },
};

export function marathonUrl(level: 'A1' | 'A2' | 'B1'): string {
    return '/drill/marathon-' + level.toLowerCase() + '.mp3';
}
