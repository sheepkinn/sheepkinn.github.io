import { withBase } from '../utils/paths';
/** Static HTML redirects work on GitHub Pages, including URLs ending in .html. */
export function legacyRedirect(destination: string, site: URL | undefined) {
  const href = withBase(destination);
  const canonical = new URL(href, site).href;
  return new Response(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="0;url=${href}"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${canonical}"><title>文章已迁移 · SHEEPKINN</title></head><body><p>内容已迁移。<a href="${href}">继续阅读 →</a></p></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
