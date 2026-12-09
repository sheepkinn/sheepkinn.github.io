import { mkdir, writeFile } from "node:fs/promises";
const target = new URL("../public/images/placeholders/", import.meta.url);
await mkdir(target, { recursive: true });
const palettes = [
  ["#e8e2d8", "#c1593c", "#313b37"],
  ["#dddcd2", "#6b7c72", "#e9aa65"],
  ["#e8e4dc", "#374d68", "#c7a28c"],
  ["#e9ddcf", "#bf7b65", "#4c4540"],
  ["#e0e1da", "#818b71", "#c6ad7c"],
  ["#e5dfd5", "#65556d", "#cba081"],
];
for (let i = 0; i < palettes.length; i++) {
  const [paper, accent, ink] = palettes[i];
  const composition =
    i % 3 === 0
      ? `<path d="M280 650V400a180 180 0 0 1 360 0v250" fill="${accent}"/><circle cx="760" cy="320" r="96" fill="${ink}"/><path d="M160 650h880M160 666h880" stroke="${ink}" stroke-width="2"/><path d="M420 650V440a40 40 0 0 1 80 0v210" fill="${paper}"/>`
      : i % 3 === 1
        ? `<circle cx="600" cy="445" r="230" fill="${accent}"/><path d="M200 700 640 230l360 470Z" fill="${ink}"/><circle cx="600" cy="445" r="92" fill="${paper}"/><path d="M140 740h920" stroke="${ink}"/>`
        : `<path d="m170 600 500-360 340 360Z" fill="${ink}"/><path d="M350 710V370h180v340Z" fill="${accent}"/><circle cx="850" cy="235" r="65" fill="${accent}"/><path d="M150 740h900" stroke="${ink}"/>`;
  await writeFile(
    new URL(`study-${i + 1}.svg`, target),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900"><title>几何构成 ${i + 1} · 暂用封面</title><rect width="1200" height="900" fill="${paper}"/>${composition}<path d="M70 72h36m-18-18v36M1094 810h36m-18-18v36" stroke="${ink}" stroke-width="1" opacity=".5"/></svg>`,
  );
}
console.log("Created 6 local geometric artwork placeholders.");
