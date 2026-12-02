// src/app/(public)/blog/[slug]/page.tsx
import { client } from "@/lib/sanity";
import { BLOG_POST_BY_SLUG_QUERY } from "@/lib/queries";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortableTextContent from "@/components/ui/PortableTextContent";
import BlogRelatedPosts from "@/components/blog/BlogRelatedPosts";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Pre-render every post at build time (SSG); posts published later render on first visit.
export async function generateStaticParams() {
  try {
    const slugs: string[] = await client.fetch(`*[_type == "blogPost" && defined(slug.current)].slug.current`);
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

function estimateReadTime(body: any[]): number {
  if (!body) return 1;
  const text = body
    .filter((block) => block._type === "block")
    .flatMap((block: any) => block.children ?? [])
    .filter((child: any) => child._type === "span")
    .map((span: any) => span.text ?? "")
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let post = null;
  try {
    post = await client.fetch(BLOG_POST_BY_SLUG_QUERY, { slug });
  } catch {}
  if (!post) return { title: "Post not found", robots: { index: false } };
  return {
    // The root layout template appends "| Celebration Finds".
    title: post.metaTitle ? { absolute: post.metaTitle.includes("Celebration Finds") ? post.metaTitle : `${post.metaTitle} | Celebration Finds` } : post.title,
    description:
      post.metaDescription ||
      post.excerpt ||
      "Read our latest blog post from Celebration Finds.",
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let post: any = null;
  try {
    post = await client.fetch(BLOG_POST_BY_SLUG_QUERY, { slug });
  } catch {}

  if (!post) return notFound();

  const readTime = estimateReadTime(post.body);

  const blogPostLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: post.mainImage || "",
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: "Celebration Finds" },
    description: post.excerpt || post.metaDescription,
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostLd) }}
      />

      {/* ── Post Header ── */}
      <section className="pt-40 pb-0 bg-[#F5F2EB]">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
          <Breadcrumb
            items={[
              { label: "Blog", href: "/blog" },
              ...(post.categories?.[0]
                ? [
                    {
                      label: post.categories[0].title,
                      href: `/blog/category/${post.categories[0].slug}`,
                    },
                  ]
                : []),
              { label: post.title },
            ]}
          />
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold-text)]">
            ✦ {post.categories?.[0]?.title ?? "Story"}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#2D2B2A] tracking-tight leading-tight max-w-3xl mx-auto">
            {post.title}
          </h1>
          <p className="text-[#8C8681] text-xs uppercase tracking-[0.2em]">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {" · "}
            {readTime} min read
            {post.categories?.[0] && (
              <>{" · "}{post.categories[0].title}</>
            )}
          </p>
          {/* Hero Image */}
          <div className="max-w-3xl mx-auto pt-6">
            <div className="relative w-full aspect-[21/9] overflow-hidden rounded-t-sm bg-[#EBE6DF]">
              {post.mainImage && (
                <Image
                  src={post.mainImage}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 900px"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#F5F2EB] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Article Body ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <PortableTextContent value={post.body} />
        </div>
      </section>

      {/* ── Related Posts + Shop CTA + Back ── */}
      <div className="container mx-auto px-4 md:px-6 pb-24">
        <BlogRelatedPosts
          currentPostId={post._id}
          categories={post.categories ?? []}
        />

        {/* Shop CTA */}
        <div className="mt-20 bg-[#1A4338] px-8 md:px-16 py-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#D4AF37]/10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3 pointer-events-none" />
          <div className="relative z-10 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold-text)]">
              ✦ Ready to Create Yours?
            </p>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
              Make Every Guest Feel{" "}
              <em className="italic text-[var(--color-accent-gold-text)]">Truly Celebrated.</em>
            </h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto">
              Browse our full collection of handmade custom favors — soy candles, chocolate cards,
              ribbon boxes, and more. Each piece made by hand in our Toronto studio.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-4 bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-[0.3em] px-10 py-4 hover:bg-white hover:text-[#1A4338] transition-colors"
            >
              Shop the Collection
            </Link>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="text-xs font-bold uppercase tracking-[0.3em] text-[#5C5856] border-b border-[#E5DFD5] pb-0.5 hover:text-[#2D2B2A] transition-colors"
          >
            ← Back to The Celebration Journal
          </Link>
        </div>
      </div>
    </div>
  );
}
