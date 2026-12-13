// Word pictures, grouped by topic. A tile carries the drawing, the English
// word, the Arabic meaning, and a tap opens the word card and says the word.
// A word with no honest picture gets the same tile without the picture:
// word, meaning and audio.
//
// The card is the point of the tap: the grid is a sheet you browse, and a tap
// that only played a sound left the learner with nothing to look at. The card
// repeats the picture large, the word, the meaning, the part of speech and the
// example sentence the bank already carries for every word, with audio on the
// word and on the sentence.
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

function Tile({ w, onOpen }: { w: Word; onOpen: (w: Word) => void }) {
    const drawn = hasArt(w.id);
    if (!drawn && isWordOnly(w.id)) {
        return (
            <button type="button" className="fm-tile fm-tile-word" onClick={() => onOpen(w)}>
                <span className="fm-tile-wordface">
                    <span className="fm-tile-en fm-en fm-tile-enbig">{w.en}</span>
                    <span className="fm-tile-ar">{w.ar}</span>
                </span>
                <span className="fm-tile-spk"><Speaker /></span>
            </button>
        );
    }
    return (
        <button type="button" className={'fm-tile' + (drawn ? '' : ' fm-tile-off')} onClick={() => drawn && onOpen(w)}>
            <span className="fm-tile-art">
                {drawn ? <WordArt id={w.id} /> : <span className="fm-tile-none">بالصور قريبًا</span>}
            </span>
            <span className="fm-tile-en fm-en">{w.en}</span>
            <span className="fm-tile-ar">{w.ar}</span>
            {drawn && <span className="fm-tile-spk"><Speaker /></span>}
        </button>
    );
}

function WordCard({ w, onClose }: { w: Word; onClose: () => void }) {
    const drawn = hasArt(w.id);
    return (
        <div className="fm-wcoverlay" role="dialog" aria-modal="true" aria-label={w.ar}>
            <button type="button" className="fm-wcback" onClick={onClose} aria-label="إغلاق" />
            <div className="fm-wcard">
                <button type="button" className="fm-x fm-wcx" onClick={onClose} aria-label="إغلاق">✕</button>
                {drawn ? (
                    <div className="fm-wcart">
                        <WordArt id={w.id} />
                    </div>
                ) : null}
                <div className={'fm-wchead' + (drawn ? '' : ' fm-wchead-lead')}>
                    <span className="fm-wcen fm-en">{w.en}</span>
                    <button type="button" className="fm-wcspk" onClick={() => speak(w.en)} aria-label="اسمع الكلمة">
                        <Speaker />
                    </button>
                </div>
                <div className="fm-wcar">{w.ar}</div>
                {w.pos ? <div className="fm-wcpos">{w.pos}</div> : null}
                {w.ex_en ? (
                    <div className="fm-wcex">
                        <div className="fm-wcexrow">
                            <span className="fm-wcexen fm-en">{w.ex_en}</span>
                            <button type="button" className="fm-wcspk fm-wcspksm" onClick={() => speak(w.ex_en || '')} aria-label="اسمع المثال">
                                <Speaker />
                            </button>
                        </div>
                        {w.ex_ar ? <div className="fm-wcexar">{w.ex_ar}</div> : null}
                    </div>
                ) : null}
                <button type="button" className="fm-cta fm-wcdone" onClick={onClose}>تمام</button>
            </div>
        </div>
    );
}

export function Topics({ onExit }: { onExit: () => void }) {
    const [open, setOpen] = useState<string | null>(null);
    const [card, setCard] = useState<Word | null>(null);
    const units = (D.units || []) as Unit[];
    const topics = topicsOf(units);

    if (open) {
        const t = topics.find((x) => x.id === open);
        return (
            <div className="fm-screen">
                <ArtDefs />
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={() => setOpen(null)} aria-label="رجوع">→</button>
                    <h2 className="fm-screenh">{t ? t.title : ''}</h2>
                </div>
                <div className="fm-tiles">
                    {(t ? t.words : []).map((w) => (
                        <Tile key={w.id} w={w} onOpen={(x) => { setCard(x); speak(x.en); }} />
                    ))}
                </div>
                <button type="button" className="fm-skip" onClick={onExit}>تخطَّ الآن</button>
                {card ? <WordCard w={card} onClose={() => setCard(null)} /> : null}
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
            <p className="fm-dim">صورة لكل كلمة، والكلمة والنطق والمعنى في نفس المربع.</p>
            <div className="fm-topiclist">
                {topics.map((t) => {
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
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
