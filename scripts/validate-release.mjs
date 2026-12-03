/**
 * @fileoverview Validates release bundles, archives, download metadata, and URLs.
 * @module scripts/validate-release
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const projectRoot = resolve(import.meta.dirname, '..');
const packageDocument = JSON.parse(readFileSync(join(projectRoot, 'package.json'), 'utf8'));
const packageName = packageDocument.name.split('/').pop();
const packageVersion = packageDocument.version;
const packageRoot = resolve(projectRoot, process.argv[2] || `dist/${packageName}`);
const bundleRoot = join(packageRoot, 'dist');

const formats = ['js', 'min.js', 'cjs', 'mjs', 'esm.js', 'esm.min.js'];
const requiredBundles = [packageName, `${packageName}-metrics`, `${packageName}-debug`].flatMap(
  (name) => formats.flatMap((format) => [`${name}.${format}`, `${name}.${format}.map`])
);
const files = existsSync(bundleRoot) ? readdirSync(bundleRoot) : [];
const missingBundles = requiredBundles.filter((file) => !files.includes(file));
const archives = ['zip', 'tar.gz'].map((format) => `${packageName}-${packageVersion}.${format}`);
const missingArchives = archives.filter((file) => !files.includes(file));

if (missingBundles.length || missingArchives.length) {
  throw new Error(`Missing release files: ${[...missingBundles, ...missingArchives].join(', ')}.`);
}

const downloadsPage = readFileSync(join(projectRoot, 'docs/content/downloads.md'), 'utf8');
if (!downloadsPage.includes('{{< release-downloads >}}')) {
  throw new Error('Downloads page must invoke the release-downloads shortcode.');
}

const downloadsShortcode = readFileSync(
  join(projectRoot, 'docs/layouts/shortcodes/release-downloads.html'),
  'utf8'
);
for (const marker of ['site.Data.releases', 'release_url', '.assets', '.url']) {
  if (!downloadsShortcode.includes(marker))
    throw new Error(`Downloads shortcode is missing metadata marker: ${marker}`);
}
for (const marker of ['source_url', 'data-download-tabs', 'role="tablist"', 'data-lume-title']) {
  if (!downloadsShortcode.includes(marker)) {
    throw new Error(`Downloads shortcode is missing release UI marker: ${marker}`);
  }
}

const docsLayout = readFileSync(join(projectRoot, 'docs/layouts/_default/baseof.html'), 'utf8');
const docsRuntime = readFileSync(join(projectRoot, 'docs/static/assets/docs.js'), 'utf8');
for (const source of ['data-metrics-src', 'data-debug-src']) {
  if (!docsLayout.includes(source)) throw new Error(`Documentation layout is missing ${source}.`);
}
for (const asset of ['lume.mjs', 'lume-metrics.mjs', 'lume-debug.mjs']) {
  const expected = `https://cdn.jsdelivr.net/npm/@staticcanvas/lume@latest/dist/${asset}`;
  if (!docsLayout.includes(expected)) {
    throw new Error(`Documentation layout must load the latest jsDelivr asset: ${asset}.`);
  }
}
for (const source of ['dataset.metricsSrc', 'dataset.debugSrc']) {
  if (!docsRuntime.includes(source)) throw new Error(`Documentation runtime is missing ${source}.`);
}
if (docsRuntime.includes("runtimeSrc.replace('lume.mjs'")) {
  throw new Error(
    'Optional documentation modules must use explicit URLs instead of filename inference.'
  );
}

const jsrManifest = readFileSync(join(projectRoot, 'jsr.jsonc'), 'utf8');
const jsrVersion = jsrManifest.match(/^\s*"version"\s*:\s*"([^"]+)"/m)?.[1];
if (!jsrVersion || jsrVersion !== packageVersion) {
  throw new Error(
    `Manifest version mismatch: package.json=${packageVersion}, jsr.jsonc=${jsrVersion || 'missing'}.`
  );
}

const lock = JSON.parse(readFileSync(join(projectRoot, 'package-lock.json'), 'utf8'));
if (lock.version !== packageVersion || lock.packages[''].version !== packageVersion) {
  throw new Error(`Both npm lockfile versions must match package.json (${packageVersion}).`);
}

for (const file of ['README.md', 'README-npm.md']) {
  const readme = readFileSync(join(projectRoot, file), 'utf8');
  if (
    /gitlab\.com\/staticcanvas\/lume|staticcanvas\.gitlab\.io\/lume|shields\.io\/gitlab\/|codecov\.io\/gl\/staticcanvas\/lume/i.test(
      readme
    )
  ) {
    throw new Error(`Update the stale GitLab links in ${file} before packaging.`);
  }
}

const releaseDataPath = join(projectRoot, 'docs/data/releases.json');
if (existsSync(releaseDataPath)) {
  const releaseData = JSON.parse(readFileSync(releaseDataPath, 'utf8'));
  if (!Array.isArray(releaseData.versions))
    throw new Error('Release metadata must contain a versions array.');
  for (const version of releaseData.versions) {
    if (
      !version.version ||
      !version.release_url ||
      !version.source_url ||
      !Array.isArray(version.assets)
    ) {
      throw new Error(
        'Each release metadata entry requires version, release_url, source_url, and assets.'
      );
    }
    for (const asset of version.assets) {
      if (
        !asset.name ||
        !/^https:\/\//.test(asset.url) ||
        !/^https:\/\//.test(asset.source_url) ||
        typeof asset.archive !== 'boolean'
      )
        throw new Error(`Invalid release asset URL for ${version.version}.`);
    }
  }
}

console.log(
  `Release validation passed: ${requiredBundles.length} required bundles and ${archives.length} archives.`
);
