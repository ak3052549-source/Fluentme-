// Short cues made in-house with ffmpeg (triangle tones, soft envelopes), so
// there is no third-party audio licence to worry about. Kept quiet by default
// and only started from a real tap, which is what iOS needs to allow sound.
// All four cues are synthesised tones Ahmed asked for: 880 to 1320 Hz up for
// right, 330 to 220 Hz down for wrong, three rising notes for a finished lesson
// and two warmer ones for a streak. Faded at both ends so none of them clicks,
// and the streak sits quieter than a correct answer so it cannot shout over one.
// Original, no licence, nothing from a library.
import correctSrc from './assets/sfx/answer-ok.mp3';
import wrongSrc from './assets/sfx/answer-no.mp3';
import completeSrc from './assets/sfx/lesson-complete.mp3';
import streakSrc from './assets/sfx/streak-new.mp3';

export type Cue = 'correct' | 'wrong' | 'complete' | 'streak';

const SRC: Record<Cue, string> = {
    correct: correctSrc,
    wrong: wrongSrc,
    complete: completeSrc,
    streak: streakSrc,
};

const KEY = 'fm_sfx_off';
const MASTER = 0.5;

let offFlag: boolean | null = null;
let ctx: AudioContext | null = null;
const buffers: Partial<Record<Cue, AudioBuffer>> = {};

export function isMuted(): boolean {
    if (offFlag !== null) return offFlag;
    try {
        offFlag = window.localStorage.getItem(KEY) === '1';
    } catch (e) {
        offFlag = false;
    }
    return offFlag;
}

export function setMuted(v: boolean) {
    offFlag = v;
    try {
        window.localStorage.setItem(KEY, v ? '1' : '0');
    } catch (e) {
        /* sandboxed frame: memory only */
    }
}

function audio(): AudioContext | null {
    if (ctx) return ctx;
    try {
        const Ctor = window.AudioContext || (window as any).webkitAudioContext;
        if (!Ctor) return null;
        ctx = new Ctor();
    } catch (e) {
        return null;
    }
    return ctx;
}

const ALL: Cue[] = ['correct', 'wrong', 'complete', 'streak'];

// Call from a tap handler so the browser unlocks audio for this page.
export function unlockSound() {
    const c = audio();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    ALL.forEach((k) => {
        load(c, k).catch(() => {});
    });
}

async function load(c: AudioContext, cue: Cue): Promise<AudioBuffer | null> {
    if (buffers[cue]) return buffers[cue]!;
    const res = await fetch(SRC[cue]);
    const data = await res.arrayBuffer();
    const buf = await c.decodeAudioData(data);
    buffers[cue] = buf;
    return buf;
}

export async function playCue(cue: Cue) {
    if (isMuted()) return;
    const c = audio();
    if (!c) return;
    try {
        // Do not wait on resume(): it stays pending until the browser grants
        // playback, and the cue should still be decoded and queued.
        if (c.state === 'suspended') c.resume().catch(() => {});
        const buf = await load(c, cue);
        if (!buf) return;
        const src = c.createBufferSource();
        src.buffer = buf;
        const gain = c.createGain();
        gain.gain.value = MASTER;
        src.connect(gain);
        gain.connect(c.destination);
        src.start();
    } catch (e) {
        /* silence is fine */
    }
}
