# Brutus Editorial Club

copy the web https://brutus.jp/

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bab190e9-bc11-4226-861b-917b418fd59d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

### 本地开发

本仓库包含首页、画廊和 `reader/` 下的 Astro 阅读页。使用 Node.js 22.22.0 或更新版本，在仓库根目录运行：

```sh
npm ci
npm ci --prefix reader
npm run dev -- --host 127.0.0.1 --port 4322
```

文章源文件位于 `reader/src/content/posts/`。新增 Markdown 或 MDX 后填写 `title`、`description` 和 `pubDate`，并可选填 `heroImage`、`coverAlt`、`tags` 和 `homeFeatured`。`draft: true` 的文件不对外发布。更新文章后重新启动预览即可更新阅读页、搜索索引和首页文章列表。

`npm run build` 将首页和 Astro 阅读页构建为同一个 Cloudflare Workers 产物。部署配置位于 `.output/server/wrangler.json`。如需配置正式域名，可设置 `ASTRO_SITE_URL`，用于生成 canonical、站点地图和 RSS 链接。

## 首页展示设置

`src/styles/page-layout.css` 统一控制桌面默认展示比例、栏目最大宽度和左右留白：

- `--desktop-page-zoom: 0.75`：桌面默认显示为 75% 的视觉尺寸，768–1023px 平板保持正常比例。
- `--editorial-max-width: 1830px`：各首页栏目共用的内容宽度上限。
- `--editorial-ideal-width`：桌面采用原站的 `1330 / 1440` 宽度比例，达到最大宽度后居中。
- `--editorial-gutter`：最小单侧留白，平板及桌面 36px；实际显示尺寸会乘以展示比例。导航、正文栏目和页脚共用同一边界。

浏览器自身的缩放功能仍然可用。FASHION 的图片布局单独位于 `src/styles/hero-fashion.css`。

`src/styles/mobile-editorial.css` 控制 768px 以下的手机排版：`--mobile-page-zoom: 0.75`、87.2% 的理想内容宽度、28px 的最小单侧留白，以及手机字号和栏目间距。手机新着内容每页 4 条，桌面每页 6 条，由 `WhatsNew.tsx` 的 `perPage` 控制；精选默认两列两行，展开后显示全部内容。FASHION 为通栏大图加两张并排小图，MAGAZINE 保留三列、共 12 张往期封面。

页尾描边署名由 `FooterSignature.tsx` 和 `src/styles/footer-signature.css` 管理，文字读取 `src/data/content.ts` 的 `footerSignature`。SVG 局部反光跟随鼠标，触屏保留静态描边；组件中的渐变半径、描边颜色和 CSS 字距可分别调整光泽范围、亮度和排版。

## 整站滚动

按钮与导航的磨砂样式位于 `src/styles/glass-controls.css`：统一使用半透明背景、10px 背景模糊和细高光边框，深色区域使用单独透明度。样式只作用于按钮及导航控件，不模糊文章或图片。顶部左侧字标已移除，导航与手机菜单仍靠右，首屏和页尾品牌字样保留。

`src/components/site/SmoothScroll.tsx` 在根路由中创建唯一的 Lenis 滚动实例，`lerp: 0.0575` 校准为接近参考站的滚轮缓动。首页、归档和详情页共用这一实例；不再在联系区块内单独拦截滚轮。触屏保留原生惯性，手机菜单使用 `data-lenis-prevent` 保留内部滚动，减少动态效果时销毁平滑滚动实例并恢复原生行为。锚点遵循现有 `scroll-margin-top`，通过 `smooth-scroll.css` 避免叠加浏览器 CSS 缓动。调节整站滚动手感请只修改此组件，不要在各栏目重复注册滚轮处理。

## 个人杂志栏目与发布

深浅黑联系区块由 `ContactPanel.tsx`、`contact-panel.css` 及专用字体、背景素材控制。背景使用原参考站装饰字墙 SVG；桌面场景为 1440:780，卡片为 359×487.65625 CSS px，小屏卡片为 309×375.25 CSS px，本站仍应用原有 75% 展示比例。色块以 0.6/0.8/1.2 倍滚动距离分层移动，30ms 跟随平滑，没有定时循环，也没有独立的滚轮处理。几何信息在尺寸变化时缓存，滚动期间只更新位移。卡片默认正立，精细指针悬停时转至 −14°，移开后复位。联系按钮仍不跳转。

黑色页尾之前的蓝色联系区块由 `ContactPanel.tsx` 和 `src/styles/contact-panel.css` 控制。背景色块随滚动位移，卡片悬停旋转；系统要求减少动态时使用静态展示。文字和按钮配置位于 `src/data/journal.ts` 的 `contactPanel`；按当前要求，`href` 留空，按钮暂不跳转。标题使用 BestTen-CRT；其余栏目不受此区块样式影响。

最新调整：LATEST 桌面每页 8 条、两列各四条，按列阅读，右侧保留空白推荐位；手机仍为每页 4 条，不显示空白栏。原 THE SHELF 已改为 REVIEWS／作品评价，继续使用原封面陈列，Tag 可区分书籍、动漫、电影、游戏等作品；MOVIE 位于全部内容栏目的最后。首页当前顺序：FEATURED → LATEST → ARTWORKS → STORIES → SKETCH LOG → REVIEWS → MOVIE。

当前首页保留 FEATURED、LATEST、ARTWORKS、STORIES、MOVIE、SKETCH LOG、THE SHELF。MOVIE 始终显示，无视频时使用 `src/assets/movie-404.png` 原图保留主内容与次级列表结构；原 SPECIAL 不参与当前首页。75% 展示比例、原有海报、FASHION 的一大两小、RECOMMEND 的两行展开及封面书架布局继续保留。

当前使用的数据在 `src/data/journal.ts`，通过 `src/data/content.ts` 统一导出。旧的参考站演示数据保留供原始组件使用，不参与个人杂志首页。

- `journalEntries`：唯一内容集合。添加记录即可更新首页、详情页和归档。
- `category`：`article`（文字）、`artwork`（正式绘画）、`sketch`（练习）、`review`（书架评价）、`video`（视频）。具体主题使用 `tags`，无需增加栏目。
- `slug`：唯一标识，详情地址为 `/journal/slug`。
- `date`：`YYYY-MM-DD`；LATEST 自动按日期降序混排。
- `image`、`imageAlt`：可选封面。文字文章没有封面时省略；不要添加占位图。
- `images`：可选组图，包含 `src`、`alt` 和 `caption`。练习日志首页会显示联系缩略图，详情页显示完整组图。
- `summary`、`body`：简介和正文段落，可用于绘画创作故事。
- `featured: true`：进入顶部 FEATURED；未指定时从最近带图内容中选择，不另设精选模块。
- `videoUrl`：视频文件地址，`category: "video"` 且填写地址后自动替换 MOVIE 暂无内容展示。
- `homepage`：中英文栏目名称、展示数量及按钮文字；书架默认一大封面与十二张小封面，练习日志的两行规则位于原 RECOMMEND 样式中。

现在所有记录均为 `demo: true` 的版式示例。正式发布时请换成自己的内容和图像，删除 `demo` 或设为 `false`；所有示例移除后，首页示例提示会自动消失。书架示例封面不是被评价作品的真实封面。

归档地址 `/archive` 支持 `?kind=article` 等内容类型，以及 `?tag=技术` 等 Tag；首页标题、作品、书架封面和练习记录均链接到共用的详情模板。
