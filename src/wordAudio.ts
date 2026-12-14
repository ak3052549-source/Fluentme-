// The word clips: one word, two files, slow then natural.
//
// A word row plays the recorded slow clip, waits a beat, then plays the natural
// one. The phone's own voice stays as the fallback, so a clip that is missing,
// corrupt or blocked still says the word instead of going quiet - the learner
// never taps a word and gets nothing.
import { speakWord, VoiceState } from './audio';

const BASE = (import.meta.env.BASE_URL || '/') + 'wordaudio/';

export function clipUrl(id: string, speed: 'slow' | 'natural'): string {
    return BASE + id + '-' + speed + '.mp3';
}

let current: HTMLAudioElement | null = null;
let timer: number | undefined;

function stop() {
    if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
    }
    if (current) {
        try {
            current.pause();
        } catch (e) {
            /* ignore */
        }
        current = null;
    }
}

// A clip is trimmed tight to the word, so the pair is joined with a short gap:
// without it the slow and natural takes run together and the second sounds cut.
export function playWordAudio(
    id: string,
    word: string,
    opts: { onState?: (s: VoiceState) => void; gapMs?: number } = {},
) {
    const onState = opts.onState || (() => {});
    const gap = opts.gapMs === undefined ? 260 : opts.gapMs;
    stop();
    let done = false;
    const fallback = () => {
        if (done) return;
        done = true;
        stop();
        speakWord(word, { onState });
    };

    const slow = new Audio(clipUrl(id, 'slow'));
    current = slow;
    slow.preload = 'auto';
    slow.onerror = fallback;
    slow.onplaying = () => onState('speaking');
    slow.onended = () => {
        const natural = new Audio(clipUrl(id, 'natural'));
        current = natural;
        natural.onerror = fallback;
        natural.onended = () => onState('idle');
        timer = window.setTimeout(() => {
            natural.play().catch(fallback);
        }, gap);
    };
    slow.play().catch(fallback);
}
