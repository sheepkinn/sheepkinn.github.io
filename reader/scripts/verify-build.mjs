import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('dist');
const base = (process.env.ASTRO_SITE_BASE ?? '').replace(/\/$/, '');
const files = fs
  .readdirSync(root, { recursive: true })
  .filter((file) => file.endsWith('.html') && fs.statSync(path.join(root, file)).isFile());
const failures = [];
let links = 0;
let images = 0;
for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const route = '/' + file.replaceAll(path.sep, '/').replace(/index\.html$/, '');
  const url = new URL(base + route, 'https://verify.local');
  const redirect = html.includes('http-equiv="refresh"');
  if (!redirect) {
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1)
      failures.push(`${file}: expected exactly one h1`);
    if (!html.includes('rel="canonical"')) failures.push(`${file}: missing canonical`);
    if (!html.includes('id="main-content"')) failures.push(`${file}: missing skip-link target`);
  }
  for (const match of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
  )) {
    try {
      JSON.parse(match[1]);
    } catch {
      failures.push(`${file}: invalid JSON-LD`);
    }
  }
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/.test(raw) || raw.startsWith('//')) continue;
    const target = new URL(raw, url);
    let pathname = decodeURIComponent(target.pathname);
    if (base && !pathname.startsWith(base + '/') && pathname !== base) {
      failures.push(`${file}: URL misses deployment base: ${raw}`);
      continue;
    }
    if (base) pathname = pathname.slice(base.length);
    const local = path.join(root, pathname);
    const resolved =
      fs.existsSync(local) && fs.statSync(local).isFile() ? local : path.join(local, 'index.html');
    if (!fs.existsSync(resolved)) {
      failures.push(`${file}: broken internal URL ${raw}`);
      continue;
    }
    if (target.hash && resolved.endsWith('.html')) {
      const body = fs.readFileSync(resolved, 'utf8');
      const id = decodeURIComponent(target.hash.slice(1));
      if (id && !body.includes(`id="${id}"`)) failures.push(`${file}: missing anchor ${raw}`);
    }
    links++;
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    images++;
    if (!/\balt=/.test(match[0])) failures.push(`${file}: image missing alt`);
    if (!redirect && !/id="lightbox-img"/.test(match[0]) && !/width=/.test(match[0]))
      failures.push(`${file}: image missing intrinsic size`);
  }
}
for (const file of [
  'rss.xml',
  'feed.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'robots.txt',
  'pagefind/pagefind.js',
])
  assert.ok(fs.existsSync(path.join(root, file)), `Missing ${file}`);
assert.ok(files.length > 5, 'Not enough generated pages');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    `Verified ${files.length} HTML documents, ${links} internal URLs / anchors, ${images} image elements, feeds, sitemap and search assets.`
  );
