import { createFileRoute } from "@tanstack/react-router";
import { ContactPanel } from "@/components/site/ContactPanel";
import { FeatureSection } from "@/components/site/FeatureSection";
import { Hero } from "@/components/site/Hero";
import { MagazineSection } from "@/components/site/MagazineSection";
import { MovieSection } from "@/components/site/MovieSection";
import { RecommendSection } from "@/components/site/RecommendSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { WhatsNew } from "@/components/site/WhatsNew";
import { artworkEntries, homepage } from "@/data/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SHEEPKINN — 文字、绘画与日常" },
      {
        name: "description",
        content: "SHEEPKINN 的个人图文杂志：绘画作品、文字博客、速写练习与作品评价。",
      },
      { property: "og:title", content: "SHEEPKINN — 文字、绘画与日常" },
      {
        property: "og:description",
        content: "绘画作品、文字博客、速写练习与作品评价。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mainArtwork, ...sideArtworks] = artworkEntries;

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main className="home-scroll-motion">
        <Hero />
        <WhatsNew />
        {mainArtwork && (
          <FeatureSection
            id="artworks"
            {...homepage.artworks}
            main={mainArtwork}
            side={sideArtworks}
          />
        )}
        <MovieSection mode="stories" />
        <RecommendSection />
        <MagazineSection />
        <MovieSection />
        <ContactPanel />
      </main>
      <SiteFooter />
    </div>
  );
}
