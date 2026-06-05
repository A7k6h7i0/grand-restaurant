"use client";

import Link from "next/link";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogPosts } from "@/lib/data";

export function BlogPreview() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle subtitle="Latest" title="Blog" />
        <div className="grid gap-8 md:grid-cols-2">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.id} {...post} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-block border-b border-gold pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-dark"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
