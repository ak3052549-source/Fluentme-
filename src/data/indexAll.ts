// Every level's bank assembled at import time, for the checks that read the data the way
// the app reads it once a learner has visited every level. The app never imports this: it
// loads a level's bank when that level is first read, through ensureLevel in ./index. A
// check compiles this file instead of ./index so that a test cannot pass on A1 alone.
import { A2_BANK } from './levelA2';
import { B1_BANK } from './levelB1';
import { B2_BANK } from './levelB2';
import { C1_BANK } from './levelC1';
import { C2_BANK } from './levelC2';
import { mergeLevelBank } from './index';

export * from './index';

const BANKS: Array<[string, any]> = [
    ['A2', A2_BANK], ['B1', B1_BANK], ['B2', B2_BANK], ['C1', C1_BANK], ['C2', C2_BANK],
];

BANKS.forEach(([level, bank]) => mergeLevelBank(level, bank));
