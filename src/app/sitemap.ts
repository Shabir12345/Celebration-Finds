import { MetadataRoute } from 'next';
import { client } from '@/lib/sanity';
import { SITE_URL as siteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl,                          lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${siteUrl}/perfume-favors`,      lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${siteUrl}/order`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.95 },
    { url: `${siteUrl}/shop`,                lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
    { url: `${siteUrl}/shop/weddings`,       lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${siteUrl}/shop/baby-showers`,   lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${siteUrl}/shop/birthdays`,      lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${siteUrl}/shop/corporate`,      lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${siteUrl}/about`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/portfolio`,           lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/blog`,                lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${siteUrl}/builder`,             lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/terms`,               lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${siteUrl}/privacy`,             lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${siteUrl}/wholesale`,           lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ];

  try {
    const [products, blogPosts] = await Promise.all([
      client.fetch<{ slug: string; _updatedAt: string }[]>(
        `*[_type == "product" && isActive != false && defined(slug.current)] { "slug": slug.current, _updatedAt }`
      ),
      client.fetch<{ slug: string; _updatedAt: string }[]>(
        `*[_type == "blogPost" && defined(slug.current)] { "slug": slug.current, _updatedAt } | order(publishedAt desc)`
      ),
    ]);

    const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
      url: `${siteUrl}/shop/${p.slug}`,
      lastModified: new Date(p._updatedAt),
      changeFrequency: 'weekly',
      priority: 0.9,
    }));

    const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: new Date(p._updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

    return [...staticRoutes, ...productRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
