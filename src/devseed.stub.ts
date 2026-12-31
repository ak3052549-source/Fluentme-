// What a production build gets instead of the dev seed. vite.config.ts aliases './devseed' to this file
// whenever the build is not a dev server, so the seed's code and its banner string are not in the bundle
// at all - not behind a flag that could be turned on by editing the store, but absent.
//
// Ahmed, 31 December: "a flag that is off is a promise, an import that is not in the bundle is a fact."
// tests/seed_absent_test.py builds the production bundle and fails if the banner string or a seed name
// is in it, so this alias cannot silently stop working. The exports here mirror src/devseed.ts exactly;
// a missing one is a build error, which is how this file stays honest.
import { Progress } from './progress';

export type SeedState = never;

export type SeedScreen = { placement?: { index?: number; plan?: Record<string, number[]> }; screen?: string; grammarId?: string; examUnit?: string; talkUnit?: string; lessonUnit?: string; query?: string; wordsUnit?: string; drillUnit?: string; returnUnit?: string; marathon?: 'A1' | 'A2' | 'B1'; levelExam?: string; levelExamFail?: boolean };

export function seedScreen(): SeedScreen {
    return {};
}

export function seedFromUrl(): Progress | null {
    return null;
}
