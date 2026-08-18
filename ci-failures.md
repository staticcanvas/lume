# coverage step

```
$ echo "🟣 Collecting test coverage..."
🟣 Collecting test coverage...
$ npm ci
npm warn config production Use `--omit=dev` instead.
npm warn deprecated inflight@1.0.6: This module is not supported, and leaks memory. Do not use it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.
npm warn deprecated whatwg-encoding@3.1.1: Use @exodus/bytes instead for a more spec-conformant and faster implementation
npm warn deprecated glob@7.2.3: Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me
npm warn deprecated glob@10.5.0: Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me
added 283 packages, and audited 284 packages in 2s
68 packages are looking for funding
  run `npm fund` for details
2 vulnerabilities (1 moderate, 1 high)
To address all issues (including breaking changes), run:
  npm audit fix --force
Run `npm audit` for details.
npm warn install-scripts 1 package had install scripts blocked because they are not covered by allowScripts:
npm warn install-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
$ npm run test:coverage
npm warn config production Use `--omit=dev` instead.
npm notice run @staticcanvas/lume@0.20.3 test:coverage
npm notice run vitest run --coverage
 RUN  v3.2.7 /builds/staticcanvas/lume
      Coverage enabled with v8
 ✓ tests/lume.test.js (36 tests) 343ms
 Test Files  1 passed (1)
      Tests  36 passed (36)
   Start at  16:33:30
   Duration  1.25s (transform 56ms, setup 0ms, collect 59ms, tests 343ms, environment 288ms, prepare 80ms)
 % Coverage report from v8
----------|---------|----------|---------|---------|----------------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------|---------|----------|---------|---------|----------------------------
All files |   93.05 |    73.89 |     100 |   93.05 |
 lume.js  |   93.05 |    73.89 |     100 |   93.05 | ...552-553,583-587,646-648
----------|---------|----------|---------|---------|----------------------------
$ command -v codecov
/usr/local/bin/codecov
$ codecov --verbose upload-process --disable-search --fail-on-error -t "$CODECOV_API_KEY" -n "lume-${CI_COMMIT_SHORT_SHA}" -F unit -f coverage/lcov.info
info - 2026-08-18 16:33:31,948 -- ci service found: gitlab
debug - 2026-08-18 16:33:31,968 -- versioning system found: <class 'codecov_cli.helpers.versioning_systems.GitVersioningSystem'>
debug - 2026-08-18 16:33:31,971 -- versioning system found: <class 'codecov_cli.helpers.versioning_systems.GitVersioningSystem'>
warning - 2026-08-18 16:33:31,974 -- No config file could be found. Ignoring config.
debug - 2026-08-18 16:33:31,975 -- No codecov_yaml found
debug - 2026-08-18 16:33:32,015 -- Starting upload process --- {"verbose": true, "auto_load_params_from": null, "codecov_yml_path": null, "enterprise_url": null, "disable_telem": false, "version": "cli-11.3.1", "command": "upload-process", "disable_search": true, "fail_on_error": true, "name": "lume-bc4ee2ba", "flags": ["unit"], "commit_sha": "bc4ee2ba290785f05e1f89712e11eedbef5a267f", "git_service": "gitlab", "slug": "staticcanvas/lume", "report_code": "default", "network_root_folder": "/builds/staticcanvas/lume", "files_search_root_folder": "/builds/staticcanvas/lume", "files_search_exclude_folders": [], "recurse_submodules": false, "disable_file_fixes": false, "build_code": "15963990588", "build_url": "https://gitlab.com/staticcanvas/lume/-/jobs/15963990588", "job_code": "15963990588", "branch": "v0.20.3", "pull_request_number": null, "env_vars": {}, "plugin_names": ["xcode", "gcov", "pycoverage"], "dry_run": false, "use_legacy_uploader": false, "handle_no_reports_found": false, "report_type_str": "coverage", "network_filter": null, "network_prefix": null, "gcov_args": null, "gcov_ignore": null, "gcov_include": null, "gcov_executable": null, "swift_project": null, "parent_sha": null}
debug - 2026-08-18 16:33:32,015 -- Starting create commit process --- {"verbose": true, "auto_load_params_from": null, "codecov_yml_path": null, "enterprise_url": null, "disable_telem": false, "version": "cli-11.3.1", "command": "create-commit", "disable_search": true, "fail_on_error": true, "name": "lume-bc4ee2ba", "flags": ["unit"], "commit_sha": "bc4ee2ba290785f05e1f89712e11eedbef5a267f", "git_service": "gitlab", "slug": "staticcanvas/lume", "report_code": "default", "network_root_folder": "/builds/staticcanvas/lume", "files_search_root_folder": "/builds/staticcanvas/lume", "files_search_exclude_folders": [], "recurse_submodules": false, "disable_file_fixes": false, "build_code": "15963990588", "build_url": "https://gitlab.com/staticcanvas/lume/-/jobs/15963990588", "job_code": "15963990588", "branch": "v0.20.3", "pull_request_number": null, "env_vars": {}, "plugin_names": ["xcode", "gcov", "pycoverage"], "dry_run": false, "use_legacy_uploader": false, "handle_no_reports_found": false, "report_type_str": "coverage", "network_filter": null, "network_prefix": null, "gcov_args": null, "gcov_ignore": null, "gcov_include": null, "gcov_executable": null, "swift_project": null, "parent_sha": null}
info - 2026-08-18 16:33:32,015 -- Using token to create a commit for protected branch `v0.20.3`
info - 2026-08-18 16:33:32,933 -- Commit creating complete
debug - 2026-08-18 16:33:32,934 -- Commit creating result --- {"result": "RequestResult(error=RequestError(code='HTTP Error 400', params={}, description='{\"message\":\"Token required because branch is protected\"}\\n'), warnings=[], status_code=400, text='{\"message\":\"Token required because branch is protected\"}\\n')"}
error - 2026-08-18 16:33:32,934 -- Commit creating failed: {"message":"Token required because branch is protected"}
Sentry is attempting to send 3 pending events
Waiting up to 2 seconds
Press Ctrl-C to quit
Cleaning up project directory and file based variables
00:01
ERROR: Job failed: exit code 1
```

## deploy:npm:auto

```
Getting source from Git repository
00:02
Gitaly correlation ID: a2d257fb2a093e7e-CBR
Fetching changes with git depth set to 20...
Reinitialized existing Git repository in /builds/staticcanvas/lume/.git/
Created fresh repository.
Checking out bc4ee2ba as detached HEAD (ref is v0.20.3)...
Removing .npm/
Removing dist/
Removing node_modules/
Skipping Git submodules setup
Restoring cache
00:03
Checking cache for v0-20-3-protected...
No URL provided, cache will not be downloaded from shared cache server. Instead a local version of cache will be extracted.
Successfully extracted cache
Downloading artifacts
00:02
Downloading artifacts for build (15963990587)...
Direct download from cdn.artifacts.gitlab-static.net  correlation_id=a2d2584cae4d7f27-CBR id=15963990587 status=302 token=eyJraWQiO
Downloading artifacts from coordinator... ok        correlation_id=a2d2584cae4d7f27-CBR id=15963990587 status=302 token=eyJraWQiO
Executing "step_script" stage of the job script
00:21
Using effective pull policy of [always] for container sgkens/phellams-automator:2.16.0
Using docker image sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 for sgkens/phellams-automator:2.16.0 with digest sgkens/phellams-automator@sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 ...
$ cd dist/${CI_PROJECT_NAME}
$ PACKAGE_NAME=$(node -p "require('./package.json').name")
$ PACKAGE_VERSION=$(node -p "require('./package.json').version")
$ echo "🔎 Checking registry for ${PACKAGE_NAME}@${PACKAGE_VERSION}..." # collapsed multi-line command
🔎 Checking registry for @staticcanvas/lume@0.20.3...
🟢 Version 0.20.3 is new. Publishing...
$ echo "🟢 Auto-publishing to npm..."
🟢 Auto-publishing to npm...
$ npm install -g npm@latest
npm warn config production Use `--omit=dev` instead.
changed 10 packages in 19s
15 packages are looking for funding
  run `npm fund` for details
$ npm ci
npm warn config production Use `--omit=dev` instead.
npm error code EUSAGE
npm error
npm error The `npm ci` command can only install with an existing
npm error package-lock.json with lockfileVersion >= 1. Run an install with npm@5
npm error or later to generate a package-lock.json file, then try again.
npm error
npm error Clean install a project
npm error
npm error Usage:
npm error npm ci
npm error
npm error Options:
npm error [--install-strategy <hoisted|nested|shallow|linked>] [--legacy-bundling]
npm error [--global-style] [--omit <dev|optional|peer> [--omit <dev|optional|peer> ...]]
npm error [--include <prod|dev|optional|peer> [--include <prod|dev|optional|peer> ...]]
npm error [--strict-peer-deps] [--foreground-scripts] [--ignore-scripts]
npm error [--allow-directory <all|none|root>] [--allow-file <all|none|root>]
npm error [--allow-git <all|none|root>] [--allow-remote <all|none|root>]
npm error [--allow-scripts <package-list> [--allow-scripts <package-list> ...]]
npm error [--strict-allow-scripts] [--dangerously-allow-all-scripts] [--no-audit]
npm error [--no-bin-links] [--no-fund] [--dry-run]
npm error [-w|--workspace <workspace-name> [-w|--workspace <workspace-name> ...]]
npm error [--workspaces] [--include-workspace-root] [--install-links]
npm error
npm error   --install-strategy
npm error     Sets the strategy for installing packages in node_modules.
npm error
npm error   --legacy-bundling
npm error     Instead of hoisting package installs in `node_modules`, install packages
npm error
npm error   --global-style
npm error     Only install direct dependencies in the top level `node_modules`,
npm error
npm error   --omit
npm error     Dependency types to omit from the installation tree on disk.
npm error
npm error   --include
npm error     Option that allows for defining which types of dependencies to install.
npm error
npm error   --strict-peer-deps
npm error     If set to `true`, and `--legacy-peer-deps` is not set, then _any_
npm error
npm error   --foreground-scripts
npm error     Run all build scripts (ie, `preinstall`, `install`, and
npm error
npm error   --ignore-scripts
npm error     If true, npm does not run scripts specified in package.json files.
npm error
npm error   --allow-directory
npm error     Limits the ability for npm to install dependencies from directories.
npm error
npm error   --allow-file
npm error     Limits the ability for npm to install dependencies from tarball files.
npm error
npm error   --allow-git
npm error     Limits the ability for npm to fetch dependencies from git references.
npm error
npm error   --allow-remote
npm error     Limits the ability for npm to fetch dependencies from urls.
npm error
npm error   --allow-scripts
npm error     Comma-separated list of packages whose install-time lifecycle scripts
npm error
npm error   --strict-allow-scripts
npm error     If `true`, turn the install-script policy from a warning into a hard
npm error
npm error   --dangerously-allow-all-scripts
npm error     If `true`, bypass the `allowScripts` policy entirely and run every
npm error
npm error   --audit
npm error     When "true" submit audit reports alongside the current npm command to the
npm error
npm error   --bin-links
npm error     Tells npm to create symlinks (or `.cmd` shims on Windows) for package
npm error
npm error   --fund
npm error     When "true" displays the message at the end of each `npm install`
npm error
npm error   --dry-run
npm error     Indicates that you don't want npm to make any changes and that it should
npm error
npm error   -w|--workspace
npm error     Enable running a command in the context of the configured workspaces of the
npm error
npm error   --workspaces
npm error     Set to true to run the command in the context of **all** configured
npm error
npm error   --include-workspace-root
npm error     Include the workspace root when workspaces are enabled for a command.
npm error
npm error   --install-links
npm error     When set file: protocol dependencies will be packed and installed as
npm error
npm error
npm error aliases: clean-install, ic, install-clean, isntall-clean
npm error
npm error Run "npm help ci" for more info
npm error A complete log of this run can be found in: /builds/staticcanvas/lume/.npm/_logs/2026-08-18T16_36_00_993Z-debug-0.log
Cleaning up project directory and file based variables
00:00
ERROR: Job failed: exit code 1
```

## publish:jsr:auto

```
Pulling docker image sgkens/phellams-automator:2.16.0 ...
Using docker image sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 for sgkens/phellams-automator:2.16.0 with digest sgkens/phellams-automator@sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 ...
Preparing environment
00:01
Using effective pull policy of [always] for container sha256:613a800c3cdd44927490683c1cb0e5e22a3217ee5e77afa33f5734d6f71e76e7
Running on runner-fn-9yges-project-76108741-concurrent-0 via sgkens-sf9p...
Getting source from Git repository
00:01
Gitaly correlation ID: a2d25a254d093e7e-CBR
Fetching changes with git depth set to 20...
Reinitialized existing Git repository in /builds/staticcanvas/lume/.git/
Created fresh repository.
Checking out bc4ee2ba as detached HEAD (ref is v0.20.3)...
Removing .npm/
Removing dist/
Removing node_modules/
Skipping Git submodules setup
Restoring cache
00:02
Checking cache for v0-20-3-protected...
No URL provided, cache will not be downloaded from shared cache server. Instead a local version of cache will be extracted.
Successfully extracted cache
Downloading artifacts
00:01
Downloading artifacts for build (15963990587)...
Direct download from cdn.artifacts.gitlab-static.net  correlation_id=a2d25a62feb13e7e-CBR id=15963990587 status=302 token=eyJraWQiO
Downloading artifacts from coordinator... ok        correlation_id=a2d25a62feb13e7e-CBR id=15963990587 status=302 token=eyJraWQiO
Executing "step_script" stage of the job script
00:12
Using effective pull policy of [always] for container sgkens/phellams-automator:2.16.0
Using docker image sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 for sgkens/phellams-automator:2.16.0 with digest sgkens/phellams-automator@sha256:fd91bc15eb0a77718a732ff3c025504bf96e5a0967c377149a33e165d8685299 ...
$ cd dist/${CI_PROJECT_NAME}
$ PACKAGE_NAME=$(node -p "require('./package.json').name")
$ PACKAGE_VERSION=$(node -p "require('./package.json').version")
$ echo "🔎 Checking registry for ${PACKAGE_NAME}@${PACKAGE_VERSION}..."
🔎 Checking registry for @staticcanvas/lume@0.20.3...
$ if npx jsr view @${CI_PROJECT_NAMESPACE}/${CI_PROJECT_NAME}@${PACKAGE_VERSION} >/dev/null 2>&1; then # collapsed multi-line command
🟢 JSR package does not exist. Proceeding with publish.
$ echo "🟢 Auto-publishing to JSR..."
🟢 Auto-publishing to JSR...
$ npx jsr publish --token ${JSR_API_KEY} --allow-dirty
npm warn config production Use `--omit=dev` instead.
npm notice run @staticcanvas/lume@0.20.3 npx
npm notice run 'jsr' publish --token [MASKED] --allow-dirty
Downloading JSR release binary...
Download completed
(node:64) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
Checking for slow types in the public API...
warning[unsupported-javascript-entrypoint]: used a JavaScript module without type declarations as an entrypoint
 --> /builds/staticcanvas/lume/dist/lume/src/lume.js
  = hint: add a type declaration (d.ts) for the JavaScript module, or rewrite it to TypeScript
  info: JavaScript files with no corresponding declaration require type inference to be type checked
  info: fast check avoids type inference, so JavaScript entrypoints should be avoided
  docs: https://jsr.io/go/slow-type-unsupported-javascript-entrypoint
error: Following packages don't exist, follow the links and create them:
- https://jsr.io/new?scope=staticcanvas&package=lume&from=cli
Command: /builds/staticcanvas/lume/.npm/_npx/91d31d47806d2506/node_modules/jsr/.download/v2.6.7/linux/deno publish --unstable-bare-node-builtins --unstable-sloppy-imports --unstable-byonm --no-check --token [MASKED] --allow-dirty
CWD: /builds/staticcanvas/lume/dist/lume
Output:
Child process exited with: 1
Cleaning up project directory and file based variables
00:00
ERROR: Job failed: exit code 1
```
