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
import { useAllLevels } from './useAllLevels';
import { fmt, glossPlain, wordNoun } from './ar';
import { speak, speakWord, useVoiceFailure, VOICE_MESSAGE } from './audio';
import { playWordAudio } from './wordAudio';
import { Mixed } from './bidi';
import { Icon } from './icons';
import { PRON } from './pron';
import { ArtDefs, WordArt, hasArt } from './art';
import { Word, WORDS, wordById } from './types';

type Section = { id: string; title_ar: string; vocab_ids: string[] };
type Unit = { id: string; title_ar: string; title_en?: string; sections?: Section[] };
type Topic = { id: string; title: string; words: Word[]; sections: { id: string; title: string; words: Word[] }[] };

// The words a unit teaches, in the unit's own order. Read from the unit's
// vocab_ids and resolved through the alias map, so a word the unit shares with
// an earlier unit is still one of its words: filtering the bank by the word's
// own unit field loses every shared word, and the unit's picture grid comes up
// short without saying so.
function wordsOf(unitId: string): Word[] {
    const unit = (D.units || []).find((u: any) => u.id === unitId);
    if (unit && unit.vocab_ids && unit.vocab_ids.length) {
        return (unit.vocab_ids as string[]).map((id) => wordById(id)).filter(Boolean) as Word[];
    }
    return WORDS.filter((w) => w.unit === unitId);
}

// A unit holds its words in named sections, because twenty words in one grid is
// already a long scroll and the bank is going to grow. The sections are data,
// not a special case for one unit: every unit carries them, and a section that
// has no words yet simply does not render.
function topicsOf(units: Unit[]): Topic[] {
    return units.map((u) => {
        const ws = wordsOf(u.id);
        const byId: Record<string, Word> = {};
        ws.forEach((w) => { byId[w.id] = w; });
        const secs = (u.sections || []).map((sec) => ({
            id: sec.id,
            title: sec.title_ar,
            words: sec.vocab_ids.map((id) => byId[id]).filter(Boolean) as Word[],
        }));
        const covered = new Set(secs.reduce((acc: string[], s) => acc.concat(s.words.map((w) => w.id)), []));
        const rest = ws.filter((w) => !covered.has(w.id));
        if (rest.length) secs.push({ id: u.id + 'S0', title: 'كلمات أخرى', words: rest });
        return { id: u.id, title: u.title_ar, words: ws, sections: secs };
    });
}


function Tile({ w, onOpen, seen }: { w: Word; onOpen: (w: Word) => void; seen?: boolean }) {
    const drawn = hasArt(w.id);
    const broken = useVoiceFailure();
    // A word with no drawing is a word tile, full stop. The shelf used to show a
    // dimmed tile promising a picture for the words that had neither a drawing
    // nor a word-only mark; the pictures are not coming, so the promise is gone
    // and the word is shown the way the word-only words already were.
    if (!drawn) {
        return (
            <button type="button" className="fm-tile fm-tile-word" data-wid={w.id} onClick={() => onOpen(w)}>
                <span className="fm-tile-wordface">
                    <span className="fm-tile-en fm-en fm-tile-enbig">{w.en}</span>
                    <span className="fm-tile-ar">{glossPlain(w.ar)}</span>
                </span>
                <span className={'fm-tile-spk' + (broken ? ' fm-tile-spk-off' : '')}>
                    <Icon name={broken ? 'mute' : 'speaker'} />
                </span>
            </button>
        );
    }
    return (
        <button type="button" className="fm-tile" data-wid={w.id} onClick={() => onOpen(w)}>
            <span className="fm-tile-art">
                <WordArt id={w.id} />
            </span>
            <span className="fm-tile-en fm-en">{w.en}</span>
            <span className="fm-tile-ar">{glossPlain(w.ar)}</span>
            {seen && <span className="fm-tile-seen" aria-label="رأيتها في درس">•</span>}
            <span className={'fm-tile-spk' + (broken ? ' fm-tile-spk-off' : '')}>
                <Icon name={broken ? 'mute' : 'speaker'} />
            </span>
        </button>
    );
}

function WordCard({ w, onClose }: { w: Word; onClose: () => void }) {
    const drawn = hasArt(w.id);
    const broken = useVoiceFailure();
    return (
        <div className="fm-wcoverlay" role="dialog" aria-modal="true" aria-label={w.ar}>
            <button type="button" className="fm-wcback" onClick={onClose} aria-label="إغلاق" />
            <div className="fm-wcard">
                <button type="button" className="fm-x fm-wcx" onClick={onClose} aria-label="إغلاق"><Icon name="cross" /></button>
                {drawn ? (
                    <div className="fm-wcart">
                        <WordArt id={w.id} />
                    </div>
                ) : null}
                <div className={'fm-wchead' + (drawn ? '' : ' fm-wchead-lead')}>
                    <span className="fm-wcen fm-en">{w.en}</span>
                    <button type="button" className="fm-wcspk" onClick={() => playWordAudio(w.id, w.en)} aria-label="اسمع الكلمة">
                        <Icon name="speaker" />
                    </button>
                </div>
                {/* No reading in Arabic letters: the user does not want English written in Arabic
                    script. What the card keeps is the note naming a letter and what it does. */}
                <div className="fm-wcar">{w.ar}</div>
                {/* The screen behind the card already says when this device cannot speak (fm-screen's
                    own note), so the card does not repeat it: two copies of the same warning on one
                    screen read as two different faults. */}
                {w.pos ? <div className="fm-wcpos">{w.pos}</div> : null}
                {w.note_ar ? <div className="fm-wcnote">{w.note_ar}</div> : null}
                {w.ex_en ? (
                    <div className="fm-wcex">
                        <div className="fm-wcexrow">
                            <span className="fm-wcexen fm-en">{w.ex_en}</span>
                            <button type="button" className="fm-wcspk fm-wcspksm" onClick={() => speak(w.ex_en || '')} aria-label="اسمع المثال">
                                <Icon name="speaker" />
                            </button>
                        </div>
                        {w.ex_ar ? <div className="fm-wcexar">{w.ex_ar}</div> : null}
                        {/* The letter note: what the letters do where the spelling misleads.
                            English, so it takes its own direction from its first letter and
                            reads left to right on an Arabic card. A word with no note has
                            nothing to explain, and shows nothing. */}
                        {PRON[w.en] ? <div className="fm-wcpron" dir="auto">{PRON[w.en]}</div> : null}
                    </div>
                ) : null}
                <button type="button" className="fm-cta fm-wcdone" onClick={onClose}>تمام</button>
            </div>
        </div>
    );
}

// The second shelf. A topic is not a chapter: it is a set of words that cuts
// across the units (animals, feelings, function words), so it lives beside the
// book's units rather than inside the path. A topic with no words yet does not
// render, so the shelf appears only once there is something on it.
type BankTopic = { id: string; title_ar: string; title_en?: string; vocab_ids?: string[] };

function bankTopics(topics: BankTopic[]): Topic[] {
    return topics
        .map((t) => {
            const ids = t.vocab_ids || [];
            const words = ids.map((id) => WORDS.find((w) => w.id === id)).filter(Boolean) as Word[];
            return { id: t.id, title: t.title_ar, words, sections: [{ id: t.id + 'S1', title: '', words }] };
        })
        .filter((t) => t.words.length > 0);
}

export function Topics({ onExit, seen }: { onExit: () => void; seen?: Record<string, number> }) {
    const [open, setOpen] = useState<string | null>(null);
    const [card, setCard] = useState<Word | null>(null);
    const broken = useVoiceFailure();
    // The shelf is built from the whole word bank, so it asks for every level's - and draws
    // the topics that have arrived rather than holding the screen for all six.
    const { pending: banksPending } = useAllLevels();
    const units = (D.units || []) as Unit[];
    const topics = topicsOf(units);
    const shelf = bankTopics((D.topics || []) as BankTopic[]);
    const all = topics.concat(shelf);

    if (open) {
        const t = all.find((x) => x.id === open);
        return (
            <div className="fm-screen">
                <ArtDefs />
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={() => setOpen(null)} aria-label="رجوع">→</button>
                    <h2 className="fm-screenh">{t ? t.title : ''}</h2>
                </div>
                {broken ? (
                    <p className="fm-dim fm-small fm-voicenote"><Mixed text={VOICE_MESSAGE[broken]} /></p>
                ) : null}
                {(t ? t.sections : []).map((sec) => (
                    <div key={sec.id} className="fm-secblock">
                        {sec.title ? <h3 className="fm-secth">{sec.title}</h3> : null}
                        <div className="fm-tiles">
                            {sec.words.map((w) => (
                                <Tile key={w.id} w={w} seen={!!(seen && seen[w.id])} onOpen={(x) => { setCard(x); playWordAudio(x.id, x.en); }} />
                            ))}
                        </div>
                    </div>
                ))}
                <button type="button" className="fm-skip" onClick={onExit}>تخطَّ الآن</button>
                {card ? <WordCard w={card} onClose={() => setCard(null)} /> : null}
            </div>
        );
    }

    return (
        <div className="fm-screen">
            <ArtDefs />
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="إغلاق"><Icon name="cross" /></button>
                <h2 className="fm-screenh">الكلمات بالصور</h2>
            </div>
            <p className="fm-dim">صورة لكل كلمة، والكلمة والنطق والمعنى في نفس المربع.</p>
            {banksPending.length > 0 && (
                <div className="fm-bankstrip" role="status">
                    <i className="fm-bankdot" />
                    <span>جارٍ تحميل بقية المستويات… ({banksPending.join('، ')})</span>
                </div>
            )}
            {broken ? (
                <p className="fm-dim fm-small fm-voicenote"><Mixed text={VOICE_MESSAGE[broken]} /></p>
            ) : null}
            <h3 className="fm-shelfh">وحدات الكتاب</h3>
            <div className="fm-topiclist">
                {topics.map((t) => {
                    const thumbs = t.words.filter((w) => hasArt(w.id)).slice(0, 3);
                    return (
                        <button type="button" className="fm-topiccard" key={t.id} onClick={() => setOpen(t.id)}>
                            <span className="fm-topicthumbs">
                                {thumbs.map((w) => (
                                    <span className="fm-thumb" key={w.id}>
                                        <WordArt id={w.id} />
                                    </span>
                                ))}
                            </span>
                            <span className="fm-topicinfo">
                                <span className="fm-topictitle">{t.title}</span>
                                <span className="fm-topiccount">{wordNoun(t.words.length)}</span>
                            </span>
                        </button>
                    );
                })}
            </div>
            {shelf.length ? (
                <>
                    <h3 className="fm-shelfh">بالموضوع</h3>
                    <div className="fm-topiclist">
                        {shelf.map((t) => {
                            const thumbs = t.words.filter((w) => hasArt(w.id)).slice(0, 3);
                            return (
                                <button type="button" className="fm-topiccard" key={t.id} onClick={() => setOpen(t.id)}>
                                    <span className="fm-topicthumbs">
                                        {thumbs.map((w) => (
                                                <span className="fm-thumb" key={w.id}>
                                                    <WordArt id={w.id} />
                                                </span>
                                            ))}
                                    </span>
                                    <span className="fm-topicinfo">
                                        <span className="fm-topictitle">{t.title}</span>
                                        <span className="fm-topiccount">{wordNoun(t.words.length)}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </>
            ) : null}
        </div>
    );
}
