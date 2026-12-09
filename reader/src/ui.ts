const ui = {
  backLink: '← 全部文章',
  readingTime: (n: number) => `${n} 分钟阅读`,
  updated: '更新于',
  relatedPosts: '接着读',
  allPosts: '全部文章 →',
  postsEyebrow: 'THE ARCHIVE',
  postsTitle: '文章档案',
  heroTitle: '保持好奇，认真生活。',
  heroTitleLine2: '',
  viewAll: '全部文章 →',
  readLink: '阅读 →',
  postFeed: {
    all: '全部',
    filterLabel: '按栏目筛选文章',
    previousCategories: '向左浏览栏目',
    nextCategories: '向右浏览栏目',
    searchLabel: '筛选标题与摘要',
    empty: '没有找到匹配的文章。',
    more: '继续翻阅',
    read: '阅读文章',
  },
};
export function getUiText() {
  return ui;
}
