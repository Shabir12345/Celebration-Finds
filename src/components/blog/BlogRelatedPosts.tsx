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
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-accent-gold-text)] mb-8 flex items-center gap-4">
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
