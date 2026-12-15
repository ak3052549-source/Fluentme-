// The placement test's six listening clips, imported statically so the bundle
// carries them and nothing is fetched at run time.
import L1 from './assets/placement/PL-L1.mp3';
import L2 from './assets/placement/PL-L2.mp3';
import L3 from './assets/placement/PL-L3.mp3';
import L4 from './assets/placement/PL-L4.mp3';
import L5 from './assets/placement/PL-L5.mp3';
import L6 from './assets/placement/PL-L6.mp3';

export const PLACEMENT_AUDIO: Record<string, string> = {
    'PL-L1': L1,
    'PL-L2': L2,
    'PL-L3': L3,
    'PL-L4': L4,
    'PL-L5': L5,
    'PL-L6': L6,
};
