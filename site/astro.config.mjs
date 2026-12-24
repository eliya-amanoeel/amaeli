// amaeli.se: a static site. English pages live at /, Swedish at /sv/; both come from src/content/pages/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://amaeli.se',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: {
    // Scripts, styles and pictures stay files of their own, so that the server can allow the site's files only.
    build: { assetsInlineLimit: 0 },
    // As in voltio: keep older iPhones (iOS 14-16.3) working; Vite's own default is Safari 16.4. Only for what visitors
    // get: the pages themselves are made on Node.
    environments: {
      client: { build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] } },
    },
  },
});
