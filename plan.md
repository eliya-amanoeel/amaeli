# amaeli: plan

**Status (2026-12-24):** step 1 is done. The simple privacy page from step 2 is live since 2026-12-24, and the homelab
repo is to be told. Step 3 is done. Steps 4 to 7 are done: the new site is live since 2026-12-24, and Google is asked
to index it in both languages. What is left is under step 2, step 6 and "Any time". Each step waits for Eliya's go. The
findings describe amaeli as it was before the work.

amaeli gets what voltio and solidev already have: a privacy text, Dependabot, tests, a move to Astro, a clean structure
and housekeeping. The findings come from comparing the three repos and asking the live site for its headers on
2026-12-24. Contrast is calculated from the CSS. Cookies, saved choices and requests to other companies were checked on
the live site in a headless browser.

## Findings

### 1. Pages

- The HTML sent is an empty `<div id="root">`. All text needs JavaScript.
- English and Swedish share one address, and the browser's language decides which one shows. Search engines and shared
  links have no Swedish page of their own. The title and description in the HTML sent are English.
- An unknown address answers 404, but with an empty page.
- The link preview says two things: `index.html` asks for a large picture, and the script changes it to a small one.

### 2. Privacy

- The README says "No analytics", but visits are counted, and the site has no privacy text.
- The web server logs each visit with a shortened IP address. Since 2026-12-24 a job passes the page views on to Umami,
  a statistics tool in the homelab, which also estimates the country. GoAccess, used before, is gone. Nothing is added
  to the site itself.
- The log and the statistics are deleted within 90 days. Backups can hold them for about three weeks more. No summed-up
  statistics are kept after that.
- The language and the theme are saved in the visitor's browser (localStorage) on the first visit, before they choose
  anything.
- The site sets no cookies and loads nothing from other companies.

### 3. Packages and tests

- `npm audit` shows 2 vulnerable packages: vite (critical) and source-map-js (high). Both have fixes. They are used to
  develop and build the site, and are not sent to visitors.
- No Dependabot, and its alerts are off on GitHub. No tests, and nothing checks a pull request.
- The build does not check the types.

### 4. Server rules

- No `Content-Security-Policy`. The inline script and the inline styles would break one as strict as voltio's.
- Browsers may keep `/fonts/*` for a year, but those files have no hash in their names.
- A 404 answer under `/assets/` or `/fonts/` may also be kept for a year.
- No CAA record for amaeli.se. voltioel.se and solidev.se have one.

### 5. Accessibility

WCAG AA asks for a contrast of 4.5 for text of this size.

| Text | Light | Dark |
|---|---|---|
| Green labels, on the page | 3.89 | 8.77 |
| Green tags, on their own background | 3.56 | 6.53 |
| Pale grey, such as the descriptions under Experience | 2.29 | 2.39 |
| "// index" over the menus, hidden from screen readers | 1.75 | 1.74 |

Read from the code, not tested:

- The closed phone menu is only invisible, so the keyboard can still reach its links. When open, it does not keep the
  keyboard inside.
- The names screen readers hear for the menus and the light bulb are English on the Swedish page too.
- Most section titles are not headings.
- Nothing moves less for visitors who have asked their device for less movement.

### 6. Repo

- No `CLAUDE.md` and no `.gitattributes`.
- Unused: `src/imports/eliya-photo.jpg` and `postcss.config.mjs`, which is empty.
- Tailwind does little: nearly all styles are inline. voltio and solidev do without it.
- The CV tags voltioel.se with React, but that site is built with Astro since 2026-12-24.

## How

- **A move, not a redesign.** Same look and same text, apart from what is listed here. Eliya is asked before either
  changes.
- **Must survive:** the light bulb that switches theme, the typing effect at the top, the side menu, the phone menu,
  sections fading in, the print stylesheet and the greeting in the console.
- **voltio and solidev first.** Where they differ:
  - Addresses end with a slash, as solidev's, since it has the pattern for two languages.
  - English is at `/` and Swedish at `/sv/` (Eliya, 2026-12-24). solidev has Swedish at `/`, but here `/` already has an
    English title and description. The browser's language no longer decides: a Swedish visitor who opens `/` gets
    English, with the link to Swedish at the top.
  - The `Content-Security-Policy` is voltio's, the stricter one, so the inline styles move to CSS files.
- **Three colours change** (Eliya, 2026-12-24), so that text has a contrast of at least 4.5. Nothing else does:
  - The green in light mode: `#27785F` instead of `#2E8B6E`.
  - The descriptions under Experience and the word "scroll": the grey of the other text (`--app-muted`) instead of the
    palest one, in both modes and in print.
  - The blue of project links when pointed at, in light mode: `#2369AA` instead of `#2D7BC4`.
  - The pale decoration stays: `>_`, the arrow, "// index" and the numbers in the menus.
- **One change in the CV text** (Eliya, 2026-12-24): the tags on voltioel.se become Astro, Figma, GitHub Copilot and
  Claude Code, instead of React, Figma and GitHub Copilot.
- **On a branch** (`astro`), so that main can be deployed at any time.
- **JavaScript only where it is needed.** The text shows without it.

## Steps

### 1. Rules

- [x] `CLAUDE.md`, adapted from voltio's, with the housekeeping section, and `.gitattributes`

### 2. Privacy

Visits are already counted, so a simple page goes live on the current site before the move (Eliya, 2026-12-24). The
current `Caddyfile` serves it as it is, tried in Docker.

- [x] The README says what really happens
- [x] The privacy text agreed, in both languages (Eliya, 2026-12-24): contact through Gmail and 12 months, the visitor
      log, the statistics, the backups and what is saved in the browser
- [x] The text checked against how the statistics work (the homelab repo, 2026-12-24)
- [x] amaeli's privacy page in the homelab repo's list. It was there already, so no prompt was needed
- [x] Two plain HTML pages with the text, `/privacy/` and `/sv/integritet/`, in the site's look, light and dark. They
      need no JavaScript to show the text
- [x] "Privacy" and "Integritet" beside the name in the footer
- [x] Language and theme saved only when the visitor switches them, as the text says. The README's line about the
      language changes with it
- [x] Build & Deploy started by Eliya, before step 3, and the live site checked (2026-12-24). The pages carry that
      day's date
- [x] The homelab repo told that the page is live. If Umami is removed after its month of trial, the sentences about it
      and the country go too

### 3. Packages and Dependabot

- [x] The 2 vulnerable packages updated
- [x] `tests.yml` on every pull request and every push to main, only on GitHub's own machines, since the repo is public.
      Until the page tests exist it only builds the site
- [x] `dependabot.yml` for GitHub Actions. The weekly npm updates start with Astro, so that no pull requests come for
      packages that are about to go
- [x] Alerts and security updates switched on in the repo's settings on GitHub (2026-12-24)

### 4. The move to Astro, with its tests

Before the branch:

- [x] The colours decided (Eliya, 2026-12-24), see "How"
- [x] "Before" screenshots: desktop and phone, light and dark, both languages, and print

The site, in `site/` from the start:

- [x] The Astro project, with the layout, the menus, the footer, the fonts and the styles in CSS files
- [x] The page in both languages, with links between them for search engines
- [x] Everything under "Must survive"
- [x] The language is no longer saved: the address says it. The privacy text's sentence about saved choices changes with
      it, in both languages, and so does its date
- [x] The privacy pages from step 2, at the same addresses, and a 404 page in both languages
- [x] The sitemap and `robots.txt` made by the build
- [x] The accessibility findings
- [x] React, react-spring and Tailwind gone, and the unused files with them

Tests and server, built along with the pages:

- [x] Page tests as in voltio, in Chromium, WebKit and Firefox, desktop and phone: accessibility (axe), broken links,
      requests to other companies, cookies, sideways scrolling, titles and language links
- [x] Tests for the light bulb, the phone menu, what is saved in the browser, and the text without JavaScript
- [x] `deploy/Caddyfile`: the `Content-Security-Policy`, a year's cache only for files with a hash, and the 404 pages,
      which no browser keeps for a year
- [x] `tests.yml` runs the page tests, and Build & Deploy runs them before it builds
- [x] `dependabot.yml` gets npm, in `site/`

Eliya looks at it:

- [x] Every page compared with the "before" screenshots, and the site in a local preview

### 5. Housekeeping and merge

- [x] Housekeeping, as in `CLAUDE.md`
- [x] The pull request, and the merge (2026-12-24)

### 6. The deploy

The new site and the new `Caddyfile` go live together.

- [x] The real `Caddyfile` run with the built site in Docker: pages, redirects, 404 answers and caching
- [x] The old addresses are not used anywhere else, or are kept: the pictures and the icon stay where they were, and
      only `/fonts/` goes, which only the old pages used. The homelab's visitor statistics know the new addresses
- [x] The steps and the way back written in `deploy/README.md`, and rehearsed in Docker
- [x] On the server: the site and the `Caddyfile` backed up, and the new `Caddyfile` validated there
- [x] `deploy.yml` unpacks each build in an empty folder. Before, files from earlier builds stayed on the server, back
      to IIS's `web.config`
- [x] The date on the privacy page is the day of the deploy, in both languages
- [x] Build & Deploy started by Eliya, the new `Caddyfile` in place right after, and the live site checked (2026-12-24)
- [ ] When the new site has proved itself: the backups on the server and the runner's old `dist` folder removed, and
      that section of `deploy/README.md`

### 7. Search engines

- [x] Google Search Console: the sitemap sent in, and both languages asked to be indexed (2026-12-24)

### Any time

- [ ] Dependabot's alerts for `domutils` and `css-what`, which come once Astro is on main: both belong to Astro's build
      tool, reach no visitor, and wait for an Astro version with a fix. voltio and solidev have the same
- [x] CAA record for amaeli.se at one.com, so that only Let's Encrypt may issue certificates for it, as for the others
      (2026-12-24)
