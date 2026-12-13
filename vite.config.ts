import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// The build is served from whatever path the host gives it, so every URL is
// relative. That keeps the app working at a domain root and in a subfolder.
// One font face is preloaded: the 400 Arabic face, the one the first screen
// paints its body text in. Preloading the rest only delays the first paint.
function preloadFirstFace(): Plugin {
    return {
        name: 'preload-first-face',
        apply: 'build',
        transformIndexHtml(html, ctx) {
            const emitted = ctx.bundle && Object.values(ctx.bundle).find(
                (f) => f.type === 'asset' && /IBMPlexSansArabic-400[.-]/.test(f.fileName) && !/latin/.test(f.fileName)
            );
            if (!emitted) return html;
            const href = `./${emitted.fileName}`;
            return html.replace(
                '</title>',
                `</title>\n    <link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`
            );
        },
    };
}

export default defineConfig({
    base: './',
    plugins: [react(), preloadFirstFace()],
    build: { target: 'es2020', assetsInlineLimit: 0 },
});
