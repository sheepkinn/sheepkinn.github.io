import type { APIRoute } from 'astro';
import { legacyRedirect } from '../../lib/legacy-redirect';
const destinations: Record<string, string> = {
  blog: '/posts/',
  projects: '/projects/',
  about: '/about/',
  contact: '/about/',
};
export function getStaticPaths() {
  return Object.keys(destinations).map((legacy) => ({ params: { legacy } }));
}
export const GET: APIRoute = ({ params, site }) =>
  legacyRedirect(destinations[params.legacy!], site);
