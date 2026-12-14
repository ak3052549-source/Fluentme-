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
        duration: 422.28,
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
            { i: 24, id: "B1U6-24", start: 284.36 },
            { i: 25, id: "B1U6-25", start: 294.57 },
            { i: 26, id: "B1U6-26", start: 307.17 },
            { i: 27, id: "B1U6-27", start: 317.88 },
            { i: 28, id: "B1U6-28", start: 329.35 },
            { i: 29, id: "B1U6-29", start: 340.89 },
            { i: 30, id: "B1U6-30", start: 352.55 },
            { i: 31, id: "B1U6-31", start: 364.94 },
            { i: 32, id: "B1U6-32", start: 375.65 },
            { i: 33, id: "B1U6-33", start: 386.23 },
            { i: 34, id: "B1U6-34", start: 397.63 },
            { i: 35, id: "B1U6-35", start: 411.84 },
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
        duration: 412.55,
        entries: [
            { i: 1, id: "B1U9-1", start: 0.0 },
            { i: 2, id: "B1U9-2", start: 10.62 },
            { i: 3, id: "B1U9-3", start: 21.92 },
            { i: 4, id: "B1U9-4", start: 34.68 },
            { i: 5, id: "B1U9-5", start: 45.83 },
            { i: 6, id: "B1U9-6", start: 56.79 },
            { i: 7, id: "B1U9-7", start: 67.49 },
            { i: 8, id: "B1U9-8", start: 79.24 },
            { i: 9, id: "B1U9-9", start: 91.5 },
            { i: 10, id: "B1U9-10", start: 102.76 },
            { i: 11, id: "B1U9-11", start: 115.62 },
            { i: 12, id: "B1U9-12", start: 128.52 },
            { i: 13, id: "B1U9-13", start: 140.21 },
            { i: 14, id: "B1U9-14", start: 149.98 },
            { i: 15, id: "B1U9-15", start: 161.18 },
            { i: 16, id: "B1U9-16", start: 172.83 },
            { i: 17, id: "B1U9-17", start: 184.15 },
            { i: 18, id: "B1U9-18", start: 196.43 },
            { i: 19, id: "B1U9-19", start: 207.1 },
            { i: 20, id: "B1U9-20", start: 218.45 },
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
            { i: 36, id: "B1U9-36", start: 402.78 },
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
    "duration": 7248.79,
    "gap": 3.0,
    "units": [
        {
            "unit": "B1U1",
            "start": 0.0,
            "duration": 725.49,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D69",
                    "start": 0.0,
                    "duration": 103.46,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 0.0
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 1.87
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 6.22
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 10.69
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 15.16
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 20.79
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 24.22
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 27.57
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 32.28
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 34.47
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 38.98
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 43.33
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 46.36
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 50.51
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 53.74
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 58.41
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 62.28
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 66.63
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 72.86
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 77.05
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 81.6
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 87.03
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 92.46
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 97.22
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D70",
                    "start": 106.46,
                    "duration": 112.61,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 106.46
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 108.45
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 113.8
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 116.19
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 120.86
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 124.53
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 129.28
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 132.35
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 136.66
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 138.97
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 143.24
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 146.11
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 148.86
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 151.29
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 155.84
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 158.15
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 162.86
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 165.29
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 169.68
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 171.47
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 176.78
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 179.61
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 184.56
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 187.91
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 192.58
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 195.45
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 198.88
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 201.19
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 205.46
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 208.65
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 213.08
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 215.59
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D71",
                    "start": 222.07,
                    "duration": 78.39,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 222.07
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 224.18
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 228.33
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 230.68
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 235.87
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 238.82
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 243.29
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 245.4
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 249.75
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 252.7
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 256.49
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 259.68
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 264.35
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 266.34
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 269.89
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 273.6
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 276.75
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 279.7
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 284.01
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 287.44
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 293.07
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 295.34
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 303.46,
                    "duration": 422.03,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U1-1",
                            "start": 303.46
                        },
                        {
                            "i": 2,
                            "id": "B1U1-2",
                            "start": 315.53
                        },
                        {
                            "i": 3,
                            "id": "B1U1-3",
                            "start": 328.42
                        },
                        {
                            "i": 4,
                            "id": "B1U1-4",
                            "start": 341.06
                        },
                        {
                            "i": 5,
                            "id": "B1U1-5",
                            "start": 352.99
                        },
                        {
                            "i": 6,
                            "id": "B1U1-6",
                            "start": 364.89
                        },
                        {
                            "i": 7,
                            "id": "B1U1-7",
                            "start": 375.35
                        },
                        {
                            "i": 8,
                            "id": "B1U1-8",
                            "start": 387.11
                        },
                        {
                            "i": 9,
                            "id": "B1U1-9",
                            "start": 398.69
                        },
                        {
                            "i": 10,
                            "id": "B1U1-10",
                            "start": 409.86
                        },
                        {
                            "i": 11,
                            "id": "B1U1-11",
                            "start": 422.26
                        },
                        {
                            "i": 12,
                            "id": "B1U1-12",
                            "start": 435.18
                        },
                        {
                            "i": 13,
                            "id": "B1U1-13",
                            "start": 446.07
                        },
                        {
                            "i": 14,
                            "id": "B1U1-14",
                            "start": 458.47
                        },
                        {
                            "i": 15,
                            "id": "B1U1-15",
                            "start": 470.44
                        },
                        {
                            "i": 16,
                            "id": "B1U1-16",
                            "start": 484.15
                        },
                        {
                            "i": 17,
                            "id": "B1U1-17",
                            "start": 495.27
                        },
                        {
                            "i": 18,
                            "id": "B1U1-18",
                            "start": 506.79
                        },
                        {
                            "i": 19,
                            "id": "B1U1-19",
                            "start": 516.81
                        },
                        {
                            "i": 20,
                            "id": "B1U1-20",
                            "start": 528.58
                        },
                        {
                            "i": 21,
                            "id": "B1U1-21",
                            "start": 539.73
                        },
                        {
                            "i": 22,
                            "id": "B1U1-22",
                            "start": 552.23
                        },
                        {
                            "i": 23,
                            "id": "B1U1-23",
                            "start": 562.86
                        },
                        {
                            "i": 24,
                            "id": "B1U1-24",
                            "start": 574.54
                        },
                        {
                            "i": 25,
                            "id": "B1U1-25",
                            "start": 586.85
                        },
                        {
                            "i": 26,
                            "id": "B1U1-26",
                            "start": 597.49
                        },
                        {
                            "i": 27,
                            "id": "B1U1-27",
                            "start": 610.6
                        },
                        {
                            "i": 28,
                            "id": "B1U1-28",
                            "start": 623.28
                        },
                        {
                            "i": 29,
                            "id": "B1U1-29",
                            "start": 635.66
                        },
                        {
                            "i": 30,
                            "id": "B1U1-30",
                            "start": 646.88
                        },
                        {
                            "i": 31,
                            "id": "B1U1-31",
                            "start": 658.21
                        },
                        {
                            "i": 32,
                            "id": "B1U1-32",
                            "start": 669.99
                        },
                        {
                            "i": 33,
                            "id": "B1U1-33",
                            "start": 682.23
                        },
                        {
                            "i": 34,
                            "id": "B1U1-34",
                            "start": 694.19
                        },
                        {
                            "i": 35,
                            "id": "B1U1-35",
                            "start": 705.92
                        },
                        {
                            "i": 36,
                            "id": "B1U1-36",
                            "start": 716.93
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U2",
            "start": 728.49,
            "duration": 615.07,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D72",
                    "start": 728.49,
                    "duration": 74.35,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 728.49
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 730.96
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 734.67
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 738.14
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 741.85
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 745.0
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 748.75
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 751.42
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 754.97
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 758.32
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 762.47
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 765.38
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 768.73
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 771.48
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 775.11
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 779.42
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 784.09
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 787.96
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 791.03
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 793.34
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 796.21
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 800.04
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D73",
                    "start": 805.84,
                    "duration": 88.23,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 805.84
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 808.23
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 810.62
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 812.81
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 815.0
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 817.31
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 822.78
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 825.29
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 828.88
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 831.15
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 834.18
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 836.37
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 841.52
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 843.55
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 847.46
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 849.65
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 853.16
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 854.79
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 857.74
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 859.85
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 863.04
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 865.31
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 867.86
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 870.49
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 873.48
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 875.95
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 880.86
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 883.25
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 888.28
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 890.51
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D74",
                    "start": 897.07,
                    "duration": 64.29,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 897.07
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 899.82
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 902.61
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 904.52
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 908.91
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 911.5
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 914.33
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 916.32
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 922.47
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 926.74
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 930.81
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 933.48
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 936.39
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 938.74
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 942.01
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 945.88
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 950.43
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 952.9
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 955.85
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 958.12
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 964.36,
                    "duration": 379.2,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U2-1",
                            "start": 964.36
                        },
                        {
                            "i": 2,
                            "id": "B1U2-2",
                            "start": 975.97
                        },
                        {
                            "i": 3,
                            "id": "B1U2-3",
                            "start": 986.7
                        },
                        {
                            "i": 4,
                            "id": "B1U2-4",
                            "start": 996.86
                        },
                        {
                            "i": 5,
                            "id": "B1U2-5",
                            "start": 1006.5
                        },
                        {
                            "i": 6,
                            "id": "B1U2-6",
                            "start": 1016.32
                        },
                        {
                            "i": 7,
                            "id": "B1U2-7",
                            "start": 1026.35
                        },
                        {
                            "i": 8,
                            "id": "B1U2-8",
                            "start": 1037.75
                        },
                        {
                            "i": 9,
                            "id": "B1U2-9",
                            "start": 1048.84
                        },
                        {
                            "i": 10,
                            "id": "B1U2-10",
                            "start": 1059.19
                        },
                        {
                            "i": 11,
                            "id": "B1U2-11",
                            "start": 1068.94
                        },
                        {
                            "i": 12,
                            "id": "B1U2-12",
                            "start": 1079.37
                        },
                        {
                            "i": 13,
                            "id": "B1U2-13",
                            "start": 1088.95
                        },
                        {
                            "i": 14,
                            "id": "B1U2-14",
                            "start": 1101.09
                        },
                        {
                            "i": 15,
                            "id": "B1U2-15",
                            "start": 1113.3
                        },
                        {
                            "i": 16,
                            "id": "B1U2-16",
                            "start": 1123.99
                        },
                        {
                            "i": 17,
                            "id": "B1U2-17",
                            "start": 1134.92
                        },
                        {
                            "i": 18,
                            "id": "B1U2-18",
                            "start": 1144.74
                        },
                        {
                            "i": 19,
                            "id": "B1U2-19",
                            "start": 1155.93
                        },
                        {
                            "i": 20,
                            "id": "B1U2-20",
                            "start": 1167.69
                        },
                        {
                            "i": 21,
                            "id": "B1U2-21",
                            "start": 1177.46
                        },
                        {
                            "i": 22,
                            "id": "B1U2-22",
                            "start": 1188.52
                        },
                        {
                            "i": 23,
                            "id": "B1U2-23",
                            "start": 1198.61
                        },
                        {
                            "i": 24,
                            "id": "B1U2-24",
                            "start": 1209.17
                        },
                        {
                            "i": 25,
                            "id": "B1U2-25",
                            "start": 1221.3
                        },
                        {
                            "i": 26,
                            "id": "B1U2-26",
                            "start": 1232.32
                        },
                        {
                            "i": 27,
                            "id": "B1U2-27",
                            "start": 1243.16
                        },
                        {
                            "i": 28,
                            "id": "B1U2-28",
                            "start": 1253.52
                        },
                        {
                            "i": 29,
                            "id": "B1U2-29",
                            "start": 1264.19
                        },
                        {
                            "i": 30,
                            "id": "B1U2-30",
                            "start": 1273.85
                        },
                        {
                            "i": 31,
                            "id": "B1U2-31",
                            "start": 1283.79
                        },
                        {
                            "i": 32,
                            "id": "B1U2-32",
                            "start": 1295.16
                        },
                        {
                            "i": 33,
                            "id": "B1U2-33",
                            "start": 1305.33
                        },
                        {
                            "i": 34,
                            "id": "B1U2-34",
                            "start": 1315.06
                        },
                        {
                            "i": 35,
                            "id": "B1U2-35",
                            "start": 1325.19
                        },
                        {
                            "i": 36,
                            "id": "B1U2-36",
                            "start": 1335.39
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U3",
            "start": 1346.56,
            "duration": 648.08,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D75",
                    "start": 1346.56,
                    "duration": 69.58,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 1346.56
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 1349.83
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 1353.38
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 1355.57
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 1358.32
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 1360.79
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 1366.78
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 1369.17
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 1374.4
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 1376.43
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 1378.58
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 1380.33
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 1387.48
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 1390.75
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 1393.62
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 1396.21
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 1400.11
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 1401.82
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 1404.73
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 1406.92
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 1411.91
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 1413.7
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D76",
                    "start": 1419.13,
                    "duration": 107.5,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 1419.13
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 1421.44
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 1425.83
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 1427.5
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 1431.09
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 1434.16
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 1438.51
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 1440.7
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 1444.61
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 1447.56
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 1451.67
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 1453.58
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 1458.29
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 1460.32
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 1463.95
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 1465.9
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 1468.37
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 1470.6
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 1477.43
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 1480.18
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 1485.25
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 1488.08
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 1491.79
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 1497.54
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 1503.41
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 1508.19
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 1512.74
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 1515.49
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 1519.08
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 1520.47
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D77",
                    "start": 1529.63,
                    "duration": 81.41,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 1529.63
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 1535.74
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 1538.81
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 1543.84
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 1548.15
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 1550.14
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 1553.33
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 1556.04
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 1561.31
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 1563.7
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 1568.29
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 1574.04
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 1577.87
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 1582.66
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 1585.85
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 1591.08
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 1597.07
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 1601.22
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 1603.89
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 1607.16
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 1614.04,
                    "duration": 380.59,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U3-1",
                            "start": 1614.04
                        },
                        {
                            "i": 2,
                            "id": "B1U3-2",
                            "start": 1623.86
                        },
                        {
                            "i": 3,
                            "id": "B1U3-3",
                            "start": 1635.15
                        },
                        {
                            "i": 4,
                            "id": "B1U3-4",
                            "start": 1645.69
                        },
                        {
                            "i": 5,
                            "id": "B1U3-5",
                            "start": 1656.44
                        },
                        {
                            "i": 6,
                            "id": "B1U3-6",
                            "start": 1667.36
                        },
                        {
                            "i": 7,
                            "id": "B1U3-7",
                            "start": 1677.66
                        },
                        {
                            "i": 8,
                            "id": "B1U3-8",
                            "start": 1687.81
                        },
                        {
                            "i": 9,
                            "id": "B1U3-9",
                            "start": 1698.97
                        },
                        {
                            "i": 10,
                            "id": "B1U3-10",
                            "start": 1709.27
                        },
                        {
                            "i": 11,
                            "id": "B1U3-11",
                            "start": 1720.31
                        },
                        {
                            "i": 12,
                            "id": "B1U3-12",
                            "start": 1731.08
                        },
                        {
                            "i": 13,
                            "id": "B1U3-13",
                            "start": 1741.28
                        },
                        {
                            "i": 14,
                            "id": "B1U3-14",
                            "start": 1754.03
                        },
                        {
                            "i": 15,
                            "id": "B1U3-15",
                            "start": 1765.11
                        },
                        {
                            "i": 16,
                            "id": "B1U3-16",
                            "start": 1776.18
                        },
                        {
                            "i": 17,
                            "id": "B1U3-17",
                            "start": 1786.54
                        },
                        {
                            "i": 18,
                            "id": "B1U3-18",
                            "start": 1798.39
                        },
                        {
                            "i": 19,
                            "id": "B1U3-19",
                            "start": 1809.08
                        },
                        {
                            "i": 20,
                            "id": "B1U3-20",
                            "start": 1820.14
                        },
                        {
                            "i": 21,
                            "id": "B1U3-21",
                            "start": 1829.91
                        },
                        {
                            "i": 22,
                            "id": "B1U3-22",
                            "start": 1840.02
                        },
                        {
                            "i": 23,
                            "id": "B1U3-23",
                            "start": 1851.21
                        },
                        {
                            "i": 24,
                            "id": "B1U3-24",
                            "start": 1861.58
                        },
                        {
                            "i": 25,
                            "id": "B1U3-25",
                            "start": 1872.47
                        },
                        {
                            "i": 26,
                            "id": "B1U3-26",
                            "start": 1883.23
                        },
                        {
                            "i": 27,
                            "id": "B1U3-27",
                            "start": 1893.86
                        },
                        {
                            "i": 28,
                            "id": "B1U3-28",
                            "start": 1904.49
                        },
                        {
                            "i": 29,
                            "id": "B1U3-29",
                            "start": 1913.77
                        },
                        {
                            "i": 30,
                            "id": "B1U3-30",
                            "start": 1923.69
                        },
                        {
                            "i": 31,
                            "id": "B1U3-31",
                            "start": 1934.1
                        },
                        {
                            "i": 32,
                            "id": "B1U3-32",
                            "start": 1944.21
                        },
                        {
                            "i": 33,
                            "id": "B1U3-33",
                            "start": 1954.14
                        },
                        {
                            "i": 34,
                            "id": "B1U3-34",
                            "start": 1965.27
                        },
                        {
                            "i": 35,
                            "id": "B1U3-35",
                            "start": 1975.42
                        },
                        {
                            "i": 36,
                            "id": "B1U3-36",
                            "start": 1985.62
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U4",
            "start": 1997.63,
            "duration": 773.06,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D78",
                    "start": 1997.63,
                    "duration": 101.79,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 1997.63
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 2001.1
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 2004.93
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 2006.92
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 2011.19
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 2012.74
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 2016.57
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 2019.2
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 2022.99
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 2026.66
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 2030.01
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 2034.64
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 2038.91
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 2043.9
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 2047.25
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 2053.68
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 2057.99
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 2063.58
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 2069.33
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 2074.76
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 2076.47
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 2080.82
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 2085.89
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 2090.56
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 2095.27
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 2097.26
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D79",
                    "start": 2102.42,
                    "duration": 129.31,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 2102.42
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 2106.37
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 2109.8
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 2112.75
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 2117.98
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 2120.45
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 2125.8
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 2130.39
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 2136.02
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 2138.89
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 2142.84
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 2146.67
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 2153.5
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 2157.61
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 2161.32
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 2163.31
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 2167.62
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 2170.33
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 2174.96
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 2183.19
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 2185.94
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 2193.89
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 2197.96
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 2202.87
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 2208.86
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 2212.17
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 2216.32
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 2220.43
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 2223.86
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 2227.73
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D80",
                    "start": 2234.73,
                    "duration": 138.03,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 2234.73
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 2238.32
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 2242.75
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 2246.78
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 2248.89
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 2251.12
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 2253.79
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 2259.86
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 2265.65
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 2268.0
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 2272.55
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 2276.42
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 2279.77
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 2288.28
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 2293.19
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 2296.74
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 2300.45
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 2305.0
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 2309.07
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 2312.86
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 2318.01
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 2321.64
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 2327.71
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 2331.52
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 2335.79
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 2339.5
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 2345.01
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 2346.24
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 2350.67
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 2354.86
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 2357.93
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 2364.76
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 2369.67
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 2375.76,
                    "duration": 394.93,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U4-1",
                            "start": 2375.76
                        },
                        {
                            "i": 2,
                            "id": "B1U4-2",
                            "start": 2387.48
                        },
                        {
                            "i": 3,
                            "id": "B1U4-3",
                            "start": 2398.5
                        },
                        {
                            "i": 4,
                            "id": "B1U4-4",
                            "start": 2409.3
                        },
                        {
                            "i": 5,
                            "id": "B1U4-5",
                            "start": 2419.98
                        },
                        {
                            "i": 6,
                            "id": "B1U4-6",
                            "start": 2431.4
                        },
                        {
                            "i": 7,
                            "id": "B1U4-7",
                            "start": 2441.91
                        },
                        {
                            "i": 8,
                            "id": "B1U4-8",
                            "start": 2452.92
                        },
                        {
                            "i": 9,
                            "id": "B1U4-9",
                            "start": 2462.38
                        },
                        {
                            "i": 10,
                            "id": "B1U4-10",
                            "start": 2473.86
                        },
                        {
                            "i": 11,
                            "id": "B1U4-11",
                            "start": 2484.77
                        },
                        {
                            "i": 12,
                            "id": "B1U4-12",
                            "start": 2494.85
                        },
                        {
                            "i": 13,
                            "id": "B1U4-13",
                            "start": 2505.41
                        },
                        {
                            "i": 14,
                            "id": "B1U4-14",
                            "start": 2516.96
                        },
                        {
                            "i": 15,
                            "id": "B1U4-15",
                            "start": 2528.31
                        },
                        {
                            "i": 16,
                            "id": "B1U4-16",
                            "start": 2538.98
                        },
                        {
                            "i": 17,
                            "id": "B1U4-17",
                            "start": 2550.77
                        },
                        {
                            "i": 18,
                            "id": "B1U4-18",
                            "start": 2562.28
                        },
                        {
                            "i": 19,
                            "id": "B1U4-19",
                            "start": 2574.72
                        },
                        {
                            "i": 20,
                            "id": "B1U4-20",
                            "start": 2585.87
                        },
                        {
                            "i": 21,
                            "id": "B1U4-21",
                            "start": 2597.22
                        },
                        {
                            "i": 22,
                            "id": "B1U4-22",
                            "start": 2607.73
                        },
                        {
                            "i": 23,
                            "id": "B1U4-23",
                            "start": 2617.66
                        },
                        {
                            "i": 24,
                            "id": "B1U4-24",
                            "start": 2629.44
                        },
                        {
                            "i": 25,
                            "id": "B1U4-25",
                            "start": 2641.72
                        },
                        {
                            "i": 26,
                            "id": "B1U4-26",
                            "start": 2652.09
                        },
                        {
                            "i": 27,
                            "id": "B1U4-27",
                            "start": 2662.88
                        },
                        {
                            "i": 28,
                            "id": "B1U4-28",
                            "start": 2673.53
                        },
                        {
                            "i": 29,
                            "id": "B1U4-29",
                            "start": 2684.25
                        },
                        {
                            "i": 30,
                            "id": "B1U4-30",
                            "start": 2695.56
                        },
                        {
                            "i": 31,
                            "id": "B1U4-31",
                            "start": 2705.4
                        },
                        {
                            "i": 32,
                            "id": "B1U4-32",
                            "start": 2715.84
                        },
                        {
                            "i": 33,
                            "id": "B1U4-33",
                            "start": 2727.4
                        },
                        {
                            "i": 34,
                            "id": "B1U4-34",
                            "start": 2739.55
                        },
                        {
                            "i": 35,
                            "id": "B1U4-35",
                            "start": 2751.62
                        },
                        {
                            "i": 36,
                            "id": "B1U4-36",
                            "start": 2761.86
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U5",
            "start": 2773.69,
            "duration": 838.44,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D81",
                    "start": 2773.69,
                    "duration": 139.23,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 2773.69
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 2778.52
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 2784.43
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 2788.9
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 2792.33
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 2796.52
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 2800.43
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 2805.82
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 2811.01
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 2816.72
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 2820.71
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 2823.82
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 2828.81
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 2832.88
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 2837.75
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 2841.94
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 2846.41
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 2849.4
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 2852.59
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 2857.3
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 2861.65
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 2867.16
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 2872.51
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 2876.18
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 2886.41
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 2889.44
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 2894.55
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 2898.66
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 2903.93
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 2906.44
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D82",
                    "start": 2915.92,
                    "duration": 143.25,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 2915.92
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 2918.55
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 2922.66
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 2926.57
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 2929.56
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 2934.55
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 2938.66
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 2943.85
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 2947.68
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 2949.79
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 2955.62
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 2958.61
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 2963.72
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 2965.59
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 2970.98
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 2976.41
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 2980.72
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 2985.71
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 2989.86
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 2992.41
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 2997.76
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 3002.55
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 3007.26
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 3010.13
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 3015.84
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 3018.55
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 3022.46
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 3025.25
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 3029.0
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 3032.15
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 3036.02
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 3039.49
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 3043.24
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 3046.51
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 3051.34
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 3055.21
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D83",
                    "start": 3062.17,
                    "duration": 122.39,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 3062.17
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 3064.36
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 3068.39
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 3072.7
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 3080.73
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 3083.96
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 3087.15
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 3089.5
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 3094.65
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 3098.0
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 3102.27
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 3105.5
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 3111.29
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 3113.28
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 3118.55
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 3121.38
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 3125.37
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 3128.32
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 3133.47
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 3136.66
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 3141.17
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 3144.88
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 3151.15
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 3152.78
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 3158.01
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 3161.6
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 3169.19
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 3174.3
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 3177.33
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 3180.68
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 3187.56,
                    "duration": 424.57,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U5-1",
                            "start": 3187.56
                        },
                        {
                            "i": 2,
                            "id": "B1U5-2",
                            "start": 3200.98
                        },
                        {
                            "i": 3,
                            "id": "B1U5-3",
                            "start": 3215.91
                        },
                        {
                            "i": 4,
                            "id": "B1U5-4",
                            "start": 3227.98
                        },
                        {
                            "i": 5,
                            "id": "B1U5-5",
                            "start": 3240.61
                        },
                        {
                            "i": 6,
                            "id": "B1U5-6",
                            "start": 3251.04
                        },
                        {
                            "i": 7,
                            "id": "B1U5-7",
                            "start": 3261.48
                        },
                        {
                            "i": 8,
                            "id": "B1U5-8",
                            "start": 3274.09
                        },
                        {
                            "i": 9,
                            "id": "B1U5-9",
                            "start": 3285.16
                        },
                        {
                            "i": 10,
                            "id": "B1U5-10",
                            "start": 3297.43
                        },
                        {
                            "i": 11,
                            "id": "B1U5-11",
                            "start": 3308.63
                        },
                        {
                            "i": 12,
                            "id": "B1U5-12",
                            "start": 3321.51
                        },
                        {
                            "i": 13,
                            "id": "B1U5-13",
                            "start": 3332.97
                        },
                        {
                            "i": 14,
                            "id": "B1U5-14",
                            "start": 3344.04
                        },
                        {
                            "i": 15,
                            "id": "B1U5-15",
                            "start": 3356.19
                        },
                        {
                            "i": 16,
                            "id": "B1U5-16",
                            "start": 3368.73
                        },
                        {
                            "i": 17,
                            "id": "B1U5-17",
                            "start": 3379.86
                        },
                        {
                            "i": 18,
                            "id": "B1U5-18",
                            "start": 3390.81
                        },
                        {
                            "i": 19,
                            "id": "B1U5-19",
                            "start": 3403.81
                        },
                        {
                            "i": 20,
                            "id": "B1U5-20",
                            "start": 3416.32
                        },
                        {
                            "i": 21,
                            "id": "B1U5-21",
                            "start": 3428.57
                        },
                        {
                            "i": 22,
                            "id": "B1U5-22",
                            "start": 3439.93
                        },
                        {
                            "i": 23,
                            "id": "B1U5-23",
                            "start": 3451.39
                        },
                        {
                            "i": 24,
                            "id": "B1U5-24",
                            "start": 3462.13
                        },
                        {
                            "i": 25,
                            "id": "B1U5-25",
                            "start": 3473.58
                        },
                        {
                            "i": 26,
                            "id": "B1U5-26",
                            "start": 3484.91
                        },
                        {
                            "i": 27,
                            "id": "B1U5-27",
                            "start": 3497.33
                        },
                        {
                            "i": 28,
                            "id": "B1U5-28",
                            "start": 3508.31
                        },
                        {
                            "i": 29,
                            "id": "B1U5-29",
                            "start": 3522.28
                        },
                        {
                            "i": 30,
                            "id": "B1U5-30",
                            "start": 3532.68
                        },
                        {
                            "i": 31,
                            "id": "B1U5-31",
                            "start": 3544.49
                        },
                        {
                            "i": 32,
                            "id": "B1U5-32",
                            "start": 3557.12
                        },
                        {
                            "i": 33,
                            "id": "B1U5-33",
                            "start": 3569.64
                        },
                        {
                            "i": 34,
                            "id": "B1U5-34",
                            "start": 3581.03
                        },
                        {
                            "i": 35,
                            "id": "B1U5-35",
                            "start": 3592.78
                        },
                        {
                            "i": 36,
                            "id": "B1U5-36",
                            "start": 3602.48
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U6",
            "start": 3615.13,
            "duration": 830.41,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D84",
                    "start": 3615.13,
                    "duration": 116.75,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 3615.13
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 3618.88
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 3623.27
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 3628.26
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 3633.25
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 3635.52
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 3639.95
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 3642.38
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 3646.57
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 3649.08
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 3652.63
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 3654.26
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 3656.97
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 3660.6
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 3664.87
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 3667.74
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 3671.69
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 3673.6
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 3678.19
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 3680.42
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 3684.61
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 3687.28
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 3692.15
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 3694.58
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 3699.01
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 3703.28
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 3705.95
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 3708.14
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 3712.45
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 3717.72
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 3721.99
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 3723.7
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 3726.85
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 3729.84
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D85",
                    "start": 3734.88,
                    "duration": 120.25,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 3734.88
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 3737.55
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 3739.62
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 3742.65
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 3744.36
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 3748.15
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 3751.5
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 3755.25
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 3758.2
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 3762.67
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 3765.78
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 3769.13
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 3773.16
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 3777.59
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 3779.9
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 3783.37
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 3787.84
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 3791.95
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 3794.78
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 3798.93
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 3801.04
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 3804.55
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 3808.14
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 3810.53
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 3812.88
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 3815.91
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 3819.3
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 3822.25
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 3824.48
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 3827.31
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 3830.06
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 3833.93
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 3836.8
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 3841.43
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 3845.18
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 3852.81
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D86",
                    "start": 3858.13,
                    "duration": 162.13,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 3858.13
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 3860.76
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 3863.43
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 3867.1
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 3869.57
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 3873.6
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 3876.55
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 3881.18
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 3883.33
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 3887.64
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 3893.55
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 3897.42
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 3900.57
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 3904.64
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 3906.27
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 3909.86
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 3914.09
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 3918.24
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 3921.39
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 3926.02
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 3928.53
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 3931.88
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 3934.99
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 3937.34
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 3940.65
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 3943.96
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 3946.23
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 3950.06
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 3953.81
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 3957.76
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 3959.07
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 3965.34
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 3969.21
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 3975.6
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 3982.79
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 3985.14
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 3991.61
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 3996.88
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 3998.95
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 4001.02
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 4005.45
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 4009.0
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 4013.03
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 4017.62
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 4023.26,
                    "duration": 422.28,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U6-1",
                            "start": 4023.26
                        },
                        {
                            "i": 2,
                            "id": "B1U6-2",
                            "start": 4037.2
                        },
                        {
                            "i": 3,
                            "id": "B1U6-3",
                            "start": 4048.86
                        },
                        {
                            "i": 4,
                            "id": "B1U6-4",
                            "start": 4060.82
                        },
                        {
                            "i": 5,
                            "id": "B1U6-5",
                            "start": 4073.63
                        },
                        {
                            "i": 6,
                            "id": "B1U6-6",
                            "start": 4087.41
                        },
                        {
                            "i": 7,
                            "id": "B1U6-7",
                            "start": 4102.38
                        },
                        {
                            "i": 8,
                            "id": "B1U6-8",
                            "start": 4115.12
                        },
                        {
                            "i": 9,
                            "id": "B1U6-9",
                            "start": 4125.44
                        },
                        {
                            "i": 10,
                            "id": "B1U6-10",
                            "start": 4136.51
                        },
                        {
                            "i": 11,
                            "id": "B1U6-11",
                            "start": 4148.13
                        },
                        {
                            "i": 12,
                            "id": "B1U6-12",
                            "start": 4160.7
                        },
                        {
                            "i": 13,
                            "id": "B1U6-13",
                            "start": 4172.79
                        },
                        {
                            "i": 14,
                            "id": "B1U6-14",
                            "start": 4186.39
                        },
                        {
                            "i": 15,
                            "id": "B1U6-15",
                            "start": 4198.15
                        },
                        {
                            "i": 16,
                            "id": "B1U6-16",
                            "start": 4209.43
                        },
                        {
                            "i": 17,
                            "id": "B1U6-17",
                            "start": 4221.64
                        },
                        {
                            "i": 18,
                            "id": "B1U6-18",
                            "start": 4233.13
                        },
                        {
                            "i": 19,
                            "id": "B1U6-19",
                            "start": 4245.45
                        },
                        {
                            "i": 20,
                            "id": "B1U6-20",
                            "start": 4256.85
                        },
                        {
                            "i": 21,
                            "id": "B1U6-21",
                            "start": 4269.62
                        },
                        {
                            "i": 22,
                            "id": "B1U6-22",
                            "start": 4282.36
                        },
                        {
                            "i": 23,
                            "id": "B1U6-23",
                            "start": 4294.31
                        },
                        {
                            "i": 24,
                            "id": "B1U6-24",
                            "start": 4307.62
                        },
                        {
                            "i": 25,
                            "id": "B1U6-25",
                            "start": 4317.83
                        },
                        {
                            "i": 26,
                            "id": "B1U6-26",
                            "start": 4330.43
                        },
                        {
                            "i": 27,
                            "id": "B1U6-27",
                            "start": 4341.14
                        },
                        {
                            "i": 28,
                            "id": "B1U6-28",
                            "start": 4352.61
                        },
                        {
                            "i": 29,
                            "id": "B1U6-29",
                            "start": 4364.15
                        },
                        {
                            "i": 30,
                            "id": "B1U6-30",
                            "start": 4375.81
                        },
                        {
                            "i": 31,
                            "id": "B1U6-31",
                            "start": 4388.2
                        },
                        {
                            "i": 32,
                            "id": "B1U6-32",
                            "start": 4398.91
                        },
                        {
                            "i": 33,
                            "id": "B1U6-33",
                            "start": 4409.49
                        },
                        {
                            "i": 34,
                            "id": "B1U6-34",
                            "start": 4420.89
                        },
                        {
                            "i": 35,
                            "id": "B1U6-35",
                            "start": 4435.1
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U7",
            "start": 4448.54,
            "duration": 931.32,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D87",
                    "start": 4448.54,
                    "duration": 211.44,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4448.54
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4450.89
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4454.88
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4457.59
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4463.18
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4465.53
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4471.72
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4474.19
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4477.82
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4480.41
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4484.84
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4488.11
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 4492.66
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 4495.21
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 4500.04
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 4502.35
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 4507.58
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 4510.09
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 4515.4
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 4518.11
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 4523.78
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 4525.89
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 4530.72
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 4532.71
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 4537.22
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 4540.25
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 4545.0
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 4547.63
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 4553.78
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 4555.89
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 4561.04
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 4563.43
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 4568.38
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 4571.05
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 4576.16
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 4579.31
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 4586.54
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 4589.37
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 4594.68
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 4598.83
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 4602.26
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 4605.33
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 4610.28
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 4612.67
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 4615.9
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 4618.33
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 4621.88
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 4624.63
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 4628.38
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 4631.01
                        },
                        {
                            "i": 50,
                            "who": "A",
                            "start": 4636.16
                        },
                        {
                            "i": 51,
                            "who": "B",
                            "start": 4638.95
                        },
                        {
                            "i": 52,
                            "who": "A",
                            "start": 4641.02
                        },
                        {
                            "i": 53,
                            "who": "B",
                            "start": 4643.73
                        },
                        {
                            "i": 54,
                            "who": "A",
                            "start": 4648.56
                        },
                        {
                            "i": 55,
                            "who": "B",
                            "start": 4651.39
                        },
                        {
                            "i": 56,
                            "who": "A",
                            "start": 4656.18
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D88",
                    "start": 4662.98,
                    "duration": 133.51,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4662.98
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4665.61
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4667.44
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4671.79
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4673.34
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4676.73
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4679.04
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4682.51
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4686.54
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4694.13
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4696.28
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4703.23
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 4707.22
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 4710.37
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 4713.08
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 4718.51
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 4721.46
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 4728.13
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 4733.96
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 4736.39
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 4740.94
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 4744.49
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 4749.16
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 4751.59
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 4754.94
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 4758.05
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 4762.28
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 4765.15
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 4769.66
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 4772.61
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 4778.6
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 4784.99
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 4788.94
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 4791.89
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D89",
                    "start": 4799.49,
                    "duration": 186.21,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 4799.49
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 4801.68
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 4804.39
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 4808.18
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 4810.21
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 4814.52
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 4820.43
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 4822.3
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 4825.21
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 4827.48
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 4832.31
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 4835.3
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 4840.77
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 4844.12
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 4852.39
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 4854.74
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 4863.13
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 4864.92
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 4870.11
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 4873.06
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 4877.25
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 4879.84
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 4884.55
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 4886.18
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 4891.45
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 4894.32
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 4900.11
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 4902.14
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 4910.25
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 4912.88
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 4918.71
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 4922.66
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 4926.89
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 4928.92
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 4933.67
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 4935.78
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 4940.77
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 4944.32
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 4948.91
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 4950.62
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 4956.33
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 4958.32
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 4961.99
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 4964.42
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 4970.33
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 4972.88
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 4977.07
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 4980.1
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 4988.7,
                    "duration": 391.16,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U7-1",
                            "start": 4988.7
                        },
                        {
                            "i": 2,
                            "id": "B1U7-2",
                            "start": 5000.41
                        },
                        {
                            "i": 3,
                            "id": "B1U7-3",
                            "start": 5012.67
                        },
                        {
                            "i": 4,
                            "id": "B1U7-4",
                            "start": 5024.95
                        },
                        {
                            "i": 5,
                            "id": "B1U7-5",
                            "start": 5036.42
                        },
                        {
                            "i": 6,
                            "id": "B1U7-6",
                            "start": 5047.25
                        },
                        {
                            "i": 7,
                            "id": "B1U7-7",
                            "start": 5057.76
                        },
                        {
                            "i": 8,
                            "id": "B1U7-8",
                            "start": 5068.5
                        },
                        {
                            "i": 9,
                            "id": "B1U7-9",
                            "start": 5081.15
                        },
                        {
                            "i": 10,
                            "id": "B1U7-10",
                            "start": 5093.84
                        },
                        {
                            "i": 11,
                            "id": "B1U7-11",
                            "start": 5106.49
                        },
                        {
                            "i": 12,
                            "id": "B1U7-12",
                            "start": 5119.39
                        },
                        {
                            "i": 13,
                            "id": "B1U7-13",
                            "start": 5131.62
                        },
                        {
                            "i": 14,
                            "id": "B1U7-14",
                            "start": 5143.14
                        },
                        {
                            "i": 15,
                            "id": "B1U7-15",
                            "start": 5155.07
                        },
                        {
                            "i": 16,
                            "id": "B1U7-16",
                            "start": 5166.66
                        },
                        {
                            "i": 17,
                            "id": "B1U7-17",
                            "start": 5177.55
                        },
                        {
                            "i": 18,
                            "id": "B1U7-18",
                            "start": 5189.34
                        },
                        {
                            "i": 19,
                            "id": "B1U7-19",
                            "start": 5201.73
                        },
                        {
                            "i": 20,
                            "id": "B1U7-20",
                            "start": 5211.52
                        },
                        {
                            "i": 21,
                            "id": "B1U7-21",
                            "start": 5225.36
                        },
                        {
                            "i": 22,
                            "id": "B1U7-22",
                            "start": 5236.07
                        },
                        {
                            "i": 23,
                            "id": "B1U7-23",
                            "start": 5247.45
                        },
                        {
                            "i": 24,
                            "id": "B1U7-24",
                            "start": 5258.08
                        },
                        {
                            "i": 25,
                            "id": "B1U7-25",
                            "start": 5269.32
                        },
                        {
                            "i": 26,
                            "id": "B1U7-26",
                            "start": 5280.05
                        },
                        {
                            "i": 27,
                            "id": "B1U7-27",
                            "start": 5290.98
                        },
                        {
                            "i": 28,
                            "id": "B1U7-28",
                            "start": 5301.26
                        },
                        {
                            "i": 29,
                            "id": "B1U7-29",
                            "start": 5312.66
                        },
                        {
                            "i": 30,
                            "id": "B1U7-30",
                            "start": 5324.43
                        },
                        {
                            "i": 31,
                            "id": "B1U7-31",
                            "start": 5336.36
                        },
                        {
                            "i": 32,
                            "id": "B1U7-32",
                            "start": 5347.92
                        },
                        {
                            "i": 33,
                            "id": "B1U7-33",
                            "start": 5358.28
                        },
                        {
                            "i": 34,
                            "id": "B1U7-34",
                            "start": 5369.23
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U8",
            "start": 5382.86,
            "duration": 897.79,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D90",
                    "start": 5382.86,
                    "duration": 161.51,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 5382.86
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 5386.09
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 5389.84
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 5391.51
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 5396.46
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 5398.41
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 5402.4
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 5406.35
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 5410.22
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 5412.77
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 5417.28
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 5420.83
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 5425.14
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 5427.01
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 5431.44
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 5435.63
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 5441.74
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 5445.13
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 5449.52
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 5452.23
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 5455.74
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 5458.81
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 5463.08
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 5465.39
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 5469.42
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 5473.17
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 5477.16
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 5480.27
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 5483.46
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 5486.69
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 5490.56
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 5494.03
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 5498.14
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 5501.53
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 5504.12
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 5506.35
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 5510.46
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 5513.45
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 5517.08
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 5520.55
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 5524.7
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 5527.73
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 5530.68
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 5533.19
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 5537.1
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 5541.45
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D91",
                    "start": 5547.37,
                    "duration": 167.14,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 5547.37
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 5551.08
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 5554.51
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 5557.54
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 5561.25
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 5565.0
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 5567.51
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 5571.66
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 5574.85
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 5578.0
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 5581.27
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 5584.18
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 5588.85
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 5592.64
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 5594.83
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 5597.78
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 5601.05
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 5602.64
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 5607.27
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 5611.58
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 5614.85
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 5616.96
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 5619.79
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 5623.42
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 5624.73
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 5629.36
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 5631.47
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 5634.66
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 5638.41
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 5642.8
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 5645.07
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 5648.82
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 5651.25
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 5653.24
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 5656.59
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 5661.78
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 5665.13
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 5669.04
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 5670.95
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 5673.66
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 5678.49
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 5682.08
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 5684.99
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 5688.82
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 5691.49
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 5694.68
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 5698.47
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 5700.18
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 5704.33
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 5708.52
                        },
                        {
                            "i": 50,
                            "who": "A",
                            "start": 5712.15
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D92",
                    "start": 5717.51,
                    "duration": 169.79,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 5717.51
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 5721.7
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 5724.65
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 5727.4
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 5730.43
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 5734.46
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 5738.01
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 5742.28
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 5744.71
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 5747.14
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 5750.29
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 5754.32
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 5757.75
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 5761.06
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 5764.73
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 5767.8
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 5770.83
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 5774.86
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 5776.85
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 5781.08
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 5783.55
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 5786.34
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 5789.05
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 5794.0
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 5796.27
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 5800.3
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 5802.61
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 5806.04
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 5809.19
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 5812.78
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 5816.49
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 5819.24
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 5821.91
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 5826.38
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 5829.49
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 5833.56
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 5836.91
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 5841.14
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 5844.53
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 5847.88
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 5850.51
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 5853.58
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 5856.73
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 5859.24
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 5861.83
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 5867.94
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 5871.01
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 5874.6
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 5878.75
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 5884.46
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 5890.3,
                    "duration": 390.35,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U8-1",
                            "start": 5890.3
                        },
                        {
                            "i": 2,
                            "id": "B1U8-2",
                            "start": 5902.22
                        },
                        {
                            "i": 3,
                            "id": "B1U8-3",
                            "start": 5912.11
                        },
                        {
                            "i": 4,
                            "id": "B1U8-4",
                            "start": 5922.41
                        },
                        {
                            "i": 5,
                            "id": "B1U8-5",
                            "start": 5932.82
                        },
                        {
                            "i": 6,
                            "id": "B1U8-6",
                            "start": 5943.17
                        },
                        {
                            "i": 7,
                            "id": "B1U8-7",
                            "start": 5953.43
                        },
                        {
                            "i": 8,
                            "id": "B1U8-8",
                            "start": 5963.54
                        },
                        {
                            "i": 9,
                            "id": "B1U8-9",
                            "start": 5974.37
                        },
                        {
                            "i": 10,
                            "id": "B1U8-10",
                            "start": 5985.05
                        },
                        {
                            "i": 11,
                            "id": "B1U8-11",
                            "start": 5996.51
                        },
                        {
                            "i": 12,
                            "id": "B1U8-12",
                            "start": 6007.3
                        },
                        {
                            "i": 13,
                            "id": "B1U8-13",
                            "start": 6016.8
                        },
                        {
                            "i": 14,
                            "id": "B1U8-14",
                            "start": 6028.47
                        },
                        {
                            "i": 15,
                            "id": "B1U8-15",
                            "start": 6041.02
                        },
                        {
                            "i": 16,
                            "id": "B1U8-16",
                            "start": 6051.49
                        },
                        {
                            "i": 17,
                            "id": "B1U8-17",
                            "start": 6061.99
                        },
                        {
                            "i": 18,
                            "id": "B1U8-18",
                            "start": 6072.66
                        },
                        {
                            "i": 19,
                            "id": "B1U8-19",
                            "start": 6083.92
                        },
                        {
                            "i": 20,
                            "id": "B1U8-20",
                            "start": 6094.49
                        },
                        {
                            "i": 21,
                            "id": "B1U8-21",
                            "start": 6105.67
                        },
                        {
                            "i": 22,
                            "id": "B1U8-22",
                            "start": 6117.9
                        },
                        {
                            "i": 23,
                            "id": "B1U8-23",
                            "start": 6126.92
                        },
                        {
                            "i": 24,
                            "id": "B1U8-24",
                            "start": 6138.66
                        },
                        {
                            "i": 25,
                            "id": "B1U8-25",
                            "start": 6148.8
                        },
                        {
                            "i": 26,
                            "id": "B1U8-26",
                            "start": 6159.62
                        },
                        {
                            "i": 27,
                            "id": "B1U8-27",
                            "start": 6171.51
                        },
                        {
                            "i": 28,
                            "id": "B1U8-28",
                            "start": 6182.01
                        },
                        {
                            "i": 29,
                            "id": "B1U8-29",
                            "start": 6193.63
                        },
                        {
                            "i": 30,
                            "id": "B1U8-30",
                            "start": 6205.29
                        },
                        {
                            "i": 31,
                            "id": "B1U8-31",
                            "start": 6216.03
                        },
                        {
                            "i": 32,
                            "id": "B1U8-32",
                            "start": 6227.32
                        },
                        {
                            "i": 33,
                            "id": "B1U8-33",
                            "start": 6238.07
                        },
                        {
                            "i": 34,
                            "id": "B1U8-34",
                            "start": 6249.46
                        },
                        {
                            "i": 35,
                            "id": "B1U8-35",
                            "start": 6259.74
                        },
                        {
                            "i": 36,
                            "id": "B1U8-36",
                            "start": 6271.6
                        }
                    ]
                }
            ]
        },
        {
            "unit": "B1U9",
            "start": 6283.65,
            "duration": 965.14,
            "parts": [
                {
                    "kind": "talk",
                    "dialogue": "D93",
                    "start": 6283.65,
                    "duration": 189.72,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 6283.65
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 6286.48
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 6288.87
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 6293.58
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 6295.13
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 6299.36
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 6301.23
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 6304.42
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 6307.53
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 6311.0
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 6312.55
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 6316.1
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 6318.37
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 6322.76
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 6324.51
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 6328.38
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 6330.37
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 6334.2
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 6337.03
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 6341.62
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 6344.17
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 6349.8
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 6352.03
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 6358.3
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 6360.21
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 6363.52
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 6366.79
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 6372.46
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 6375.09
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 6378.6
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 6381.59
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 6386.46
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 6388.37
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 6392.12
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 6394.67
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 6398.54
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 6401.01
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 6405.68
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 6407.27
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 6410.66
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 6413.85
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 6417.44
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 6418.91
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 6422.9
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 6424.93
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 6430.12
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 6432.23
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 6435.62
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 6439.37
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 6443.12
                        },
                        {
                            "i": 50,
                            "who": "A",
                            "start": 6446.55
                        },
                        {
                            "i": 51,
                            "who": "B",
                            "start": 6450.3
                        },
                        {
                            "i": 52,
                            "who": "A",
                            "start": 6451.89
                        },
                        {
                            "i": 53,
                            "who": "B",
                            "start": 6459.0
                        },
                        {
                            "i": 54,
                            "who": "A",
                            "start": 6461.75
                        },
                        {
                            "i": 55,
                            "who": "B",
                            "start": 6468.06
                        },
                        {
                            "i": 56,
                            "who": "A",
                            "start": 6469.73
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D94",
                    "start": 6476.37,
                    "duration": 186.97,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 6476.37
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 6478.36
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 6483.43
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 6485.46
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 6490.13
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 6492.12
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 6496.79
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 6498.54
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 6503.61
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 6505.6
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 6511.23
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 6513.18
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 6518.13
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 6520.36
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 6524.31
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 6526.94
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 6531.21
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 6533.56
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 6539.63
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 6542.34
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 6547.17
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 6549.2
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 6553.79
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 6555.9
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 6559.61
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 6561.04
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 6566.95
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 6569.66
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 6573.29
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 6574.76
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 6578.27
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 6580.46
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 6584.49
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 6585.96
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 6589.71
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 6592.14
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 6597.61
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 6598.92
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 6602.07
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 6604.06
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 6608.69
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 6611.52
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 6616.23
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 6618.62
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 6623.17
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 6624.44
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 6628.75
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 6630.5
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 6634.49
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 6636.16
                        },
                        {
                            "i": 50,
                            "who": "A",
                            "start": 6642.47
                        },
                        {
                            "i": 51,
                            "who": "B",
                            "start": 6644.54
                        },
                        {
                            "i": 52,
                            "who": "A",
                            "start": 6649.45
                        },
                        {
                            "i": 53,
                            "who": "B",
                            "start": 6652.2
                        },
                        {
                            "i": 54,
                            "who": "A",
                            "start": 6657.59
                        },
                        {
                            "i": 55,
                            "who": "B",
                            "start": 6659.02
                        }
                    ]
                },
                {
                    "kind": "talk",
                    "dialogue": "D95",
                    "start": 6666.34,
                    "duration": 166.9,
                    "lines": [
                        {
                            "i": 0,
                            "who": "A",
                            "start": 6666.34
                        },
                        {
                            "i": 1,
                            "who": "B",
                            "start": 6669.45
                        },
                        {
                            "i": 2,
                            "who": "A",
                            "start": 6671.44
                        },
                        {
                            "i": 3,
                            "who": "B",
                            "start": 6674.95
                        },
                        {
                            "i": 4,
                            "who": "A",
                            "start": 6678.66
                        },
                        {
                            "i": 5,
                            "who": "B",
                            "start": 6682.17
                        },
                        {
                            "i": 6,
                            "who": "A",
                            "start": 6685.24
                        },
                        {
                            "i": 7,
                            "who": "B",
                            "start": 6689.39
                        },
                        {
                            "i": 8,
                            "who": "A",
                            "start": 6691.86
                        },
                        {
                            "i": 9,
                            "who": "B",
                            "start": 6697.77
                        },
                        {
                            "i": 10,
                            "who": "A",
                            "start": 6699.8
                        },
                        {
                            "i": 11,
                            "who": "B",
                            "start": 6703.67
                        },
                        {
                            "i": 12,
                            "who": "A",
                            "start": 6706.94
                        },
                        {
                            "i": 13,
                            "who": "B",
                            "start": 6710.93
                        },
                        {
                            "i": 14,
                            "who": "A",
                            "start": 6713.48
                        },
                        {
                            "i": 15,
                            "who": "B",
                            "start": 6715.15
                        },
                        {
                            "i": 16,
                            "who": "A",
                            "start": 6719.18
                        },
                        {
                            "i": 17,
                            "who": "B",
                            "start": 6722.93
                        },
                        {
                            "i": 18,
                            "who": "A",
                            "start": 6726.56
                        },
                        {
                            "i": 19,
                            "who": "B",
                            "start": 6730.99
                        },
                        {
                            "i": 20,
                            "who": "A",
                            "start": 6733.06
                        },
                        {
                            "i": 21,
                            "who": "B",
                            "start": 6737.37
                        },
                        {
                            "i": 22,
                            "who": "A",
                            "start": 6740.12
                        },
                        {
                            "i": 23,
                            "who": "B",
                            "start": 6742.99
                        },
                        {
                            "i": 24,
                            "who": "A",
                            "start": 6746.18
                        },
                        {
                            "i": 25,
                            "who": "B",
                            "start": 6750.97
                        },
                        {
                            "i": 26,
                            "who": "A",
                            "start": 6753.68
                        },
                        {
                            "i": 27,
                            "who": "B",
                            "start": 6758.35
                        },
                        {
                            "i": 28,
                            "who": "A",
                            "start": 6760.34
                        },
                        {
                            "i": 29,
                            "who": "B",
                            "start": 6765.45
                        },
                        {
                            "i": 30,
                            "who": "A",
                            "start": 6769.52
                        },
                        {
                            "i": 31,
                            "who": "B",
                            "start": 6772.75
                        },
                        {
                            "i": 32,
                            "who": "A",
                            "start": 6775.58
                        },
                        {
                            "i": 33,
                            "who": "B",
                            "start": 6777.41
                        },
                        {
                            "i": 34,
                            "who": "A",
                            "start": 6780.6
                        },
                        {
                            "i": 35,
                            "who": "B",
                            "start": 6783.75
                        },
                        {
                            "i": 36,
                            "who": "A",
                            "start": 6787.14
                        },
                        {
                            "i": 37,
                            "who": "B",
                            "start": 6790.57
                        },
                        {
                            "i": 38,
                            "who": "A",
                            "start": 6793.36
                        },
                        {
                            "i": 39,
                            "who": "B",
                            "start": 6794.87
                        },
                        {
                            "i": 40,
                            "who": "A",
                            "start": 6799.86
                        },
                        {
                            "i": 41,
                            "who": "B",
                            "start": 6802.13
                        },
                        {
                            "i": 42,
                            "who": "A",
                            "start": 6805.12
                        },
                        {
                            "i": 43,
                            "who": "B",
                            "start": 6807.99
                        },
                        {
                            "i": 44,
                            "who": "A",
                            "start": 6810.9
                        },
                        {
                            "i": 45,
                            "who": "B",
                            "start": 6814.37
                        },
                        {
                            "i": 46,
                            "who": "A",
                            "start": 6816.76
                        },
                        {
                            "i": 47,
                            "who": "B",
                            "start": 6817.99
                        },
                        {
                            "i": 48,
                            "who": "A",
                            "start": 6822.98
                        },
                        {
                            "i": 49,
                            "who": "B",
                            "start": 6827.13
                        },
                        {
                            "i": 50,
                            "who": "A",
                            "start": 6831.16
                        }
                    ]
                },
                {
                    "kind": "drill",
                    "start": 6836.24,
                    "duration": 412.55,
                    "entries": [
                        {
                            "i": 1,
                            "id": "B1U9-1",
                            "start": 6836.24
                        },
                        {
                            "i": 2,
                            "id": "B1U9-2",
                            "start": 6846.86
                        },
                        {
                            "i": 3,
                            "id": "B1U9-3",
                            "start": 6858.16
                        },
                        {
                            "i": 4,
                            "id": "B1U9-4",
                            "start": 6870.92
                        },
                        {
                            "i": 5,
                            "id": "B1U9-5",
                            "start": 6882.07
                        },
                        {
                            "i": 6,
                            "id": "B1U9-6",
                            "start": 6893.03
                        },
                        {
                            "i": 7,
                            "id": "B1U9-7",
                            "start": 6903.73
                        },
                        {
                            "i": 8,
                            "id": "B1U9-8",
                            "start": 6915.48
                        },
                        {
                            "i": 9,
                            "id": "B1U9-9",
                            "start": 6927.74
                        },
                        {
                            "i": 10,
                            "id": "B1U9-10",
                            "start": 6939.0
                        },
                        {
                            "i": 11,
                            "id": "B1U9-11",
                            "start": 6951.86
                        },
                        {
                            "i": 12,
                            "id": "B1U9-12",
                            "start": 6964.76
                        },
                        {
                            "i": 13,
                            "id": "B1U9-13",
                            "start": 6976.45
                        },
                        {
                            "i": 14,
                            "id": "B1U9-14",
                            "start": 6986.22
                        },
                        {
                            "i": 15,
                            "id": "B1U9-15",
                            "start": 6997.42
                        },
                        {
                            "i": 16,
                            "id": "B1U9-16",
                            "start": 7009.07
                        },
                        {
                            "i": 17,
                            "id": "B1U9-17",
                            "start": 7020.39
                        },
                        {
                            "i": 18,
                            "id": "B1U9-18",
                            "start": 7032.67
                        },
                        {
                            "i": 19,
                            "id": "B1U9-19",
                            "start": 7043.34
                        },
                        {
                            "i": 20,
                            "id": "B1U9-20",
                            "start": 7054.69
                        },
                        {
                            "i": 21,
                            "id": "B1U9-21",
                            "start": 7065.96
                        },
                        {
                            "i": 22,
                            "id": "B1U9-22",
                            "start": 7077.44
                        },
                        {
                            "i": 23,
                            "id": "B1U9-23",
                            "start": 7087.32
                        },
                        {
                            "i": 24,
                            "id": "B1U9-24",
                            "start": 7098.17
                        },
                        {
                            "i": 25,
                            "id": "B1U9-25",
                            "start": 7109.63
                        },
                        {
                            "i": 26,
                            "id": "B1U9-26",
                            "start": 7121.29
                        },
                        {
                            "i": 27,
                            "id": "B1U9-27",
                            "start": 7133.55
                        },
                        {
                            "i": 28,
                            "id": "B1U9-28",
                            "start": 7148.16
                        },
                        {
                            "i": 29,
                            "id": "B1U9-29",
                            "start": 7159.57
                        },
                        {
                            "i": 30,
                            "id": "B1U9-30",
                            "start": 7169.81
                        },
                        {
                            "i": 31,
                            "id": "B1U9-31",
                            "start": 7182.92
                        },
                        {
                            "i": 32,
                            "id": "B1U9-32",
                            "start": 7194.84
                        },
                        {
                            "i": 33,
                            "id": "B1U9-33",
                            "start": 7206.07
                        },
                        {
                            "i": 34,
                            "id": "B1U9-34",
                            "start": 7217.23
                        },
                        {
                            "i": 35,
                            "id": "B1U9-35",
                            "start": 7227.88
                        },
                        {
                            "i": 36,
                            "id": "B1U9-36",
                            "start": 7239.02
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
