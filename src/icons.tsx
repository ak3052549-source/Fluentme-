// One drawn icon set for the whole app. Everything is a path we drew, on the
// same 24 grid, one stroke weight, inheriting currentColor so a glyph takes the
// colour of the thing it sits in. No emoji, no icon font, no downloaded set.
import React from 'react';

export type IconName =
    | 'review' | 'library' | 'pictures' | 'target' | 'sounds' | 'headphones' | 'compass' | 'progress'
    | 'speaker' | 'mute' | 'playing' | 'play' | 'gem' | 'flame' | 'lock' | 'star'
    | 'check' | 'cross' | 'confetti' | 'sun' | 'book' | 'chevron';

const BODY: Record<IconName, React.ReactNode> = {
    review: <><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4.6V9h-4.4" /></>,
    library: <><path d="M5 5.6h3.5v12.8H5z" /><path d="M10.1 5.6h3.5v12.8h-3.5z" /><path d="M15.5 6.7l3.3-.9 2.3 12-3.3.9z" /></>,
    pictures: <><rect x="3.6" y="5" width="16.8" height="14" rx="2.4" /><circle cx="9" cy="10" r="1.6" /><path d="M4.6 17l4.6-4.8 3.4 3.4 2.7-2.6 4.2 4" /></>,
    target: <><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="4.2" /><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none" /></>,
    sounds: <><path d="M4 10h3l4-3v10l-4-3H4z" fill="currentColor" stroke="none" /><path d="M14.6 9.4a3.6 3.6 0 0 1 0 5.2" /><path d="M17 7.2a6.8 6.8 0 0 1 0 9.6" /></>,
    headphones: <><path d="M4.2 15.2v-3.1a7.8 7.8 0 0 1 15.6 0v3.1" /><rect x="2.4" y="14" width="4.4" height="6.2" rx="2.2" /><rect x="17.2" y="14" width="4.4" height="6.2" rx="2.2" /></>,
    compass: <><circle cx="12" cy="12" r="8.4" /><path d="M15.4 8.6l-2.1 5-5 2.1 2.1-5z" /></>,
    progress: <><path d="M4.4 19.6v-5.4" /><path d="M10 19.6V9.6" /><path d="M15.6 19.6V6.4" /><path d="M21 19.6v-7.4" /></>,
    speaker: <><path d="M4 10h3l4-3v10l-4-3H4z" fill="currentColor" stroke="none" /><path d="M14.6 9.4a3.6 3.6 0 0 1 0 5.2" /><path d="M17 7.2a6.8 6.8 0 0 1 0 9.6" /></>,
    mute: <><path d="M4 10h3l4-3v10l-4-3H4z" fill="currentColor" stroke="none" /><path d="M15.2 9.8l4.4 4.4" /><path d="M19.6 9.8l-4.4 4.4" /></>,
    playing: <><path d="M4 10h3l4-3v10l-4-3H4z" fill="currentColor" stroke="none" /><path d="M15.4 9.6a3.8 3.8 0 0 1 0 4.8" /></>,
    play: <path d="M8.6 5.6l10.2 6.4-10.2 6.4z" fill="currentColor" stroke="none" />,
    gem: <><path d="M7.6 4.8h8.8l3.8 5L12 20.2 3.8 9.8z" /><path d="M3.8 9.8h16.4" /></>,
    flame: <path d="M12 3.6c3.2 3.4 6.2 6.1 6.2 9.8a6.2 6.2 0 1 1-12.4 0c0-2.3 1.1-4 2.6-5.6.4 1.7 1.1 2.6 2 3 .6-2.7.7-5.1 1.6-7.2z" fill="currentColor" stroke="none" />,
    lock: <><rect x="5" y="10.2" width="14" height="9.6" rx="2.6" /><path d="M8.4 10.2V8a3.6 3.6 0 0 1 7.2 0v2.2" /></>,
    star: <path d="M12 4.2l2.4 5 5.5.7-4 3.9 1 5.5-4.9-2.8-4.9 2.8 1-5.5-4-3.9 5.5-.7z" fill="currentColor" stroke="none" />,
    check: <path d="M5.2 12.6l4.4 4.4 9.2-9.6" />,
    cross: <><path d="M7 7l10 10" /><path d="M17 7L7 17" /></>,
    confetti: <><path d="M3.8 20.2l5.6-11.4 5.8 5.8z" /><path d="M15 4.4v2.6" /><path d="M18.8 6.2l-1.8 1.8" /><path d="M20.4 10.4h-2.6" /><path d="M13.4 8.2l1.8-1.8" /></>,
    book: <><path d="M4.4 5.2c2.6-.8 5.2-.8 7.6.6v13c-2.4-1.4-5-1.4-7.6-.6z" /><path d="M19.6 5.2c-2.6-.8-5.2-.8-7.6.6v13c2.4-1.4 5-1.4 7.6-.6z" /></>,
    chevron: <path d="M6.6 9.8L12 15.2l5.4-5.4" />,
    sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 3.4v2.2" /><path d="M12 18.4v2.2" /><path d="M3.4 12h2.2" /><path d="M18.4 12h2.2" /><path d="M6.1 6.1l1.6 1.6" /><path d="M16.3 16.3l1.6 1.6" /><path d="M17.9 6.1l-1.6 1.6" /><path d="M7.7 16.3l-1.6 1.6" /></>,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
    return (
        <svg
            className={'fm-ic' + (className ? ' ' + className : '')}
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {BODY[name]}
        </svg>
    );
}
