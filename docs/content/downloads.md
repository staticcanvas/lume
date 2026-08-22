---
title: Downloads
description: Download every published Lume release and its archive or distribution assets.
eyebrow: Release downloads
---

## Choose a release

This page lists the release assets published by the GitLab CI pipeline. Source archives are available as both `.zip` and `.tar.gz`; JavaScript bundles, source maps, and other generated assets are listed with them. Every link opens a public GitLab download endpoint and works without a package-manager account.

<div class="callout" role="note">
  <p><strong>Need the package instead?</strong> Install the current version with <code>npm install @staticcanvas/lume</code>, or browse the <a href="https://gitlab.com/staticcanvas/lume/-/releases" target="_blank" rel="noreferrer">GitLab release history ↗</a>.</p>
</div>

{{ with site.Data.releases }}
  {{ if .versions }}
    <div class="download-list">
      {{ range .versions }}
        {{ $version := .version }}
        <section class="download-version" aria-labelledby="release-{{ .version }}">
          <div class="download-version-header">
            <div>
              <p class="eyebrow">Release</p>
              <h2 id="release-{{ .version }}">Lume {{ .version }}</h2>
            </div>
            <a class="text-link" href="{{ .release_url }}" target="_blank" rel="noopener noreferrer">Release notes for Lume {{ .version }} ↗</a>
          </div>
          <div class="download-grid" role="group" aria-label="Download assets for Lume {{ .version }}">
            {{ range .assets }}
              <a class="download-card" href="{{ .url }}" aria-label="Download {{ .name }} for Lume {{ $version }}">
                <strong>{{ .name }}</strong>
                <span>Download {{ .kind }}{{ with .size }} · {{ . }} bytes{{ end }}</span>
              </a>
            {{ end }}
          </div>
        </section>
      {{ end }}
    </div>
  {{ else }}
    <p class="callout" role="status">Release metadata is not available in this preview build. Visit the <a href="https://gitlab.com/staticcanvas/lume/-/releases">GitLab releases page</a> for downloads.</p>
  {{ end }}
{{ else }}
  <p class="callout" role="status">Release metadata is not available in this preview build. Visit the <a href="https://gitlab.com/staticcanvas/lume/-/releases">GitLab releases page</a> for downloads.</p>
{{ end }}

## Other installation paths

- [Getting started]({{< relref "/getting-started" >}}) for npm, browser/CDN, ESM, and JSR installation.
- [API reference]({{< relref "/api" >}}) for module exports and runtime options.
- [GitLab releases](https://gitlab.com/staticcanvas/lume/-/releases) for signed release notes and the original asset records.
