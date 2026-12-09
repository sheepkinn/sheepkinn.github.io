import { mkdir, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

// Run explicitly to refresh the local snapshot; rendering never depends on GitHub.
const repository = "sheepkinn/sheepkinn.github.io";
const revision = "ed6b7314d7680fec0871b4ead334e440626a1d61";
const raw = `https://raw.githubusercontent.com/${repository}/${revision}/`;
const get = async (path) => {
  const response = await fetch(raw + path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
};
const documentOf = async (path) => new JSDOM(await get(path)).window.document;
const clean = (node) => node?.textContent.replace(/\s+/g, " ").trim() ?? "";
const root = new URL("../", import.meta.url);
await mkdir(new URL("src/content/legacy/", root), { recursive: true });
await mkdir(new URL("public/images/legacy/", root), { recursive: true });
const blog = await documentOf("pages/blog.html");
const posts = await Promise.all(
  [...blog.querySelectorAll(".archive-card")].map(async (card) => {
    const link = card.querySelector("h2 a");
    const slug = link.getAttribute("href").split("/").pop().replace(".html", "");
    let markdown = await get(`assets/posts/${slug}.md`);
    markdown = markdown.replace(
      /<img src="[^"]*gemini111.png">/g,
      "![Gemini CLI 运行在终端中的截图](/images/legacy/gemini111.png)",
    );
    await writeFile(new URL(`src/content/legacy/${slug}.md`, root), markdown);
    return {
      slug,
      title: clean(link),
      date: card.querySelector("time").getAttribute("datetime"),
      tags: [...card.querySelectorAll(".article-tags li")].map(clean),
      summary: clean(card.querySelector(".entry-excerpt")),
      sourceUrl: `https://github.com/${repository}/blob/${revision}/assets/posts/${slug}.md`,
    };
  }),
);
const projectDocument = await documentOf("pages/projects.html");
const projects = [...projectDocument.querySelectorAll(".archive-card")].map((card, index) => ({
  slug: `project-${index + 1}`,
  title: clean(card.querySelector("h2")),
  date: card.querySelector("time").getAttribute("datetime"),
  tags: ["项目", ...[...card.querySelectorAll(".project-tags li")].map(clean)],
  summary: clean(card.querySelector(".entry-excerpt")),
  links: [...card.querySelectorAll(".project-links a")].map((a) => ({
    title: clean(a),
    href: a.href,
  })),
}));
const aboutDocument = await documentOf("pages/about.html");
const about = {
  intro: clean(aboutDocument.querySelector(".about-intro h2")),
  description: clean(aboutDocument.querySelector(".about-intro > p")),
  explorations: [...aboutDocument.querySelectorAll(".feature")].map((node) => ({
    title: clean(node.querySelector("h3")),
    description: clean(node.querySelector("p")),
  })),
  timeline: [...aboutDocument.querySelectorAll(".timeline-row")].map((node) => ({
    date: clean(node.querySelector("time")),
    title: clean(node.querySelector("h3")),
    description: clean(node.querySelector("p")),
  })),
};
await writeFile(
  new URL("src/content/legacy/catalog.json", root),
  JSON.stringify({ repository, revision, posts, projects, about }, null, 2) + "\n",
);
for (const file of ["profile.png", "avatar.jpg", "blog/gemini111.png"]) {
  const response = await fetch(raw + "assets/images/" + file);
  if (!response.ok) throw new Error(`image ${file}: ${response.status}`);
  await writeFile(
    new URL("public/images/legacy/" + file.split("/").pop(), root),
    Buffer.from(await response.arrayBuffer()),
  );
}
console.log(
  `Imported ${posts.length} full posts, ${projects.length} projects, biography and 3 images at ${revision}.`,
);
