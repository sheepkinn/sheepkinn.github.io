// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFile } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("./.astro-bridge/public", import.meta.url));

export default defineConfig({
  vite: { publicDir },
  plugins: [
    {
      name: "astro-reader-html",
      configureServer(server) {
        server.middlewares.use(async (request, response, next) => {
          if (request.method !== "GET" && request.method !== "HEAD") return next();
          let path: string;
          try {
            path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
          } catch {
            return next();
          }
          if (!/^\/(posts|categories|tags|series|projects|colophon|search)(\/|$)/.test(path))
            return next();
          const target = resolve(
            publicDir,
            join("." + path, path.endsWith(".html") ? "" : "index.html"),
          );
          if (!target.startsWith(publicDir + sep)) return next();
          try {
            const html = await readFile(target);
            response.setHeader("Content-Type", "text/html; charset=utf-8");
            response.end(request.method === "HEAD" ? undefined : html);
          } catch (error) {
            next((error as NodeJS.ErrnoException).code === "ENOENT" ? undefined : error);
          }
        });
      },
    },
  ],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
