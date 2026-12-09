import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const directory = 'src/content/posts';
const originals = new Map(
  fs
    .readdirSync(directory)
    .filter((name) => /\.(md|mdx)$/.test(name))
    .map((name) => {
      const file = path.join(directory, name);
      return [file, fs.readFileSync(file)];
    })
);
const fixture = path.join(directory, 'qa-single-fixture.md');
assert.ok(!fs.existsSync(fixture));
const build = () => {
  const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    stdio: 'inherit',
  });
  assert.equal(result.status, 0);
};
try {
  for (const [file, bytes] of originals) {
    const text = bytes
      .toString('utf8')
      .replace(
        /^(---\r?\n)([\s\S]*?)(\r?\n---)/,
        (_, open, front, close) =>
          open + front.replace(/^draft:.*\r?\n?/m, '') + '\ndraft: true' + close
      );
    fs.writeFileSync(file, text);
  }
  build();
  const empty = fs.readFileSync('dist/index.html', 'utf8');
  assert.ok(empty.includes('新的故事，正在酝酿。'));
  assert.ok(!empty.includes('class="cover-side"'));
  fs.writeFileSync(
    fixture,
    '---\ntitle: "只有一篇文章也能成为一本杂志"\ndescription: "没有图片和编辑字段的有效降级。"\npubDate: "2026-11-15"\n---\n\n## 开始\n\n正文。\n'
  );
  build();
  const single = fs.readFileSync('dist/index.html', 'utf8');
  assert.ok(single.includes('只有一篇文章也能成为一本杂志'));
  assert.ok(single.includes('story--text'));
  assert.ok(!single.includes('class="cover-side"'));
  console.log('PASS: zero-post empty edition and one-post image-free edition build successfully.');
} finally {
  for (const [file, bytes] of originals) fs.writeFileSync(file, bytes);
  if (fs.existsSync(fixture)) fs.unlinkSync(fixture);
  build();
  const index = spawnSync(
    process.execPath,
    ['node_modules/pagefind/lib/runner/bin.cjs', '--site', 'dist'],
    { stdio: 'inherit' }
  );
  assert.equal(index.status, 0);
}
