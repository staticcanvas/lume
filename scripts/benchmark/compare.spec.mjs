/**
 * @fileoverview Runtime comparison benchmark: DOM element count, positioning latency, and
 * accessibility violations across Lume and the competitor libraries listed in the comparison
 * guide. Run by hand (`npm run bench:runtime`), not wired into CI — competitor fixtures load
 * from public CDNs, so results depend on network access and pinned CDN versions matching the
 * numbers recorded in `issues/lume-pros-&-cons.md`.
 * @module scripts/benchmark/compare.spec
 */

import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const AXE_SOURCE = readFileSync(resolve('node_modules/axe-core/axe.min.js'), 'utf8');
const TRIGGER_COUNT = 30;

const LIBRARIES = [
  { name: 'Lume', fixture: '/scripts/benchmark/fixtures/lume.html', triggerSelector: 'button' },
  { name: 'Floating UI', fixture: '/scripts/benchmark/fixtures/floating-ui.html', triggerSelector: 'button' },
  { name: 'Tippy.js', fixture: '/scripts/benchmark/fixtures/tippy.html', triggerSelector: 'button' },
  { name: 'Hint.css', fixture: '/scripts/benchmark/fixtures/hint-css.html', triggerSelector: 'button' },
  { name: 'React Tooltip', fixture: '/scripts/benchmark/fixtures/react-tooltip.html', triggerSelector: 'button' },
  { name: 'Radix Tooltip', fixture: '/scripts/benchmark/fixtures/radix-tooltip.html', triggerSelector: 'button' },
];

/** @type {Array<Record<string, string | number>>} */
const results = [];

for (const library of LIBRARIES) {
  test(`benchmark: ${library.name}`, async ({ page }) => {
    const row = { name: library.name };

    try {
      await page.goto(library.fixture);
      await page.waitForFunction(() => window.__benchmarkReady === true, null, { timeout: 15_000 });

      const idleElementCount = await page.evaluate(() => document.querySelectorAll('*').length);

      const triggers = page.locator(library.triggerSelector);
      await expect(triggers).toHaveCount(TRIGGER_COUNT, { timeout: 15_000 });

      const start = Date.now();
      for (let i = 0; i < TRIGGER_COUNT; i++) {
        await triggers.nth(i).hover();
      }
      const hoverAllMs = Date.now() - start;

      const peakElementCount = await page.evaluate(() => document.querySelectorAll('*').length);

      await page.addScriptTag({ content: AXE_SOURCE });
      const axeResults = await page.evaluate(async () => window.axe.run());

      row.idleElementCount = idleElementCount;
      row.peakElementCount = peakElementCount;
      row.hoverAllMs = hoverAllMs;
      row.axeViolations = axeResults.violations.length;
    } catch (error) {
      row.error = error.message.split('\n')[0];
    }

    results.push(row);
  });
}

test.afterAll(() => {
  const note =
    'Every fixture page shares the same minimal shell (no main landmark, no h1), which axe-core ' +
    'flags as 2 baseline violations (landmark-one-main, page-has-heading-one) regardless of ' +
    'library. Read the "Axe violations" column relative to that shared baseline of 2, not as zero. ' +
    'Each library runs its own default show delay and hide/unmount timing (e.g. Radix defaults to ' +
    'a 700ms open delay); "Peak DOM nodes" and "Hover 30 triggers" reflect one fixed automated ' +
    'hover pass under those defaults, not a delay-normalized comparison.';
  const header = '| Library | Idle DOM nodes | Peak DOM nodes | Hover 30 triggers | Axe violations |';
  const divider = '| :--- | :--- | :--- | :--- | :--- |';
  const rows = results.map((row) =>
    row.error
      ? `| ${row.name} | error: ${row.error} | | | |`
      : `| ${row.name} | ${row.idleElementCount} | ${row.peakElementCount} | ${row.hoverAllMs} ms | ${row.axeViolations} |`,
  );

  const table = [note, '', header, divider, ...rows].join('\n');
  console.log(`\n${table}\n`);
  writeFileSync(resolve('scripts/benchmark/results.md'), `${table}\n`);
});
