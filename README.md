# amaeli.se

Source code for [amaeli.se](https://amaeli.se), the personal CV site of Eliya Amanoeel, a senior full-stack .NET developer based in Stockholm.

It is a static site: finished HTML pages, built with Astro and served as files. All text shows without JavaScript.

## Features

- **English and Swedish**, each at its own address: `/` and `/sv/`.
- **Light and dark themes**, switched with an animated light bulb. The site follows the device until the visitor switches.
- **Print-ready.** On paper the page becomes a clean, light CV.
- **Accessible.** Tested against WCAG 2.2 AA, usable by keyboard, and still for visitors who ask for less movement.
- **Privacy.** No cookies, no tracking scripts and no third-party requests; fonts are self-hosted. Visits are counted from the server's own log, with shortened IP addresses, and deleted within 90 days. The [privacy page](https://amaeli.se/privacy/) has the details.

## Stack

| Part | Technology |
|---|---|
| Site | Astro 7, static pages |
| Tests | Playwright and axe |
| Hosting | Caddy in a Linux container on Proxmox |
| Deploy | GitHub Actions: builds on GitHub, deploys through a self-hosted runner |

## Structure

```
site/             The website (Astro)
  src/content/    All text: the pages and the menus in each language, and what both share in details.yaml
  src/            Templates, layouts, components, styles, fonts and the photo
  public/         Files served as they are: favicon and the link preview picture
  tests/          The page tests
deploy/           Caddyfile and server setup notes
.github/          Workflows (tests, build and deploy) and Dependabot's settings
CLAUDE.md         Working rules for Claude in this repo
plan.md           Open work
```

The build stops if a text is missing in either language.

## Getting started

Requires Node.js 24 (see [`site/.nvmrc`](site/.nvmrc)). Run these in `site/`:

| Command | What it does |
|---|---|
| `npm ci` | Installs the dependencies |
| `npm run dev` | Starts the dev server |
| `npm run build` | Checks the types and builds for production, to `site/dist/` |
| `npm run preview` | Previews the production build |
| `npm test` | Builds the site and runs the page tests, after `npx playwright install` the first time |

## Deployment

Deploys are started by hand in GitHub Actions (**Build & Deploy**). The workflow runs the tests and builds the site on GitHub, then copies it to a [Caddy](https://caddyserver.com) web server in a Proxmox container. HTTPS is handled in front of that server. See [`deploy/README.md`](deploy/README.md).

Every pull request and every push to main is tested in three browsers, at desktop and phone width. Dependabot opens pull requests for new versions once a week. Merging changes nothing for visitors until the next deploy.

## License

Released under the [MIT License](LICENSE).

The bundled fonts, [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), are licensed under the SIL Open Font License 1.1.
