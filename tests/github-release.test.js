import { createHash } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { releaseDownloads } from '../scripts/generate-release-downloads.mjs';
import { generateReleaseMetadata } from '../scripts/generate-release-metadata.mjs';
import { publishGitHubRelease } from '../scripts/publish-github-release.mjs';

const repository = 'staticcanvas/lume';
const release = {
  id: 42,
  tag_name: 'v0.37.1-release',
  draft: true,
  upload_url: 'https://uploads.github.com/repos/staticcanvas/lume/releases/42/assets{?name,label}',
};
const asset = { name: 'lume.js', data: Buffer.from('bundle content') };
const options = {
  repository,
  token: 'test',
  tag: release.tag_name,
  name: '@staticcanvas/lume',
  version: '0.37.1',
  notes: 'Release notes',
  assets: [asset],
};

describe('GitHub release migration', () => {
  it('keeps attached distributions, tagged source archives, and the tagged tree available', () => {
    const published = {
      ...release,
      draft: false,
      tag_name: 'v0.37.1-release+metadata',
      assets: [
        { name: 'lume.js', state: 'uploaded' },
        { name: 'lume-0.37.1.zip', state: 'uploaded' },
        { name: 'incomplete.js', state: 'starter' },
      ],
    };
    const data = releaseDownloads(
      [release, published, { ...published, prerelease: true }],
      repository
    );
    expect(data.versions).toHaveLength(1);
    const [version] = data.versions;
    expect(version.version).toBe('0.37.1+metadata');
    expect(version.assets.map(({ name, archive }) => [name, archive])).toEqual([
      ['lume.js', false],
      ['lume-0.37.1.zip', true],
      ['Source code (zip)', true],
      ['Source code (tar.gz)', true],
    ]);
    expect(version.assets[2].url).toContain('/archive/refs/tags/v0.37.1-release%2Bmetadata.zip');
    expect(version.assets.every(({ source_url }) => source_url === version.source_url)).toBe(true);
  });

  it('uses fallback notes and checksums the actual release bytes and metadata', () => {
    const metadata = generateReleaseMetadata({
      ...options,
      template: '${RELEASE_NOTES}\n${PACKAGE_README}',
      fallbackNotes: 'Fallback notes',
      packageReadme: 'Registry README',
    });
    expect(metadata.body).toBe('Fallback notes\nRegistry README');
    const [notes, links] = metadata.metadataAssets;
    expect(notes.data.toString()).toBe('Fallback notes\n');
    expect(JSON.parse(links.data)[0].download_url).toBe(
      'https://github.com/staticcanvas/lume/releases/download/v0.37.1-release/lume.js'
    );
    const checksums = metadata.assets.at(-1);
    expect(checksums.name).toBe('SHA256SUMS');
    expect(checksums.data.toString()).toBe(
      metadata.assets
        .slice(0, -1)
        .map(({ name, data }) => `${createHash('sha256').update(data).digest('hex')}  ${name}\n`)
        .join('')
    );
  });

  it('uploads a new draft by ID before publishing it', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce(Response.json([]))
      .mockResolvedValueOnce(Response.json(release, { status: 201 }))
      .mockResolvedValueOnce(Response.json([]))
      .mockResolvedValueOnce(Response.json({}, { status: 201 }))
      .mockResolvedValueOnce(Response.json({ ...release, draft: false }));

    await expect(publishGitHubRelease(options, request)).resolves.toMatchObject({ draft: false });
    expect(request.mock.calls.map(([, { method = 'GET' }]) => method)).toEqual([
      'GET',
      'POST',
      'GET',
      'POST',
      'PATCH',
    ]);
    expect(request.mock.calls[3][0]).toMatch(/\/releases\/42\/assets\?name=lume\.js$/);
    expect(request.mock.calls[4][0]).toMatch(/\/releases\/42$/);
  });

  it('keeps an existing draft unpublished when replacing a failed upload does not succeed', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce(Response.json([release]))
      .mockResolvedValueOnce(Response.json([{ id: 7, name: asset.name, state: 'starter' }]))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(new Response(null, { status: 502 }));

    await expect(publishGitHubRelease(options, request)).rejects.toThrow('HTTP 502');
    expect(request.mock.calls.map(([, { method = 'GET' }]) => method)).toEqual([
      'GET',
      'GET',
      'DELETE',
      'POST',
    ]);
  });
});
