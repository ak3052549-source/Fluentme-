import React from 'react';

// The frame a screen sits in. It adds nothing of its own: each screen brings
// its own padding, palette and scroll, so the frame must not box them in.
export function AppFrame({ children }: { children: React.ReactNode }) {
    return <div className="fm-frame">{children}</div>;
}
