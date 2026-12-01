// The panels' theme, light or dark: the device's at the first visit, kept
// from then on as the choice, which the theme switch changes. Set on
// <html> (data-theme) before the first paint by theme-head.js, which each
// panel serves and loads in its <head>.

export type Theme = 'light' | 'dark';

/** The key the choice is kept under, per address (a panel's origin). */
export const themeKey = 'overfin-panel-theme';

/** theme is the page's theme now: the one set on <html>, else the choice
 * kept, else the device's. */
export function theme(): Theme {
  const t = document.documentElement.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  let kept: string | null = null;
  try {
    kept = localStorage.getItem(themeKey);
  } catch {
    // Storage refused: the device's.
  }
  if (kept === 'light' || kept === 'dark') return kept;
  return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/** setTheme shows the page in a theme and keeps the choice. */
export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(themeKey, t);
  } catch {
    // Not kept (storage refused): this page keeps it still.
  }
}
