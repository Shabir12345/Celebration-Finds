// src/app/(public)/blog/page.tsx
import { client } from "@/lib/sanity";
import { BLOG_POSTS_QUERY, BLOG_CATEGORIES_QUERY } from "@/lib/queries";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostGrid from "@/components/blog/BlogPostGrid";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Wedding & Party Favor Ideas Blog",
  description:
    "Inspiration, ideas, and gifting guides for weddings, baby showers, birthdays, and corporate events from the Celebration Finds design team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  let posts: any[] = [];
  let categories: any[] = [];

  try {
    [posts, categories] = await Promise.all([
      client.fetch(BLOG_POSTS_QUERY),
      client.fetch(BLOG_CATEGORIES_QUERY),
    ]);
  } catch {
    // falls through — empty arrays render gracefully
  }

  const featuredPost = posts[0] ?? null;
  const gridPosts = posts.slice(1);

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* ── Hero ── */}
      <section className="pt-40 pb-16 bg-[#F5F2EB] border-b border-[#E5DFD5]">
        <div className="container mx-auto px-4 md:px-6 space-y-8">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <div className="space-y-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold-text)]">
              ✦ The Celebration Journal
            </p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#2D2B2A] tracking-tight leading-none">
              Stories of{" "}
              <em className="italic text-[#1A4338]">Joy</em>
              {" "}&amp; Celebration.
            </h1>
            <p className="text-[#5C5856] text-sm md:text-base leading-relaxed max-w-xl">
              Inspiration, ideas, and gifting guides for your most memorable moments.
            </p>
          </div>
        </div>
      </section>

      {/* ── Category Filter (sticky) ── */}
      <section className="sticky top-[80px] z-30 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E5DFD5] py-5 overflow-x-auto">
        <div className="container mx-auto px-4 md:px-6 flex items-center gap-8 whitespace-nowrap">
          <Link
            href="/blog"
            className="text-xs font-bold uppercase tracking-[0.3em] text-[#2D2B2A] border-b-2 border-[#D4AF37] pb-1"
          >
            All Stories
          </Link>
          {categories.map((cat: any) => (
            <Link
              key={cat._id}
              href={`/blog/category/${cat.slug}`}
              className="text-xs font-bold uppercase tracking-[0.3em] text-[#8C8681] hover:text-[#2D2B2A] transition-colors pb-1"
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </section>

      {posts.length === 0 ? (
        /* ── Empty State ── */
        <div className="container mx-auto px-4 md:px-6 py-40 flex justify-center">
          <div className="bg-[#F2D8D5] px-12 py-16 text-center max-w-md space-y-5">
            <p className="font-serif text-3xl font-bold italic text-[#2D2B2A]">
              Stories coming soon.
            </p>
            <p className="text-[#5C5856] text-sm leading-relaxed">
              Head over to the Studio to start crafting beautiful content for your celebrations.
            </p>
            <Link
              href="/admin/studio"
              className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#1A4338] border-b border-[#1A4338] pb-1"
            >
              Open Studio →
            </Link>
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-4 md:px-6">
          {/* ── Featured Post ── */}
          {featuredPost && (
            <section className="py-16">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold-text)] mb-8 flex items-center gap-4">
                ✦ Featured Story
                <span className="flex-1 h-px bg-[#E5DFD5]" aria-hidden="true" />
              </p>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-center"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2D8D5]">
                  {featuredPost.mainImage && (
                    <Image
                      src={featuredPost.mainImage}
                      alt={featuredPost.title}
                      fill
                      priority
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 55vw"
                    />
                  )}
                  {featuredPost.categories?.[0] && (
                    <span className="absolute top-4 left-4 bg-white text-[#1A4338] text-[8px] font-bold uppercase tracking-[0.25em] px-3 py-1.5">
                      {featuredPost.categories[0].title}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#F2D8D5]/40 to-transparent pointer-events-none" />
                </div>
                {/* Content */}
                <div className="space-y-5">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent-gold-text)]">
                    ✦ {featuredPost.categories?.[0]?.title ?? "Story"}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#2D2B2A] leading-tight tracking-tight group-hover:text-[#1A4338] transition-colors">
                    {featuredPost.title}
                  </h2>
                  {featuredPost.excerpt && (
                    <p className="text-[#5C5856] text-sm leading-relaxed line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  )}
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#1A4338] border-b border-[#1A4338] pb-0.5">
                    Read the Story →
                  </span>
                  {featuredPost.publishedAt && (
                    <p className="text-[#8C8681] text-xs uppercase tracking-[0.15em]">
                      {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  )}
                </div>
              </Link>
              <div className="mt-16 border-b border-[#E5DFD5]" />
            </section>
          )}

          {/* ── Post Grid ── */}
          {gridPosts.length > 0 && (
            <section className="py-16 pb-24">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#8C8681] mb-8">
                More Stories
              </p>
              <BlogPostGrid posts={gridPosts} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
