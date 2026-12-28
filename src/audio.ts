import { useEffect, useState } from 'react';
// Speech engine: browser voices, with honest failure states.
// iOS needs the utterance created inside the tap, voices primed after a
// gesture, and resume() before speak. Sandboxed frames refuse outright.

// The app knows when a phone cannot speak, and the learner should not have to
// guess whether one word is broken or the sound is off for everything. The
// first failure is remembered and shown on every word control, not only on the
// row that was tapped.
let voiceFailure: VoiceState | null = null;
const failureListeners = new Set<(s: VoiceState | null) => void>();

export function noteVoice(state: VoiceState) {
    const next = state === 'blocked' || state === 'novoice' ? state : null;
    if (next === voiceFailure) return;
    voiceFailure = next;
    failureListeners.forEach((f) => f(next));
}

export function useVoiceFailure(): VoiceState | null {
    const [state, setState] = useState<VoiceState | null>(voiceFailure);
    useEffect(() => {
        failureListeners.add(setState);
        setState(voiceFailure);
        return () => {
            failureListeners.delete(setState);
        };
    }, []);
    return state;
}

export type VoiceState = 'idle' | 'speaking' | 'blocked' | 'novoice';

let primed = false;
let lastError = '';

export function primeVoices() {
    if (primed) return;
    primed = true;
    try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            try {
                window.speechSynthesis.getVoices();
            } catch (e) {
                /* ignore */
            }
        });
    } catch (e) {
        /* ignore */
    }
}

export function hasEnglishVoice(): boolean {
    try {
        const v = window.speechSynthesis.getVoices();
        if (!v || v.length === 0) return false;
        return v.some((x) => (x.lang || '').toLowerCase().indexOf('en') === 0);
    } catch (e) {
        return false;
    }
}

// English voices, en-US first, in the device's own order. Two speakers in a
// dialogue need two different voices; the second slot falls back to a lower
// pitch when the device only has one English voice installed.
export function englishVoices(): SpeechSynthesisVoice[] {
    try {
        const all = window.speechSynthesis.getVoices() || [];
        const en = all.filter((v) => (v.lang || '').toLowerCase().indexOf('en') === 0);
        const us = en.filter((v) => /^en[-_]us/i.test(v.lang || ''));
        const rest = en.filter((v) => !/^en[-_]us/i.test(v.lang || ''));
        return us.concat(rest);
    } catch (e) {
        return [];
    }
}

export function voiceNames(): string[] {
    return englishVoices().map((v) => v.name);
}

export function speak(
    text: string,
    opts: {
        rate?: number;
        slot?: number;
        onState?: (s: VoiceState) => void;
        onError?: (msg: string) => void;
    } = {},
) {
    const outer = opts.onState || (() => {});
    const onState = (st: VoiceState) => {
        outer(st);
        noteVoice(st);
    };
    primeVoices();
    let started = false;
    try {
        const synth = window.speechSynthesis;
        if (!synth) {
            onState('blocked');
            return;
        }
        // iOS leaves the queue paused after interruptions.
        try {
            synth.resume();
        } catch (e) {
            /* ignore */
        }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = opts.rate || 0.9;
        u.pitch = 1;
        const en = englishVoices();
        const slot = opts.slot || 0;
        if (en.length) {
            const pick = en[Math.min(slot, en.length - 1)] || en[0];
            u.voice = pick;
            // One English voice only: still give the second speaker its own sound.
            if (slot > 0 && en.length === 1) u.pitch = 0.85;
        }

        u.onstart = () => {
            started = true;
            onState('speaking');
        };
        u.onend = () => onState('idle');
        u.onerror = (e: any) => {
            lastError = (e && e.error) || 'unknown';
            onState(/not-allowed|not-allowed-error/i.test(lastError) ? 'blocked' : 'novoice');
            if (opts.onError) opts.onError(lastError);
        };

        synth.cancel();
        synth.speak(u);

        // If nothing started, say so instead of dying quietly.
        window.setTimeout(() => {
            if (!started) {
                onState(hasEnglishVoice() ? 'blocked' : 'novoice');
            }
        }, 700);
    } catch (e: any) {
        lastError = (e && e.name) || 'exception';
        onState('blocked');
        if (opts.onError) opts.onError(lastError);
    }
}

export const VOICE_MESSAGE: Record<string, string> = {
    blocked:
        'الصوت متوقف في نافذة المعاينة هذه. افتح التطبيق نفسه ليعمل الصوت على هاتفك.',
    // This used to tell the learner their phone had no English voice and send them
    // to their settings. It was wrong twice: the failure was usually ours - a
    // prompt with no recording, played through a voice the page could not start -
    // and blaming the learner's device for our gap is the one thing this message
    // must never do. It says what is missing and whose job it is.
    novoice:
        'لا يوجد تسجيل لهذا المقطع بعد. سجّله الفريق وسيظهر هنا، ولا حاجة لتغيير أي إعداد في هاتفك.',
};

// One word, twice: slow, then at the speed a person says it. Both utterances
// are created inside the same tap and queued, so the second follows without a
// second gesture. A word is short enough to hear twice without losing the
// thread, which is what turns a word list into a place to learn the sound
// rather than a place to read spellings.
export function speakWord(
    text: string,
    opts: { onState?: (s: VoiceState) => void; slowRate?: number; rate?: number; slot?: number } = {},
) {
    const outer = opts.onState || (() => {});
    const onState = (st: VoiceState) => {
        outer(st);
        noteVoice(st);
    };
    const word = (text || '').trim();
    if (!word) {
        // An empty source is not a missing recording. This used to report
        // 'novoice', and noteVoice remembers the first failure and shows it on
        // every word control until something plays - so one control called with
        // no text put "there is no recording for this clip" on every later
        // screen, including ordering items that have no audio at all, while the
        // clips themselves were present and served. Nothing to play is nothing
        // to say.
        onState('idle');
        return;
    }
    primeVoices();
    let started = false;
    try {
        const synth = window.speechSynthesis;
        if (!synth) {
            onState('blocked');
            return;
        }
        try {
            synth.resume();
        } catch (e) {
            /* ignore */
        }
        const en = englishVoices();
        const slot = opts.slot || 0;
        const rates = [opts.slowRate || 0.6, opts.rate || 0.9];
        synth.cancel();
        rates.forEach((rate, i) => {
            const u = new SpeechSynthesisUtterance(word);
            u.lang = 'en-US';
            u.rate = rate;
            u.pitch = 1;
            if (en.length) {
                const pick = en[Math.min(slot, en.length - 1)] || en[0];
                u.voice = pick;
                if (slot > 0 && en.length === 1) u.pitch = 0.85;
            }
            u.onstart = () => {
                started = true;
                onState('speaking');
            };
            // The pair is one sound: stay in "speaking" until the second ends.
            u.onend = () => {
                if (i === rates.length - 1) onState('idle');
            };
            u.onerror = (e: any) => {
                const err = (e && e.error) || 'unknown';
                onState(/not-allowed/i.test(err) ? 'blocked' : 'novoice');
            };
            synth.speak(u);
        });
        window.setTimeout(() => {
            if (!started) onState(hasEnglishVoice() ? 'blocked' : 'novoice');
        }, 700);
    } catch (e) {
        onState('blocked');
    }
}
