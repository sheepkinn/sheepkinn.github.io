import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Render the public routes from the local production preview, then pair them
// with the exact client bundle and Astro HTML from the same build.
const root = fileURLToPath(new URL("../", import.meta.url));
const [destination, preview = "http://127.0.0.1:4328"] = process.argv.slice(2);
if (!destination) throw new Error("Pass a Sites checkout directory to export into.");
const checkout = resolve(destination);
const dist = join(checkout, "dist");
const readJson = async (file) => JSON.parse(await readFile(resolve(root, file), "utf8"));
const posts = await readJson(".astro-bridge/posts.json");
const artworkSource = await readFile(resolve(root, "src/data/artwork-gallery.ts"), "utf8");
const artworkIds = [...artworkSource.matchAll(/id:\s*"([^"]+)"/g)].map((match) => match[1]);
const paths = [
  "/",
  "/about",
  "/archive",
  "/artworks",
  "/sketches",
  ...artworkIds.map((id) => `/journal/${id}`),
];
await mkdir(checkout, { recursive: true });
const stage = await mkdtemp(join(checkout, ".sites-export-"));
try {
  await cp(resolve(root, ".output/public"), stage, { recursive: true });
  for (const path of paths) {
    const response = await fetch(new URL(path, preview));
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
      throw new Error(`Production preview did not render ${path}: ${response.status}`);
    }
    const target = resolve(stage, "." + path, "index.html");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, await response.text());
  }
  for (const { slug, href } of posts) {
    await readFile(resolve(stage, "." + href, "index.html"));
    const target = resolve(stage, "journal", slug, "index.html");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(
      target,
      `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${href}"><title>文章已迁移</title><a href="${href}">阅读文章</a></html>\n`,
    );
  }
  await cp(resolve(root, ".astro-bridge/astro/404.html"), resolve(stage, "404.html"));
  await writeFile(resolve(stage, ".nojekyll"), "");
  // Reuse the checkout, but discard previously published files removed in this build.
  await rm(dist, { recursive: true, force: true });
  await rename(stage, dist);
} finally {
  await rm(stage, { recursive: true, force: true });
}
console.log(`Exported ${paths.length} homepage routes and ${posts.length} Astro articles.`);
