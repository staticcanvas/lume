```
          /$$                           /$$
          | $$                          | $$
  /$$$$$$ | $$ /$$$$$$/$$$$   /$$$$$$  /$$$$$$    /$$$$$$
 /$$__  $$| $$| $$_  $$_  $$ /$$__  $$|_  $$_/   |____  $$
| $$  \ $$| $$| $$ \ $$ \ $$| $$$$$$$$  | $$      /$$$$$$$
| $$  | $$| $$| $$ | $$ | $$| $$_____/  | $$ /$$ /$$__  $$
|  $$$$$$$| $$| $$ | $$ | $$|  $$$$$$$  |  $$$$/|  $$$$$$$
\____  $$|__/|__/ |__/ |__/ \_______/   \___/   \_______/
      /$$ /
|  $$$$$$/
 \______/
```

The `glmeta` scripts provide one repository-local entry point for Lume version, README, and GitLab project metadata maintenance.

## Local metadata chores

### Conceptual

Run `run.ps1` from any working directory. The default operation calculates the next version from Conventional Commits, synchronizes `package.json` and `jsr.jsonc`, rebuilds the complete centered `README.md` project header, and regenerates its table of contents. The process does not modify `README-npm.md`. Output is separated into three colored sections: the gradient ASCII header, live LazyLog action messages, and the final execution report.

`jsheader.ps1` treats the existing leading `<div align="center">` block as a generated template. Project identity, repository and package paths, badge style, badge colors, URLs, and the active release tag are injected from repository configuration. The rendered description and the GitLab project description share `repo_meta.json` as their source.

### Strict reference

```powershell {title="tools/glmeta/run.ps1"}
./tools/glmeta/run.ps1
```

Preview local changes without writing files:

```powershell {title="tools/glmeta/run.ps1"}
./tools/glmeta/run.ps1 -DryRun
```

The version calculator uses the latest stable `vMAJOR.MINOR.PATCH` tag reachable from `HEAD`. It scans commits after that tag and applies the highest required bump once: breaking change, feature, then fix or performance.

## Script responsibilities

`run.ps1` is the supported entry point for routine use. Files under `scripts/` are focused implementation units and may also be dot-sourced or invoked directly when developing or diagnosing one action.

| Script                                                                           | Invocation  | Responsibility                                                                                                             |
| -------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| [`run.ps1`](run.ps1)                                                             | Direct      | Orchestrates local metadata actions, optional GitLab synchronization, live action logs, and the final report.              |
| [`Get-ConventionalCommitVersion.ps1`](scripts/Get-ConventionalCommitVersion.ps1) | Dot-sourced | Finds the latest reachable stable tag and calculates the next SemVer version from Conventional Commits.                    |
| [`Update-JSLibSemver.ps1`](scripts/Update-JSLibSemver.ps1)                       | Dot-sourced | Applies one version to `package.json` and `jsr.jsonc` without modifying registry README mappings.                          |
| [`jsheader.ps1`](scripts/jsheader.ps1)                                           | Dot-sourced | Rebuilds the complete leading centered README header from `repo_config.json`, `repo_meta.json`, and the latest stable tag. |
| [`New-MarkdownTOC.ps1`](scripts/New-MarkdownTOC.ps1)                             | Dot-sourced | Generates headings and replaces only the content inside the existing collapsible table-of-contents block.                  |
| [`Sync-GitLabRepositoryMetadata.ps1`](scripts/Sync-GitLabRepositoryMetadata.ps1) | Direct      | Synchronizes the GitLab project description, topics, and managed project labels. Remote writes are opt-in.                 |
| [`asciitokenizer.ps1`](scripts/asciitokenizer.ps1)                               | Dot-sourced | Tokenizes ASCII art and renders the runner header with ANSI truecolor gradients.                                           |
| [`lazylog.ps1`](scripts/lazylog.ps1)                                             | Dot-sourced | Formats and writes the colored per-action log lines used by the runner and final report.                                   |

The header generator replaces only the leading `<div align="center">...</div>` block. The table-of-contents generator preserves its surrounding `<details>...</details>` element and replaces the generated list inside it.

## GitLab project metadata

### Conceptual

Remote synchronization is opt-in. The generator reads connection settings from `repo_config.json` and all descriptive project metadata from `repo_meta.json`. It requires `GITLAB_API_KEY` unless an access token is passed directly. Missing-label deletion remains disabled unless explicitly requested.

### Strict reference

Preview remote changes:

```powershell {title="tools/glmeta/run.ps1"}
$env:GITLAB_API_KEY = '<token-from-secret-store>'
./tools/glmeta/run.ps1 `
  -SkipVersion `
  -SkipReadmeMetadata `
  -SkipTableOfContents `
  -SyncGitLabMetadata `
  -DryRun
```

Apply remote metadata without deleting unmanaged labels:

```powershell {title="tools/glmeta/run.ps1"}
./tools/glmeta/run.ps1 `
  -SkipVersion `
  -SkipReadmeMetadata `
  -SkipTableOfContents `
  -SyncGitLabMetadata
```

## Layout

```text
tools/glmeta/
├── README.md
├── repo_config.json       # Project identity, header presentation, provider, and runtime settings
├── repo_meta.json         # Project description, topics, and complete label records
├── run.ps1                # Public orchestration entry point
└── scripts/
    ├── Get-ConventionalCommitVersion.ps1
    ├── New-MarkdownTOC.ps1
    ├── asciitokenizer.ps1
    ├── lazylog.ps1
    ├── Update-JSLibSemver.ps1
    ├── jsheader.ps1
    └── Sync-GitLabRepositoryMetadata.ps1
```

`repo_meta.json` keeps each label's name, description, background color, and text color together. This avoids parallel arrays and removes the need to coordinate three separate catalogs.

## Execution flow

```mermaid
flowchart TD
    A[run.ps1] --> B[Calculate Conventional Commit version]
    A --> C[Render centered README header]
    A --> D[Regenerate README TOC]
    A -->|explicit switch| E[Sync GitLab metadata]
    B --> F[package.json]
    B --> G[jsr.jsonc]
    C --> H[README.md]
    D --> H
    E --> I[repo_config.json]
    E --> J[repo_meta.json]
    I --> K[GitLab project topics, description, labels]
    J --> K
```

## API Reference

| Parameter             | Type                 | Default | Description                                                                              |
| --------------------- | -------------------- | ------- | ---------------------------------------------------------------------------------------- |
| `SkipVersion`         | `switch`             | `false` | Skips Conventional Commit version calculation and package manifest synchronization.      |
| `SkipReadmeMetadata`  | `switch`             | `false` | Skips centered README project-header generation.                                         |
| `SkipTableOfContents` | `switch`             | `false` | Skips canonical README table-of-contents generation.                                     |
| `SyncGitLabMetadata`  | `switch`             | `false` | Enables remote GitLab topics, description, and label synchronization.                    |
| `DeleteMissingLabels` | `switch`             | `false` | Deletes remote labels absent from the catalog; effective only with `SyncGitLabMetadata`. |
| `DryRun`              | `switch`             | `false` | Reports local and remote changes without applying them.                                  |
| `GITLAB_API_KEY`      | environment variable | unset   | GitLab token used only when remote synchronization is requested.                         |

Every operation writes an activity message before work starts and a success or failure message when it ends. The final report repeats the outcome of each operation using green for completion, gray for skipped work, and red for failures. Padding is calculated before ANSI encoding. `Format-LazyLog` returns a composable string, while `Write-LazyLog` emits the live action messages.

### Configuration Reference

| File               | Field                   | Type       | Description                                                                                                        |
| ------------------ | ----------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `repo_config.json` | `project`               | `object`   | Project name, display name, namespace, repository/artifact paths, packages, branch, banner, and documentation URL. |
| `repo_config.json` | `readmeHeader`          | `object`   | Badge style, badge color, label color, logo color, and Codecov token used by `jsheader.ps1`.                       |
| `repo_config.json` | `gitlab`                | `object`   | GitLab base URI, project ID, and token environment-variable name.                                                  |
| `repo_config.json` | `metadataSource`        | `string`   | Metadata file path relative to the configuration file.                                                             |
| `repo_config.json` | `labelScope`            | `string`   | Supported value is `project`.                                                                                      |
| `repo_config.json` | `requestTimeoutSeconds` | `integer`  | GitLab API request timeout.                                                                                        |
| `repo_meta.json`   | `project.description`   | `string`   | Shared README header and GitLab project description; must begin with the configured display name followed by `is`. |
| `repo_meta.json`   | `project.topics`        | `string[]` | Authoritative GitLab topic list.                                                                                   |
| `repo_meta.json`   | `labels`                | `object[]` | Managed label name, description, background color, and text color records.                                         |
