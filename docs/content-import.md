# 内容来源与维护

原站来源：https://github.com/sheepkinn/sheepkinn.github.io

本次快照：`ed6b7314d7680fec0871b4ead334e440626a1d61`。导入 4 篇完整 Markdown 博客、6 个项目的描述/日期/标签/链接，以及 About 页的简介、探索方向和时间线。

- `src/content/legacy/*.md`：博客正文，保留原有代码、引用和文字；旧式图片路径规范为本站路径。
- `src/content/legacy/catalog.json`：来源、标题、发布时间、标签、项目与个人简介。
- `src/data/journal.ts`：首页栏目、精选标记、封面选择、个人简介卡片及未发布栏目占位。
- `public/images/legacy/`：原仓库图片；插画是原站使用的个人形象，不标为本人原创绘画。
- `public/images/placeholders/`：本项目制作的几何构成占位 SVG，可直接替换；不代表真实作品。

运行 `npm run content:import` 可重新获取指定快照。更新原站版本时先修改导入脚本中的 `revision`，核对变化后再运行。网站运行时不请求 GitHub。若直接在本项目发布，可将新的内容添加到 `journalEntries`；所有首页栏目、归档和详情共用同一集合。

原仓库没有绘画、绘画练习或作品评价文章，因此这些栏目的预留单元没有日期、不进入最新列表和归档、不生成虚构的详情页。添加对应类型真实记录后自动替换占位单元。MOVIE 继续保留用户指定的 404 图片。

背景方块位于 `ContactPanel.tsx`：`groups` 控制大小/纵向间隔/滚动速度，`lanes` 控制错列分布，`blockScale` 控制统一比例。动画只由滚动驱动，保留减少动态效果设置。
