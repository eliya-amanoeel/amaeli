// The CV's menus: at the side where there is room for it, and otherwise the phone's, which fills the screen.
import { expect, test, type Page } from '@playwright/test';
import { axeViolations, cvPages } from './helpers';

const isPhone = (page: Page) => page.viewportSize()!.width < 1080;
const button = (page: Page) => page.locator('.menu-button');
const menu = (page: Page) => page.getByRole('dialog');

/** How far a section is from the top of the screen. */
const top = (page: Page, section: string) =>
  page.locator(`#${section}`).evaluate((el) => Math.round(el.getBoundingClientRect().top));

for (const url of cvPages) {
  test.describe(url, () => {
    test('only one of the menus shows', async ({ page }) => {
      await page.goto(url);
      await expect(button(page)).toBeVisible({ visible: isPhone(page) });
      await expect(page.locator('.side-menu')).toBeVisible({ visible: !isPhone(page) });
      await expect(menu(page)).toBeHidden();
    });

    test('a link in the menu leads to its section, just under the header', async ({ page }) => {
      await page.goto(url);
      if (isPhone(page)) await button(page).click();
      await page.locator(isPhone(page) ? '.phone-menu a[href="#skills"]' : '.side-menu a[href="#skills"]').click();
      await expect(menu(page)).toBeHidden();
      await expect(page).toHaveURL(`${url}#skills`);
      await expect.poll(() => top(page, 'skills')).toBe(72);
      // The language link leads to the same place in the other language.
      await expect(page.locator('.language')).toHaveAttribute('href', /#skills$/);
      await page.locator('.language').click();
      await expect(page).toHaveURL(url === '/' ? '/sv/#skills' : '/#skills');
      await expect.poll(() => top(page, 'skills')).toBe(72);
    });

    test('the menu at the side marks the section being read', async ({ page }) => {
      test.skip(isPhone(page), 'the phone has no menu at the side');
      await page.goto(url);
      const marked = page.locator('.side-menu [aria-current]');
      await expect(marked).toHaveAttribute('href', '#hero');
      for (const section of ['experience', 'contact', 'hero']) {
        await page.locator(`#${section}`).evaluate((el) => el.scrollIntoView());
        await expect(marked).toHaveCount(1);
        await expect(marked).toHaveAttribute('href', `#${section}`);
      }
    });

    test("the phone's menu opens and closes by keyboard and by touch, and gives the place back", async ({ page }) => {
      test.skip(!isPhone(page), 'the menu is always open on a wide screen');
      await page.goto(url);
      for (const close of [
        () => page.keyboard.press('Escape'),
        () => page.locator('.phone-menu .close').click(),
      ]) {
        await button(page).focus();
        await page.keyboard.press('Enter');
        await expect(menu(page)).toBeVisible();
        await expect(menu(page)).toHaveAccessibleName(url === '/' ? 'Navigation menu' : 'Meny');
        await close();
        await expect(menu(page)).toBeHidden();
        await expect(button(page)).toBeFocused();
        await expect(page.locator('html')).not.toHaveClass(/menu-open/);
      }
    });

    test('the open menu keeps the keyboard inside, and has no WCAG 2.2 AA violations', async ({ page }) => {
      test.skip(!isPhone(page), 'the menu is always open on a wide screen');
      await page.goto(url);
      await button(page).click();
      await expect(menu(page)).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
      for (let press = 0; press < 14; press++) {
        await page.keyboard.press('Tab');
        // The browser's own buttons may come in between (nothing on the page has focus then), but nothing behind the
        // menu.
        expect(await page.evaluate(() =>
          document.activeElement === document.body || !!document.activeElement!.closest('.phone-menu'))).toBe(true);
      }
    });
  });
}
