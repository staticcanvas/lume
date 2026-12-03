import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page, baseURL }) => {
  // The documentation search should work with only assets served by Lume.
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort()
  );
});

test('the docs search stays centered through narrow phone widths', async ({ page }) => {
  const header = page.locator('.header-inner');
  await page.goto('/lume/guides/editor-syntax/');
  for (const width of [1280, 768, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const bounds = await header.evaluate((element) => {
      const search = element.querySelector('[data-search-trigger]').getBoundingClientRect();
      const { left, width } = element.getBoundingClientRect();
      return {
        centerOffset: search.left + search.width / 2 - (left + width / 2),
        brandRight: element.querySelector('.brand').getBoundingClientRect().right,
        actionsLeft: element.querySelector('.header-actions').getBoundingClientRect().left,
        searchLeft: search.left,
        searchRight: search.right,
      };
    });
    expect(Math.abs(bounds.centerOffset)).toBeLessThan(1);
    expect(bounds.searchLeft).toBeGreaterThanOrEqual(bounds.brandRight);
    expect(bounds.searchRight).toBeLessThanOrEqual(bounds.actionsLeft);
  }
});

test('Hawk follows the site theme and opens real results under the Pages base path', async ({
  page,
}) => {
  await page.goto('/lume/');
  const trigger = page.getByRole('button', { name: 'Search documentation' });
  const dialog = page.getByRole('dialog', { name: 'Search documentation' });
  const input = dialog.getByRole('searchbox', { name: 'Search documentation' });

  await trigger.click();
  await expect(input).toBeFocused();
  const darkSurface = await dialog
    .locator('.hawk-modal-dialog')
    .evaluate((panel) => getComputedStyle(panel).backgroundColor);
  await input.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await page.keyboard.press('Control+k');
  await expect(input).toBeFocused();
  const lightSurface = await dialog
    .locator('.hawk-modal-dialog')
    .evaluate((panel) => getComputedStyle(panel).backgroundColor);
  expect(lightSurface).not.toBe(darkSurface);
  expect(lightSurface).toBe(
    await trigger.evaluate((button) => getComputedStyle(button).backgroundColor)
  );

  await input.fill('tree-sitter');
  const result = dialog.locator('a[href="/lume/guides/editor-syntax/"]');
  await expect(result).toContainText('Editor syntax support');
  const preview = dialog.locator('.hawk-preview-content');
  await expect(preview).toContainText('LIRL is designed');
  await expect(preview).not.toContainText('On this page');
  await result.click();
  await expect(page).toHaveURL('/lume/guides/editor-syntax/');
  await expect(page.locator('.doc-toc a[href="#zed"]')).toBeAttached();
});
