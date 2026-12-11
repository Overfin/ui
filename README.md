# Overfin UI

The look and the shared [Svelte](https://svelte.dev) components of Overfin's
apps: [Overfin](https://github.com/overfin/server)'s control panel and
setup, [Overtide](https://github.com/overfin/overtide), and Overfin's site ([overfin-web](https://github.com/overfin/web)). One place
for all of them, so they look, feel and work the same. The site keeps its
own controls (its cards, rows and player) and takes from the kit what it
shares with the panels; components it uses carry their own look, from
`theme.css`'s values, since the site doesn't load `admin.css`.

- `theme.css`: the values (colors dark and light, corners, shadows, font).
- `admin.css`: the panels' layout and components, plain classes (`section`,
  `table`, `.field`, `.setting`, `.badge`, `.notice`…).
- Components: `Shell` (the sidebar and the page), `PageHead`, `Card`,
  `Field`, `Setting`, `Badge`, `Notice`, `Status`, `Stats`, `Avatar`,
  `Secret`, `Loading`, `Empty`, `Busy` (a button that waits for the server),
  `RowActions` (Edit, Delete), `Modal`, `FormModal`, `Dialogs` and `ask` /
  `tell` (confirmations), `Toasts` and `toast`, `Tabs` (parts of one thing,
  one at a time; arrow keys between them), `Progress` (how far something
  is), `Single` (a page without the sidebar: signing in, setting up),
  `HelpTip` (a circled "?" beside a title, saying what it is: opened by a
  click, a tap or a key, never on hover), `ThemeSwitch` (light or dark;
  `Shell` and `Single` show it).
- Helpers: `setLanguage` and `word` (the kit's own few words, in English
  and French), `ago`,
  `day` and `when` (times as the panels show them), `theme`, `setTheme`,
  `themeKey` and the type `Theme` (the panel's theme, kept per address).
- `theme-head.js`: sets the theme before the page is first drawn.

Nothing is edited in place: a list shows its rows with Edit and Delete, and
forms open in a `FormModal`; a new one too.

A few plain classes cover what tables and lists need: `visually-hidden` (a
column's name only screen readers hear, over its row buttons), `button.pick`
(a row's name that selects the row, so the keyboard reaches it), `th a`
(a column header that sorts, `.on` on the column sorted on), and
`.image-choices` (pictures to choose one of: buttons holding them, the chosen
one `aria-pressed`; `.wide` for backdrops, `.logos` for logos). Windows give the
keyboard focus back to the button that opened them when they close.

## Using it

A panel installs a tagged version from GitHub (install scripts stay off):

```sh
npm install --save-exact github:overfin/ui#v0.5.8
```

```ts
// main.ts
import '@overfin/ui/theme.css';
import '@overfin/ui/admin.css';
```

The panel serves a copy of `@overfin/ui/theme-head.js` (in its `public/`,
say) and loads it in its `<head>`, before its styles, as a plain script, not
a module: it sets the theme (the choice kept, else the device's) before the
page is first drawn.

```html
<script src="/theme-head.js"></script>
```

```svelte
<script lang="ts">
  import { Shell, PageHead, FormModal, Dialogs, Toasts, ask, toast } from '@overfin/ui';
</script>

<Shell name="Overtide" nav={[{ items: [{ href: '/', label: 'Home' }] }]} active="/">
  <PageHead title="Home" />
</Shell>
<Dialogs />
<Toasts />
```

The package is the sources (Svelte and TypeScript): the panel's own Vite
build, with `vitePreprocess`, compiles them.

## Working on it

```sh
npm install
npx playwright install firefox chromium   # once: the browsers the component tests run in
npm run dev     # the demo: every component on one page (demo/)
npm run check   # types
npm test        # the helpers' tests, then the components' in headless Firefox and Chromium
```

## How it's made

Overfin UI's maintainer defines its product vision, architecture, security model and engineering rules, and retains authority over design decisions. Claude (Anthropic's AI) writes most of the code within those rules. Claude's commits carry a `Co-Authored-By: Claude` trailer. The code is checked by its type check, automated tests and screenshots of the panels built on it. It hasn't had an independent security review yet.

## License

Copyright © 2026 The Overfin contributors. Licensed under the [GNU Affero General Public License, version 3](LICENSE) only (AGPL-3.0-only).
