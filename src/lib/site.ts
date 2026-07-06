/**
 * Canonical origin for the site. Everything that emits an absolute URL —
 * metadataBase, canonical tags, Open Graph, sitemap, robots, JSON-LD — must
 * read from here so Google sees ONE host.
 *
 * The live site is served on the `www` host (Vercel primary domain); the bare
 * apex 307-redirects to it. If the sitemap/canonicals point at the apex, Google
 * fetches a redirect for every URL and leaves the pages unindexed — which is
 * exactly what happened, because `NEXT_PUBLIC_SITE_URL` in Vercel is set to the
 * apex. So we don't just trust the env var: we normalize the bare apex up to the
 * `www` host that actually serves 200. That keeps the canonical correct no matter
 * how the env var is set, while still allowing a genuinely different host (e.g. a
 * preview or a future domain) to be configured.
 */
function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.celebrationfinds.com').replace(/\/$/, '');
  try {
    const url = new URL(raw);
    if (url.hostname === 'celebrationfinds.com') {
      url.hostname = 'www.celebrationfinds.com';
    }
    return url.origin;
  } catch {
    return 'https://www.celebrationfinds.com';
  }
}

export const SITE_URL = resolveSiteUrl();

/** Absolute URL for a site-relative path (e.g. absoluteUrl('/shop')). */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
