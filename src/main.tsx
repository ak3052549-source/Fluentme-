import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ScreenBoundary, isChunkError, reloadForChunk } from './ScreenBoundary';
import './style.css';
import './theme-dark.css';
import { initTheme } from './theme';

initTheme();

// A lazy import can reject outside React - a press that triggers a dynamic
// import, a prefetch - so the same recovery is watched for here as well as in
// the boundary. Both paths go through one guarded reload.
window.addEventListener('error', (e: any) => {
    const msg = String((e && (e.message || (e.error && e.error.message))) || '');
    if (isChunkError(msg)) reloadForChunk();
});
window.addEventListener('unhandledrejection', (e: any) => {
    const reason = e && e.reason;
    const msg = String((reason && (reason.message || reason)) || '');
    if (isChunkError(msg)) reloadForChunk();
});

createRoot(document.getElementById('root')!).render(
    <ScreenBoundary>
        <React.Suspense fallback={null}>
            <App />
        </React.Suspense>
    </ScreenBoundary>
);
