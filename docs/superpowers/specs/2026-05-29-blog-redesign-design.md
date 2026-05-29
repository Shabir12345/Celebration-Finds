# Blog Pages Redesign — Design Spec

**Date:** 2026-05-29  
**Status:** Approved  
**Scope:** `/blog` listing page + `/blog/[slug]` individual post page

---

## Overview

Redesign both public blog pages from the current dark/slate aesthetic to a **warm and airy** style that matches the site's core brand palette. Both pages are rewritten directly (no intermediate abstraction layer), with a small `BlogRelatedPosts` server component extracted for reuse.

---

## Style Direction

| Token | Value |
|---|---|
| Background primary | `#FDFBF7` (warm cream) |
| Background secondary | `#F5F2EB` (soft linen) |
| Background tertiary | `#EBE6DF` |
| Brand blush | `#F2D8D5` |
| Gold accent | `#D4AF37` |
| Emerald accent | `#1A4338` |
| Text primary | `#2D2B2A` |
| Text secondary | `#5C5856` |
| Border | `#E5DFD5` |
| Serif font | Playfair Display (`var(--font-serif)`) |
| Sans font | Inter (`var(--font-sans)`) |

No dark slate backgrounds on these pages. All decorative shapes use blush/gold/emerald tones.

---

## Page 1: Blog Listing `/blog/page.tsx`

### Hero Section

- Background: `#F5F2EB`
- Gold eyebrow label: `✦ The Celebration Journal`
- Large Playfair serif headline: *"Stories of Joy & Celebration."* — key word in emerald italic
- Subtitle paragraph in `#5C5856`
- No decorative dark shapes — replace current skewed slate div with a subtle blush circle or remove entirely

### Category Filter (sticky)

- Background: `#FDFBF7`, bottom border `#E5DFD5`
- Sticks below the site nav at `top-[80px]`
- Active category: gold underline (`border-b-2 border-[#D4AF37]`), text `#2D2B2A`
- Inactive: `#8C8681`, hover → `#2D2B2A`
- Rendered as plain `<Link>` tags (server-side routing, no client state needed)

### Featured Post

- Label: `✦ Featured Story` in gold with a hairline extending right
- Two-column layout: image left (aspect 4/3), content right
- Image: full-bleed within its column, floating category tag (white pill, emerald text, top-left)
- Subtle blush/gold gradient overlay on image bottom
- Content: gold category label → Playfair h2 → excerpt (2–3 lines) → emerald "Read the Story →" link with underline → date + read-time meta in `#8C8681`
- Divider (`border-b border-[#E5DFD5]`) separates featured from grid
- **Which post is featured:** the most recently published post (`posts[0]`)

### Post Grid

- Label: `More Stories` in small uppercase `#8C8681`
- 3 columns (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), gap 36px
- Each card: image (aspect 16/10) → gold or emerald category label → Playfair title → 2-line excerpt → date
- Category label color alternates: gold for even index, emerald for odd (gives visual rhythm)
- Image hover: subtle scale-up (`group-hover:scale-105 duration-700`)
- Title hover: `#1A4338` emerald

### Empty State

If `posts.length === 0`, render a centered warm-palette card:
- Blush background, Playfair italic message, link to `/admin/studio`

---

## Page 2: Individual Post `/blog/[slug]/page.tsx`

### Post Header

- Background: `#F5F2EB`
- Breadcrumb: `Blog › [Category]` in small uppercase, gold chevron
- Gold eyebrow category label
- Large centered Playfair headline (max-width 640px)
- Meta line: `[Date] | [read-time] min read | [Category]` in `#8C8681`
- Hero image: full-width within a max-width 680px container, aspect 21/9, rounded top corners, fades into the content section below via a gradient overlay

**Read-time calculation:** `Math.ceil(wordCount / 200)` minutes, computed from the post body at render time.

### Article Body

- Max-width 640px, centered, padding 48px top
- **Lead paragraph:** first paragraph rendered in Playfair italic at 16px
- **Body paragraphs:** Inter 13px, `#5C5856`, line-height 1.9
- **H2 headings:** Playfair 22px bold, `#2D2B2A`
- **Pull quotes:** gold left border (3px `#D4AF37`), linen background (`#F5F2EB`), Playfair italic 16px
- **Inline images:** full-width within the column, aspect 16/9, blush gradient background as placeholder, 32px margin top/bottom
- Rendered via the existing `<PortableTextContent>` component — no change to that component

### Related Posts (extracted component)

**File:** `src/components/blog/BlogRelatedPosts.tsx` (new server component)

- Props: `currentPostId: string`, `categories: string[]` (slugs)
- Fetches up to 3 posts from Sanity matching any of the current post's categories, excluding the current post
- GROQ: `*[_type == "blogPost" && _id != $id && count(categories[@->slug.current in $cats]) > 0] | order(publishedAt desc) [0...3]`
- Section label: `✦ More Stories You'll Love` in gold with hairline
- 3-column grid, same card style as the listing grid (image + emerald category label + Playfair title)
- If no related posts found, section is omitted entirely (no empty state)

### Shop CTA

- Deep emerald block (`#1A4338`), full width within the content area
- Decorative gold circle top-right, white circle bottom-left (pure CSS, `border-radius: 50%`, opacity low)
- Gold eyebrow: `✦ Ready to Create Yours?`
- Playfair headline: *"Make Every Guest Feel Truly Celebrated."* — italic gold on key phrase
- Short body copy in `rgba(255,255,255,0.7)`
- Gold `bg-[#D4AF37]` button: `Shop the Collection` → `/shop`

### Back to Blog

- Centered small uppercase link `← Back to The Celebration Journal` → `/blog`
- Color `#5C5856`, bottom border `#E5DFD5`

---

## Architecture

### Files changed

| File | Action |
|---|---|
| `src/app/(public)/blog/page.tsx` | Full rewrite |
| `src/app/(public)/blog/[slug]/page.tsx` | Full rewrite |
| `src/components/blog/BlogRelatedPosts.tsx` | New server component |

### Files unchanged

| File | Why |
|---|---|
| `src/components/ui/PortableTextContent.tsx` | Already works — not touched |
| `src/components/ui/Breadcrumb.tsx` | Reused as-is |
| `src/lib/queries.ts` | Existing queries reused; one new GROQ query added inline in `BlogRelatedPosts` |
| `src/lib/sanity.ts` | No changes |

### Data flow

```
/blog
  └── page.tsx (server)
        ├── client.fetch(BLOG_POSTS_QUERY)       → posts[]
        ├── client.fetch(BLOG_CATEGORIES_QUERY)  → categories[]
        └── renders hero + filter + featured post + grid

/blog/[slug]
  └── page.tsx (server)
        ├── client.fetch(BLOG_POST_BY_SLUG_QUERY, { slug })  → post
        └── <BlogRelatedPosts postId={post._id} categories={post.categories} />
              └── client.fetch(relatedQuery, { id, cats })  → relatedPosts[]
```

No client components needed. Category filter uses `<Link>` for server-side routing.

---

## Animations

Framer Motion is available but kept minimal:

- Post cards on listing page: `opacity 0 → 1` fade-in on mount (staggered, `delay: index * 0.08s`)
- Featured post image: subtle `scale(1.03)` on hover via Tailwind (`group-hover:scale-105`)
- No page transitions (already handled by `PageTransition` layout component)

---

## SEO & Structured Data

- Existing `BlogPosting` JSON-LD on `[slug]/page.tsx` is preserved unchanged
- `generateMetadata` on both pages preserved unchanged
- `revalidate = 3600` added to `blog/page.tsx` (currently missing)

---

## Error Handling

- Both pages wrap Sanity fetches in `try/catch` (existing pattern, preserved)
- If post not found: `notFound()` (existing, preserved)
- If categories fetch fails on listing page: filter bar renders with only "All Stories"
- If related posts fetch fails: `BlogRelatedPosts` catches silently, returns `null`
