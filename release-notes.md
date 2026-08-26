<!-- glmeta:release-notes:start -->

Generated from `v0.30.1..HEAD` for Lume `0.35.3`.

### Added

- Configure bun test runner and bun lockfile support. ([e798597](https://gitlab.com/staticcanvas/lume/-/commit/e7985972ab6e980655ad3ad0cddcb4a250d12ffe) — @sgkens)
- Bootstrap standalone glmeta. ([9298387](https://gitlab.com/staticcanvas/lume/-/commit/9298387f8f2114bf540c646219d06aced88e12f8) — @sgkens)
- Complete release operations workflow. ([ed87d89](https://gitlab.com/staticcanvas/lume/-/commit/ed87d893ab9653db3bb64fd228d996be400773b3) — @sgkens)
- Redesign release downloads browser. ([cab49d5](https://gitlab.com/staticcanvas/lume/-/commit/cab49d59b15ce083e8600637407d271be2c5e304) — @sgkens)
- Load latest Lume from jsDelivr. ([127bc9b](https://gitlab.com/staticcanvas/lume/-/commit/127bc9b887b3b78a5189abc5db573c6bbc1a9e9c) — @sgkens)
- Make glmeta portable and harden releases. ([7811c9a](https://gitlab.com/staticcanvas/lume/-/commit/7811c9af946ab8565a594e235a00ec6ca483a26d) — @sgkens)

### Changed

- Update glmeta target, changelog, readme, changelog-meta, jsr, package*.json, release-notes. ([c881ce9](https://gitlab.com/staticcanvas/lume/-/commit/c881ce9fc37f0560923046032763d58e4f6d4bb6) — @sgkens)
- Update glmeta scope. ([8ad0cb9](https://gitlab.com/staticcanvas/lume/-/commit/8ad0cb9a78379ef76c75400b31f8be1de61f7b2b) — @sgkens)
- Update changelogs, changelog meta data and release notes. ([3ac146e](https://gitlab.com/staticcanvas/lume/-/commit/3ac146ea26b0793089e897f62be5b2d63ccc982a) — @sgkens)
- Maximize pipeline speed with DAG parallelism, caching and MR-centric rules. ([43ed05f](https://gitlab.com/staticcanvas/lume/-/commit/43ed05f3a462bb5507a488f383fd29380cc994c9) — @sgkens)
- Update glmeta document targets. ([be3dd8a](https://gitlab.com/staticcanvas/lume/-/commit/be3dd8adfe190d5559e4214818c3f793b3007e79) — @sgkens)
- Update glmeta targets. ([adadac5](https://gitlab.com/staticcanvas/lume/-/commit/adadac5287327c1af6c7a3dee371c49d3775125b) — @sgkens)
- Update readme.md codecov coverage tag. ([93f77e1](https://gitlab.com/staticcanvas/lume/-/commit/93f77e13f9356efa8a4e99da3eb2c4928f9a0b54) — @sgkens)
- Synchronize debug bundles and sourcemaps. ([654477c](https://gitlab.com/staticcanvas/lume/-/commit/654477cdf16f163a16d66750b7119fdfe22f275f) — @sgkens)
- Update changelog and release notes. ([12c96e0](https://gitlab.com/staticcanvas/lume/-/commit/12c96e0333fe32aa3b9afad956ac698b690704c8) — @sgkens)
- Update code format to uniformity - missing js lib. ([2607e64](https://gitlab.com/staticcanvas/lume/-/commit/2607e6408fa4a48b6880a588ab80ee0b4d58ae43) — @sgkens)
- Update code format to uniformity. ([442e440](https://gitlab.com/staticcanvas/lume/-/commit/442e440bffbc641952da91fff902e300e9546885) — @sgkens)
- Synchronize 0.35.0 changelog and release notes. ([9f935f5](https://gitlab.com/staticcanvas/lume/-/commit/9f935f53c0bcf94662c094b4b6036556ecbdd747) — @sgkens)
- Prepare 0.35.0 artifacts and documentation changelog. ([b33462c](https://gitlab.com/staticcanvas/lume/-/commit/b33462c4b9a6d18933ad33899ce23257d5362966) — @sgkens)
- Removing glmeta into its own repository staticcanvas/glmeta. ([bab158d](https://gitlab.com/staticcanvas/lume/-/commit/bab158dd365303a9157f46ee8c2a0a8321053b0d) — @sgkens)
- Prepare 0.34.0 artifacts. ([191f645](https://gitlab.com/staticcanvas/lume/-/commit/191f6450ea36df03a922fa31a2848d9ca1c55092) — @sgkens)
- Add guarded GitHub repository cleanup. ([7e24bad](https://gitlab.com/staticcanvas/lume/-/commit/7e24bad2d0743bfbe83e2fa07842d390bb86d6e5) — @sgkens)
- Prepare 0.31.0 documentation. ([3d36af4](https://gitlab.com/staticcanvas/lume/-/commit/3d36af4d8d8fe8946388e5040fea2b1a23b40b0d) — @sgkens)
- Refresh releases before local serve. ([41a626c](https://gitlab.com/staticcanvas/lume/-/commit/41a626c6c9568c7b55ffe51874f4d3738b263a72) — @sgkens)
- Update jslibs manifests npm,jsr. ([afd0d38](https://gitlab.com/staticcanvas/lume/-/commit/afd0d385cfc0e55f121a236f3d626f2ef6d27d4a) — @sgkens)

### Fixed

- Use direct gitlab rest api for release creation with automatic update on conflict. ([bafe190](https://gitlab.com/staticcanvas/lume/-/commit/bafe190e707cb0a4994f83d424ce064238212af5) — @sgkens)
- Support gitlab api key and omit ref flag in release job. ([783f34b](https://gitlab.com/staticcanvas/lume/-/commit/783f34be7257da3e1dd8585596245ce13ae17a4a) — @sgkens)
- Include changelog json and readmes in release scope paths. ([535eb3d](https://gitlab.com/staticcanvas/lume/-/commit/535eb3dae69e79e0dcb9d0152ae7736383e919ca) — @sgkens)
- Align prepared release identity. ([0a50eb8](https://gitlab.com/staticcanvas/lume/-/commit/0a50eb840c6e8737b30542c5c77e4a4b91c84075) — @sgkens)
- Support compact package manifests. ([2765895](https://gitlab.com/staticcanvas/lume/-/commit/276589590bee300acd2d0904f38d9a5d20b1b7ff) — @sgkens)
- Keep package lock version synchronized. ([0777930](https://gitlab.com/staticcanvas/lume/-/commit/07779301b6c3946525bba907e10f278f1ad6c4d4) — @sgkens)
- Load optional runtime modules explicitly. ([160bcac](https://gitlab.com/staticcanvas/lume/-/commit/160bcac3d63f5724979c4ea6559e09afa01defb3) — @sgkens)

<!-- glmeta:release-notes:end -->
