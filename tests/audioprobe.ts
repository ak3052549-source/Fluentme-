import { D } from '../src/data/indexAll';
import { DLG_AUDIO } from '../src/listenAudio';
import { UNIT_TEXTS } from '../src/pathmap';
const out: any = {};
for (const u of ['U5','U3','B1U2']) {
    const texts = (UNIT_TEXTS as any)[u] || [];
    out[u] = { texts, keys: texts.map((t: string) => [t, !!DLG_AUDIO[t], DLG_AUDIO[t] || null]) };
}
out.dlgKeys = Object.keys(DLG_AUDIO).slice(0, 12);
out.dlgCount = Object.keys(DLG_AUDIO).length;
console.log(JSON.stringify(out));
