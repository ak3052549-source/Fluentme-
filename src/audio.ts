// Speech engine: browser voices, with honest failure states.
// iOS needs the utterance created inside the tap, voices primed after a
// gesture, and resume() before speak. Sandboxed frames refuse outright.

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

export function speak(
    text: string,
    opts: { rate?: number; onState?: (s: VoiceState) => void; onError?: (msg: string) => void } = {},
) {
    const onState = opts.onState || (() => {});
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
        const voices = synth.getVoices() || [];
        const en = voices.filter((v) => (v.lang || '').toLowerCase().indexOf('en') === 0);
        if (en.length) u.voice = en[0];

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
        'الصوت متوقف في نافذة المعاينة هذه. افتح التطبيق نفسه ليشتغل الصوت على تليفونك.',
    novoice:
        'تليفونك مافيهوش صوت إنجليزي مثبّت. من إعدادات الصوت في التليفون زوّد English (United States).',
};
