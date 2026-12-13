// Word pictures, grouped by topic. A tile carries the drawing, the English
// word, the Arabic meaning, and a tap to hear it. A word with no honest
// picture gets the same tile without the picture: word, meaning and audio.
import React, { useState } from 'react';
import { D } from './data';
import { fmt, wordNoun } from './ar';
import { speak } from './audio';
import { ArtDefs, WordArt, hasArt, isWordOnly } from './art';
import { Word, WORDS } from './types';

type Unit = { id: string; title_ar: string; title_en?: string };
type Topic = { id: string; title: string; words: Word[] };

function wordsOf(unitId: string): Word[] {
    return WORDS.filter((w) => w.unit === unitId);
}

// Unit 8 of the book mixes work and study with transport. The gallery keeps
// them apart so transport reads as its own set.
const TRANSPORT_IDS = new Set([
    'U8-9', 'U8-10', 'U8-11', 'U8-12', 'U8-13', 'U8-14',
    'U8-15', 'U8-16', 'U8-17', 'U8-18', 'U8-19', 'U8-20', 'U8-21', 'U8-22',
]);

function topicsOf(units: Unit[]): Topic[] {
    const out: Topic[] = [];
    units.forEach((u) => {
        const ws = wordsOf(u.id);
        if (u.id === 'U8') {
            out.push({ id: 'U8T', title: 'المواصلات والاتجاهات', words: ws.filter((w) => TRANSPORT_IDS.has(w.id)) });
            out.push({ id: 'U8W', title: 'العمل والدراسة', words: ws.filter((w) => !TRANSPORT_IDS.has(w.id)) });
        } else {
            out.push({ id: u.id, title: u.title_ar, words: ws });
        }
    });
    return out;
}

function Speaker() {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="fm-spkicon">
            <path d="M4 10h3l4-3v10l-4-3H4z" fill="currentColor" />
            <path d="M14.5 9.2a4 4 0 0 1 0 5.6" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
            <path d="M17 7a7.4 7.4 0 0 1 0 10" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        </svg>
    );
}

function Tile({ w }: { w: Word }) {
    const drawn = hasArt(w.id);
    if (!drawn && isWordOnly(w.id)) {
        return (
            <button type="button" className="fm-tile fm-tile-word" onClick={() => speak(w.en)}>
                <span className="fm-tile-wordface">
                    <span className="fm-tile-en fm-en fm-tile-enbig">{w.en}</span>
                    <span className="fm-tile-ar">{w.ar}</span>
                </span>
                <span className="fm-tile-spk"><Speaker /></span>
            </button>
        );
    }
    return (
        <button type="button" className={'fm-tile' + (drawn ? '' : ' fm-tile-off')} onClick={() => drawn && speak(w.en)}>
            <span className="fm-tile-art">
                {drawn ? <WordArt id={w.id} /> : <span className="fm-tile-none">بالصور قريب</span>}
            </span>
            <span className="fm-tile-en fm-en">{w.en}</span>
            <span className="fm-tile-ar">{w.ar}</span>
            {drawn && <span className="fm-tile-spk"><Speaker /></span>}
        </button>
    );
}

function countLine(words: Word[]): string {
    const drawn = words.filter((w) => hasArt(w.id)).length;
    const spoken = words.length - drawn;
    const spokenText = spoken === 0 ? '' : ' و' + wordNoun(spoken) + ' بالصوت';
    return fmt(drawn) + ' كلمة بالصورة' + spokenText + ' من ' + fmt(words.length) + ' في الموضوع ده.';
}

export function Topics({ onExit }: { onExit: () => void }) {
    const [open, setOpen] = useState<string | null>(null);
    const units = (D.units || []) as Unit[];
    const topics = topicsOf(units);
    const covered = WORDS.filter((w) => hasArt(w.id)).length;

    if (open) {
        const t = topics.find((x) => x.id === open);
        return (
            <div className="fm-screen">
                <ArtDefs />
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={() => setOpen(null)} aria-label="رجوع">→</button>
                    <h2 className="fm-screenh">{t ? t.title : ''}</h2>
                </div>
                <p className="fm-dim">{t ? countLine(t.words) : ''}</p>
                <div className="fm-tiles">
                    {(t ? t.words : []).map((w) => (
                        <Tile key={w.id} w={w} />
                    ))}
                </div>
                <button type="button" className="fm-skip" onClick={onExit}>سيّبها بعدين</button>
            </div>
        );
    }

    return (
        <div className="fm-screen">
            <ArtDefs />
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="قفل">✕</button>
                <h2 className="fm-screenh">الكلمات بالصور</h2>
            </div>
            <p className="fm-dim">صورة لكل كلمة، والكلمة والنطق والمعنى في نفس المربع. {fmt(covered)} كلمة اترسمت لحد دلوقتي.</p>
            <div className="fm-topiclist">
                {topics.map((t) => {
                    const drawn = t.words.filter((w) => hasArt(w.id)).length;
                    const thumbs = t.words.filter((w) => hasArt(w.id)).slice(0, 3);
                    return (
                        <button type="button" className="fm-topiccard" key={t.id} onClick={() => setOpen(t.id)}>
                            <span className="fm-topicthumbs">
                                {thumbs.length ? (
                                    thumbs.map((w) => (
                                        <span className="fm-thumb" key={w.id}>
                                            <WordArt id={w.id} />
                                        </span>
                                    ))
                                ) : (
                                    <span className="fm-thumb fm-thumb-empty" />
                                )}
                            </span>
                            <span className="fm-topicinfo">
                                <span className="fm-topictitle">{t.title}</span>
                                <span className="fm-dim">{drawn > 0 ? fmt(drawn) + ' من ' + fmt(t.words.length) + ' بالصور' : 'بالصور قريب'}</span>
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
