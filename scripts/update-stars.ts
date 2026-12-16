import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export async function refreshStars(apps, { request = fetch, now = new Date().toISOString(), warn = console.warn } = {}) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  for (let index = 0; index < apps.length; index += 6) {
    await Promise.all(apps.slice(index, index + 6).map(async app => {
      if (!app.source) return;
      const url = new URL(app.source);
      const parts = url.pathname.replace(/\.git\/?$/, '').split('/').filter(Boolean);
      if (url.hostname !== 'github.com' || parts.length !== 2) return;
      try {
        const response = await request(`https://api.github.com/repos/${parts.map(encodeURIComponent).join('/')}`, { headers, signal: AbortSignal.timeout(15000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Number.isInteger(data.stargazers_count) || data.stargazers_count < 0) throw new Error('Invalid star count');
        if (app.stars !== data.stargazers_count) {
          app.stars = data.stargazers_count;
          app.starsUpdatedAt = now;
        }
      } catch (error) { warn(`[stars] Keeping previous data for ${app.id}: ${error.message}`); }
    }));
  }
  return apps;
}

// Featured apps are listed by GitHub Stars, highest first. Ties and unknown
// counts keep their current relative order. Pinned apps (featured-pinned.json)
// stay at the top in their listed order.
export function sortFeatured(featured: string[], stars: Map<string, number | null | undefined>, pinned: string[] = []) {
  const count = id => (Number.isInteger(stars.get(id)) ? stars.get(id) : -1);
  const top = pinned.filter(id => featured.includes(id));
  const rest = featured.filter(id => !top.includes(id));
  return [...top, ...rest.map((id, index) => ({ id, index })).sort((a, b) => count(b.id) - count(a.id) || a.index - b.index).map(entry => entry.id)];
}

async function sortFeaturedFile(root: string, apps) {
  const path = join(root, 'featured.json');
  let text;
  try { text = await readFile(path, 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
  const featured = JSON.parse(text);
  let pinned = [];
  try { pinned = JSON.parse(await readFile(join(root, 'featured-pinned.json'), 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  const sorted = sortFeatured(featured, new Map(apps.map(app => [app.id, app.stars])), pinned);
  if (sorted.every((id, index) => id === featured[index])) return false;
  await writeFile(path, `${JSON.stringify(sorted)}\n`);
  return true;
}

export async function updateCatalogStars(root: string, options = {}) {
  const paths = [];
  for (const folder of ['apps', 'directory']) {
    let entries = [];
    try { entries = await readdir(join(root, folder), { withFileTypes: true }); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    const ids = entries.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
    paths.push(...ids.map(id => join(root, folder, id, 'manifest.json')));
  }
  const apps = await Promise.all(paths.map(async path => JSON.parse(await readFile(path, 'utf8'))));
  const before = apps.map(app => JSON.stringify(app));
  await refreshStars(apps, options);
  let updated = 0;
  for (let index = 0; index < paths.length; index++) {
    if (JSON.stringify(apps[index]) === before[index]) continue;
    await writeFile(paths[index], `${JSON.stringify(apps[index], null, 2)}\n`);
    updated++;
  }
  const appsOnly = apps.filter((_, index) => paths[index].startsWith(`${join(root, 'apps')}/`));
  if (await sortFeaturedFile(root, appsOnly)) updated++;
  return updated;
}

if (import.meta.main) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  console.log(`Updated GitHub Stars and Featured order in ${await updateCatalogStars(root)} files`);
}
