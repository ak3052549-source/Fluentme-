/* FluentMe — light / dark theme switch.
   Persisted in localStorage under 'fm-theme'. First visit follows the OS. */

export type Theme = 'light' | 'dark';

const KEY = 'fm-theme';

export function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    /* private mode / storage disabled */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B1020' : '#F3F4F8');
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* ignore */
  }
  applyTheme(theme);
}

export function toggleTheme() {
  setTheme(readTheme() === 'dark' ? 'light' : 'dark');
}

/* Call once, before createRoot(...).render(...). */
export function initTheme() {
  applyTheme(readTheme());
  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (target && target.closest('[data-fm-theme-toggle]')) {
      event.preventDefault();
      toggleTheme();
    }
  });
}
