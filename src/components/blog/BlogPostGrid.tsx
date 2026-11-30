// src/components/blog/BlogPostGrid.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Post {
  _id: string;
  title: string;
  slug: string | null;
  mainImage: string | null;
  categories: { title: string; slug: string }[];
  publishedAt: string | null;
  excerpt: string | null;
}

interface BlogPostGridProps {
  posts: Post[];
}

export default function BlogPostGrid({ posts }: BlogPostGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
      {posts.filter((post) => post.slug).map((post, index) => (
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
                className={`text-xs font-bold uppercase tracking-[0.3em] ${
                  index % 2 === 0 ? 'text-[var(--color-accent-gold-text)]' : 'text-[#1A4338]'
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
              {post.publishedAt && (
                <p className="text-xs text-[#8C8681] uppercase tracking-[0.15em]">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              )}
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
