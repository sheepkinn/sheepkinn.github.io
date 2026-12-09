# 字体与原有排版

蓝色联系区块现单独使用原站同款 BestTen-CRT 标题字体（本地 `public/fonts/BestTen-CRT.woff2`）与 Zen Kaku Gothic Antique 正文，不再用 DotGothic16 近似标题。BestTen 作者允许商业、非商业使用和程序嵌入，来源与声明见 `public/fonts/BestTen-CRT-LICENSE.txt` 及 [作者发布页](https://booth.pm/ja/items/2747965)。这些字体仅作用于蓝色区块，其他栏目的字体栈不变。

保留现有字号、字重、行距和栏目标题结构，不为了换字体引入新的排版风格。

| 用途 | 字体 | 授权来源 |
| --- | --- | --- |
| 英文栏目标题、导航、英文正文 | Jost，沿用原项目 | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/jost/OFL.txt) |
| 中文标题、中文正文 | Noto Sans SC，提供简体中文覆盖与 400–900 字重 | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/notosanssc/OFL.txt) |
| 原有品牌大字 | Bowlby One，沿用原项目 | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/bowlbyone/OFL.txt) |
| 日文字符回退 | Zen Kaku Gothic New，沿用原项目 | [项目与 OFL](https://github.com/googlefonts/zen-kakugothic) |
| 中文长文备选，暂未应用 | Noto Serif SC，适合需要宋体阅读感的正文 | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/notoserifsc/OFL.txt) |

这些字体可按各自 OFL 条款免费使用，分发字体文件时应保留对应许可。当前继续通过 Google Fonts 加载；正文与标题的字体栈在 `src/styles.css`，加载声明在 `src/routes/__root.tsx`。没有把中文标题改成宋体，也没有替换原有英文字体。

SKETCH LOG 最多显示 3 张实际图片（主图加两张缩略图）；更多图片通过 `… +N` 入口进入完整记录，正文组图不会被截断。
