/**
 * Canonical origin for the site. Everything that emits an absolute URL —
 * metadataBase, canonical tags, Open Graph, sitemap, robots, JSON-LD — must
 * read from here so Google sees ONE host.
 *
 * The live site is served on the `www` host (Vercel primary domain); the apex
 * redirects to it. If the sitemap/canonicals point at the apex, Google fetches
 * a redirect for every URL and leaves the pages unindexed — which is exactly
 * what happened. Default to the resolving host and let Vercel override.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.celebrationfinds.com'
).replace(/\/$/, '');

/** Absolute URL for a site-relative path (e.g. absoluteUrl('/shop')). */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
