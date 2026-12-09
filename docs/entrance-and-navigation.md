# 入场动画与阅读位置

内部栏目、文章、归档和个人简介通过现有 TanStack Router 跳转。浏览器后退以及子页里的“返回首页”恢复最近离开首页时的位置。首页分页与当前海报在路由之外保留，防止回来时栏目高度或内容改变。

- `src/components/site/InternalNavigation.tsx`：现有编辑版式链接的站内路由适配，保留新标签页、下载、站外链接及 Lenis 页内锚点行为。
- `src/router.tsx`：首页位置缓存键；其他页面沿用逐历史记录恢复。
- `src/components/site/HomeReadingState.tsx`：首页分页和海报的状态，不在服务端请求之间共享。

动画从用户指定的本地 `output/wabash-standalone/standalone.html` 提取独立 WebGL 渲染器，保留 28 个透视平面、250ms 逐层错峰和 cubic-bezier(.87,0,.13,1) 数值求解。文字换为 SHEEPKINN / JOURNAL；约 8.55 秒开始淡入首页，1.2 秒后卸载动画资源。

- `public/intro/tunnel.js`：几何结构、字幕纹理、时序与渲染；`state.main/side` 可修改文字。
- `public/intro/index.html`：隔离的渲染画布及本地 Archivo Black 字体；不加载在线运行库。字体授权见同目录 `FONT-LICENSE.txt`。
- `src/components/site/EntranceAnimation.tsx`：首次入场、跳过、Escape、资源释放和异常降级。
- `src/styles/entrance.css`：覆盖层、按钮和配色。暖墨 `#22211f`、纸白 `#eeebe3`，同步用于 iframe CSS 和 WebGL 片元着色器。

颜色在考察 The Modern Institute、David Zwirner、e-flux 等艺术网站后为本站自行调整，并非声称这些网站使用同一组色值。

首页在当前标签页的访问会话首次加载时播放，子页面返回不重播；开启系统“减少动态效果”时跳过。无 WebGL 或动画资源失败时直接进入首页。动画期间停止 Lenis 并使页面内容 inert，避免背景滚动或键盘焦点进入被遮挡内容；完成后恢复。
