// What moves on the CV: the name that is typed and the sections that fade in. Each ends with everything showing. And
// where nothing should move, or nothing can, everything shows at once.
import { expect, test, type Page } from '@playwright/test';
import { axeViolations, cvPages, unseenSections } from './helpers';

const NAME = 'Eliya Amanoeel';
const name = (page: Page) => page.locator('h1 .name');

/** Scrolls to the end in steps, the way a visitor does: the browser draws each step before the next. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const drawn = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    while (scrollY + innerHeight < document.documentElement.scrollHeight - 1) {
      scrollBy({ top: innerHeight / 2, behavior: 'instant' });
      await drawn();
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

test.describe('with movement', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('the name is typed letter by letter, and then stays', async ({ page }) => {
    // Every text the name has had, from the moment it is on the page.
    await page.addInitScript(() => {
      const steps: string[] = ((window as unknown as { steps: string[] }).steps = []);
      new MutationObserver(() => {
        const text = document.querySelector('h1 .typing, h1 .typed')?.textContent;
        if (text !== undefined && text !== null && text !== steps.at(-1)) steps.push(text);
      }).observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
    });
    await page.goto('/');
    await expect(name(page)).toHaveClass(/typed/);
    await expect(name(page)).toHaveText(NAME);
    const steps = await page.evaluate(() => (window as unknown as { steps: string[] }).steps);
    expect(steps.filter(Boolean)).toEqual([...NAME].map((_, i) => NAME.slice(0, i + 1)));
  });

  for (const url of cvPages) {
    test(`${url}: the sections wait for the visitor, and then stay`, async ({ page }) => {
      await page.goto(url);
      expect((await unseenSections(page)).length).toBeGreaterThan(5);
      await scrollThrough(page);
      await expect.poll(() => unseenSections(page)).toEqual([]);
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test('every section shows also on a very small screen, such as a zoomed-in page', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 256 });
    await page.goto('/sv/');
    await scrollThrough(page);
    await expect.poll(() => unseenSections(page)).toEqual([]);
  });

  test('a visitor who starts further down sees that section', async ({ page }) => {
    await page.goto('/#contact');
    await expect.poll(() => unseenSections(page)).not.toContain('contact');
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('on paper everything shows, light and without the menus, also before the visitor has scrolled', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(name(page)).toHaveText(NAME);
    await page.emulateMedia({ media: 'print' });
    await expect.poll(() => unseenSections(page)).toEqual([]);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 247, 244)');
    for (const part of ['.header', '.side-menu', '.footer', '.scroll']) await expect(page.locator(part)).toBeHidden();
  });
});

test('nothing moves for a visitor who has asked for less movement', async ({ page }) => {
  await page.goto('/');
  await expect(name(page)).toHaveText(NAME);
  expect(await unseenSections(page)).toEqual([]);
  await page.locator('.bulb').click();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('the console greets whoever opens it', async ({ page }) => {
  const said: string[] = [];
  page.on('console', (message) => said.push(message.text()));
  await page.goto('/');
  await expect.poll(() => said.join()).toContain('Hello, curious one.');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, contextOptions: { reducedMotion: 'no-preference' } });

  for (const url of cvPages) {
    test(`${url}: all the text shows, and nothing that needs scripts`, async ({ page }) => {
      await page.goto(url);
      await expect(name(page)).toBeVisible();
      await expect(name(page)).toHaveText(NAME);
      await expect(page.locator('main > section')).toHaveCount(11);
      expect(await unseenSections(page)).toEqual([]);
      await expect(page.locator('.bulb')).toBeHidden();
      await expect(page.locator('.menu-button')).toBeHidden();
    });
  }
});
