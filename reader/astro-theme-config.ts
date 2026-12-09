import { editorial } from './src/config/editorial';
type NavItem = { label: string; href: string };

/** 网站地址、SEO、导航与可选评论。版面内容见 src/config/editorial.ts。 */
const config = {
  site: {
    url: 'https://sheepkinn.github.io',
    base: '',
    lang: 'zh-CN',
    locale: 'zh_CN',
    dateLocale: 'zh-CN',
    timeZone: 'Asia/Shanghai',
    title: 'SHEEPKINN',
    logoLabel: editorial.title,
    description: 'Sheepkinn 的个人网站，记录文字、绘画与日常。',
    author: 'Sheepkinn',
    defaultOgImage: '/og.png',
  },
  nav: [
    { label: '文章', href: '/posts/' },
    { label: '专题', href: '/series/' },
    { label: '栏目', href: '/categories/' },
    { label: '创作', href: '/projects/' },
    { label: '关于', href: '/about/' },
  ] as NavItem[],
  content: { categoryOrder: editorial.categories.map((category) => category.name) },
  behavior: { smoothScroll: true },
  comments: {
    // off | giscus | giscus-custom
    mode: 'off',
    provider: 'giscus',
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '0',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'preferred_color_scheme',
      customLightTheme: '/giscus-light.css',
      customDarkTheme: '/giscus-dark.css',
      lang: 'zh-CN',
      loading: 'lazy',
    },
  },
};
export default config;
