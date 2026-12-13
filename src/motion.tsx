import { useEffect, useRef, useState } from 'react';

export const REDUCED =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

// Reveals every [data-rev] child of the returned ref in a short stagger: on
// scroll where the page actually scrolls, on mount where it does not (a short
// screen, or a frame sized to its content). Nothing is ever left hidden.
export function useReveal<T extends HTMLElement>(deps: unknown[] = []) {
    const ref = useRef<T | null>(null);

    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const show = (el: HTMLElement) => el.classList.add('fm-in');
        const all = () => Array.from(root.querySelectorAll<HTMLElement>('[data-rev]'));
        const scrolls = document.documentElement.scrollHeight > window.innerHeight * 1.15;

        if (REDUCED || !scrolls || typeof IntersectionObserver === 'undefined') {
            all().forEach(show);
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
        return () => {
            mo.disconnect();
            io.disconnect();
            clearTimeout(t);
        };
    }, deps);

    return ref;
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
