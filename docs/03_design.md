# Design

## Sitemap and wireframes
- Sitemap: `docs/diagrams/sitemap.mmd`
- Desktop wireframe: `docs/diagrams/wireframes-desktop.md`
- Mobile wireframe: `docs/diagrams/wireframes-mobile.md`

## UML diagrams
- Sequence (language switch): `docs/diagrams/sequence-language-switch.mmd`
- Component diagram: `docs/diagrams/component.mmd`

## Architecture and page structure
Static front-end only: `index.html` (semantic `header`, `nav`, `main`, eight `section[data-section]`, `footer`), `assets/css/style.css`, `assets/js/app.js`, `assets/js/i18n.js`, `assets/js/background.js`, `assets/img/`. No backend and no build step, so the `src/` folder can be uploaded to InfinityFree `htdocs` as-is.

## Navigation
One page with anchor navigation. On narrow screens the nav collapses into a menu button (`data-testid="menu"`). The language buttons stay visible in the header.

## Language switching
Buttons `lang-kk`, `lang-ru`, `lang-en` call `setLanguage()`. Every translatable element carries `data-i18n="key"`. The function replaces texts, `<title>`, meta description and `<html lang>`, and stores the choice in `localStorage` inside try/catch. The static HTML contains English text as a no-JavaScript fallback. Strings come from three dictionaries in `i18n.js`, so content is separate from markup.

## Storage
Only `localStorage` for language and theme. No cookies, no server data, no visitor data stored.

## Design decisions and trade-offs
| # | Decision | Alternative | Trade-off |
| --- | --- | --- | --- |
| D-01 | One-page site with section anchors | Separate HTML page per section | + Language buttons and state exist once, simpler tests and deployment; - longer page, weaker per-section SEO |
| D-02 | Client-side i18n dictionaries in JS | Separate pages per language (`/kk/`, `/ru/`, `/en/`) | + instant switching without reload, one markup to maintain; - needs JavaScript, search engines see mostly the fallback language |
| D-03 | Canvas particle background with no libraries | CSS-only gradient or a library such as particles.js | + no dependency, small size, full control and reduced-motion support; - more own code to maintain and test |
| D-04 | System font stack | Google Fonts | + no third-party requests, privacy and speed; - less distinctive typography |

## Reused components
None third-party. Icons are inline SVG written for this project, fonts are the system fonts. If any component is added, list it in `LICENSES.md`.
