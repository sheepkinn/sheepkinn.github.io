import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from '../utils/paths';
import config from '../../astro-theme-config';

export type Post = CollectionEntry<'posts'>;
export const postUrl = (post: Post) => withBase(`/posts/${post.id}/`);
export const archiveUrl = (kind: 'categories' | 'tags' | 'series', value: string) =>
  withBase(`/${kind}/${encodeURIComponent(value)}/`);
export const dateLabel = (date: Date) => {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: config.site.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  return ['year', 'month', 'day']
    .map((type) => parts.find((part) => part.type === type)?.value)
    .join('.');
};
export const newestFirst = (a: Post, b: Post) =>
  b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id);
export async function publishedPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft)).sort(newestFirst);
}
export function editorialOrder(a: Post, b: Post) {
  return (
    Number(b.data.homeFeatured) - Number(a.data.homeFeatured) ||
    b.data.editorialWeight - a.data.editorialWeight ||
    (a.data.homeHeroOrder ?? a.data.homeOrder ?? Infinity) -
      (b.data.homeHeroOrder ?? b.data.homeOrder ?? Infinity) ||
    newestFirst(a, b)
  );
}
export function selectEdition(posts: Post[]) {
  const ordered = [...posts].sort(editorialOrder);
  return { lead: ordered[0], secondary: ordered.slice(1, 3), remaining: ordered.slice(3) };
}
export function taxonomyValues(posts: Post[], kind: 'categories' | 'tags' | 'series') {
  return [
    ...new Set(
      posts.flatMap((p) =>
        kind === 'tags'
          ? p.data.tags
          : [kind === 'series' ? p.data.series : p.data.category].filter((v): v is string => !!v)
      )
    ),
  ].sort((a, b) => a.localeCompare(b, 'zh-CN'));
}
export function belongsTo(post: Post, kind: 'categories' | 'tags' | 'series', value: string) {
  return kind === 'tags'
    ? post.data.tags.includes(value)
    : (kind === 'series' ? post.data.series : post.data.category) === value;
}
