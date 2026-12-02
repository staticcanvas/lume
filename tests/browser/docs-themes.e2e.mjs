import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === baseURL) return route.continue();
    if (url.href === 'https://cdn.jsdelivr.net/npm/@staticcanvas/lume@latest/dist/lume.mjs') {
      const response = await route.fetch({
        url: new URL('/lume/webutil/libs/lume.mjs', baseURL).href,
      });
      return route.fulfill({ response });
    }
    return route.abort();
  });
});

test('a themed preview stays attached while scrolling on desktop and mobile', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 760 });
    await page.goto('/lume/themes/');
    await page.waitForFunction(() => Boolean(window.lumeInstance));

    const trigger = page.locator('.theme-trigger[data-lume-class="lume-brand"]');
    const tooltip = page.locator('.lume-tooltip.lume-brand:popover-open');
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await expect(tooltip).toContainText('Product-specific theme example.');
    await expect(tooltip).toHaveCSS('position', 'fixed');

    const gap = () =>
      trigger.evaluate((button) => {
        const tooltip = document.getElementById(button.getAttribute('aria-describedby'));
        return tooltip.getBoundingClientRect().top - button.getBoundingClientRect().bottom;
      });

    await expect.poll(gap).toBeCloseTo(14, 0);
    await page.evaluate(() => window.scrollBy(0, -80));
    await expect.poll(gap).toBeCloseTo(14, 0);
  }
});

test('all 40 presets are available in the Theme reference and Playground', async ({ page }) => {
  await page.goto('/lume/themes/');
  const cards = page.locator('.theme-grid .theme-trigger');
  await expect(cards).toHaveCount(40);
  const classes = await cards.evaluateAll((buttons) =>
    buttons.map((button) => button.dataset.lumeClass)
  );
  expect(new Set(classes).size).toBe(40);
  const preview = page.getByRole('button', { name: 'Preview Paper theme' });
  await preview.scrollIntoViewIfNeeded();
  await preview.focus();
  await expect(page.locator('.lume-tooltip.lume-paper:popover-open')).toHaveCSS(
    'background-color',
    'rgb(253, 251, 245)'
  );

  await page.goto('/lume/playground/');
  const picker = page.locator('[data-lab-theme]');
  expect(
    await picker.locator('option').evaluateAll((options) => options.map(({ value }) => value))
  ).toEqual(classes);
  await picker.selectOption('lume-cobalt');
  await page.locator('[data-lab-trigger]').first().focus();
  await expect(page.locator('.lume-tooltip.lume-cobalt:popover-open')).toHaveCSS(
    'background-color',
    'rgb(17, 43, 130)'
  );
});
