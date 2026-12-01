<!-- The theme switch: a sun, a switch (on: dark), a moon. The page's theme
     was set before the first paint by the head's script (theme-head.js); the
     switch shows it, changes it and remembers it. -->
<script lang="ts">
  import { word } from '../lib/labels.svelte';
  import { setTheme, theme } from '../lib/theme';

  let dark = $state(theme() !== 'light');
  // A page without the head's script: the choice kept is shown still.
  $effect(() => {
    if (!document.documentElement.dataset.theme) document.documentElement.dataset.theme = theme();
  });
</script>

<label class="theme-switch" title={word('darkMode')}>
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  <input type="checkbox" role="switch" aria-label={word('darkMode')} bind:checked={dark} onchange={() => setTheme(dark ? 'dark' : 'light')} />
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
</label>
