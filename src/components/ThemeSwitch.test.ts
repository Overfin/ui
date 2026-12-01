import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import ThemeSwitch from './ThemeSwitch.svelte';
import { setLanguage } from '../lib/labels.svelte';
import { themeKey } from '../lib/theme';
import head from '../theme-head.js?raw';
import { render } from '../test/render';

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
  localStorage.removeItem(themeKey);
});

describe('ThemeSwitch', () => {
  it('shows the page’s theme, and changes it and keeps it', async () => {
    setLanguage('en');
    document.documentElement.dataset.theme = 'light';
    render(ThemeSwitch, {});
    const sw = page.getByRole('switch', { name: 'Dark mode' });
    await expect.element(sw).not.toBeChecked();
    await sw.click();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(themeKey)).toBe('dark');
    await sw.click();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(themeKey)).toBe('light');
  });

  it('is named in the kit’s language', async () => {
    setLanguage('fr');
    render(ThemeSwitch, {});
    await expect.element(page.getByRole('switch', { name: 'Mode sombre' })).toBeVisible();
    setLanguage('en');
  });
});

describe('theme-head.js', () => {
  it('takes the choice kept, else the device’s, kept from then on', () => {
    localStorage.setItem(themeKey, 'light');
    new Function(head)();
    expect(document.documentElement.dataset.theme).toBe('light');

    localStorage.removeItem(themeKey);
    document.documentElement.removeAttribute('data-theme');
    new Function(head)();
    const device = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    expect(document.documentElement.dataset.theme).toBe(device);
    expect(localStorage.getItem(themeKey)).toBe(device);

    localStorage.setItem(themeKey, 'bogus');
    new Function(head)();
    expect(localStorage.getItem(themeKey)).toBe(device);
  });
});

describe('theme-head.js and lib/theme', () => {
  it('keep the choice under the same key', () => {
    expect(head).toContain(`'${themeKey}'`);
  });
});

describe('ThemeSwitch without the head’s script', () => {
  it('shows and sets the choice kept', async () => {
    localStorage.setItem(themeKey, 'light');
    render(ThemeSwitch, {});
    await expect.element(page.getByRole('switch')).not.toBeChecked();
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
