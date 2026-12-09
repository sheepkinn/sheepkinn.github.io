import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const publicFile = 'src/content/posts/qa-published-fixture.md';
const draftFile = 'src/content/posts/qa-draft-fixture.md';
const title =
  '自动验证：一篇没有封面、没有编辑字段的长标题文章，也应该自然进入杂志的最新记录和全部归档';
const draftTitle = 'UNPUBLISHED_DRAFT_SENTINEL_8417';
const build = () => {
  const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    stdio: 'inherit',
  });
  assert.equal(result.status, 0, 'Astro build failed');
  const index = spawnSync(
    process.execPath,
    ['node_modules/pagefind/lib/runner/bin.cjs', '--site', 'dist'],
    { stdio: 'inherit' }
  );
  assert.equal(index.status, 0, 'Pagefind failed');
};
const read = (p) => fs.readFileSync(path.join('dist', p), 'utf8');
assert.ok(!fs.existsSync(publicFile) && !fs.existsSync(draftFile), 'Fixture names already in use');
try {
  fs.writeFileSync(
    publicFile,
    `---\ntitle: "${title}"\ndescription: "正常文章的最小写作流程验证。"\npubDate: "2026-11-15T12:00:00Z"\ncategory: "自动验证栏目"\ntags: ["自动验证标签"]\nseries: "自动验证专题"\n---\n\n## 正文\n\n这里是自动发布验证的正文。\n`
  );
  fs.writeFileSync(
    draftFile,
    `---\ntitle: "${draftTitle}"\ndescription: "不应公开。"\npubDate: "2026-11-15"\ndraft: true\ncategory: "隐藏栏目"\ntags: ["隐藏标签"]\n---\n\n草稿正文。`
  );
  build();
  for (const file of [
    'index.html',
    'posts/index.html',
    'categories/自动验证栏目/index.html',
    'tags/自动验证标签/index.html',
    'series/自动验证专题/index.html',
    'rss.xml',
  ])
    assert.ok(read(file).includes(title), `${file}: new post not present`);
  assert.ok(fs.existsSync('dist/posts/qa-published-fixture/index.html'));
  assert.ok(!fs.existsSync('dist/posts/qa-draft-fixture'));
  assert.ok(!fs.existsSync('dist/categories/隐藏栏目'));
  const publicOutputs = fs
    .readdirSync('dist', { recursive: true })
    .filter((p) => /\.(html|xml|json)$/.test(p) && fs.statSync(path.join('dist', p)).isFile());
  for (const file of publicOutputs)
    assert.ok(!read(file).includes(draftTitle), `${file}: draft leaked`);
  console.log(
    'PASS: minimal image-free article updates home, archive, category, tags, series and RSS; draft excluded from every public HTML/XML/JSON output.'
  );
} finally {
  fs.unlinkSync(publicFile);
  fs.unlinkSync(draftFile);
  build();
}
