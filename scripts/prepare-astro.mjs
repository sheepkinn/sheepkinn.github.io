import { spawnSync } from "node:child_process";
import { cp, lstat, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const home = fileURLToPath(new URL("../", import.meta.url));
const blog = resolve(process.env.ASTRO_BLOG_ROOT ?? join(home, "reader"));
const output = join(home, ".astro-bridge");
const next = join(output, "next");
const publicDir = join(next, "public");
const astroDir = join(output, "astro");
const astro = join(blog, "node_modules", "astro", "bin", "astro.mjs");

if (process.argv.includes("--package")) {
  const deployAssets = join(home, ".output", "public");
  await lstat(join(home, ".output", "nitro.json"));
  await cp(join(output, "public"), deployAssets, { recursive: true });
  const posts = JSON.parse(await readFile(join(output, "posts.json"), "utf8"));
  for (const post of posts) {
    await lstat(join(deployAssets, post.href.slice(1), "index.html"));
    if (post.image) await lstat(join(deployAssets, decodeURIComponent(post.image.slice(1))));
  }
  console.log(`Packaged ${posts.length} Astro posts in .output/public.`);
  process.exit(0);
}

// Resolve the installed CLI via package metadata, including Astro versions that move the bin.
const astroPackage = join(blog, "node_modules", "astro", "package.json");
const pkg = JSON.parse(
  await readFile(astroPackage, "utf8").catch(() => {
    throw new Error(
      `Astro dependencies are missing. Run npm ci in ${blog} or set ASTRO_BLOG_ROOT.`,
    );
  }),
);
const cli = typeof pkg.bin === "string" ? pkg.bin : pkg.bin?.astro;
const built = spawnSync(
  process.execPath,
  [cli ? resolve(dirname(astroPackage), cli) : astro, "build", "--outDir", astroDir],
  {
    cwd: blog,
    env: { ...process.env, ASTRO_SITE_BASE: "" },
    stdio: "inherit",
  },
);
if (built.status !== 0) throw built.error ?? new Error("Astro article build failed");

const indexed = spawnSync(
  process.execPath,
  [join(blog, "node_modules", "pagefind", "lib", "runner", "bin.cjs"), "--site", astroDir],
  {
    cwd: blog,
    stdio: "inherit",
  },
);
if (indexed.status !== 0) throw indexed.error ?? new Error("Astro search index build failed");

const manifest = JSON.parse(await readFile(join(astroDir, "editorial-posts.json"), "utf8"));
for (const post of manifest) {
  await lstat(join(astroDir, post.href.slice(1), "index.html"));
  if (post.image) await lstat(join(astroDir, decodeURIComponent(post.image.slice(1))));
}

await rm(next, { recursive: true, force: true });
await mkdir(publicDir, { recursive: true });
await cp(join(home, "public"), publicDir, { recursive: true });
// Keep the homepage and its About page from TanStack. Bring along every reader
// dependency, including search and the linked taxonomy pages.
const astroFiles = [
  "_astro",
  "posts",
  "categories",
  "tags",
  "series",
  "projects",
  "colophon",
  "search",
  "pagefind",
  "rss.xml",
  "feed.xml",
  "sitemap-0.xml",
  "sitemap-index.xml",
  "favicon.svg",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "giscus-dark.css",
  "giscus-light.css",
  "og.png",
  "og.svg",
];
for (const file of astroFiles) {
  const source = join(astroDir, file);
  if (
    await lstat(source).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    })
  ) {
    await cp(source, join(publicDir, file), { recursive: true, force: false, errorOnExist: true });
  }
}
await rm(join(output, "public"), { recursive: true, force: true });
await cp(publicDir, join(output, "public"), { recursive: true });
await writeFile(join(output, "posts.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Prepared ${manifest.length} Astro posts and their local assets.`);
