import heroCurry from "@/assets/hero-curry.jpg";
import stencilWordmark from "@/assets/sheepkinn-stencil-source.png";
import heroWatch from "@/assets/hero-watch.jpg";
import heroStreet from "@/assets/hero-street.jpg";
import heroDog from "@/assets/hero-dog.jpg";
import artBar from "@/assets/art-bar.jpg";
import artBookstore from "@/assets/art-bookstore.jpg";
import artInterior from "@/assets/art-interior.jpg";
import artPortrait from "@/assets/art-portrait.jpg";
import artPudding from "@/assets/art-pudding.jpg";
import artShumai from "@/assets/art-shumai.jpg";
import artTemple from "@/assets/art-temple.jpg";
import fashionDown from "@/assets/fashion-down.jpg";
import fashionCarabiner from "@/assets/fashion-carabiner.jpg";
import watchGrid from "@/assets/watch-grid.jpg";
import watchMaker from "@/assets/watch-maker.jpg";

// All names, articles and issues below are placeholder content for the layout.
export const BRAND = "SHEEPKINN";
export const heroWordmarkImage = stencilWordmark;
export const footerSignature = "SHEEPKINN";
// Active personal-journal data; legacy reference fixtures below remain available
// to the original, currently unused reference components.
export * from "./journal";

export type Category = "visit" | "eat" | "live" | "watch" | "wear" | "listen" | "think" | "article" | "artwork" | "sketch" | "review" | "video";

export const categoryDot: Record<Category, string> = {
  article: "bg-cat-think",
  artwork: "bg-cat-wear",
  sketch: "bg-cat-live",
  review: "bg-cat-watch",
  video: "bg-cat-listen",
  visit: "bg-cat-visit",
  eat: "bg-cat-eat",
  live: "bg-cat-live",
  watch: "bg-cat-watch",
  wear: "bg-cat-wear",
  listen: "bg-cat-listen",
  think: "bg-cat-think",
};

export type HeroTone = "brown" | "olive" | "slate" | "sand" | "wine";

export const heroToneBg: Record<HeroTone, string> = {
  brown: "bg-hero-brown",
  olive: "bg-hero-olive",
  slate: "bg-hero-slate",
  sand: "bg-hero-sand",
  wine: "bg-hero-wine",
};
export const heroToneFill: Record<HeroTone, string> = {
  brown: "fill-hero-brown",
  olive: "fill-hero-olive",
  slate: "fill-hero-slate",
  sand: "fill-hero-sand",
  wine: "fill-hero-wine",
};

export type CoverAccent = "pink" | "yellow" | "blue" | "green";

export interface Issue {
  no: string;
  title: string;
  release: string;
  price: string;
  image: string;
  accent: CoverAccent;
}

export const latestIssue: Issue = {
  no: "No.1066",
  title: "時計の新基準。",
  release: "11月16日発売",
  price: "980円",
  image: watchGrid,
  accent: "pink",
};

const issueDog: Issue = { no: "No.1065", title: "犬と、暮らす。", release: "11月1日発売", price: "980円", image: heroDog, accent: "yellow" };
const issueCurry: Issue = { no: "No.1064", title: "カレーの進化論。", release: "10月15日発売", price: "980円", image: heroCurry, accent: "blue" };
const issueFilm: Issue = { no: "No.1063", title: "映画の選び方。", release: "10月1日発売", price: "980円", image: artPortrait, accent: "green" };

export const backIssues: Issue[] = [latestIssue, issueDog, issueCurry, issueFilm];

export interface HeroSlide {
  eyebrow: string;
  title: string;
  image: string;
  tone: HeroTone;
  issue: Issue;
}

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "最新号「時計の新基準。」オリジナルムービー",
    title: "古い時計に学ぶ、これからの定番とは？",
    image: heroWatch,
    tone: "olive",
    issue: latestIssue,
  },
  {
    eyebrow: "STREET FILE｜No.576",
    title: "朝6時35分、表参道。",
    image: heroStreet,
    tone: "slate",
    issue: latestIssue,
  },
  {
    eyebrow: "No.1065「犬と、暮らす。」オリジナルムービー",
    title: "柴犬と過ごす、なんでもない日曜日。",
    image: heroDog,
    tone: "sand",
    issue: issueDog,
  },
  {
    eyebrow: "No.1064「カレーの進化論。」オリジナルムービー",
    title: "海辺の町で生まれた、一皿のカレー。小さな食堂の一日。",
    image: heroCurry,
    tone: "brown",
    issue: issueCurry,
  },
  {
    eyebrow: `${BRAND} FOCUS`,
    title: "古書とジャズが同居する、バンコクの夜。",
    image: artBookstore,
    tone: "wine",
    issue: issueFilm,
  },
];

export interface Article {
  title: string;
  date: string;
  category: Category;
  image: string;
}

export const whatsNew: Article[] = [
  { title: "古書とジャズが同居する夜。バンコクの裏通りで見つけた〈サウンド・ライブラリー〉", date: "2026.11.15", category: "visit", image: artBookstore },
  { title: "半世紀前の東京へ、時間を旅する酒場。神田の立ち飲み〈灯〉", date: "2026.11.15", category: "visit", image: artBar },
  { title: "「家は住み手が育てるもの」。建築家と施主が語る、白い家の十年", date: "2026.11.15", category: "live", image: artInterior },
  { title: "年間800個食べるプリン研究家が選ぶ、喫茶店の固めプリン3選", date: "2026.11.15", category: "eat", image: artPudding },
  { title: "二人の映画監督が語る、今夜観るべき一本の選び方", date: "2026.11.14", category: "watch", image: artPortrait },
  { title: "食べた数は一万粒以上。シュウマイ研究家が通う名店3軒", date: "2026.11.14", category: "eat", image: artShumai },
  { title: "朝の古刹で無心になる。京都・禅寺の歩き方", date: "2026.11.13", category: "visit", image: artTemple },
  { title: "冬支度は、色選びから。ブラウンのダウンジャケットを一着", date: "2026.11.13", category: "wear", image: fashionDown },
  { title: "海辺の町で生まれた、一皿のカレー。小さな食堂の一日", date: "2026.11.12", category: "eat", image: heroCurry },
  { title: "修理職人に聞く、ヴィンテージ時計と長く付き合う方法", date: "2026.11.12", category: "wear", image: watchMaker },
  { title: "犬と暮らせば、街の見え方が変わる。柴犬と過ごす週末", date: "2026.11.11", category: "live", image: heroDog },
  { title: "深夜のレコード店で教わった、冬に聴きたいジャズ10枚", date: "2026.11.10", category: "listen", image: artBookstore },
];

export interface Feature {
  title: string;
  category: Category;
  image: string;
  slug?: string;
  summary?: string;
  tags?: string[];
}

export const fashion = {
  main: { title: "6:35発", category: "wear" as Category, image: heroStreet },
  side: [
    { title: "冬支度は、色選びから。ゴーグル付きダウンジャケット：Best Bets", category: "wear" as Category, image: fashionDown },
    { title: "用の美をジュエリーに。シルバーのカラビナ：Best Bets", category: "wear" as Category, image: fashionCarabiner },
  ],
};

export const watches = {
  main: { title: "発表すれば即完売。精密時計として蘇った、幻の国産ブランド", category: "wear" as Category, image: heroWatch },
  side: [
    { title: "時計ブランド学 第12回：ヴィンテージを集める前に知りたいこと", category: "think" as Category, image: watchGrid },
    { title: "工房を訪ねて。修理職人が見つめる、100年動く機械", category: "wear" as Category, image: watchMaker },
  ],
};

export interface Movie {
  title: string;
  date: string;
  image: string;
}

export const movieMain: Movie = {
  title: "【時計の新基準。】古い時計に学ぶ、これからの定番とは？",
  date: "2026.11.07",
  image: heroWatch,
};

export const movies: Movie[] = [
  { title: "11月16日発売「時計の新基準。」をダイジェストで紹介。", date: "2026.11.07", image: watchGrid },
  { title: "【カレーの進化論。】海辺の町で生まれた、一皿のカレー。", date: "2026.10.20", image: heroCurry },
  { title: "【犬と、暮らす。】柴犬と過ごす、なんでもない日曜日。", date: "2026.10.05", image: heroDog },
];

export const footerCategories: { en: string; ja: string }[] = [
  { en: "EAT", ja: "食べる" },
  { en: "WEAR", ja: "着る" },
  { en: "LIVE", ja: "暮らす" },
  { en: "WATCH", ja: "見る" },
  { en: "LISTEN", ja: "聴く" },
  { en: "VISIT", ja: "訪れる" },
  { en: "THINK", ja: "考える" },
  { en: "COOK", ja: "料理する" },
];

export const footerSeries: string[][] = [
  ["STREET FILE", "BEST BETS", "WEEKLY HOROSCOPE", "時計ブランド学", "ロックの話をしよう。", "ゲームと、原点。"],
  ["深夜のレコード店", "流行写真通信", "手は口ほどに", "珍奇の現場", "居酒屋の作法", "ARTICLE"],
];

export const sisterTitles = ["Kioku", "Casa Nova", "Pantry", "Trailhead", "Minato", "Hibi", "&Weekend", "Kumo", "Second Room", "Tōge"];

// Reference-layout modules. All images and article copy remain local demo material.
export const referenceSections = {
  recommend: { en: "RECOMMEND", ja: "注目のコンテンツ・連載", expand: "展开更多", collapse: "收起" },
  magazine: { en: "MAGAZINE", ja: "マガジン", more: "バックナンバーを見る", href: "#magazine-backissues", latest: "NEW!" },
  special: { en: "SPECIAL", ja: "特設サイト" },
};

export const recommendationItems: Article[] = [
  whatsNew[4]!, whatsNew[0]!, whatsNew[2]!, whatsNew[6]!, whatsNew[7]!, whatsNew[3]!,
  whatsNew[10]!, whatsNew[1]!, whatsNew[5]!, whatsNew[8]!, whatsNew[9]!, whatsNew[11]!,
];

export const regularItems: Article[] = [
  whatsNew[2]!, whatsNew[7]!, whatsNew[3]!, whatsNew[10]!, whatsNew[0]!, whatsNew[4]!,
  whatsNew[6]!, whatsNew[11]!,
];

/** Merge both editorial selections, keeping their order and showing each article once. */
export const combinedEditorialItems: Article[] = Array.from(
  new Map([...recommendationItems, ...regularItems].map(item => [JSON.stringify([item.title, item.date]), item])).values(),
);

/** Twelve small back issues alongside the separately rendered current issue. */
export const magazineBackIssues: Issue[] = [
  issueDog, issueCurry, issueFilm,
  { no: "No.1062", title: "日常の新しい形。", release: "9月15日発売", price: "980円", image: artInterior, accent: "pink" },
  { no: "No.1061", title: "ガラスと、暮らす。", release: "9月1日発売", price: "980円", image: fashionCarabiner, accent: "blue" },
  { no: "No.1060", title: "語り合う時間。", release: "8月15日発売", price: "980円", image: artPortrait, accent: "yellow" },
  { no: "No.1059", title: "あの街の本屋。", release: "8月1日発売", price: "980円", image: artBookstore, accent: "green" },
  { no: "No.1058", title: "街を歩けば。", release: "7月15日発売", price: "980円", image: heroStreet, accent: "pink" },
  { no: "No.1057", title: "静かな旅。", release: "7月1日発売", price: "980円", image: artTemple, accent: "blue" },
  { no: "No.1056", title: "家にある幸せ。", release: "6月15日発売", price: "980円", image: artInterior, accent: "green" },
  { no: "No.1055", title: "深夜の音楽。", release: "6月1日発売", price: "980円", image: artBar, accent: "yellow" },
  { no: "No.1054", title: "一皿の物語。", release: "5月15日発売", price: "980円", image: artShumai, accent: "pink" },
];

export const specialFeatures = [
  { id: "culture", kind: "feature", kicker: "Special Feature", title: "街と、アートのあいだ。", subtitle: "CULTURE JOURNAL 2026", href: "#fashion", image: artTemple, alt: "木造建築と庭園の文化特集" },
  { id: "map", kind: "map", kicker: "mapzine", title: "街の発見を、一冊の地図に。", subtitle: "本と音楽、ときどき散歩。", href: "#whats-new", image: artBookstore, alt: "書店と散歩のマップ特集" },
  { id: "watches", kind: "watch", kicker: "時計特集", title: "Watches", subtitle: "Click Me!", href: "#movie", image: heroWatch, alt: "時計の特設コンテンツ" },
] as const;
