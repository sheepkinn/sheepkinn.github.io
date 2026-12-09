import { getImage } from 'astro:assets';
import type { APIRoute } from 'astro';
import { dateLabel, editorialOrder, postUrl, publishedPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await publishedPosts();
  const ordered = [...posts].sort(editorialOrder);
  const entries = await Promise.all(posts.map(async (post) => {
    const { data } = post;
    const cover = data.heroImage
      ? await getImage({ src: data.heroImage, width: Math.min(data.heroImage.width, 1600), format: 'webp' })
      : undefined;
    return {
      slug: post.id,
      href: postUrl(post),
      title: data.title,
      summary: data.description,
      date: dateLabel(data.pubDate).replaceAll('.', '-'),
      tags: data.tags,
      featured: data.homeFeatured,
      editorialOrder: ordered.indexOf(post),
      ...(cover && { image: cover.src, imageAlt: data.coverAlt ?? data.title }),
    };
  }));
  return Response.json(entries);
};
