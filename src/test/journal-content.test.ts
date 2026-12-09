import { describe, expect, it } from "vitest";
import {
  journalEntries,
  latestEntries,
  artworkEntries,
  storyEntries,
  sketchEntries,
  shelfEntries,
  videoEntries,
  entryHref,
} from "@/data/content";
import astroPosts from "../../.astro-bridge/posts.json";

describe("Shared journal content", () => {
  it("gives every detail page a unique slug and an unambiguous publication date", () => {
    expect(new Set(journalEntries.map((entry) => entry.slug)).size).toBe(journalEntries.length);
    for (const entry of journalEntries) {
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(entry.date))).toBe(false);
      if (entry.href) expect(entry.href).toBe(`/posts/${entry.slug}/`);
      else {
        const hasText = Boolean(entry.markdown?.length || entry.body.length);
        const hasArtwork = entry.category === "artwork" && Boolean(entry.image || entry.images?.length);
        expect(hasText || hasArtwork).toBe(true);
      }
    }
  });

  it("reuses the original records and mixes latest content by date", () => {
    const selected = [
      ...artworkEntries,
      ...storyEntries,
      ...sketchEntries,
      ...shelfEntries,
      ...videoEntries,
    ];
    expect(selected.every((entry) => entry.placeholder || journalEntries.includes(entry))).toBe(
      true,
    );
    expect(latestEntries.every((entry) => !entry.placeholder && !entry.demo)).toBe(true);
    for (let index = 1; index < latestEntries.length; index++) {
      expect(latestEntries[index - 1]!.date >= latestEntries[index]!.date).toBe(true);
    }
  });

  it("publishes the Astro catalog through its original routes without copying article bodies", () => {
    expect(latestEntries.filter((entry) => entry.category === "article").map(entryHref)).toEqual(
      astroPosts.map((post) => post.href),
    );
    for (const entry of storyEntries) {
      expect(entryHref(entry)).toMatch(/^\/posts\/.+\/$/);
      expect(entry.markdown).toBeUndefined();
    }
    expect(sketchEntries).toHaveLength(0);
    expect(videoEntries).toEqual([]);
  });
});
