import { useCallback, useEffect, useRef, useState } from 'react';

export const REDUCED =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

// Reveals every [data-rev] child of the returned ref in a short stagger: on
// scroll where the page actually scrolls, on mount where it does not (a short
// screen, or a frame sized to its content). Nothing is ever left hidden.
//
// It runs on the element's own mount, through a callback ref, and not from an
// effect keyed to the app's state. An effect keyed to state runs when those
// values change and is skipped otherwise - so a screen that came back without
// one of them changing mounted with every block at opacity 0 and no reveal
// coming: the level bar and the plain headings, and an empty page under them.
// The block that owns the blocks owns their reveal, whatever brought it back.
export function useReveal<T extends HTMLElement>() {
    const stop = useRef<(() => void) | null>(null);

    const attach = useCallback((root: T | null) => {
        if (stop.current) {
            stop.current();
            stop.current = null;
        }
        if (!root) return;
        const show = (el: HTMLElement) => el.classList.add('fm-in');
        const all = () => Array.from(root.querySelectorAll<HTMLElement>('[data-rev]'));
        const scrolls = document.documentElement.scrollHeight > window.innerHeight * 1.15;

        if (REDUCED || !scrolls || typeof IntersectionObserver === 'undefined') {
            all().forEach(show);
            // A block can still arrive after this ran: a screen resolved from
            // its lazy chunk, a card opened. Show it when it lands, or it sits
            // at opacity 0 under a screen that looks empty.
            const mo = new MutationObserver(() => all().forEach(show));
            mo.observe(root, { childList: true, subtree: true });
            stop.current = () => mo.disconnect();
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (!e.isIntersecting) return;
                    show(e.target as HTMLElement);
                    io.unobserve(e.target);
                });
            },
            { rootMargin: '0px 0px -5% 0px', threshold: 0.06 }
        );
        const seen = new WeakSet<HTMLElement>();
        const watch = (el: HTMLElement) => {
            if (seen.has(el)) return;
            seen.add(el);
            io.observe(el);
        };
        all().forEach(watch);

        // A block can arrive after this effect ran (a screen swapped in, a card
        // opened): watch the tree so it is never left at opacity 0.
        const mo = new MutationObserver(() => all().forEach(watch));
        mo.observe(root, { childList: true, subtree: true });

        // Safety net: if a block never reports as visible, show it anyway.
        const t = setTimeout(() => all().forEach(show), 4000);
        stop.current = () => {
            mo.disconnect();
            io.disconnect();
            clearTimeout(t);
        };
    }, []);

    useEffect(() => () => {
        if (stop.current) {
            stop.current();
            stop.current = null;
        }
    }, []);

    return attach;
}

// A progress bar that fills to its value instead of jumping there.
export function Bar({ pct, className }: { pct: number; className?: string }) {
    const [w, setW] = useState(REDUCED ? pct : 0);

    useEffect(() => {
        if (REDUCED) {
            setW(pct);
            return;
        }
        const id = requestAnimationFrame(() => setW(pct));
        return () => cancelAnimationFrame(id);
    }, [pct]);

    return (
        <div className={'fm-lbar' + (className ? ' ' + className : '')}>
            <i style={{ width: w + '%' }} />
        </div>
    );
}
