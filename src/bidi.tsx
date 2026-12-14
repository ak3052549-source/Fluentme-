// Bidi handling for mixed Arabic and English.
//
// The app is an RTL paragraph. Any Latin run inside it, a word, a phrase, a list
// in brackets or a whole sentence with its punctuation, has to be its own LTR
// isolate, or the paragraph direction pulls its punctuation to the wrong end and
// splits the Arabic around it. Every content string goes through Mixed, so a new
// card cannot reintroduce the fault by rendering a bare string.
import React from 'react';

const JOIN = /[A-Za-z0-9'’\-.,!?;:()\/&%$@"+=*_]/;
const WORDY = /[A-Za-z0-9]/;

// A single word must not break across lines; a phrase or a sentence must, or a
// long question runs off the side of a phone instead of wrapping. The old rule
// was a character count, and "What does the man want to arrange?" is exactly
// thirty-four of them, so it was held on one line and cut off at the edge.
function oneWord(text: string): boolean {
    return !/\s/.test(text.trim());
}

type Seg = { latin: boolean; text: string };

function segments(text: string): Seg[] {
    const out: Seg[] = [];
    let buf = '';
    let i = 0;
    const flush = () => {
        if (!buf) return;
        // Keep the surrounding spaces in the Arabic run; only the Latin core is
        // isolated, so spacing and line breaking stay with the paragraph.
        const lead = buf.match(/^\s+/);
        const trail = buf.match(/\s+$/);
        const core = buf.trim();
        if (lead) out.push({ latin: false, text: lead[0] });
        if (core) out.push({ latin: WORDY.test(core), text: core });
        if (trail) out.push({ latin: false, text: trail[0] });
        buf = '';
    };
    while (i < text.length) {
        const c = text[i];
        if (JOIN.test(c) || c === ' ') {
            buf += c;
            i += 1;
            continue;
        }
        flush();
        let j = i;
        while (j < text.length && !(JOIN.test(text[j]) || text[j] === ' ')) j += 1;
        out.push({ latin: false, text: text.slice(i, j) });
        i = j;
    }
    flush();
    return out;
}

// A newline in a content string is a line break, not a space. The grammar cards
// put an English example on its own line so it is not read as part of the Arabic
// sentence around it, and a card that wants that writes \n where the break goes.
export function Mixed({ text, className }: { text: string; className?: string }) {
    if (!text) return null;
    const nodes: React.ReactNode[] = [];
    String(text)
        .split('\n')
        .forEach((line, i) => {
            if (i) nodes.push(<br key={'br' + i} />);
            segments(line).forEach((s, n) => {
                const key = i + ':' + n;
                nodes.push(
                    s.latin ? (
                        <bdi
                            key={key}
                            dir="ltr"
                            className={'fm-iso' + (oneWord(s.text) ? ' fm-iso-nw' : '')}
                        >
                            {s.text}
                        </bdi>
                    ) : (
                        <React.Fragment key={key}>{s.text}</React.Fragment>
                    )
                );
            });
        });
    return className ? <span className={className}>{nodes}</span> : <>{nodes}</>;
}
