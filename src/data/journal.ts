import type { Category, CoverAccent, HeroTone } from "./content";
import { ARTWORKS } from "./artwork-gallery";
import movie404 from "@/assets/movie-404.png";
import catalog from "@/content/legacy/catalog.json";
import astroPosts from "../../.astro-bridge/posts.json";

export const personalProfile = catalog.about;
export const contactPanel = {
  wordWall: "/images/contact-word-wall.svg",
  title: "( About Me )",
  description:
    "你好，我是 Sheepkinn。兴趣大于一切！热衷于新技术，在这里记录学习工具、搭建网站和解决问题的过程，也慢慢收集文字、绘画与日常。",
  button: "关于我",
  href: "/about" as string | undefined,
};

export const movieEmptyState = {
  image: movie404,
  title: "视频作品准备中",
  description: "原创视频、动画与剪辑将在这里更新。",
  slots: ["原创视频", "动画作品", "剪辑记录"],
};

export type JournalKind = "article" | "artwork" | "sketch" | "review" | "video";
export interface JournalImage {
  src: string;
  alt: string;
  caption?: string;
}
export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  category: JournalKind;
  tags: string[];
  summary: string;
  href?: string;
  editorialOrder?: number;
  image?: string;
  imageAlt?: string;
  images?: JournalImage[];
  body: string[];
  featured?: boolean;
  tone?: HeroTone;
  accent?: CoverAccent;
  videoUrl?: string;
  demo?: boolean;
  placeholder?: boolean;
  markdown?: string;
  sourceUrl?: string;
}

export const journalLabels: Partial<Record<Category, string>> = {
  article: "文字",
  artwork: "绘画",
  sketch: "练习日志",
  review: "作品评价",
  video: "视频",
};

export const homepage = {
  featured: { en: "FEATURED", ja: "精选", count: 3 },
  latest: { en: "LATEST", ja: "最新刊载", desktopCount: 8, mobileCount: 4 },
  artworks: { en: "ARTWORKS", ja: "绘画作品", count: 3, more: "查看全部绘画", href: "/artworks" },
  stories: { en: "STORIES", ja: "文字博客", count: 5, more: "阅读全部文字" },
  shelf: { en: "REVIEWS", ja: "作品评价", count: 13, more: "查看全部作品评价" },
  sketches: { en: "SKETCH LOG", ja: "绘画练习日志", more: "更多练习", href: "/sketches" },
  movie: { en: "MOVIE", ja: "视频作品", count: 4, more: "查看全部视频" },
  demoNotice:
    "博客与项目资料来自 Sheepkinn 的原站仓库；缺少封面时使用几何艺术占位图。未发布栏目中的图片仅为版面预留，不代表个人画作。",
};

// Standalone interactive articles hosted under reader/public/posts/
const standaloneArticles: JournalEntry[] = [
  {
    slug: "how-money-moves",
    href: "/posts/how-money-moves/",
    title: "一笔钱的旅程 · How Money Moves",
    summary:
      "卡片轻触终端，1.2 秒后小票就打出来了，但真金白银一分都没有离开银行。顺着一笔 $100 刷卡交易，拆解发卡行、收单行、卡组织与央行、三方与四方模式、清结算、复式记账、手续费分配与交易安全。",
    date: "2026-12-02",
    category: "article",
    tags: ["支付基础设施", "清结算", "复式记账", "金融科技"],
    image: "/posts/how-money-moves/assets/cover-how-money-moves.jpg",
    imageAlt: "一笔钱的旅程 · 咖啡馆暗调大理石桌面信用卡非接触支付",
    featured: true,
    editorialOrder: 0,
    body: [],
  },
];

// Astro owns article bodies and validates frontmatter before this metadata is generated.
const articleEntries: JournalEntry[] = [
  ...standaloneArticles,
  ...astroPosts.map((post, index): JournalEntry => ({
    ...post,
    category: "article",
    editorialOrder: post.editorialOrder ?? index + 1,
    body: [],
  })),
];
export const journalEntries: JournalEntry[] = [
  ...articleEntries,
  ...ARTWORKS.map((work): JournalEntry => ({
    slug: work.id,
    title: work.title,
    date: work.date,
    category: "artwork",
    tags: work.tags,
    summary: work.story[0] ?? work.title,
    body: [],
    image: work.image,
    sourceUrl: work.sourceUrl,
  })),
];

// Empty sections keep their established layout without inventing dated work.
// These slots never enter LATEST, the archive or article detail pages.
const pending = (category: JournalKind, title: string, index: number): JournalEntry => ({
  slug: `pending-${category}-${index}`,
  category,
  title,
  date: "",
  tags: ["待更新"],
  summary: "暂用几何艺术图预留版面，真实作品将在发布后替换。",
  body: [],
  placeholder: true,
  image: `/images/placeholders/study-${(index % 6) + 1}.svg`,
  imageAlt: "几何艺术占位图，非个人作品",
});
const pendingArtworks = ["绘画作品 · 待更新", "插画 · 待更新", "画作 · 待更新"].map(
  (title, index) => pending("artwork", title, index),
);
const pendingSketches = Array.from({ length: 5 }, (_, index) => ({
  ...pending("sketch", `练习日志 ${String(index + 1).padStart(2, "0")} · 待更新`, index),
  ...(index === 0
    ? {
        images: Array.from({ length: 5 }, (_, image) => ({
          src: `/images/placeholders/study-${image + 1}.svg`,
          alt: "几何艺术占位图，非练习记录",
        })),
      }
    : {}),
}));
const pendingReviews = [
  "作品评价 · 待更新",
  "阅读 · 待更新",
  "电影 · 待更新",
  "动画 · 待更新",
  "游戏 · 待更新",
  "观看笔记 · 待更新",
  "重读 · 待更新",
].map((title, index) => pending("review", title, index));

export const entryHref = (entry: Pick<JournalEntry, "slug" | "href">) =>
  entry.href ??
  (entry.slug.startsWith("pending-")
    ? entry.slug.startsWith("pending-sketch-")
      ? "/sketches"
      : `/archive?kind=${entry.slug.split("-")[1]}`
    : `/journal/${entry.slug}`);
export const latestEntries = journalEntries
  .filter((entry) => entry.category !== "article" || entry.href)
  .sort((a, b) => b.date.localeCompare(a.date));
export const entriesOf = (kind: JournalKind) =>
  latestEntries.filter((entry) => entry.category === kind);
const hasArtworkCover = (entry: JournalEntry): entry is JournalEntry & { image: string } =>
  Boolean(entry.image);
const publishedArtworks = entriesOf("artwork").filter(hasArtworkCover);
export const artworkEntries = (
  publishedArtworks.length ? publishedArtworks : pendingArtworks.filter(hasArtworkCover)
).slice(0, homepage.artworks.count);
export const storyEntries = articleEntries.slice(0, homepage.stories.count);
export const sketchEntries = entriesOf("sketch");
export const sketchDisplayEntries = sketchEntries.length ? sketchEntries : pendingSketches;
const publishedReviews = entriesOf("review");
export const shelfEntries = (publishedReviews.length ? publishedReviews : pendingReviews).slice(
  0,
  homepage.shelf.count,
);
export const videoEntries = entriesOf("video").filter((entry) => entry.videoUrl);

interface FeaturedFraming {
  position?: string;
  mobilePosition?: string;
  fit?: "cover" | "contain";
  zoom?: number;
  mobileZoom?: number;
}

// Keyed by artwork ID or article slug. Positions are CSS object-position values.
const featuredFraming: Partial<Record<string, FeaturedFraming>> = {
  "how-money-moves": {
    position: "50% 50%",
    mobilePosition: "50% 50%",
  },
  "x-2088810203861111197": {
    position: "54% 29%",
    mobilePosition: "58% 32%",
    mobileZoom: 1.22,
  },
  "x-2077420723648233574": {
    position: "50% 7%",
    zoom: 1.08,
    mobilePosition: "49% 9%",
    mobileZoom: 1.4,
  },
  "x-1926621568177676768": {
    position: "57% 17%",
    mobilePosition: "65% 20%",
    mobileZoom: 1.18,
  },
};

const featuredWithImages = articleEntries
  .filter((entry) => entry.image)
  .sort((a, b) => (a.editorialOrder ?? 0) - (b.editorialOrder ?? 0));
const featuredEntries = [...featuredWithImages, ...publishedArtworks];
export const featuredSlides = featuredEntries.slice(0, homepage.featured.count).map((entry) => ({
  ...entry,
  image: entry.image!,
  framing: featuredFraming[entry.slug],
  tone: entry.tone ?? "sand",
  eyebrow: `FEATURED · 精选 / ${journalLabels[entry.category]}`,
}));

export const journalNavigation = [
  { label: "ALL", href: "#latest" },
  { label: "ARTWORKS", href: "#artworks" },
  { label: "STORIES", href: "#stories" },
  { label: "SKETCH LOG", href: "#sketch-log" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "MOVIE", href: "#movie" },
];
