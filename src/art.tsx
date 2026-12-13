// Word pictures. Every drawing here is ours: plain SVG shapes, no icon set, no
// emoji, no stock art, no generator. The palette is the app's own cream, clay
// and muted green, with a soft gradient on each surface and a light highlight so
// the objects read as shaded rather than flat.
import React from 'react';

export function ArtDefs() {
    return (
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            <defs>
                <radialGradient id="fm-disc" cx="34%" cy="24%" r="82%">
                    <stop offset="0" stopColor="#FFFDF7" />
                    <stop offset="1" stopColor="#EFE3CD" />
                </radialGradient>
                <radialGradient id="fm-shadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#3A281A" stopOpacity=".26" />
                    <stop offset="1" stopColor="#3A281A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fm-clay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D2835C" />
                    <stop offset="1" stopColor="#B4563A" />
                </linearGradient>
                <linearGradient id="fm-clay-deep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#B4563A" />
                    <stop offset="1" stopColor="#8E3D28" />
                </linearGradient>
                <linearGradient id="fm-green" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#9CB68F" />
                    <stop offset="1" stopColor="#6F8F6A" />
                </linearGradient>
                <linearGradient id="fm-green-deep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7C9A74" />
                    <stop offset="1" stopColor="#4E6A48" />
                </linearGradient>
                <linearGradient id="fm-fish" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#AFC5AC" />
                    <stop offset="1" stopColor="#7B9A78" />
                </linearGradient>
                <linearGradient id="fm-cream" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FFFBF1" />
                    <stop offset="1" stopColor="#EBDCBF" />
                </linearGradient>
                <linearGradient id="fm-white" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#E7DCC8" />
                </linearGradient>
                <linearGradient id="fm-gold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#EFC682" />
                    <stop offset="1" stopColor="#C68A3C" />
                </linearGradient>
                <linearGradient id="fm-brown" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#CFA272" />
                    <stop offset="1" stopColor="#95673E" />
                </linearGradient>
                <linearGradient id="fm-steel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D6D0C5" />
                    <stop offset="1" stopColor="#A29A8C" />
                </linearGradient>
                <linearGradient id="fm-skin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#EFD3B0" />
                    <stop offset="1" stopColor="#D3A97F" />
                </linearGradient>
            </defs>
        </svg>
    );
}

const SHADOW = '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/>';

const ART: Record<string, string> = {
    // bread
    'U4-1':
        SHADOW +
        '<path d="M17 59c0-15 14-26 31-26s31 11 31 26c0 8-7 13-15 13H32c-8 0-15-5-15-13z" fill="url(#fm-brown)"/>' +
        '<path d="M22 57c1-10 11-18 26-18 6 0 12 1 16 4" stroke="#F2D7AF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>' +
        '<g stroke="#7E5230" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M37 45l-5 12"/><path d="M50 43l-5 13"/><path d="M63 45l-5 12"/></g>',
    // rice
    'U4-2':
        SHADOW +
        '<path d="M19 53h58c0 14-13 23-29 23S19 67 19 53z" fill="url(#fm-cream)" stroke="#E3D2B4" stroke-width="1.5"/>' +
        '<ellipse cx="48" cy="52" rx="28" ry="9.5" fill="url(#fm-white)"/>' +
        '<g fill="#E6D8BF"><circle cx="39" cy="49" r="1.8"/><circle cx="48" cy="47" r="1.8"/><circle cx="57" cy="50" r="1.8"/><circle cx="44" cy="54" r="1.5"/><circle cx="53" cy="55" r="1.5"/></g>' +
        '<path d="M19 53h58" stroke="#DCC9A8" stroke-width="2"/>',
    // meat (a steak: irregular slab, seared top, fat edge, marbling)
    'U4-3':
        SHADOW +
        '<path d="M17 55C15 44 23 33 36 29C49 25 63 25 73 31C81 36 84 44 81 51C77 60 65 65 52 65C38 66 24 63 19 60C17 58 17 57 17 55Z" fill="url(#fm-clay-deep)"/>' +
        '<path d="M22 52C21 43 28 34 39 31C51 28 63 29 71 34C77 38 79 44 77 49C73 56 63 60 52 60C39 60 27 58 22 52Z" fill="url(#fm-clay)"/>' +
        '<path d="M60 63C70 61 78 57 81 51" stroke="#F6E6C8" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        '<g stroke="#F6D3BE" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"><path d="M30 45c8-4 17-5 26-3"/><path d="M32 52c9-3 19-3 27-1"/></g>' +
        '<ellipse cx="35" cy="36" rx="7" ry="3.4" fill="#FBE3D2" opacity=".35" transform="rotate(-18 35 36)"/>',
    // chicken (a drumstick: meat mass on a short thick bone)
    'U4-4':
        '<ellipse cx="48" cy="82" rx="26" ry="4.5" fill="url(#fm-shadow)"/>' +
        '<path d="M42 66L35 77" stroke="#D8C4A4" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M42 66L35 77" stroke="#FFFDF6" stroke-width="10.4" stroke-linecap="round"/>' +
        '<circle cx="37" cy="78.4" r="5.2" fill="#D8C4A4"/><circle cx="32" cy="74.4" r="5.2" fill="#D8C4A4"/>' +
        '<circle cx="37" cy="78.4" r="3.8" fill="#FFFDF6"/><circle cx="32" cy="74.4" r="3.8" fill="#FFFDF6"/>' +
        '<path d="M41 70C35 64 32 55 34 47C36 37 46 27 58 26C70 25 80 34 80 45C80 55 72 63 62 66C54 68 46 70 41 70Z" fill="url(#fm-brown)"/>' +
        '<ellipse cx="56" cy="36" rx="11" ry="4" transform="rotate(-22 56 36)" fill="#F3D8B2" opacity=".32"/>' +
        '<path d="M52 66C62 66 72 60 78 50" stroke="#8E5A32" stroke-width="3.2" opacity=".18" fill="none" stroke-linecap="round"/>',
    // fish
    'U4-5':
        SHADOW +
        '<path d="M27 48l-11-10v20z" fill="url(#fm-green-deep)"/>' +
        '<path d="M24 48c9-11 26-15 37-8 5 3 7 7 7 8s-2 5-7 8c-11 7-28 3-37-8z" fill="url(#fm-fish)"/>' +
        '<path d="M40 41c4-4 10-4 14-1" stroke="#EDF3E9" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".65"/>' +
        '<circle cx="54" cy="44" r="2.3" fill="#3A2A1E"/>' +
        '<path d="M44 58c5 3 11 3 16 0" stroke="#5E7A5C" stroke-width="2" fill="none" opacity=".5"/>',
    // egg
    'U4-6':
        SHADOW +
        '<ellipse cx="48" cy="62" rx="30" ry="11" fill="url(#fm-cream)" stroke="#E4D3B5"/>' +
        '<path d="M48 25c11 0 18 13 18 24 0 9-8 15-18 15s-18-6-18-15c0-11 7-24 18-24z" fill="url(#fm-white)" stroke="#E9DEC9"/>' +
        '<circle cx="48" cy="53" r="9.5" fill="url(#fm-gold)"/>' +
        '<ellipse cx="45" cy="50" rx="3.4" ry="2.4" fill="#FFF3D6" opacity=".85"/>',
    // milk
    'U4-7':
        SHADOW +
        '<path d="M32 40h32v34H32z" fill="url(#fm-white)" stroke="#E4D6BE"/>' +
        '<path d="M32 40l8-12h16l8 12z" fill="url(#fm-cream)" stroke="#E4D6BE"/>' +
        '<path d="M32 55h32v9H32z" fill="url(#fm-green)" opacity=".92"/>' +
        '<ellipse cx="48" cy="28" rx="9" ry="3" fill="url(#fm-cream)" stroke="#E4D6BE"/>' +
        '<path d="M38 62h20" stroke="#FFFDF7" stroke-width="2" opacity=".6"/>',
    // cheese
    'U4-8':
        SHADOW +
        '<path d="M22 62L58 30l20 10-36 32z" fill="url(#fm-gold)"/>' +
        '<path d="M22 62l20 10v9L22 71z" fill="#BE7F37"/>' +
        '<path d="M42 72l36-32v9L42 81z" fill="#D89A4E"/>' +
        '<g fill="#B5762F"><circle cx="50" cy="52" r="3.6"/><circle cx="62" cy="45" r="2.8"/><circle cx="42" cy="60" r="2.2"/><circle cx="66" cy="56" r="2"/></g>',
    // water
    'U4-9':
        SHADOW +
        '<path d="M35 46h26v28a7 7 0 0 1-7 7H42a7 7 0 0 1-7-7z" fill="url(#fm-white)" stroke="#E2D5BE"/>' +
        '<path d="M42 46V33h12v13" fill="url(#fm-white)" stroke="#E2D5BE"/>' +
        '<rect x="39" y="24" width="18" height="9" rx="3.5" fill="url(#fm-green)"/>' +
        '<rect x="35" y="55" width="26" height="10" fill="url(#fm-green)" opacity=".9"/>' +
        '<path d="M37 58h6" stroke="#EDF3E9" stroke-width="2" opacity=".5"/>' +
        '<path d="M72 34c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="url(#fm-steel)" opacity=".92"/>',
    // tea
    'U4-10':
        SHADOW +
        '<ellipse cx="46" cy="72" rx="25" ry="7" fill="url(#fm-cream)" stroke="#E4D3B5"/>' +
        '<path d="M28 46h36v10c0 8-8 14-18 14s-18-6-18-14z" fill="url(#fm-white)" stroke="#E6D8C0"/>' +
        '<path d="M64 49c6 0 9 3 9 7s-3 7-9 7" stroke="#E6D8C0" stroke-width="3" fill="none"/>' +
        '<ellipse cx="46" cy="46" rx="18" ry="4.4" fill="url(#fm-gold)" opacity=".9"/>' +
        '<g stroke="#D9C7A9" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"><path d="M40 36c-4-4 2-7-2-11"/><path d="M52 34c-4-4 2-7-2-11"/></g>',
    // coffee
    'U4-11':
        SHADOW +
        '<path d="M26 42h38v16c0 9-8 16-19 16s-19-7-19-16z" fill="url(#fm-clay-deep)"/>' +
        '<path d="M64 46c7 0 10 3 10 8s-3 8-10 8" stroke="#8E3D28" stroke-width="4" fill="none"/>' +
        '<ellipse cx="45" cy="42" rx="19" ry="4.6" fill="#F2DCC4" opacity=".85"/>' +
        '<g stroke="#D9C7A9" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"><path d="M38 33c-4-4 2-7-2-11"/><path d="M50 31c-4-4 2-7-2-11"/></g>',
    // juice
    'U4-12':
        SHADOW +
        '<path d="M34 32h28l-3 36a4 4 0 0 1-4 3.4H41a4 4 0 0 1-4-3.4z" fill="url(#fm-white)" opacity=".6" stroke="#E2D5BE"/>' +
        '<path d="M36.4 46h23.2l-2.6 22a3 3 0 0 1-3 2.6H42a3 3 0 0 1-3-2.6z" fill="url(#fm-gold)"/>' +
        '<path d="M58 25l-9 21" stroke="url(#fm-clay)" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M40 54h16" stroke="#FFF3D6" stroke-width="2" opacity=".55"/>',
    // apple
    'U4-13':
        SHADOW +
        '<path d="M48 34c-6-8-20-6-23 4-3 11 4 24 13 27 4 1 7 1 10 0 9-3 16-16 13-27-3-10-17-12-23-4z" fill="url(#fm-clay)"/>' +
        '<path d="M48 34c-2-6 0-11 4-14" stroke="#8A5C36" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M52 24c6-6 14-5 16-1-4 5-11 6-16 1z" fill="url(#fm-green)"/>' +
        '<ellipse cx="37" cy="48" rx="5" ry="8" fill="#FBE3D2" opacity=".4" transform="rotate(-20 37 48)"/>',
    // vegetables (a carrot)
    // vegetables (a group: pepper, carrot, tomato)
    'U4-14':
        SHADOW +
        '<path d="M70 42c0-3 2-6 5-6s5 3 5 6c4 2 6 8 5 14-1 7-6 12-11 12s-9-5-9-11c0-7 3-13 5-15z" fill="url(#fm-green)"/>' +
        '<path d="M75 36c0-4 1-7 3-9" stroke="url(#fm-green-deep)" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M75 66v-7" stroke="#4E6A48" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>' +
        '<path d="M26 78c-3-12-4-26-2-33 1-4 8-4 9 0 2 7 1 21-2 33-1 3-4 3-5 0z" fill="url(#fm-gold)"/>' +
        '<g stroke="#C68A3C" stroke-width="1.6" stroke-linecap="round" opacity=".7"><path d="M26 54h5"/><path d="M26 62h5"/><path d="M27 70h3"/></g>' +
        '<g stroke="url(#fm-green-deep)" stroke-width="4" stroke-linecap="round" fill="none"><path d="M30 44c-5-6-10-8-14-7"/><path d="M30 42c0-7 3-11 7-13"/><path d="M32 44c5-3 9-2 11 1"/></g>' +
        '<circle cx="52" cy="64" r="13" fill="url(#fm-clay)"/>' +
        '<g stroke="url(#fm-green-deep)" stroke-width="2.4" stroke-linecap="round"><path d="M52 52v-4"/><path d="M48 51l-3-3"/><path d="M56 51l3-3"/><path d="M45 53l-4-1"/><path d="M59 53l4-1"/></g>' +
        '<ellipse cx="47" cy="59" rx="4" ry="6" fill="#FBE3D2" opacity=".35" transform="rotate(-20 47 59)"/>',
    // soup
    'U4-15':
        SHADOW +
        '<path d="M20 52h56c0 14-12 23-28 23S20 66 20 52z" fill="url(#fm-cream)" stroke="#E3D2B4"/>' +
        '<ellipse cx="48" cy="52" rx="26" ry="7.5" fill="url(#fm-gold)" opacity=".6"/>' +
        '<g stroke="#D9C7A9" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"><path d="M42 42c-4-4 2-7-2-11"/><path d="M54 40c-4-4 2-7-2-11"/></g>' +
        '<g transform="rotate(22 70 40)"><ellipse cx="70" cy="37" rx="6.4" ry="8.4" fill="url(#fm-steel)"/></g>' +
        '<path d="M64 46c-7 7-11 12-13 17" stroke="url(#fm-steel)" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
    // menu
    'U4-16':
        SHADOW +
        '<path d="M33 22h31a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H33a4 4 0 0 1-4-4V26a4 4 0 0 1 4-4z" fill="url(#fm-cream)" stroke="#E2CFAF"/>' +
        '<path d="M29 26a4 4 0 0 1 4-4h5v56h-5a4 4 0 0 1-4-4z" fill="url(#fm-clay)" opacity=".9"/>' +
        '<g stroke="#C9B896" stroke-width="2.6" stroke-linecap="round"><path d="M45 36h16"/><path d="M45 46h16"/><path d="M45 56h10"/></g>' +
        '<circle cx="60" cy="62" r="3" fill="url(#fm-green)" opacity=".85"/>',
    // order (waiter's pad and pencil over a plate: ordering in a restaurant)
    'U4-17':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><path d="M12 10h26a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H26l-6 6v-6h-8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="url(#fm-white)" stroke="#E4D6BE" stroke-width="1.5"/><g fill="#C9B48C"><circle cx="18" cy="19.6" r="2"/><circle cx="25" cy="19.6" r="2"/><circle cx="32" cy="19.6" r="2"/></g><g transform="rotate(-8 52 38)"><path d="M38 22h26a3 3 0 0 1 3 3v23a3 3 0 0 1-3 3H38a3 3 0 0 1-3-3V25a3 3 0 0 1 3-3z" fill="url(#fm-white)" stroke="#E4D6BE"/><path d="M35 25a3 3 0 0 1 3-3h4v29h-4a3 3 0 0 1-3-3z" fill="url(#fm-clay)" opacity=".9"/><g stroke="#CDBFA6" stroke-width="2.2" stroke-linecap="round"><path d="M47 29h14"/><path d="M47 35h14"/><path d="M47 41h9"/></g></g><g transform="rotate(34 74 38)"><rect x="70" y="16" width="7.5" height="29" rx="1.6" fill="url(#fm-clay)"/><path d="M70 45h7.5l-3.75 7z" fill="#EFDCBB"/><path d="M72.1 50h2.9l-1.45 2.6z" fill="#3A2A1E"/></g><ellipse cx="48" cy="67" rx="12.4" ry="3.6" fill="url(#fm-white)" stroke="#E4D6BE" stroke-width="1.3"/><ellipse cx="48" cy="66.6" rx="7.6" ry="2" fill="url(#fm-cream)" opacity=".85"/><g transform="translate(35 67) rotate(11)" fill="url(#fm-steel)"><rect x="-3.9" y="-12.6" width="1.6" height="5.6" rx=".8"/><rect x="-0.8" y="-12.6" width="1.6" height="5.6" rx=".8"/><rect x="2.3" y="-12.6" width="1.6" height="5.6" rx=".8"/><path d="M-4.7-8h9.4c0 1.9-.6 3.4-1.6 4.3h-6.2c-1-.9-1.6-2.4-1.6-4.3z"/><rect x="-1.6" y="-4.4" width="3.2" height="16.6" rx="1.6"/></g><g transform="translate(61 67) rotate(-11)" fill="url(#fm-steel)"><path d="M-2-13.2c3.4 1.6 5 4.8 5 9.4v1.6h-5z"/><rect x="-2" y="-2.8" width="4" height="15" rx="2"/></g>',
    // eat
    'U4-18':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="32" y="14" width="32" height="5" rx="2" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.1"/><rect x="33.4" y="16" width="5" height="36" rx="2.4" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1"/><rect x="57.6" y="16" width="5" height="36" rx="2.4" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1"/><path d="M38.6 52V34c0-3 2.4-5.2 5.4-5.2h8c3 0 5.4 2.2 5.4 5.2v18z" fill="url(#fm-clay)" stroke="#B4563A" stroke-width="1.3"/><path d="M45.6 28.4h4.8v5.6h-4.8z" fill="#E8C69E"/><circle cx="48" cy="21" r="7.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M40.4 19.2c.4-5.2 3.4-8 7.6-8s7.2 2.8 7.6 8c-1.8-3-4.2-4.6-7.6-4.6s-5.8 1.6-7.6 4.6z" fill="#6B5A46" opacity=".92"/><path d="M39.4 36c-2.2 3.2-3.2 6.6-3 10" stroke="#C06848" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="36.2" cy="47.4" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M57.4 36c3.2 1.4 5.4 3.6 6.6 6.6" stroke="#C06848" stroke-width="4.6" fill="none" stroke-linecap="round"/><rect x="6" y="55" width="84" height="6" rx="2" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.2"/><path d="M13 61v15" stroke="#7A5432" stroke-width="3" stroke-linecap="round"/><path d="M83 61v15" stroke="#7A5432" stroke-width="3" stroke-linecap="round"/><ellipse cx="48" cy="54" rx="14" ry="3.8" fill="url(#fm-white)" stroke="#E4D6BE" stroke-width="1.3"/><ellipse cx="48" cy="53.4" rx="8.6" ry="2.2" fill="url(#fm-cream)" opacity=".9"/><ellipse cx="45.4" cy="52.6" rx="3" ry="1.3" fill="url(#fm-gold)" opacity=".9"/><ellipse cx="51" cy="53.2" rx="2.6" ry="1.2" fill="url(#fm-green)" opacity=".85"/><path d="M63.4 43.4l-5.6 5.2" stroke="url(#fm-steel)" stroke-width="2.2" stroke-linecap="round"/><g fill="url(#fm-steel)"><rect x="55.6" y="47.4" width="1.4" height="3.6" rx=".7" transform="rotate(-40 56.3 49.2)"/><rect x="57.4" y="48.6" width="1.4" height="3.6" rx=".7" transform="rotate(-40 58.1 50.4)"/><rect x="59.2" y="49.8" width="1.4" height="3.6" rx=".7" transform="rotate(-40 59.9 51.6)"/></g><circle cx="63.8" cy="42.8" r="2.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/>',
    // drink (a person with a glass tipped to their mouth)
    'U4-19':
        '<ellipse cx="48" cy="76" rx="17" ry="4.2" fill="url(#fm-shadow)"/><path d="M34 22 L62 22 L56.8 66.6 c-.2 1.7-1.6 3-3.3 3 H42.5 c-1.7 0-3.1-1.3-3.3-3 Z" fill="#FFFDF7" fill-opacity=".62" stroke="#C4BAA8" stroke-width="1.7" stroke-linejoin="round"/><path d="M35.53 36 H60.47 L56.8 66.6 c-.2 1.7-1.6 3-3.3 3 H42.5 c-1.7 0-3.1-1.3-3.3-3 Z" fill="url(#fm-gold)" opacity=".95"/><path d="M35.53 36 H60.47 v2.6 H35.6 Z" fill="#E8B86A" opacity=".95"/><ellipse cx="48" cy="22" rx="14" ry="4.2" fill="#FFFDF7" fill-opacity=".9" stroke="#C4BAA8" stroke-width="1.7"/><path d="M45.6 64 L53.4 10.6" stroke="#B4563A" stroke-width="4.6" stroke-linecap="round"/><path d="M44.6 63 L52.4 11" stroke="#D9755A" stroke-width="1.5" stroke-linecap="round" opacity=".85"/><path d="M37.8 27v30" stroke="#FFFFFF" stroke-width="2.2" opacity=".55" stroke-linecap="round"/><ellipse cx="40.2" cy="44.6" rx="1.5" ry="2.1" fill="#FFFFFF" opacity=".8"/><ellipse cx="43.6" cy="51.8" rx="1.15" ry="1.6" fill="#FFFFFF" opacity=".7"/><ellipse cx="56.4" cy="43.2" rx="1.4" ry="1.95" fill="#FFFFFF" opacity=".8"/><ellipse cx="52.2" cy="57.4" rx="1.25" ry="1.75" fill="#FFFFFF" opacity=".72"/><ellipse cx="45.8" cy="62.2" rx="1.35" ry="1.85" fill="#FFFFFF" opacity=".75"/><ellipse cx="58.6" cy="53.2" rx="1.1" ry="1.55" fill="#FFFFFF" opacity=".65"/>',
    // bill
    'U4-22':
        SHADOW +
        '<path d="M32 22h30v52l-5-4-5 4-5-4-5 4-5-4-5 4z" fill="url(#fm-white)" stroke="#E4D6BE"/>' +
        '<g stroke="#CDBFA6" stroke-width="2.2" stroke-linecap="round"><path d="M38 34h18"/><path d="M38 42h18"/><path d="M38 50h11"/></g>' +
        '<circle cx="67" cy="63" r="9" fill="url(#fm-gold)" stroke="#C0813A"/>' +
        '<circle cx="67" cy="63" r="4.6" fill="none" stroke="#B57C33" stroke-width="1.6"/>',
    // bus
    'U8-9':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="12" y="26" width="72" height="40" rx="8" fill="url(#fm-green)" stroke="#5F7C58" stroke-width="1.6"/><path d="M20 31h56" stroke="#D3E3CB" stroke-width="2.6" stroke-linecap="round" opacity=".8"/><g fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.2"><rect x="17" y="35" width="13" height="12" rx="2.5"/><rect x="33" y="35" width="13" height="12" rx="2.5"/><rect x="49" y="35" width="13" height="12" rx="2.5"/></g><rect x="66" y="35" width="12" height="24" rx="2.5" fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.2"/><path d="M66 47h12" stroke="#DCCDB0" stroke-width="1.4"/><path d="M14 58h68" stroke="#4E6A48" stroke-width="2" opacity=".35"/><circle cx="27" cy="66" r="8" fill="#5A4A3C"/><circle cx="27" cy="66" r="3.4" fill="url(#fm-steel)"/><circle cx="69" cy="66" r="8" fill="#5A4A3C"/><circle cx="69" cy="66" r="3.4" fill="url(#fm-steel)"/>',
    // train
    'U8-10':
        '<path d="M10 70h76" stroke="#B9AE9A" stroke-width="3"/><path d="M10 75h76" stroke="#B9AE9A" stroke-width="3"/><g stroke="#CDBFA6" stroke-width="2.4" stroke-linecap="round"><path d="M18 68v9"/><path d="M32 68v9"/><path d="M46 68v9"/><path d="M60 68v9"/><path d="M74 68v9"/></g><path d="M16 33h50c11 0 17 7 21 16 2 4 0 8-4 8H16z" fill="url(#fm-green-deep)" stroke="#42593E" stroke-width="1.6"/><path d="M22 38h48" stroke="#C3D6BC" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><g fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.2"><rect x="21" y="42" width="12" height="11" rx="3"/><rect x="37" y="42" width="12" height="11" rx="3"/><rect x="53" y="42" width="12" height="11" rx="3"/></g><path d="M79 44l9 5" stroke="#DCE8D6" stroke-width="1.6" opacity=".6"/><rect x="25" y="55" width="14" height="6" rx="2" fill="#4E6A48"/><circle cx="29" cy="64" r="4.4" fill="#5A4A3C"/><circle cx="36" cy="64" r="4.4" fill="#5A4A3C"/><rect x="57" y="55" width="14" height="6" rx="2" fill="#4E6A48"/><circle cx="61" cy="64" r="4.4" fill="#5A4A3C"/><circle cx="68" cy="64" r="4.4" fill="#5A4A3C"/>',
    // ticket
    'U8-11':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><g transform="rotate(-7 48 50)"><rect x="12" y="33" width="72" height="34" rx="6" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1.6"/><path d="M58 33v34" stroke="#C9B48C" stroke-width="1.8" stroke-dasharray="4 3"/><g stroke="#CDBFA6" stroke-width="2.6" stroke-linecap="round"><path d="M20 43h26"/><path d="M20 50h19"/><path d="M20 57h23"/></g><g stroke="#D9C8A4" stroke-width="2" stroke-linecap="round"><path d="M64 44h13"/><path d="M64 50h13"/><path d="M64 56h9"/></g><path d="M16 37h34" stroke="#FFFDF7" stroke-width="2" opacity=".7"/></g>',
    // car
    'U8-12':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><path d="M28 54l8-12c1-1.6 2.6-2.4 4.4-2.4h15.2c1.8 0 3.4.8 4.4 2.4l8 12z" fill="url(#fm-clay-deep)" stroke="#8E3D28" stroke-width="1.4"/><path d="M37 52l6-9h5v9z" fill="url(#fm-cream)" opacity=".95"/><path d="M52 43h4l6 9h-10z" fill="url(#fm-cream)" opacity=".95"/><path d="M14 64c0-6 2-10 7-10h54c5 0 7 4 7 10v1c0 2-1.6 3-3.4 3H17.4C15.6 68 14 67 14 65z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6"/><path d="M20 60h56" stroke="#F0B491" stroke-width="2.2" opacity=".6" stroke-linecap="round"/><path d="M22 50h6" stroke="#E4C49B" stroke-width="1.6" opacity=".7"/><circle cx="30" cy="66" r="8" fill="#4A3B30"/><circle cx="30" cy="66" r="3.2" fill="url(#fm-steel)"/><circle cx="68" cy="66" r="8" fill="#4A3B30"/><circle cx="68" cy="66" r="3.2" fill="url(#fm-steel)"/>',
    // taxi
    'U8-13':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="40" y="28" width="16" height="8" rx="2.4" fill="url(#fm-cream)" stroke="#B57C33" stroke-width="1.4"/><path d="M44 32h8" stroke="#B4563A" stroke-width="2" stroke-linecap="round"/><path d="M28 54l8-12c1-1.6 2.6-2.4 4.4-2.4h15.2c1.8 0 3.4.8 4.4 2.4l8 12z" fill="#D89A4E" stroke="#B57C33" stroke-width="1.4"/><path d="M37 52l6-9h5v9z" fill="url(#fm-cream)" opacity=".95"/><path d="M52 43h4l6 9h-10z" fill="url(#fm-cream)" opacity=".95"/><path d="M14 64c0-6 2-10 7-10h54c5 0 7 4 7 10v1c0 2-1.6 3-3.4 3H17.4C15.6 68 14 67 14 65z" fill="url(#fm-gold)" stroke="#B57C33" stroke-width="1.6"/><g fill="#4A3B30"><rect x="20" y="57" width="3.4" height="3.4"/><rect x="27" y="57" width="3.4" height="3.4"/><rect x="34" y="57" width="3.4" height="3.4"/><rect x="41" y="57" width="3.4" height="3.4"/><rect x="48" y="57" width="3.4" height="3.4"/><rect x="55" y="57" width="3.4" height="3.4"/><rect x="62" y="57" width="3.4" height="3.4"/></g><path d="M20 62h56" stroke="#FBE0B4" stroke-width="2" opacity=".55" stroke-linecap="round"/><circle cx="30" cy="66" r="8" fill="#4A3B30"/><circle cx="30" cy="66" r="3.2" fill="url(#fm-steel)"/><circle cx="68" cy="66" r="8" fill="#4A3B30"/><circle cx="68" cy="66" r="3.2" fill="url(#fm-steel)"/>',
    // street
    'U8-14':
        '<rect x="0" y="0" width="96" height="33" fill="#EBF1E4"/><rect x="57" y="6" width="24" height="27" rx="2" fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.4"/><g fill="#CBDAC4"><rect x="61" y="11" width="5.4" height="5.4" rx="1"/><rect x="70" y="11" width="5.4" height="5.4" rx="1"/><rect x="61" y="20" width="5.4" height="5.4" rx="1"/><rect x="70" y="20" width="5.4" height="5.4" rx="1"/></g><ellipse cx="69" cy="34" rx="14" ry="3" fill="url(#fm-shadow)"/><path d="M6 88L34 33h28l28 55z" fill="url(#fm-steel)"/><path d="M6 88L34 33h28l28 55z" fill="none" stroke="#C3B9A6" stroke-width="1.2"/><path d="M48 34v54" stroke="#B3A995" stroke-width="8" opacity=".18"/><path d="M6 88L34 33" stroke="#EFE7D8" stroke-width="2.6"/><path d="M90 88L62 33" stroke="#EFE7D8" stroke-width="2.6"/><path d="M10 88L36 33" stroke="#BFB4A1" stroke-width="1.3" opacity=".75"/><path d="M86 88L60 33" stroke="#BFB4A1" stroke-width="1.3" opacity=".75"/><path d="M48 37v47" stroke="#FFFDF7" stroke-width="4.2" stroke-dasharray="6 9" stroke-linecap="round"/><path d="M21 33v-14" stroke="#8C8272" stroke-width="2.6" stroke-linecap="round"/><path d="M21 19.5h6.5" stroke="#8C8272" stroke-width="2.2" stroke-linecap="round"/><rect x="26" y="15.6" width="8" height="6.6" rx="1.8" fill="url(#fm-cream)" stroke="#8C8272" stroke-width="1.2"/><path d="M28.4 18.9h3.2" stroke="#DFA83C" stroke-width="1.8" stroke-linecap="round"/>',
    // left
    'U8-15':
        '<path d="M46 28L18 48l28 20z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6" stroke-linejoin="round"/><rect x="43" y="40" width="41" height="16" rx="4" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6"/><path d="M50 44h26" stroke="#F2B997" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>',
    // right
    'U8-16':
        '<g transform="translate(96,0) scale(-1,1)"><path d="M46 28L18 48l28 20z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6" stroke-linejoin="round"/><rect x="43" y="40" width="41" height="16" rx="4" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6"/><path d="M50 44h26" stroke="#F2B997" stroke-width="2.6" stroke-linecap="round" opacity=".7"/></g>',
    // go
    'U8-19':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><g stroke="#CDBFA6" stroke-width="3" stroke-linecap="round"><path d="M20 36h10"/><path d="M14 47h12"/><path d="M20 58h10"/></g><circle cx="53" cy="29" r="8.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.4"/><path d="M44.6 28c-.4-6 3.4-10.4 8.4-10.4s8.8 4.4 8.4 10.4c-1.6-3.6-4.6-5.4-8.4-5.4s-6.8 1.8-8.4 5.4z" fill="#6B5A46" opacity=".92"/><path d="M45 41c0-2.4 2-4.2 4.4-4.2h7.2c2.4 0 4.4 1.8 4.4 4.2l1.6 18H43.4z" fill="url(#fm-green)" stroke="#5F7C58" stroke-width="1.4"/><path d="M60.4 42.6c2.8 2 5 4.8 6.4 8.2" stroke="#8FAB84" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M45 42.6c-2.6 1.4-4.6 3.8-6 6.8" stroke="#6F8F6A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="67.6" cy="51.6" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><circle cx="38.4" cy="49.8" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><path d="M48.4 58.6l-6.2 14.2" stroke="#6B5A46" stroke-width="6.4" stroke-linecap="round"/><path d="M55 58.6l7 12.4" stroke="#8A7458" stroke-width="6.4" stroke-linecap="round"/><ellipse cx="41" cy="74" rx="5" ry="3" fill="#4A3B30" transform="rotate(-12 41 74)"/><ellipse cx="63.6" cy="72.6" rx="5.4" ry="3" fill="#4A3B30" transform="rotate(10 63.6 72.6)"/>',
    // travel
    'U8-21':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><circle cx="42" cy="29" r="8.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.4"/><path d="M33.6 28c-.4-6 3.4-10.4 8.4-10.4s8.8 4.4 8.4 10.4c-1.6-3.6-4.6-5.4-8.4-5.4s-6.8 1.8-8.4 5.4z" fill="#6B5A46" opacity=".92"/><path d="M34 41c0-2.4 2-4.2 4.4-4.2h7.2c2.4 0 4.4 1.8 4.4 4.2l1.6 18H32.4z" fill="url(#fm-green)" stroke="#5F7C58" stroke-width="1.4"/><path d="M49.4 42.6c3 2.6 5.2 6.4 6.2 11.4" stroke="#8FAB84" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 42.6c-2.6 1.4-4.6 3.8-6 6.8" stroke="#6F8F6A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="27.4" cy="49.8" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><path d="M37.4 58.6l-6.2 14.2" stroke="#6B5A46" stroke-width="6.4" stroke-linecap="round"/><path d="M44 58.6l6.4 12" stroke="#8A7458" stroke-width="6.4" stroke-linecap="round"/><ellipse cx="30" cy="74" rx="5" ry="3" fill="#4A3B30" transform="rotate(-12 30 74)"/><ellipse cx="52" cy="72.6" rx="5.4" ry="3" fill="#4A3B30" transform="rotate(10 52 72.6)"/><circle cx="56.4" cy="53" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><path d="M52 60v-4a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v4" fill="none" stroke="#7A5432" stroke-width="3" stroke-linecap="round"/><rect x="46" y="59" width="30" height="14" rx="4" fill="url(#fm-brown)" stroke="#7A5432" stroke-width="1.5"/><path d="M56 59v14" stroke="#8A6440" stroke-width="2.6"/><path d="M66 59v14" stroke="#8A6440" stroke-width="2.6"/><path d="M49 63h5" stroke="#E4C49B" stroke-width="2" stroke-linecap="round" opacity=".6"/><circle cx="51" cy="74.6" r="2.4" fill="#4A3B30"/><circle cx="71" cy="74.6" r="2.4" fill="#4A3B30"/>',
    // airport
    'U8-22':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><path d="M10 82h78" stroke="#C9BFAE" stroke-width="4" stroke-dasharray="11 9" stroke-linecap="round"/><path d="M12 74h14l-3.4-26h-7.2z" fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.4" stroke-linejoin="round"/><rect x="8" y="39" width="22" height="9" rx="2.6" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.2"/><rect x="10.6" y="41.4" width="16.8" height="4.2" rx="1.4" fill="#7E8A86"/><rect x="10" y="35.4" width="18" height="4" rx="1.6" fill="#B0A796" stroke="#9C9488" stroke-width="1"/><path d="M19 35.4v-6.6" stroke="#9C9488" stroke-width="1.8" stroke-linecap="round"/><path d="M8 74h22" stroke="#9C9488" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(60,40) rotate(-18) scale(1.12)"><path d="M-24 0c0-5 5-8 11-8h22c6 0 12 3 16 8-4 5-10 8-16 8H-13c-6 0-11-3-11-8z" fill="url(#fm-white)" stroke="#DCCDB0" stroke-width="1.6"/><path d="M-12 0l-7 13 8.6 0 8-13z" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1"/><path d="M-21 -4l-8 -13 6.4 0 12 13z" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1"/><g fill="#9C9488"><circle cx="-1" cy="0" r="1.7"/><circle cx="6" cy="0" r="1.7"/><circle cx="13" cy="0" r="1.7"/></g><path d="M22 0h4" stroke="#DCCDB0" stroke-width="1.6" stroke-linecap="round"/></g>',
    // teacher
    'U8-1':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="8" y="18" width="50" height="42" rx="2.6" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.4"/><rect x="11" y="21" width="44" height="34" rx="1.6" fill="#5F7C58"/><rect x="11" y="21" width="44" height="34" rx="1.6" fill="url(#fm-green)" opacity=".55"/><g stroke="#F3EEDF" stroke-width="2" stroke-linecap="round" opacity=".92"><path d="M17 27h14"/><path d="M17 37h19"/><path d="M17 47h11"/></g><path d="M51 31.8h-12.4" stroke="#F3EEDF" stroke-width="2.4" stroke-linecap="round"/><rect x="6" y="58" width="54" height="4.6" rx="1.8" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.2"/><rect x="20" y="55.6" width="9" height="2.6" rx="1.3" fill="#F3EEDF"/><path d="M68.2 27h3.6v8h-3.6z" fill="#E8C69E"/><circle cx="70" cy="24" r="7.4" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.3"/><path d="M62.6 22c.4-4.8 3.4-7.4 7.4-7.4s7 2.6 7.4 7.4c-1.8-2.8-4.2-4.2-7.4-4.2s-5.6 1.4-7.4 4.2z" fill="#6B5A46" opacity=".92"/><path d="M64 33c0-2.2 1.8-3.8 4-3.8h4c2.2 0 4 1.6 4 3.8l1.2 17H62.8z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.3"/><path d="M65.6 33.8C63 32.4 60.6 31.6 58.2 31.4c-2.4-.2-4.4.2-6.2 1" stroke="#B4563A" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="51.4" cy="31.6" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M75.6 33c2.4 2.2 3.4 5 3.6 8.4" stroke="#B4563A" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="79.6" cy="43.2" r="2.5" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M67 51l-1.2 18" stroke="#6B5A46" stroke-width="5.6" stroke-linecap="round"/><path d="M72.4 51l1.2 18" stroke="#6B5A46" stroke-width="5.6" stroke-linecap="round"/><ellipse cx="65" cy="71.4" rx="4.4" ry="2.4" fill="#4A3B30"/><ellipse cx="74.6" cy="71.4" rx="4.4" ry="2.4" fill="#4A3B30"/>',
    // school
    'U8-2':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><path d="M16 44l32-18 32 18z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6" stroke-linejoin="round"/><rect x="22" y="44" width="52" height="26" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1.6"/><path d="M22 60h52" stroke="#E4D3B5" stroke-width="1.2"/><g fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.1"><rect x="27" y="48" width="9" height="8" rx="1.4"/><rect x="40" y="48" width="9" height="8" rx="1.4"/><rect x="53" y="48" width="9" height="8" rx="1.4"/></g><rect x="64" y="48" width="6" height="8" rx="1.4" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.1"/><path d="M42 70V58c0-2.6 2-4.6 4.6-4.6h2.8c2.6 0 4.6 2 4.6 4.6v12z" fill="url(#fm-brown)" stroke="#7A5432" stroke-width="1.4"/><path d="M48 30V16" stroke="#8C8272" stroke-width="2" stroke-linecap="round"/><path d="M48 17h13l-3 4 3 4H48z" fill="url(#fm-green)" stroke="#5F7C58" stroke-width="1.2" stroke-linejoin="round"/>',
    // book
    'U8-3':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><path d="M48 36c-6-4.4-14-6.4-22-6.4v38c8 0 16 2 22 6.4 6-4.4 14-6.4 22-6.4v-38c-8 0-16 2-22 6.4z" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1.6" stroke-linejoin="round"/><path d="M48 36v38" stroke="#C9B48C" stroke-width="1.8"/><g stroke="#D9C8A4" stroke-width="2" stroke-linecap="round"><path d="M31 40h11"/><path d="M31 46h13"/><path d="M31 52h10"/><path d="M31 58h12"/></g><g stroke="#D9C8A4" stroke-width="2" stroke-linecap="round"><path d="M54 40h11"/><path d="M54 46h13"/><path d="M54 52h10"/><path d="M54 58h12"/></g><path d="M20 30c8 0 16 2 22 6" stroke="#FFFDF7" stroke-width="2" opacity=".7" fill="none"/>',
    // pen
    'U8-4':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><g transform="rotate(-34 48 48)"><rect x="35" y="14" width="11" height="46" rx="4.4" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.6"/><path d="M35 60h11l-5.5 12z" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.4" stroke-linejoin="round"/><path d="M40.5 60.6v6.4" stroke="#7E8A86" stroke-width="1.2" stroke-linecap="round"/><rect x="33.8" y="22" width="13.4" height="5.4" rx="2.2" fill="url(#fm-gold)" stroke="#B57C33" stroke-width="1.1"/><path d="M46 17.4h1.6c.9 0 1.5.6 1.5 1.5v10.6c0 .9-.6 1.5-1.5 1.5H46z" fill="#8E3D28"/><path d="M39 18v10" stroke="#F0B491" stroke-width="2" opacity=".55" stroke-linecap="round"/></g>',
    // study
    'U8-6':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="14" y="20" width="10" height="34" rx="4" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.2"/><rect x="16" y="50" width="26" height="5" rx="2" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.1"/><path d="M19 55v20" stroke="#7A5432" stroke-width="2.6" stroke-linecap="round"/><path d="M40 55v20" stroke="#7A5432" stroke-width="2.6" stroke-linecap="round"/><rect x="42" y="44" width="48" height="5" rx="1.6" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.2"/><path d="M45 49v26" stroke="#7A5432" stroke-width="2.8" stroke-linecap="round"/><path d="M85 49v26" stroke="#7A5432" stroke-width="2.8" stroke-linecap="round"/><path d="M26 52v-17c0-3 2-5 5-5h6c3 0 5 2 5 5v17z" fill="url(#fm-green)" stroke="#5F7C58" stroke-width="1.3"/><path d="M31 53h15" stroke="#4A3B30" stroke-width="8" stroke-linecap="round"/><path d="M45 55l-1 17" stroke="#4A3B30" stroke-width="5.6" stroke-linecap="round"/><path d="M49 55l1 17" stroke="#4A3B30" stroke-width="5.6" stroke-linecap="round"/><ellipse cx="43" cy="74.4" rx="4.6" ry="2.4" fill="#3B2F26"/><ellipse cx="51" cy="74.4" rx="4.6" ry="2.4" fill="#3B2F26"/><path d="M29.4 25h3.6v8h-3.6z" fill="#E8C69E"/><circle cx="31" cy="20" r="7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M24 18.2c.4-4.8 3.2-7.4 7-7.4s6.6 2.6 7 7.4c-1.8-2.8-4-4.2-7-4.2s-5.2 1.4-7 4.2z" fill="#6B5A46" opacity=".92"/><g transform="translate(40,21.5) scale(0.30)"><path d="M48 36c-6-4.4-14-6.4-22-6.4v38c8 0 16 2 22 6.4 6-4.4 14-6.4 22-6.4v-38c-8 0-16 2-22 6.4z" fill="url(#fm-cream)" stroke="#C9B48C" stroke-width="4.2" stroke-linejoin="round"/><path d="M48 36v38" stroke="#C9B48C" stroke-width="3.8"/><g stroke="#D9C8A4" stroke-width="3.6" stroke-linecap="round"><path d="M32 41h10"/><path d="M32 49h12"/><path d="M54 41h10"/><path d="M54 49h12"/></g></g><path d="M35 31C34.4 36.4 35 39.6 37.4 41.6C40 43.6 45.4 42.2 49.2 40.4" stroke="#8FB086" stroke-width="4.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49.4" cy="40.2" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="57.4" cy="40.8" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/>',
    // work
    'U8-7':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="14" y="20" width="10" height="34" rx="4" fill="url(#fm-steel)" stroke="#8A9490" stroke-width="1.2"/><rect x="16" y="50" width="26" height="5" rx="2" fill="url(#fm-steel)" stroke="#8A9490" stroke-width="1.1"/><path d="M19 55v20" stroke="#8A9490" stroke-width="2.6" stroke-linecap="round"/><path d="M40 55v20" stroke="#8A9490" stroke-width="2.6" stroke-linecap="round"/><rect x="42" y="44" width="48" height="5" rx="1.6" fill="url(#fm-brown)" stroke="#6E4A2C" stroke-width="1.2"/><path d="M45 49v26" stroke="#7A5432" stroke-width="2.8" stroke-linecap="round"/><path d="M85 49v26" stroke="#7A5432" stroke-width="2.8" stroke-linecap="round"/><path d="M26 52v-17c0-3 2-5 5-5h6c3 0 5 2 5 5v17z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.3"/><path d="M31 53h15" stroke="#4A3B30" stroke-width="8" stroke-linecap="round"/><path d="M45 55l-1 17" stroke="#4A3B30" stroke-width="5.6" stroke-linecap="round"/><path d="M49 55l1 17" stroke="#4A3B30" stroke-width="5.6" stroke-linecap="round"/><ellipse cx="43" cy="74.4" rx="4.6" ry="2.4" fill="#3B2F26"/><ellipse cx="51" cy="74.4" rx="4.6" ry="2.4" fill="#3B2F26"/><path d="M29.4 25h3.6v8h-3.6z" fill="#E8C69E"/><circle cx="31" cy="20" r="7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M24 18.2c.4-4.8 3.2-7.4 7-7.4s6.6 2.6 7 7.4c-1.8-2.8-4-4.2-7-4.2s-5.2 1.4-7 4.2z" fill="#6B5A46" opacity=".92"/><path d="M48 44h17l2-5H52z" fill="url(#fm-steel)" stroke="#8A9490" stroke-width="1.2" stroke-linejoin="round"/><path d="M51.6 41.4h13" stroke="#6F7B77" stroke-width="1.1" stroke-linecap="round"/><path d="M53 39.4h12.4" stroke="#6F7B77" stroke-width="1.1" stroke-linecap="round"/><path d="M52 39h15l-4.4-13H47.6z" fill="url(#fm-steel)" stroke="#8A9490" stroke-width="1.3" stroke-linejoin="round"/><path d="M53.4 37.4h11.8l-3.2-10.2H50.2z" fill="#DCE6E0" stroke="#8A9490" stroke-width=".9"/><path d="M55.4 31.6h5" stroke="#9CB2A8" stroke-width="1.4" stroke-linecap="round"/><path d="M35 31C34.4 36.6 35 40 37.4 42.2C40 44.4 46.4 43.6 51.6 42.6" stroke="#C76A48" stroke-width="4.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51.6" cy="42.6" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="58" cy="43.2" r="2.6" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/>',
    // office
    'U8-8':
        '<ellipse cx="48" cy="78" rx="27" ry="5" fill="url(#fm-shadow)"/><rect x="14" y="56" width="56" height="5" rx="2" fill="url(#fm-brown)" stroke="#7A5432" stroke-width="1.2"/><path d="M20 61v11" stroke="#7A5432" stroke-width="3" stroke-linecap="round"/><path d="M64 61v11" stroke="#7A5432" stroke-width="3" stroke-linecap="round"/><rect x="24" y="26" width="34" height="24" rx="2.4" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.4"/><rect x="27" y="29" width="28" height="18" rx="1.4" fill="#8FA39B"/><path d="M33 33h16" stroke="#D7E2DC" stroke-width="2" stroke-linecap="round"/><path d="M33 38h11" stroke="#D7E2DC" stroke-width="2" stroke-linecap="round"/><path d="M38 50h6v6h-6z" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.1"/><ellipse cx="41" cy="56" rx="11" ry="2.6" fill="url(#fm-steel)" stroke="#9C9488" stroke-width="1.2"/><rect x="74" y="42" width="14" height="26" rx="2" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1.3"/><path d="M74 50h14M74 58h14" stroke="#DCC9A6" stroke-width="1.4"/><path d="M79 46h4" stroke="#B7AE9C" stroke-width="1.6" stroke-linecap="round"/><path d="M20 48h12v8H20z" fill="url(#fm-white)" stroke="#DCC9A6" stroke-width="1.2"/><path d="M22 46h8v2h-8z" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1"/><path d="M60 52h9v6h-9z" fill="url(#fm-cream)" stroke="#DCC9A6" stroke-width="1.2"/><path d="M69 53.4c2 0 3 1.2 3 2.6s-1 2.6-3 2.6" fill="none" stroke="#DCC9A6" stroke-width="1.2"/>',

    // family
    'U2-18':
        '<ellipse cx="48" cy="82" rx="33" ry="5" fill="url(#fm-shadow)"/><g transform="translate(3,12) scale(0.9)"><path d="M16 44l-1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-green)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g><g transform="translate(52,12) scale(0.9)"><path d="M16 44l-1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-clay)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.6c.4-5.8 3.6-8.8 8.4-8.8s8 3 8.4 8.8c-.6 4-1.6 7.6-2.4 10-1-3.6-1.2-7-1.2-7-3 1.4-6.6 1.4-9.6 0 0 0-.2 3.4-1.2 7-.8-2.4-1.8-6-2.4-10z" fill="#6B5A46" opacity=".92"/></g><g transform="translate(35,45) scale(0.52)"><path d="M16 44l-1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-gold)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g>',
    // child
    'U2-14':
        '<ellipse cx="48" cy="80" rx="20" ry="4.4" fill="url(#fm-shadow)"/><g transform="translate(30,30) scale(0.82)"><path d="M16 44l-1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-gold)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g>',
    // children
    'U2-15':
        '<ellipse cx="48" cy="81" rx="33" ry="4.8" fill="url(#fm-shadow)"/><g transform="translate(2,29.7) scale(0.78)"><path d="M16 44l-1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#7A5432" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-gold)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#C68A3C" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g><g transform="translate(32,27.1) scale(0.82)"><path d="M16 44l-1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-green)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g><g transform="translate(62,29.0) scale(0.79)"><path d="M16 44l-1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-clay)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g>',
    // grandfather
    'U2-11':
        '<ellipse cx="48" cy="82" rx="26" ry="5" fill="url(#fm-shadow)"/><g transform="translate(24,12) scale(1.02)"><path d="M16 44l-1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-cream)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M29.8 62V27" stroke="#8A6440" stroke-width="2.4" stroke-linecap="round"/><path d="M29.8 27c0-3 2-5 4.8-5 2.6 0 4.6 2 4.6 4.6" stroke="#8A6440" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#D9C8A4" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#D9C8A4" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.8 11.2c.2-3.4 1.4-6 3.4-7.4-1.4 2.4-1.8 5-1.6 7.4z" fill="#C9C2B6" opacity=".8"/><path d="M28.2 11.2c-.2-3.4-1.4-6-3.4-7.4 1.4 2.4 1.8 5 1.6 7.4z" fill="#C9C2B6" opacity=".8"/><circle cx="17.4" cy="12.4" r="1.05" fill="#4A3B30"/><circle cx="22.6" cy="12.4" r="1.05" fill="#4A3B30"/><path d="M17.8 15.6c.8-.9 1.9-1.3 3.1-1.3 1.2 0 2.3.4 3.1 1.3" stroke="#C9C2B6" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>',
    // grandmother
    'U2-12':
        '<ellipse cx="48" cy="82" rx="26" ry="5" fill="url(#fm-shadow)"/><g transform="translate(24,12) scale(1.02)"><path d="M16 44l-1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-green)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-1.1200000000000003 3.4 -2.560000000000001 6.6 -3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.2" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c1.1200000000000003 3.4 2.560000000000001 6.6 3.200000000000001 11.4" stroke="#7C9A74" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.8" cy="37.4" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><circle cx="20" cy="1.6" r="4" fill="#C9C2B6" opacity=".95"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#C9C2B6" opacity=".95"/><path d="M15 14.6c1.6-1 3.2-1.4 5-1.4s3.4.4 5 1.4" stroke="#C9C2B6" stroke-width="2" fill="none" stroke-linecap="round"/><g stroke="#8C8272" stroke-width="1.2" fill="none"><circle cx="16.6" cy="12.6" r="2.6"/><circle cx="23.4" cy="12.6" r="2.6"/><path d="M19.2 12.6h1.6"/></g><path d="M12.4 21.6c4 2.4 11.2 2.4 15.2 0l.6 3.6c-4.4 2.4-12 2.4-16.4 0z" fill="#C9A98A"/></g>',
    // mother
    'U2-1':
        '<ellipse cx="48" cy="82" rx="26" ry="5" fill="url(#fm-shadow)"/><g transform="translate(26,8) scale(1.0)"><path d="M16 44l-1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#8A7458" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-clay)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><path d="M13.4 26c-0.9800000000000002 3.4 -2.2400000000000007 6.6 -2.8000000000000007 9.8" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="10.6" cy="35.8" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M26.6 26c0.9800000000000002 3.4 2.2400000000000007 6.6 2.8000000000000007 9.8" stroke="#B4563A" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="29.4" cy="35.8" r="2.7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/><path d="M13 12c0 8-.8 12.6-1.4 16.4h16.8c-.6-3.8-1.4-8.4-1.4-16.4z" fill="#6B5A46" opacity=".95"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".95"/><g transform="translate(4,26.5) scale(0.78)"><path d="M4 24c0-7 5-11 11-11s11 4 11 11c0 5-5 8-11 8s-11-3-11-8z" fill="url(#fm-cream)" stroke="#DCCDB0" stroke-width="1.5"/><path d="M13 14c4.6 0 8.4 3 8.4 7.4 0 1.2-.4 2.2-1 3.2" fill="none" stroke="#E4D3B5" stroke-width="1.2"/><circle cx="13" cy="10" r="7" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.3"/><path d="M5.6 8.4C6 3.4 9 1 13 1s7 2.4 7.4 7.4c-1.6-2.8-4-4.2-7.4-4.2s-5.8 1.4-7.4 4.2z" fill="#6B5A46" opacity=".9"/><path d="M21 15l4.6-4.4" stroke="#E8C69E" stroke-width="4.4" stroke-linecap="round"/><circle cx="26.6" cy="9.6" r="2.8" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><path d="M8 31l-1.4 5" stroke="#E8C69E" stroke-width="4.6" stroke-linecap="round"/></g></g>',
    // father
    'U2-2':
        '<ellipse cx="48" cy="82" rx="27" ry="5" fill="url(#fm-shadow)"/><g transform="translate(26,8) scale(1.0)"><path d="M16 44l-1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><path d="M24 44l1.6 18" stroke="#6B5A46" stroke-width="6.2" stroke-linecap="round"/><ellipse cx="14" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><ellipse cx="26" cy="63" rx="4.6" ry="2.8" fill="#4A3B30"/><path d="M13 24c0-2.4 2-4.2 4.4-4.2h5.2c2.4 0 4.4 1.8 4.4 4.2l1.4 20H11.6z" fill="url(#fm-green)" stroke="#5F7C58" stroke-opacity=".35" stroke-width="1.2"/><circle cx="20" cy="11.6" r="7.9" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M11.6 10.4c.4-5.6 3.6-8.6 8.4-8.6s8 3 8.4 8.6c-1.8-3.2-4.6-4.8-8.4-4.8s-6.6 1.6-8.4 4.8z" fill="#6B5A46" opacity=".92"/></g><g transform="translate(92,0) scale(-1,1)"><g><path d="M29.4 46.4V39c0-2.4 1.9-4.4 4.3-4.4h1.4c2.4 0 4.3 2 4.3 4.4v7.4z" fill="url(#fm-gold)" stroke="#B57C33" stroke-width="1.3"/><circle cx="34.2" cy="30.8" r="5.1" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1.2"/><path d="M29.2 29.3c.3-3.5 2.3-5.4 5-5.4s4.7 1.9 5 5.4c-1.2-2.2-2.9-3.2-5-3.2s-3.8 1-5 3.2z" fill="#6B5A46" opacity=".9"/><path d="M31.2 46.4l-1 8" stroke="#7A5432" stroke-width="4.2" stroke-linecap="round"/><path d="M36.8 46.4l1 8" stroke="#7A5432" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="29.8" cy="55" rx="2.9" ry="1.7" fill="#4A3B30"/><ellipse cx="38.2" cy="55" rx="2.9" ry="1.7" fill="#4A3B30"/><path d="M30.2 38.6c-1.2 1.2-1.9 2.6-2.2 4" stroke="#C0842F" stroke-width="3.2" stroke-linecap="round"/><circle cx="27.7" cy="43.4" r="2" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width=".9"/></g><g><path d="M52.6 32l.2 11.4" stroke="url(#fm-green)" stroke-width="5" stroke-linecap="round"/><circle cx="52.8" cy="44.4" r="2.8" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/><path d="M39.4 32c1.6 4 2 8.4 1.4 12.6" stroke="url(#fm-green)" stroke-width="5" stroke-linecap="round"/><path d="M40.8 44.6c-3 1.4-6.2 2.2-9.4 2.4" stroke="url(#fm-green)" stroke-width="5" stroke-linecap="round"/><circle cx="30.4" cy="47.2" r="2.8" fill="url(#fm-skin)" stroke="#D9B78E" stroke-width="1"/></g></g>',
    // birthday
    'U2-20':
        '<ellipse cx="48" cy="76" rx="28" ry="5" fill="url(#fm-shadow)"/><ellipse cx="48" cy="70" rx="27" ry="7" fill="url(#fm-cream)" stroke="#E4D3B5" stroke-width="1.2"/><path d="M23 48h50v16a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6z" fill="url(#fm-brown)" stroke="#7A5432" stroke-width="1.4"/><path d="M23 48c0-4 3-7 7-7h36c4 0 7 3 7 7z" fill="url(#fm-clay)" stroke="#9E4B31" stroke-width="1.4"/><path d="M23 56c4 3 8 3 12 0s8-3 12 0 8 3 12 0 8-3 14 0v4c-4 3-8 3-12 0s-8-3-12 0-8 3-12 0-8-3-12 0z" fill="url(#fm-cream)" opacity=".9"/><g><rect x="31" y="30" width="4" height="14" rx="2" fill="#FFFDF7" stroke="#DCCDB0"/><rect x="46" y="26" width="4" height="18" rx="2" fill="#FFFDF7" stroke="#DCCDB0"/><rect x="61" y="30" width="4" height="14" rx="2" fill="#FFFDF7" stroke="#DCCDB0"/></g><g fill="url(#fm-gold)"><path d="M33 30c-2.4-2.6-2.4-5 0-7 2.4 2 2.4 4.4 0 7z"/><path d="M48 26c-2.4-2.6-2.4-5 0-7 2.4 2 2.4 4.4 0 7z"/><path d="M63 30c-2.4-2.6-2.4-5 0-7 2.4 2 2.4 4.4 0 7z"/></g>',
};

// Words with no honest picture: the meaning is a feeling or a judgement, and
// any drawing would say something else. They get a word-only tile that still
// carries the English word, the Arabic and the audio.
export const TEXT_ONLY = new Set<string>(['U4-20', 'U4-21', 'U8-5', 'U8-17', 'U8-18', 'U8-20', 'U2-3', 'U2-4', 'U2-5', 'U2-6', 'U2-7', 'U2-8', 'U2-9', 'U2-10', 'U2-13', 'U2-16', 'U2-17', 'U2-19']);

export function hasArt(id: string): boolean {
    return !!ART[id];
}

export function isWordOnly(id: string): boolean {
    return !ART[id] && TEXT_ONLY.has(id);
}

export function WordArt({ id }: { id: string }) {
    const svg = ART[id];
    if (!svg) return null;
    return <span className="fm-art" dangerouslySetInnerHTML={{ __html: '<svg viewBox="0 0 96 96" role="presentation">' + svg + '</svg>' }} />;
}

export const ART_IDS = Object.keys(ART);
