import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ScreenBoundary } from './ScreenBoundary';
import './style.css';
import './theme-dark.css';
import { initTheme } from './theme';

initTheme();

createRoot(document.getElementById('root')!).render(
    <ScreenBoundary>
        <React.Suspense fallback={null}>
            <App />
        </React.Suspense>
    </ScreenBoundary>
);
