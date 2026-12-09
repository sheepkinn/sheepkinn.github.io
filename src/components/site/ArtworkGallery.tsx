import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { DetailViewer } from "./artwork-gallery/DetailViewer";
import { InfiniteGrid, type ArtworkOrigin } from "./artwork-gallery/InfiniteGrid";

export function ArtworkGallery({ en, ja }: { en: string; ja: string }) {
  const [open, setOpen] = useState<ArtworkOrigin | null>(null);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const page = document.getElementById("page-content");
    if (!page) return;
    page.inert = true;
    return () => {
      page.inert = false;
    };
  }, [isOpen]);

  return (
    <main className="artwork-gallery-page">
      <h1 className="sr-only">{en} · {ja}</h1>
      <p id="artwork-gallery-instructions" className="sr-only">
        点击海报打开作品。按住并拖动或使用方向键浏览画廊。
      </p>
      <InfiniteGrid active={!isOpen} onOpen={setOpen} />
      {open &&
        createPortal(<DetailViewer origin={open} onClose={() => setOpen(null)} />, document.body)}
    </main>
  );
}
