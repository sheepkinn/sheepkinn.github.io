import { createFileRoute } from "@tanstack/react-router";
import { ArtworkGallery } from "@/components/site/ArtworkGallery";
import { ArrowLeft } from "lucide-react";
import { homepage } from "@/data/content";

export const Route = createFileRoute("/artworks")({
  head: () => ({ meta: [{ title: "绘画作品 — SHEEPKINN" }] }),
  component: ArtworksPage,
});

function ArtworksPage() {
  const { en, ja } = homepage.artworks;
  return (
    <>
      <header className="artwork-gallery-header">
        <a className="artwork-gallery-home-link" href="/#artworks" aria-label="Back to home">
          <ArrowLeft aria-hidden="true" />
          <span>Back</span>
        </a>
      </header>
      <ArtworkGallery en={en} ja={ja} />
    </>
  );
}
