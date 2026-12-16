import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, mkdir, readFile, writeFile, stat, utimes, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { refreshStars, sortFeatured, updateCatalogStars } from '../scripts/update-stars.ts';

test('fetches GitHub counts including zero and timestamps successful updates', async () => {
  const apps = [{ id: 'one', source: 'https://github.com/owner/project', stars: 20 }];
  const request = async url => {
    assert.equal(url, 'https://api.github.com/repos/owner/project');
    return { ok: true, json: async () => ({ stargazers_count: 0 }) };
  };
  await refreshStars(apps, { request, now: '2026-09-05T00:00:00Z', warn: () => {} });
  assert.equal(apps[0].stars, 0);
  assert.equal(apps[0].starsUpdatedAt, '2026-09-05T00:00:00Z');
});

test('retains prior data on API failure and leaves non-GitHub apps unknown', async () => {
  const apps = [
    { id: 'cached', source: 'https://github.com/owner/cached', stars: 42, starsUpdatedAt: '2026-01-01T00:00:00Z' },
    { id: 'unknown', source: 'https://github.com/owner/unknown' },
    { id: 'other', source: 'https://git.example.com/owner/project' },
    { id: 'commercial', source: null },
  ];
  let calls = 0;
  await refreshStars(apps, { request: async () => { calls++; return { ok: false, status: 403 }; }, warn: () => {} });
  assert.equal(calls, 2);
  assert.equal(apps[0].stars, 42);
  assert.equal(apps[0].starsUpdatedAt, '2026-01-01T00:00:00Z');
  assert.equal(apps[1].stars, undefined);
  assert.equal(apps[2].stars, undefined);
  assert.equal(apps[3].stars, undefined);
});

test('preserves the timestamp when the count is unchanged, including zero', async () => {
  const apps = [0, 42].map(stars => ({ source: 'https://github.com/owner/project', stars, starsUpdatedAt: '2026-01-01T00:00:00Z' }));
  for (const app of apps) {
    const before = structuredClone(app);
    await refreshStars([app], { request: async () => ({ ok: true, json: async () => ({ stargazers_count: app.stars }) }) });
    assert.deepEqual(app, before);
  }
});

test('writes only changed manifests and leaves repeated refreshes untouched', async t => {
  const root = await mkdtemp(join(tmpdir(), 'stars-files-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const entries = { unchanged: 7, changed: 3, initial: null, failed: 2, commercial: null };
  const originals = new Map();
  for (const [id, stars] of Object.entries(entries)) {
    const folder = join(root, 'apps', id);
    await mkdir(folder, { recursive: true });
    const path = join(folder, 'manifest.json');
    // Nonstandard whitespace proves untouched files are not reformatted.
    const content = JSON.stringify({ id, source: id === 'commercial' ? null : `https://github.com/owner/${id}`, stars, starsUpdatedAt: null });
    await writeFile(path, content);
    await utimes(path, 100, 100);
    originals.set(id, { content, mtime: (await stat(path)).mtimeMs });
  }
  const options = { now: '2026-09-05T00:00:00Z', warn: () => {}, request: async url => ({
    ok: !url.endsWith('/failed'), status: 503,
    json: async () => ({ stargazers_count: url.endsWith('/initial') ? 0 : 7 }),
  }) };
  assert.equal(await updateCatalogStars(root, options), 2);
  for (const id of ['unchanged', 'failed', 'commercial']) {
    const path = join(root, 'apps', id, 'manifest.json');
    assert.equal(await readFile(path, 'utf8'), originals.get(id).content);
    assert.equal((await stat(path)).mtimeMs, originals.get(id).mtime);
  }
  const changedPath = join(root, 'apps/changed/manifest.json');
  const changed = JSON.parse(await readFile(changedPath, 'utf8'));
  assert.equal(changed.stars, 7);
  assert.equal(changed.starsUpdatedAt, options.now);
  const mtime = (await stat(changedPath)).mtimeMs;
  assert.equal(await updateCatalogStars(root, { ...options, now: '2026-09-12T00:00:00Z' }), 0);
  assert.equal((await stat(changedPath)).mtimeMs, mtime);
});

test('refreshes directory entries next to apps', async t => {
  const root = await mkdtemp(join(tmpdir(), 'stars-directory-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'directory', 'forms'), { recursive: true });
  await writeFile(join(root, 'directory', 'README.md'), '# Directory');
  const path = join(root, 'directory', 'forms', 'manifest.json');
  await writeFile(path, JSON.stringify({ id: 'forms', source: 'https://github.com/owner/forms', stars: null }));
  const options = { now: '2026-11-09T00:00:00Z', warn: () => {}, request: async () => ({ ok: true, json: async () => ({ stargazers_count: 12 }) }) };
  assert.equal(await updateCatalogStars(root, options), 1);
  assert.equal(JSON.parse(await readFile(path, 'utf8')).stars, 12);
});

test('sorts Featured apps by stars, keeping ties and unknown counts in place', () => {
  const stars = new Map([['a', 5], ['b', 50], ['c', 5], ['d', null], ['e', 0]]);
  assert.deepEqual(sortFeatured(['a', 'd', 'b', 'c', 'e'], stars), ['b', 'a', 'c', 'e', 'd']);
});

test('keeps pinned Featured apps first in their listed order', () => {
  const stars = new Map([['a', 5], ['b', 50], ['p', 1]]);
  assert.deepEqual(sortFeatured(['a', 'b', 'p'], stars, ['p', 'missing']), ['p', 'b', 'a']);
});

test('reorders featured.json after refreshing stars and leaves a sorted file untouched', async t => {
  const root = await mkdtemp(join(tmpdir(), 'stars-featured-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const counts = { low: 3, high: 30, mid: 10 };
  for (const id of Object.keys(counts)) {
    await mkdir(join(root, 'apps', id), { recursive: true });
    await writeFile(join(root, 'apps', id, 'manifest.json'), JSON.stringify({ id, source: `https://github.com/owner/${id}`, stars: 1 }));
  }
  // A directory entry sharing an app ID must not influence the app order.
  await mkdir(join(root, 'directory', 'low'), { recursive: true });
  await writeFile(join(root, 'directory', 'low', 'manifest.json'), JSON.stringify({ id: 'low', source: 'https://github.com/owner/big', stars: 1 }));
  const featuredPath = join(root, 'featured.json');
  await writeFile(featuredPath, JSON.stringify(['low', 'high', 'mid']));
  const options = { now: '2026-12-01T00:00:00Z', warn: () => {}, request: async url => ({
    ok: true, json: async () => ({ stargazers_count: counts[url.split('/').pop()] ?? 999 }),
  }) };
  assert.equal(await updateCatalogStars(root, options), 5);
  assert.equal(await readFile(featuredPath, 'utf8'), '["high","mid","low"]\n');
  const mtime = (await stat(featuredPath)).mtimeMs;
  assert.equal(await updateCatalogStars(root, options), 0);
  assert.equal((await stat(featuredPath)).mtimeMs, mtime);
});
