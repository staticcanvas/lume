# GitLab → GitHub migration handoff for JavaScript libraries

Use this file as an implementation task for an agent in another library repository.
It covers both the initial migration and the follow-up fixes discovered in Hawk.
Evidence was reviewed on 2026-12-02 through Hawk's `0.44.0` development tree
(`331992e`). The hosted release audit below covers `v0.43.8-release`. Replace
the examples with the destination repository's identity and preserve its existing
features and release contract.

## Instructions to the implementing agent

Implement and verify the applicable changes in this document. Inspect the target
repository and its history first; do not stop after writing a proposed plan.
Read its agent instructions, preserve unrelated edits, and follow its established
build and contribution conventions. Treat Hawk as a working reference, not a
template to copy without adaptation. Mark genuinely inapplicable tasks as such.

Preserve the original release body, package formats, plugins, source maps,
metadata, quality gates, and rerun behavior. Do not simplify those away during
the migration. Document each platform-specific replacement and any missing
external setting. Commit and push according to the user's existing instructions.
Publishing a new package version or moving existing tags must be within the
user's requested scope; a repository migration alone does not imply either.

## 1. Establish the target identity and original release behavior

Fill these values from the target checkout before editing:

| Value                                     | Meaning / Hawk example                                                |
| ----------------------------------------- | --------------------------------------------------------------------- |
| Old GitLab path                           | Original namespace/project, including any subgroups                   |
| GitHub owner/repo                         | `staticcanvas/hawk`                                                   |
| npm package                               | `@staticcanvas/hawk`; do not assume its scope equals the GitHub owner |
| JSR package                               | Read its actual manifest; it can differ from npm                      |
| Bundle stem and package staging directory | `hawk`, `dist/hawk`                                                   |
| Default / development branches            | `main`, `develop`; confirm actual PR direction                        |
| Workflow filename and release environment | `ci.yml`, `release`                                                   |
| Release tag convention                    | `v0.43.8-release`, optionally build metadata                          |
| Documentation URL and generator           | `https://staticcanvas.github.io/hawk/`, Hugo + Pagefind               |
| Logo and banner URLs                      | Verify the target library's assets individually                       |

Use `git log --all -- .gitlab-ci.yml` and `git show <pre-migration-commit>:.gitlab-ci.yml`
if the old pipeline is deleted. Read referenced scripts and templates at their
pinned revisions. Inventory every job, dependency, artifact, environment,
credential, trigger, and description heredoc. Write an old-step → new-step table
in the target's CI documentation before declaring parity.

## 2. Replace repository and documentation links correctly

Update both display text and destinations in `README.md`, `README-npm.md`,
contribution instructions, examples, docs content/templates, package metadata,
repository automation, release tooling, and generated package files.

| Old URL form                              | GitHub form                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `https://gitlab.com/<old-path>`           | `https://github.com/<owner>/<repo>`                                                               |
| `.../-/issues`, `.../-/work_items`        | `.../issues`                                                                                      |
| `.../-/merge_requests`                    | `.../pulls`                                                                                       |
| New MR link with target branch parameters | `.../compare/<base>...<head>` or the repository's PR creation flow                                |
| `.../-/pipelines`                         | `.../actions` or `.../actions/workflows/<workflow>.yml`                                           |
| `.../-/releases/permalink/latest`         | `.../releases/latest`                                                                             |
| `.../-/tags`                              | `.../tags`                                                                                        |
| `.../-/blob/<ref>/<path>`                 | `.../blob/<ref>/<path>`                                                                           |
| `.../-/edit/<ref>/<path>`                 | `.../edit/<ref>/<path>`                                                                           |
| `.../-/commit/<sha>`                      | `.../commit/<sha>`                                                                                |
| GitLab raw file URL                       | `https://raw.githubusercontent.com/<owner>/<repo>/<ref>/<path>` or the verified shared asset host |
| `<namespace>.gitlab.io/<project>/`        | The configured GitHub Pages/custom-domain URL, preserving the project base path                   |

Do not simply replace `gitlab.com` with `github.com`: `/-/` paths, API URLs,
work-item links, and Pages hosts have different structures. Commit links remain
valid only if their commits exist in the destination history. Keep third-party
GitLab references and historical attribution when they remain correct.

Update clone commands, issue links, source links, service acknowledgements,
license links, and “merge request” wording where they describe the active host.
Check related StaticCanvas library links too, using each library's actual host.

## 3. Migrate badges and images

Preserve the project's chosen badge colors and style while replacing providers:

| Badge    | GitHub endpoint / destination                                                                                    |
| -------- | ---------------------------------------------------------------------------------------------------------------- |
| License  | `img.shields.io/github/license/<owner>/<repo>` → repository `blob/<branch>/LICENSE`                              |
| Pipeline | `img.shields.io/github/actions/workflow/status/<owner>/<repo>/<workflow>.yml?branch=<branch>` → Actions workflow |
| Issues   | `img.shields.io/github/issues/<owner>/<repo>` → repository issues                                                |
| Release  | `img.shields.io/github/v/release/<owner>/<repo>` → releases/latest                                               |
| Tag      | `img.shields.io/github/v/tag/<owner>/<repo>` → tags                                                              |
| Codecov  | `codecov.io/gh/<owner>/<repo>/graph/badge.svg` → `codecov.io/gh/<owner>/<repo>`                                  |

Use `logo=github` and update alt text and badge labels. Remove GitLab-specific
runtime artifact badge links; Hawk replaced them with Actions status and run
timing. If another project needs equivalent SVG artifacts, account for that
explicitly rather than silently dropping its notification job.

Keep npm version/download/license badges, JSR badges, and jsDelivr badges tied to
the actual package identity. Migration does not rename the registry package.
Remove stale release-branch pins and empty token parameters from Codecov badges.

The original Hawk migration used the following assets:

- Main README: centered `https://bucket.s3.silvercottage.dev/logos/hawk/hawk-logo.svg`, width 128.
- npm README: `https://bucket.s3.silvercottage.dev/logos/hawk/dist/webp/hawk-banner-1024x410.webp`, 512 × 205.
- `.rivet/repo_config.json`: matching project logo/banner metadata instead of the old `r2os.staticcanvas.me` URL.

For another library, verify its own files exist and render, and retain its
approved layout. Do not invent an asset path by substituting a name and assuming
it is valid. Remove obsolete duplicate GitLab icons/links from docs headers and
footers; update accessible labels and the corresponding browser selectors.

During `0.44.0` preparation, Hawk's repository README regained GitLab Shields
badges, and its npm README regained a GitLab raw logo, a GitLab license link,
and a Codecov badge pinned to an old GitLab release branch. The clone and PR
links still pointed to GitHub, so checking those alone missed the regression.
Inspect both README headers after the final release-prep run or any branch
reconciliation. The registry README also feeds the GitHub release body, so a
stale link can reach all three surfaces. The original GitHub headers are in
[`2fa5dca`](https://github.com/staticcanvas/hawk/commit/2fa5dca), and the regression
is visible in [`f764447`](https://github.com/staticcanvas/hawk/commit/f764447).

### Automate the README migration and check

In the next library, read the old project path, GitHub slug, default branch,
workflow filename, and verified logo URL once. Use those values to rewrite both
README headers in a single pass with the endpoint mappings above. Match the
old project exactly. Keep the existing badge styles, README layout, and registry
package names. Make the rewrite idempotent and run it twice in a preview to
check that the second pass produces an empty diff.

Point release prep at a GitHub-aware header generator. If the installed Rivet
still emits GitLab badges, pass `-SkipReadmeMetadata` in the release-prep wrapper
so it preserves the migrated headers. Run the link check below after release
prep and before staging or packaging. Use the actual old project path and add
the old Pages URL when the next library had one.

```bash
old_project='staticcanvas/hawk'
if grep -nF -e "gitlab.com/$old_project" \
  -e "codecov.io/gl/$old_project" \
  -e "img.shields.io/gitlab/" README.md README-npm.md; then
  echo 'Update the remaining GitLab README links before packaging.' >&2
  exit 1
else
  status=$?
  test "$status" -eq 1 || exit "$status"
fi
```

## 4. Update package metadata and README publishing

- Set `package.json` `repository.url` to the GitHub Git URL, `bugs.url` to GitHub
  issues, and `homepage` to the actual documentation URL.
- Preserve package names, exports, module formats, peer dependencies, and license.
- Keep npm and JSR versions consistent when a version change is requested. Update
  lockfile/package staging metadata through the project's normal release tooling.
- Review the version and dependency diff after the last release-prep command.
  When Hawk's `package.json` moved to `0.44.0`, `jsr.jsonc`, the npm lockfile, and
  tracked docs bundle headers still showed `0.45.3`. The JSR manifest and bundle
  headers were corrected. Both `package-lock.json` version fields (top-level and
  `packages[""]`) showed `0.45.3` until the release audit caught them. Sync the supported
  lockfiles, rebuild staged and tracked bundles from the chosen version, then
  check the release tag, archive names, and generated docs data. Hawk's
  `validate:release` checks npm/JSR version equality, and its workflow separately
  checks the tag against the npm manifest. Check lockfile metadata explicitly.
  Hawk's Bun lockfile also needed a refresh for the docs highlighter dependencies.
  GitHub Actions installs with `npm ci`, which uses `package-lock.json`.
- Drive release prep from one explicit version. Pass it to the versioning tool
  and add a preflight that compares it with the npm manifest, both npm lockfile
  version fields, the JSR manifest, and the staged package version. Regenerate
  the docs projection and build the bundles before checking their metadata.
  Run this preflight on the final release-prep output, before creating a tag.
- Verify staged `package.json`, `jsr.json[c]`, and README files, not only root files.
- Preserve `README-npm.md` as the package documentation source. Copy it to
  `<package-stage>/README.md` for both registry uploads; the repository README can
  remain different. A nested `<package-stage>/README.md` inside a root npm package
  does not become the package's displayed README.
- Inspect an actual npm pack result. Its top-level `package/README.md` must match
  `README-npm.md`; declared entrypoints must exist at the paths in the packed
  manifest. Publishing the repository root can produce `package/dist/<lib>/...`
  while declaring `./dist/<lib>.cjs`, resulting in the wrong README and layout.
- Hawk's follow-up `scripts/check-package-readme.mjs` validates staged README,
  identity/version, and the actual npm pack file listing. It runs before artifact
  upload and after download; a root `prepublishOnly` lifecycle guard blocks the
  observed accidental root publication. Adapt this guard to the target package
  layout rather than forbidding root publication in projects that publish from root.
- Publish the validated staging directory or its validated tarball. Add a guard
  against accidentally publishing the repository root when it is not the intended
  package root. Retain checks after downloading CI artifacts as appropriate.
- In JSR, include `README.md` in `publish.include` and check that JSR's isolated
  publish dry run lists it. Publish from the same validated staging directory
  as npm. After publishing, compare the exact JSR version's `/README.md` and
  npm tarball's `package/README.md` byte-for-byte against `README-npm.md` from
  the release commit. Check the rendered JSR Overview for a heading unique to
  the short README, such as **Quick start** in Hawk.
- Have a JSR scope admin set **Package Settings → Readme Source → Readme** when
  linking the GitHub repository. This is a separate registry setting. With
  **JSDoc (with Readme fallback)** selected, a top-level `@module` comment on the
  `.` export takes precedence on Overview even when the release contains the
  correct README. Keep the module documentation for API reference and fix the
  display source in JSR. The setting applies to existing published versions.
  For an automated migration check, request
  `https://api.jsr.io/scopes/<scope>/packages/<name>` and expect
  `readmeSource` to equal `readme`. The API path takes the scope without `@`.
  For Hawk, the check is `curl -fsSL https://api.jsr.io/scopes/staticcanvas/packages/hawk | jq -e '.readmeSource == "readme"'`.

Hawk evidence: npm `0.43.8` contained the repository README at package root and the
correct package README under `package/dist/hawk/README.md`. JSR `0.43.8` already
contained a byte-for-byte copy of `README-npm.md`, but its Overview showed generated
documentation. These are different problems; do not republish JSR unnecessarily
to fix a display setting. npm requires a new package version to update its
displayed README; moving Git tags or rerunning an already-published version does
not replace the npm package. See [npm README behavior](https://docs.npmjs.com/about-package-readme-files/)
and [JSR's Readme Source behavior](https://github.com/jsr-io/jsr/blob/main/frontend/docs/packages.md#documentation).

The same JSR display issue recurred on Hawk `0.44.0`. Both the npm tarball and
the JSR version's `/README.md` contained the exact 4,318-byte `README-npm.md`
from the release tag. The JSR package API reported `readmeSource: jsdoc`, and
Overview showed the core module description without the README's **Quick start**
section. The tag's `ci.yml` copied and verified the shared staged README before
publishing from `dist/hawk` to both registries. After setting Readme Source to
Readme, the public package Overview showed **Quick start** and the Pagefind
install command for the existing release. [Release workflow](https://github.com/staticcanvas/hawk/actions/runs/46902446643)
· [Published JSR README](https://jsr.io/@staticcanvas/hawk/0.44.0/README.md)
· [JSR Overview](https://jsr.io/@staticcanvas/hawk)
· [npm version](https://www.npmjs.com/package/@staticcanvas/hawk/v/0.44.0).

## 5. Update repository automation and generated content

- For Rivet projects, set `.rivet/repo_meta.json` `provider` to `github` and update
  project identity, documentation/image URLs, and CI path scopes in
  `.rivet/repo_config.json`. Include `.github/workflows/*.yml` and composite actions.
- Make generated README settings agree with the approved README layout so the
  next regeneration does not undo the migration. Check provider, repo slug,
  branding, and badge destinations in the output of the actual tool and version
  used for release prep, including any repo-local wrapper or installed command.
  Hawk's `rivet.ps1` still bootstraps a separate Rivet project from GitLab by
  default and accepts `RIVET_REPOSITORY_URL`. Check the tool's own hosting and
  bootstrap on a fresh checkout independently of the library's provider setting.
- Inspect remaining GitLab provider blocks against the installed tool's schema.
  A legacy/default configuration block is not evidence of an active GitLab call;
  do not delete schema fields blindly.
- Correct source changelog/release-note links as appropriate, then regenerate
  `docs/data/changelog.json` and any other projections from the canonical source.
  Keep the generated JSON contract aligned with its consumers. Hawk's Rivet
  `-UpdateChangelogJson` writes `schema_version`, `source`, and `versions`.
  Its Hugo shortcode instead requires a `markdown` field with the contents of
  `CHANGELOG.md`, which `npm run docs:data` generates. Both tools can write
  `docs/data/changelog.json`, and Rivet can stage its version of the file.
  For this layout, generate the canonical Markdown and release notes first,
  then run `npm run docs:data` before staging the final projection. Check the
  staged JSON and rendered page. CI regenerates the data before validating it,
  so a green run can mask the wrong schema in the checked-in file.
- Review release-prep helper scripts as well as configuration. For example,
  Hawk's `tools/rebuild-changelog.ps1` uses `-UpdateMergeRequest` and
  `-UpdateChangelogJson`. Confirm the installed tool's provider behavior and
  review the intended PR, generated files, and version changes in a preview
  before running it against the release branch.
- Check Vite staging hooks and dependency copies. Hawk needed normalization of
  old StaticCanvas host links in staged dependency comments. Apply a narrow,
  understood transformation at the copy step rather than repeatedly editing
  generated/minified files. Preserve licenses, attribution, and working mappings.
- Ignore generated release-data outputs in the correct locations. Remove obsolete
  GitLab download helpers only after replacing their consumers.

## 6. Replace CI while preserving all quality gates

Use `.github/workflows/ci.yml` and a shared setup action where appropriate. Adapt
commands to the target's actual scripts and staging directory. The required shape:

| Job                        | Required behavior                                                                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lint and unit checks       | PRs, main/development pushes, release tags, and manual validation                                                                                    |
| Browser checks, if present | Real built docs/demo, real search index if used; failure artifacts                                                                                   |
| Build / validate           | All bundles, size budget, versioned zip + tar.gz, package README/layout checks, docs-data validation, isolated JSR checks, Hugo render if applicable |
| Coverage                   | Release-tag run; upload with Codecov OIDC; failure blocks release                                                                                    |
| Release                    | Wait for lint, unit, browser, build, coverage; publish npm and JSR; create/update the GitHub release and its full asset set                          |
| Pages build/deploy         | Successful push to `main` only, after required checks; PRs, tags, and manual validation do not deploy                                                |

Use locked dependency installation (`npm ci --include=dev` in Hawk), a compatible
Node LTS runtime, pinned tools, timeouts, and suitable caches. Hawk pinned Node
24, Hugo Extended, and a matching Playwright image. Those exact versions are
historical reference values, not instructions to downgrade another repository.
Confirm current action/tool compatibility against official documentation when
implementing; keep package lockfile and browser image versions aligned.

Hawk's CI notes record a Node 25 `localStorage` global conflict with its
Vitest/jsdom mocks and an `EINVAL` from Node's recursive copy on a
Windows-mounted checkout. If those symptoms recur, reproduce with the workflow's
Node LTS on a native Linux filesystem before changing the tests or build.
[Hawk CI migration notes](https://github.com/staticcanvas/hawk/blob/331992e/.github/CI.md).

Start with `contents: read`. Give the release job `contents: write` and
`id-token: write`, coverage OIDC its needed permission, and Pages deployment
`pages: write` plus `id-token: write`. Serialize releases and Pages deployments;
newer validation runs may cancel older validation, but tag publishing must not
be canceled halfway through.

Release tags must match the existing convention and package version. GitHub
trigger tag filters are globs; validate the full regex in a job. Hawk accepts
`^v?(\d+\.\d+\.\d+)-release(\+[a-zA-Z0-9.-]+)?$`, then compares the version,
including build metadata, with the manifests.

## 7. Preserve the release description and every downloadable asset

Extract the target's original release description heredoc/template. Keep its
sections and examples, changing platform/identity values where necessary.
Hawk's migration initially lost these and they had to be restored:

- Original title: `Release <package name> <version>`.
- Generated release notes, falling back to the root `release-notes.md`.
- Package links for npm and JSR using their actual package identities.
- Both Unpkg and jsDelivr links for ESM, UMD, minified ESM, and minified UMD.
- Browser script-tag and ESM import examples, pointing to files that exist.
- All core/optional bundles and source maps, plus versioned `.zip` and `.tar.gz`.
- Downloadable `release-notes.md`, `generic-package-links.json`,
  `generic-package-checksums.json`, and `SHA256SUMS`.

Keep the body template as a separate tracked file. Use a small, explicit renderer
with identity variables rather than an unrelated shortened body. Correct invalid
legacy registry URLs and verify the resulting links.

Hawk later added `README-npm.md` as the package overview in the GitHub release
body. Its template places `${PACKAGE_README}` after `${RELEASE_NOTES}` and before
the package links and usage sections. If the target carries this forward, render
the final registry README and verify its images, badges, and links in the release
view. Leave the downloadable `release-notes.md` as the notes used by the renderer.
See the [template and release renderer changes](https://github.com/staticcanvas/hawk/commit/aa274de).

For Hawk's original note generation, the pinned PowerShell module selected five
commit-body categories: Notes, Feature Notes, Breaking Changes, Feature Additions,
and Feature Updates. It read `origin/main..HEAD` (`-AheadOnly`) and otherwise fell
back to root notes. The restoration preserved that contract and fetched full
history in the release job. Another project's generator or range can differ;
inspect it instead of imposing Hawk's range or converting it to an unrelated
conventional-commit generator. Retain GitHub links to the correct commits.

Use authenticated release listing to find existing drafts, or retain the release
ID returned when creating one. Upload via its returned upload URL and update by
ID. Hawk's `gh release create --draft` immediately followed by a fresh tag lookup
failed with `release not found`. Do not solve this by dropping assets or notes.
Publish a new draft only after every upload succeeds; reruns must resume drafts
and update existing releases without creating duplicates.

Generate actual SHA256 values and downloadable GitHub asset URLs in the JSON.
Include metadata and notes in `SHA256SUMS`, without circular/self checksums.
GitLab Generic Registry files must become real GitHub release attachments, not
just source archive links or stale GitLab package URLs. Source archives alone
do not contain the complete built distribution contract.

For reference only: Hawk has five bundle families × six formats × bundle/map,
two built archives, three metadata/notes files, and `SHA256SUMS`: 66 assets.
Compute the expected set for the target project; do not hardcode 66 elsewhere.

## 8. Connect the external services

Repository code changes cannot configure these services by themselves. Inspect
connected settings if access is available; otherwise report the exact outstanding
setting and destination. Do not claim a hosted release passed from local checks.

- **GitHub Actions:** enable workflows and configure the existing branch rules to
  require the intended check names, not obsolete GitLab or Jekyll checks.
- **GitHub Pages:** Settings → Pages → Build and deployment → Source = **GitHub
  Actions**. Do not publish raw Hugo `docs/` using the branch/Jekyll builder.
  Allow the production branch in the `github-pages` deployment environment.
- **Release environment / tag rules:** allow the intended release tag patterns
  and retain the repository's deployment protection policy.
- **npm:** configure the GitHub trusted publisher with exact owner, repository,
  workflow filename, and environment. The package `repository.url` must match.
  Use the supported hosted-runner/OIDC setup and compatible npm version.
  For workflows that call `npm publish`, enable direct publishing when creating
  the trust connection. New connections allow staged publishing by default.
  Create the connection close to the first authorized publish because npm
  expires an unvalidated connection after two days.
- **JSR:** link the actual GitHub repository in package settings; publish with
  `id-token: write` and the pinned CLI. Set Readme Source as described above.
- **Codecov:** activate/link the GitHub repository and use its GitHub badge and
  OIDC upload instead of the old GitLab token setup.

Official setup references: [Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow),
[npm trusted publishing](https://docs.npmjs.com/trusted-publishers/),
[JSR publishing](https://jsr.io/docs/publishing-packages#publishing-from-github-actions).

## 9. Keep publishing rerunnable

Publish the validated staged artifact. npm should skip an already-published
version; publish only after a genuine missing-version response. Authentication,
network, and registry failures must fail instead of being treated as “not found.”
JSR's pinned CLI supports existing-version handling; preserve it with OIDC.
Use npm provenance for the intended GitHub release flow where supported.

Keep isolated JSR dry-run and documentation-generation validation. A publish
dry-run alone previously missed a type-only peer-dependency resolution failure
that the registry's documentation pass rejected. Test the real exported modules
and use declared/versioned JSR type imports when necessary.

Registry versions already published are not replaced by moving Git tags. A
correction to published package contents may require a new version. Separate
that release decision from restoring GitHub attachments or editing a release body.

## 10. Migrate Hugo / Pagefind documentation and downloads

- Update `docs/hugo.toml` base URL and repository params, retaining custom domains
  and repository path prefixes. Update source/edit links, icons, and labels.
- Build the docs with the project's actual generator. For Hawk, preserve the
  complete `docs:build` chain: docs data, JS bundles, SCSS/theme CSS, Hugo, Pagefind.
- Use `configure-pages` output to set the production base URL, then upload the
  generated `public/` artifact and deploy that artifact.
- Fetch published GitHub releases/assets for downloads; paginate, exclude drafts
  and prereleases, preserve checksums, release notes, asset provenance/source URLs,
  and source zip/tar links. API failures must not silently erase the downloads list.
- Generate both the Hugo data file and any public JSON used by client code.
  Preserve a useful empty-repository fallback pointing to GitHub releases.
- Check the data contract against the Hugo template in a real project-subpath
  build. Lume's old archive group depended on filename suffixes. Hawk's
  `Source code (zip)` display name has no `.zip` suffix, so Lume now records
  archive membership explicitly. It also uses browser-facing tagged archive
  URLs and retains the tagged source URL on every asset.
- Run the same Hugo version locally that the workflow pins. Lume built on
  both its older local Hugo and the pinned Hugo Extended 0.169.0. The pinned
  version warned that `languageCode` and `.Site.Data` are deprecated.
  Track those changes alongside the project's supported Hugo minimum.
- Follow a page-backed sidebar link and verify assets and the web app manifest
  under the production base path. Hawk's sidebar once sent links to the site
  root. Render page-backed menu entries using `.Page.RelPermalink`, and check
  child entries too. Lume's PWA manifest also referenced branding removed from
  the checkout. Verify the deployed logo, social preview, and manifest icon
  separately after moving assets to a shared host.
- Retain main-only Pages deployment. A push to main includes merged PRs and direct
  authorized pushes; it is not literally an event filter for merge commits only.
  A tag release alone does not refresh the deployed downloads page under this policy.

The Jekyll error `Liquid error ... wrong number of arguments` against Hugo
shortcodes means the wrong Pages builder is processing the source. Fix the Pages
source/workflow selection; do not rewrite valid Hugo templates into Liquid.

## 11. Preserve browser-test determinism where relevant

Hawk's browser fixes were required to make the migrated checks reproducible:

- Run snapshots and CI in the same official Playwright image, pinned by digest
  and matched to the lockfile. Install/use its expected browser and fonts.
- Generate and review new baselines in that environment. Keep assertion quality
  and pixel tolerance; do not weaken tests to hide rendering differences.
- Wait for real delayed focus/select behavior before filling inputs, and for
  hydration/index requests to settle before capture. Normalize volatile
  Git-derived dates only in the screenshot test, not production data.
- In a root-run browser container with a host-mounted workspace, trust the exact
  `$GITHUB_WORKSPACE` using Git `safe.directory` before Hugo reads Git history.
  Checkout's temporary Git configuration was not sufficient for this later step.
- For layout assertions, read both rectangles in one browser evaluation so they
  describe the same layout pass. In Hawk, the query badge regression check now
  asserts full containment within the input and permits a center offset under
  2 CSS pixels for the different font boxes of inline badges and native inputs.
  Choose the bounds from the UI requirement and keep the content assertions.
- Preserve failure screenshots, reports, and useful rendering/font metadata.
- Keep local test docs output isolated from a concurrently running production
  docs server. Hawk uses `public-e2e/` and a localhost base URL.

Apply these to existing browser tests; do not add a browser stack to a library
that does not have or need one merely to match Hawk.

## 12. Verify branch history and tags deliberately

Audit repositories that already have an import or mirror before pushing.
Compare each active branch tip and inspect GitHub Releases separately from Git
tags. Check the latest-release endpoint and compare uploaded attachment names
with the original release contract. Lume's GitHub `main` was already ahead of
the cached GitLab `main`, and GitHub already had 12 releases. Its
`v0.37.1-release` held 18 attachments against 38 expected built files and
archives. The latest-release endpoint still returned `v0.20.3`. Track historical
asset backfill and the latest marker separately from the CI cutover. Source
archives can be available even when compiled assets are missing.
[Imported Lume release](https://github.com/staticcanvas/lume/releases/tag/v0.37.1-release).

Check actual PR head/base, mergeability, required checks, and linear-history
rules. A failed obsolete Pages check, a content conflict, and “rebaseable=false”
are distinct problems. Inspect before changing branch history.

If the user requests a rebase, back up the original tip, rebase onto the correct
base, compare the final tree with the original, and use an explicit
`--force-with-lease` when updating the rebased branch. Do not force-push unrelated
branches. Historical release tags normally remain on their original version
commits. If the user already rewrote tags and requests pushing them, compare
local/remote tag object IDs and push those exact targets; do not repoint old
version tags to the newest package version by assumption.

## 13. Acceptance checks and final handoff

Use existing project commands and add meaningful regression checks for migrated
release behavior. At minimum:

- [ ] Search remaining GitLab, old Pages/CDN/image URLs, GitLab Shields/Codecov,
      `/-/` links, obsolete release artifact badges, and CI env variables with `rg`.
      Classify historical/third-party/provider-schema matches instead of blanket deletion.
- [ ] Validate README links, badges, logos, contribution links, and generated headers.
- [ ] Review the staged output of the final release-prep command. Check both
      READMEs, canonical changelog and release notes, the docs-data schema, and
      tracked bundle version headers. Confirm any CI regeneration produces the
      expected projection from the checked-in sources.
- [ ] Check npm/JSR manifest identity and versions, staged README equality, packed
      file paths, and all public package entrypoints. Compare the release tag and
      generated archives with the version on the exact commit to be tagged.
- [ ] Run lint, unit tests, build, size checks, release-artifact validation,
      isolated JSR validation, docs/search builds, and existing browser tests as applicable.
- [ ] Run `actionlint` against workflows and check formatting/diffs.
- [ ] Test release rendering, notes fallback, JSON URLs/checksums, new/existing
      drafts, upload failure behavior, and complete asset enumeration.
- [ ] Verify PRs validate without publishing or deploying, tags publish without
      deploying Pages, and successful main pushes alone deploy Pages.
- [ ] After an authorized real release, compare the published npm and JSR README
      bytes against the release commit and check that both registries render the
      short README. Set JSR's Readme Source to Readme and verify the public Overview.
- [ ] Inspect the GitHub release's expected asset set, nonzero sizes, upload
      states, body, metadata links, and checksums. Download both built archives and
      metadata; verify their digests. Check the actual docs/downloads page after deployment.

Deliver a concise changed-file summary, an original-CI parity table, commands and
results, outstanding service settings, and commit/PR/run/release links when
available. State clearly which hosted operations were actually verified.

## Reference implementation and commit evidence

These are immutable Hawk references for adapting the implementation, not
requirements to copy its filenames or project-specific constants unchanged.

- [Original GitLab CI](https://github.com/staticcanvas/hawk/blob/f3fde5da49047ed5a628c922e89fc198b36c811e/.gitlab-ci.yml).
- [Audited `0.43.8` release tree](https://github.com/staticcanvas/hawk/tree/d17fd53):
  `.github/workflows/ci.yml`, `.github/actions/setup/action.yml`,
  `.github/release-body-template.md`, `.github/CI.md`,
  `scripts/generate-release-downloads.mjs`, `scripts/generate-release-metadata.mjs`,
  `scripts/publish-github-release.mjs`, `scripts/normalize-project-links.mjs`,
  `scripts/validate-release.mjs`, `scripts/check-jsr-package.mjs`, and their tests.
- [Registry README/layout validation](https://github.com/staticcanvas/hawk/blob/60a26ce/scripts/check-package-readme.mjs)
  and [regression tests](https://github.com/staticcanvas/hawk/blob/60a26ce/tests/package-readme.test.js),
  with the root publication guard and CI checks in that same commit.
- [Reviewed `0.44.0` development tree](https://github.com/staticcanvas/hawk/tree/331992e).

| Commit                                                                                                                                                                                               | Evidence                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [`3e45b8b`](https://github.com/staticcanvas/hawk/commit/3e45b8b)                                                                                                                                     | Initial CI, registry, docs, and metadata migration                                |
| [`ccd5496`](https://github.com/staticcanvas/hawk/commit/ccd5496), [`5476d56`](https://github.com/staticcanvas/hawk/commit/5476d56)                                                                   | Correct asset paths, Rivet settings, README image layout                          |
| [`ef73a2e`](https://github.com/staticcanvas/hawk/commit/ef73a2e), [`5cae235`](https://github.com/staticcanvas/hawk/commit/5cae235), [`0d8d580`](https://github.com/staticcanvas/hawk/commit/0d8d580) | Screenshot stability, matching Playwright container, Git workspace trust          |
| [`2fa5dca`](https://github.com/staticcanvas/hawk/commit/2fa5dca)                                                                                                                                     | Remaining metadata/badge/docs links, staged dependency comments, obsolete helpers |
| [`90aa598`](https://github.com/staticcanvas/hawk/commit/90aa598)                                                                                                                                     | Main-only Pages deployment                                                        |
| [`dfb691e`](https://github.com/staticcanvas/hawk/commit/dfb691e)                                                                                                                                     | Release-ID upload/publish fix                                                     |
| [`d17fd53`](https://github.com/staticcanvas/hawk/commit/d17fd53)                                                                                                                                     | Historical body template, generated notes, JSON/notes assets, full parity audit   |

- The release body gained the registry README alongside notes and usage. [Release template and renderer change](https://github.com/staticcanvas/hawk/commit/aa274de).
- Release preparation restored old README links and switched the changelog data schema on disk. A follow-up restored the Hugo schema and refreshed the Bun lockfile. [Release preparation](https://github.com/staticcanvas/hawk/commit/f764447) · [Rivet output](https://github.com/staticcanvas/hawk/commit/ab660a4) · [Generated docs and lockfile](https://github.com/staticcanvas/hawk/commit/66354cb).
- The JSR manifest was brought back in line with `package.json`. [JSR version fix](https://github.com/staticcanvas/hawk/commit/6fb3b02).
- Browser checks read input and badge geometry together and check containment. [Layout assertion fix](https://github.com/staticcanvas/hawk/commit/d359570).

The [reference release run](https://github.com/staticcanvas/hawk/actions/runs/45170153030)
passed. The [`v0.43.8-release` audit](https://github.com/staticcanvas/hawk/releases/tag/v0.43.8-release)
verified all 66 expected Hawk assets, 65 file checksums against GitHub digests,
and 62 bundle/archive metadata links against uploaded assets. Derive the
expected counts from each library's distribution.
