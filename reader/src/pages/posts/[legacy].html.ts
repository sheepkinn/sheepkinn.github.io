import type { APIRoute } from 'astro';
import { legacyRedirect } from '../../lib/legacy-redirect';
import { publishedPosts } from '../../lib/posts';
export async function getStaticPaths() {
  const published = new Set((await publishedPosts()).map(post => post.id));
  return ['post-1', 'post-2', 'post-3', 'post-4'].filter(id => published.has(id)).map((legacy) => ({ params: { legacy } }));
}
export const GET: APIRoute = ({ params, site }) => legacyRedirect(`/posts/${params.legacy}/`, site);
