import { test, expect } from '@playwright/test';

const FIXTURE = '/tests/browser/fixtures/tooltip-scroll.html';

async function waitForReposition(page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );
}

async function relativePosition(page, triggerSelector) {
  return page.evaluate((selector) => {
    const trigger = document.querySelector(selector).getBoundingClientRect();
    const tooltip = document.querySelector('.lume-tooltip').getBoundingClientRect();
    return {
      verticalGap: tooltip.top - trigger.bottom,
      centerDelta: tooltip.left + tooltip.width / 2 - (trigger.left + trigger.width / 2),
      position: getComputedStyle(document.querySelector('.lume-tooltip')).position,
    };
  }, triggerSelector);
}

test.beforeEach(async ({ page }) => {
  await page.goto(FIXTURE);
  await page.waitForFunction(() => window.lumeReady === true);
});

test('Popover API tooltip stays attached during document scrolling', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(700, 850));
  await page.locator('#document-trigger').focus();
  await waitForReposition(page);

  const before = await relativePosition(page, '#document-trigger');
  expect(before.position).toBe('fixed');
  expect(before.verticalGap).toBeCloseTo(14, 0);
  expect(before.centerDelta).toBeCloseTo(0, 0);

  await page.evaluate(() => window.scrollBy(120, 160));
  await waitForReposition(page);

  const after = await relativePosition(page, '#document-trigger');
  expect(after.position).toBe('fixed');
  expect(after.verticalGap).toBeCloseTo(before.verticalGap, 0);
  expect(after.centerDelta).toBeCloseTo(before.centerDelta, 0);
});

test('tooltip follows nested vertical and horizontal scrolling', async ({ page }) => {
  await page.evaluate(() => {
    const scroller = document.querySelector('#scroller');
    scroller.scrollTo(560, 460);
    document.querySelector('#nested-trigger').focus();
  });
  await waitForReposition(page);

  const before = await relativePosition(page, '#nested-trigger');
  expect(before.verticalGap).toBeCloseTo(14, 0);
  expect(before.centerDelta).toBeCloseTo(0, 0);

  await page.evaluate(() => document.querySelector('#scroller').scrollBy(80, 50));
  await waitForReposition(page);

  const after = await relativePosition(page, '#nested-trigger');
  expect(after.verticalGap).toBeCloseTo(before.verticalGap, 0);
  expect(after.centerDelta).toBeCloseTo(before.centerDelta, 0);
});
