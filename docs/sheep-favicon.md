# 小羊标签图标

原型：原站头像 `public/images/legacy/avatar.jpg`。使用内置 image_gen 图像编辑工具制作透明图标，保留蓬松小羊、卷角、椭圆眼睛和嘴形；羊身为暖白，羊角为黑色。没有背景色块。随后常规缩放导出浏览器和设备需要的尺寸，保留透明通道。

文件：`public/icons/sheep-source.png` 是编辑后的完整尺寸源图；同目录下的 `sheep-16/32/48/180/256.png` 为导出尺寸；`public/favicon.ico` 包含 16/32/48 三档。网站图标声明位于 `src/routes/__root.tsx`。

最终编辑提示词：

> Edit the supplied sheep avatar into a faithful favicon-ready transparent PNG. Preserve the same fluffy rounded ram character, facing left, sideways pose, spiral horns, oval eyes and tiny w-shaped mouth, proportions and hand-drawn charm. Sheep wool body, face, eyes and feet should be filled solid warm white (#F7F5EF). The two curled horns must be solid black (#1E1E1C), with a restrained white spiral line if needed for legibility. Use a clean dark outline, slightly bolder than the original so the character remains readable at 16px and 32px. Remove the entire white square background, surrounding blank paper and motion scribbles: true transparent alpha outside the character. Center a single sheep, closely fit its silhouette within a square canvas with 6% safe padding; no frame, badge, shadow, text or scenery.
