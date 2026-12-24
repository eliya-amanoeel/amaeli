// The light bulb, and what is saved in the visitor's browser: only the theme, and only once they press the bulb. The
// privacy page says so.
import { expect, test, type Page } from '@playwright/test';
import { cvPages, saved } from './helpers';

const bulb = (page: Page) => page.locator('.bulb');
const isDark = (page: Page) => page.locator('html').evaluate((html) => html.classList.contains('dark'));
const names = {
  '/': ['Switch to dark mode', 'Switch to light mode'],
  '/sv/': ['Byt till mörkt läge', 'Byt till ljust läge'],
};

test('the page follows the device until the visitor presses the bulb', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    expect(await isDark(page)).toBe(colorScheme === 'dark');
  }
  expect(await saved(page)).toEqual({});
});

for (const url of cvPages) {
  test(`${url}: the bulb switches the theme, says what it does, and only the theme is saved`, async ({ page }) => {
    const [toDark, toLight] = names[url as keyof typeof names];
    await page.goto(url);
    await expect(bulb(page)).toHaveAccessibleName(toDark);
    await bulb(page).focus();
    await page.keyboard.press('Enter');
    expect(await isDark(page)).toBe(true);
    await expect(bulb(page)).toHaveAccessibleName(toLight);
    expect(await saved(page)).toEqual({ theme: 'dark' });

    // The choice is kept on the next page, which is in the other language and saves nothing more.
    await page.locator('.language').click();
    await expect(page).not.toHaveURL(url);
    expect(await isDark(page)).toBe(true);
    expect(await saved(page)).toEqual({ theme: 'dark' });

    // And it goes before the device's.
    await bulb(page).click();
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    expect(await isDark(page)).toBe(false);
    expect(await saved(page)).toEqual({ theme: 'light' });
  });
}
