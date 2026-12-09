/** Personal editorial choices. Category names never live in layout components. */
export const editorial = {
  title: 'SHEEPKINN',
  tagline: '保持好奇，认真生活。',
  introduction: '一本关于观察、思考与动手创造的个人杂志。',
  edition: 'VOL. 01',
  editionLabel: '持续更新的私人出版物',
  categories: [
    { name: '设计', english: 'DESIGN' },
    { name: '创作', english: 'MAKE' },
    { name: '技术', english: 'TECHNOLOGY' },
    { name: '生活', english: 'LIVING' },
    { name: '随笔', english: 'NOTES' },
  ],
  sections: [{ title: '值得停留', english: 'THE SELECTION', limit: 3, categories: [] as string[] }],
  series: [
    {
      name: '从零开始的个人网站',
      kicker: 'A WORK IN PROGRESS',
      description: '从第一次搭建，到一次次微小的修改。把想法变成可以触摸的东西。',
    },
    {
      name: '写作与版面实验',
      kicker: 'THE EDITORIAL LAB',
      description: '文字、图像与代码之间，还可以发生什么？一组可直接使用的写作示例。',
    },
  ],
  projects: [
    {
      title: 'Coin Flip Sheep',
      number: '01',
      type: '交互实验',
      description: '从一枚硬币出发，观察单利、复利与增长。',
      href: 'https://coin.sheepkinn.com/',
      source: 'https://github.com/sheepkinn/coin-flip-sheep',
      graphic: 'coin',
    },
    {
      title: '人格匹配测试',
      number: '02',
      type: '网页创作',
      description: '三十个问题，一场关于性格与角色的轻量实验。',
      href: 'https://sheepkinn.github.io/shit_mbti/',
      source: 'https://github.com/sheepkinn/shit_mbti',
      graphic: 'type',
    },
    {
      title: 'Talaria Course',
      number: '03',
      type: '自动化探索',
      description: '以赫尔墨斯之靴为名，记录浏览器自动化的学习与实践。',
      href: 'https://github.com/sheepkinn/Talaria_course',
      source: 'https://github.com/sheepkinn/Talaria_course',
      graphic: 'code',
    },
  ],
};
