# Blog Pages Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `/blog` listing and `/blog/[slug]` post pages from the current dark slate aesthetic to a warm, airy brand-aligned style with a featured hero post, animated card grid, related posts, and shop CTA.

**Architecture:** Direct rewrite of both page files. One new `BlogPostGrid` client component wraps Framer Motion staggered animations for the card grid. One new `BlogRelatedPosts` server component fetches and renders related posts from Sanity. All other existing components (`PortableTextContent`, `Breadcrumb`) are reused unchanged.

**Tech Stack:** Next.js 16 App Router, Sanity v5, Tailwind CSS v4, Framer Motion, TypeScript

**Spec:** `docs/superpowers/specs/2026-05-29-blog-redesign-design.md`

---

## File Map

| File | Action |
|---|---|
| `.gitignore` | Add `.superpowers/` entry |
| `src/components/blog/BlogPostGrid.tsx` | Create — client component, Framer Motion staggered grid |
| `src/components/blog/BlogRelatedPosts.tsx` | Create — server component, fetches + renders related posts |
| `src/app/(public)/blog/page.tsx` | Full rewrite — warm hero, sticky filter, featured post, grid |
| `src/app/(public)/blog/[slug]/page.tsx` | Full rewrite — warm header, read-time, related posts, shop CTA |

---

## Task 1: Add `.superpowers/` to `.gitignore`

**Files:**
- Modify: `.gitignore`

- [ ] **Step 1: Add the entry**

Open `.gitignore` and append after the `# typescript` block:

```
# brainstorm visual companion mockups
.superpowers/
```

- [ ] **Step 2: Commit**

```bash
git add .gitignore
git commit -m "chore: ignore .superpowers/ brainstorm dir"
```

---

## Task 2: Create `BlogPostGrid` client component

**Files:**
- Create: `src/components/blog/BlogPostGrid.tsx`

This is a `"use client"` component. It receives the post list as a prop and renders a 3-column responsive grid with Framer Motion staggered fade-in on each card.

- [ ] **Step 1: Create the file**

```tsx
// src/components/blog/BlogPostGrid.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Post {
  _id: string;
  title: string;
  slug: string;
  mainImage: string | null;
  categories: { title: string; slug: string }[];
  publishedAt: string;
  excerpt: string | null;
}

interface BlogPostGridProps {
  posts: Post[];
}

export default function BlogPostGrid({ posts }: BlogPostGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
      {posts.map((post, index) => (
        <motion.div
          key={post._id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
        >
          <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-5">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
              {post.mainImage && (
                <Image
                  src={post.mainImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              )}
            </div>
            <div className="flex flex-col gap-3">
              <p
                className={`text-[9px] font-bold uppercase tracking-[0.3em] ${
                  index % 2 === 0 ? 'text-[#D4AF37]' : 'text-[#1A4338]'
                }`}
              >
                ✦ {post.categories?.[0]?.title ?? 'Story'}
              </p>
              <h3 className="font-serif text-lg font-bold text-[#2D2B2A] leading-tight group-hover:text-[#1A4338] transition-colors">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="text-[#5C5856] text-xs leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              )}
              <p className="text-[9px] text-[#8C8681] uppercase tracking-[0.15em]">
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors from `BlogPostGrid.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/blog/BlogPostGrid.tsx
git commit -m "feat(blog): add BlogPostGrid client component with staggered animation"
```

---

## Task 3: Create `BlogRelatedPosts` server component

**Files:**
- Create: `src/components/blog/BlogRelatedPosts.tsx`

This is an `async` server component. It fetches up to 3 posts from Sanity that share a category with the current post, then renders a 3-column grid. Returns `null` silently if the fetch fails or no posts match.

- [ ] **Step 1: Create the file**

```tsx
// src/components/blog/BlogRelatedPosts.tsx
import { client } from '@/lib/sanity';
import Image from 'next/image';
import Link from 'next/link';

interface RelatedPost {
  _id: string;
  title: string;
  slug: string;
  mainImage: string | null;
  categories: { title: string; slug: string }[];
}

interface BlogRelatedPostsProps {
  currentPostId: string;
  categories: { title: string; slug: string }[];
}

const RELATED_POSTS_QUERY = `*[_type == "blogPost" && _id != $id && count(categories[@->slug.current in $cats]) > 0] | order(publishedAt desc) [0...3] {
  _id,
  title,
  "slug": slug.current,
  "mainImage": mainImage.asset->url,
  "categories": categories[]-> { title, "slug": slug.current }
}`;

export default async function BlogRelatedPosts({
  currentPostId,
  categories,
}: BlogRelatedPostsProps) {
  let posts: RelatedPost[] = [];
  try {
    posts = await client.fetch(RELATED_POSTS_QUERY, {
      id: currentPostId,
      cats: categories.map((c) => c.slug),
    });
  } catch {
    return null;
  }

  if (posts.length === 0) return null;

  return (
    <div className="mt-20 border-t border-[#E5DFD5] pt-16">
      <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#D4AF37] mb-8 flex items-center gap-4">
        ✦ More Stories You&apos;ll Love
        <span className="flex-1 h-px bg-[#E5DFD5]" aria-hidden="true" />
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-4"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
              {post.mainImage && (
                <Image
                  src={post.mainImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
            </div>
            <p className="text-[8px] font-bold uppercase tracking-[0.25em] text-[#1A4338]">
              {post.categories?.[0]?.title ?? 'Story'}
            </p>
            <h4 className="font-serif text-sm font-bold text-[#2D2B2A] leading-snug group-hover:text-[#1A4338] transition-colors">
              {post.title}
            </h4>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors from `BlogRelatedPosts.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/blog/BlogRelatedPosts.tsx
git commit -m "feat(blog): add BlogRelatedPosts server component"
```

---

## Task 4: Rewrite blog listing page

**Files:**
- Modify: `src/app/(public)/blog/page.tsx` (full rewrite)

Replaces the current dark-slate design with the warm & airy layout: linen hero, sticky category filter, featured post (posts[0]) in a two-column layout, remaining posts (posts[1+]) in the animated `BlogPostGrid`, and a blush empty state.

- [ ] **Step 1: Rewrite the file**

```tsx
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
  title: "The Celebration Journal | Wedding & Event Inspiration",
  description:
    "Inspiration, ideas, and gifting guides for weddings, baby showers, birthdays, and corporate events from the Celebration Finds design team.",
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
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">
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
            className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#2D2B2A] border-b-2 border-[#D4AF37] pb-1"
          >
            All Stories
          </Link>
          {categories.map((cat: any) => (
            <Link
              key={cat._id}
              href={`/blog/category/${cat.slug}`}
              className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8681] hover:text-[#2D2B2A] transition-colors pb-1"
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
              className="inline-block text-[9px] font-bold uppercase tracking-[0.3em] text-[#1A4338] border-b border-[#1A4338] pb-1"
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
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#D4AF37] mb-8 flex items-center gap-4">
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
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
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
                  <span className="inline-block text-[9px] font-bold uppercase tracking-[0.3em] text-[#1A4338] border-b border-[#1A4338] pb-0.5">
                    Read the Story →
                  </span>
                  <p className="text-[#8C8681] text-[9px] uppercase tracking-[0.15em]">
                    {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </Link>
              <div className="mt-16 border-b border-[#E5DFD5]" />
            </section>
          )}

          {/* ── Post Grid ── */}
          {gridPosts.length > 0 && (
            <section className="py-16 pb-24">
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#8C8681] mb-8">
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
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Run the dev server and check the page**

```bash
npm run dev
```

Open `http://localhost:3000/blog`. Verify:
- Warm cream background throughout (no dark slate)
- Linen hero with gold eyebrow and emerald italic
- Sticky category filter visible and scrollable
- If posts exist: featured post appears in two-column layout; grid cards fade in staggered
- If no posts: blush empty state with link to Studio

- [ ] **Step 4: Commit**

```bash
git add src/app/(public)/blog/page.tsx
git commit -m "feat(blog): redesign listing page — warm & airy, featured hero, animated grid"
```

---

## Task 5: Rewrite blog post detail page

**Files:**
- Modify: `src/app/(public)/blog/[slug]/page.tsx` (full rewrite)

Replaces the current dark-slate post design with the warm header, read-time calculation, the unchanged `PortableTextContent` body, `BlogRelatedPosts`, emerald shop CTA, and back-to-blog link.

- [ ] **Step 1: Rewrite the file**

```tsx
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

interface PageProps {
  params: Promise<{ slug: string }>;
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
  if (!post) return { title: "Blog Post | Celebration Finds" };
  return {
    title: `${post.metaTitle || post.title} | Celebration Finds`,
    description:
      post.metaDescription ||
      post.excerpt ||
      "Read our latest blog post from Celebration Finds.",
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
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">
            ✦ {post.categories?.[0]?.title ?? "Story"}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#2D2B2A] tracking-tight leading-tight max-w-3xl mx-auto">
            {post.title}
          </h1>
          <p className="text-[#8C8681] text-[10px] uppercase tracking-[0.2em]">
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
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">
              ✦ Ready to Create Yours?
            </p>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
              Make Every Guest Feel{" "}
              <em className="italic text-[#D4AF37]">Truly Celebrated.</em>
            </h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto">
              Browse our full collection of handmade custom favors — soy candles, chocolate cards,
              ribbon boxes, and more. Each piece made by hand in our Toronto studio.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-4 bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-[0.3em] px-10 py-4 hover:bg-white hover:text-[#1A4338] transition-colors"
            >
              Shop the Collection
            </Link>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#5C5856] border-b border-[#E5DFD5] pb-0.5 hover:text-[#2D2B2A] transition-colors"
          >
            ← Back to The Celebration Journal
          </Link>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Run a production build**

```bash
npm run build
```

Expected: build completes with no errors. Vercel imports every route at build time — this confirms the pages are safe to deploy.

- [ ] **Step 4: Check the post page in the browser**

Start the dev server if not already running: `npm run dev`

Navigate to any blog post at `http://localhost:3000/blog/[slug]`. Verify:
- Warm linen header, no dark slate
- Breadcrumb shows: Home › Blog › [Category] › [Post Title]
- Gold eyebrow category label
- Large serif headline, centered
- Read-time appears in the meta line (e.g. "May 15, 2025 · 3 min read · Wedding")
- Hero image appears with gradient fade at bottom
- Article body renders via PortableTextContent
- Related posts section appears if other posts share a category
- Emerald shop CTA appears with gold decorative circles
- "← Back to The Celebration Journal" link appears at the bottom

- [ ] **Step 5: Commit**

```bash
git add src/app/(public)/blog/[slug]/page.tsx
git commit -m "feat(blog): redesign post page — warm header, read-time, related posts, shop CTA"
```

---

## Done

After Task 5 completes:

1. Run `npm run build` one final time to confirm a clean production build.
2. Push to `main` — Vercel will auto-deploy.
3. Check `https://celebrationfinds.com/blog` and one post live.
