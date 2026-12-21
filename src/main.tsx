import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import './theme-dark.css';
import { initTheme } from './theme';

initTheme();

createRoot(document.getElementById('root')!).render(
    <React.Suspense fallback={null}>
        <App />
    </React.Suspense>
);
