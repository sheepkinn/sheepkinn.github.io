import work1 from "@/assets/gallery/x-2088810203861111197.jpg";
import work2 from "@/assets/gallery/x-2077420723648233574.jpg";
import work3 from "@/assets/gallery/x-1926621568177676768.jpg";
import work4 from "@/assets/gallery/x-1925249373270942198.jpg";
import work5 from "@/assets/gallery/x-1923019513584320600.jpg";

export interface Artwork {
  id: string;
  title: string;
  date: string;
  image: string;
  width: number;
  height: number;
  theme: string;
  story: string[];
  tags: string[];
  sourceUrl: string;
}

// Selected work from @sheepkinn, newest first. Images are stored locally for the gallery.
export const ARTWORKS: Artwork[] = [
  {
    id: "x-2088810203861111197",
    title: "彼女、ちょっと飲みすぎちゃったみたい",
    date: "2026-08-16",
    image: work1,
    width: 2768,
    height: 4096,
    theme: "#282337",
    story: ["彼女、ちょっと飲みすぎちゃったみたい", "#美少女万華鏡 #蓮華 #イラスト #Renge #animeart #fanart"],
    tags: ["美少女万華鏡", "蓮華", "イラスト", "Renge", "animeart", "fanart"],
    sourceUrl: "https://x.com/sheepkinn/status/2088810203861111197",
  },
  {
    id: "x-2077420723648233574",
    title: "「俺は、お前の英雄だ。」",
    date: "2026-07-15",
    image: work2,
    width: 2500,
    height: 3700,
    theme: "#291f20",
    story: ["「俺は、お前の英雄だ。」", "#リゼロ #rezero #レム #ナツキスバル"],
    tags: ["リゼロ", "rezero", "レム", "ナツキスバル"],
    sourceUrl: "https://x.com/sheepkinn/status/2077420723648233574",
  },
  {
    id: "x-1926621568177676768",
    title: "元気いっぱいの八奈见さん",
    date: "2025-05-25",
    image: work3,
    width: 1448,
    height: 2048,
    theme: "#233137",
    story: ["元気いっぱいの八奈见さん"],
    tags: [],
    sourceUrl: "https://x.com/sheepkinn/status/1926621568177676768",
  },
  {
    id: "x-1925249373270942198",
    title: "八奈見さん🥰",
    date: "2025-05-22",
    image: work4,
    width: 1448,
    height: 2056,
    theme: "#253246",
    story: ["八奈見さん🥰"],
    tags: [],
    sourceUrl: "https://x.com/sheepkinn/status/1925249373270942198",
  },
  {
    id: "x-1923019513584320600",
    title: "ある先生の絵を模写してみたら...なんと符玄様だ！",
    date: "2025-05-15",
    image: work5,
    width: 1200,
    height: 900,
    theme: "#32263c",
    story: ["ある先生の絵を模写してみたら...なんと符玄様だ！", "＃draw&guess"],
    tags: ["draw&guess"],
    sourceUrl: "https://x.com/sheepkinn/status/1923019513584320600",
  },
];

export function artworkIndexAt(col: number, row: number): number {
  const index = col + row * 2;
  return ((index % ARTWORKS.length) + ARTWORKS.length) % ARTWORKS.length;
}
