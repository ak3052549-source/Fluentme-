/* Night-mode button. No state, no hooks: the click is handled by the
   delegated listener installed in initTheme(), and CSS swaps the icon. */

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="fm-pill fm-themetog"
      data-fm-theme-toggle=""
      aria-label="تبديل الوضع الليلي"
      title="الوضع الليلي"
    >
      <svg
        className="fm-ic fm-ic-moon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg
        className="fm-ic fm-ic-sun"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.6v2.4M12 19v2.4M2.6 12h2.4M19 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7" />
      </svg>
    </button>
  );
}
