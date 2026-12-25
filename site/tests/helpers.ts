// What the tests share, read from the built site and the server's setup.
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const siteDir = path.resolve(import.meta.dirname, '..');
export const distDir = path.join(siteDir, 'dist');

/** The address of every page the build made: sv/index.html is /sv/, and 404.html is /404.html. */
export function builtPages(): string[] {
  return readdirSync(distDir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.html'))
    .map((file) => `/${file.replaceAll(path.sep, '/').replace(/(^|\/)index\.html$/, '$1')}`)
    .sort();
}

/** The HTML of a built page, by its address. */
const builtHtml = (url: string) => readFileSync(path.join(distDir, url.replace(/\/$/, '/index.html')), 'utf8');

/** The built pages search engines are offered: all but the 404 pages. */
export const searchPages = () => builtPages().filter((url) => !url.includes('404'));

/** The two CV pages. */
export const cvPages = ['/', '/sv/'];

/** The language a page should be in: Swedish under /sv/, English everywhere else. */
export const langOf = (url: string) => (url.startsWith('/sv/') ? 'sv' : 'en');

/** Whether a link within the site leads to a built page and, with an #anchor, to an element on it. */
export function leadsToPage({ pathname, hash }: URL): boolean {
  if (!builtPages().includes(pathname)) return false;
  return !hash || builtHtml(pathname).includes(` id="${decodeURIComponent(hash.slice(1))}"`);
}

/** The server's setup for the site (deploy/Caddyfile), as it is written. */
export const caddyfile = () => readFileSync(path.resolve(siteDir, '../deploy/Caddyfile'), 'utf8');

/** Loads pages under the server's rule for what they may load (Content-Security-Policy), as the server will send them,
 *  and gathers what the browser blocks. Call before page.goto; read the result with brokenRules. */
export async function underServerPolicy(page: Page) {
  const policy = caddyfile().match(/Content-Security-Policy "([^"]+)"/)?.[1];
  if (!policy) throw new Error('No Content-Security-Policy in deploy/Caddyfile');
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': policy } });
  });
  await page.addInitScript(() => {
    const broken: string[] = ((window as unknown as { broken: string[] }).broken = []);
    document.addEventListener('securitypolicyviolation', (e) =>
      broken.push(`${e.violatedDirective}: ${e.blockedURI} ${e.sample}`.trim()));
  });
}

export const brokenRules = (page: Page): Promise<string[]> =>
  page.evaluate(() => (window as unknown as { broken: string[] }).broken);

/** What axe finds against WCAG 2.2 AA, in short, with the page at rest: what is fading or changing colour gets to
 *  finish, and what never ends, such as the logo's glitch, is held at its start. "// index" and the numbers in the menus
 *  are left out: they are pale because they only decorate, and screen readers do not hear them. */
export async function axeViolations(page: Page): Promise<string[]> {
  await page.evaluate(async () => {
    const running = document.getAnimations().filter((animation) => animation.playState === 'running');
    const endless = running.filter((animation) => animation.effect?.getComputedTiming().endTime === Infinity);
    for (const animation of endless) {
      animation.pause();
      animation.currentTime = 0;
    }
    await Promise.allSettled(running.filter((animation) => !endless.includes(animation))
      .map((animation) => animation.finished));
  });
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .exclude('.index[aria-hidden]')
    .exclude('.number[aria-hidden]')
    .analyze();
  return violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target, failureSummary }) => `${id}: ${target} ${failureSummary}`));
}

/** What the site has saved in the visitor's browser. */
export const saved = (page: Page): Promise<Record<string, string>> =>
  page.evaluate(() => ({ ...localStorage, ...sessionStorage }));

/** The sections of the CV whose content is not fully shown. */
export const unseenSections = (page: Page): Promise<string[]> =>
  page.locator('main > section').evaluateAll((sections) =>
    sections.filter((section) => [...section.children].some((part) => getComputedStyle(part).opacity !== '1'))
      .map((section) => section.id));
