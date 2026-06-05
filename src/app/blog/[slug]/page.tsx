import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Grand Restaurant Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <div className="relative h-[50vh] min-h-[400px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <div className="mb-4 flex h-16 w-16 flex-col items-center justify-center bg-gold">
            <span className="text-xl font-bold">{post.day}</span>
            <span className="text-[10px] uppercase">{post.month}</span>
          </div>
          <h1 className="max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            {post.title}
          </h1>
        </div>
      </div>

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <AnimateOnScroll>
            <p className="text-lg leading-relaxed text-charcoal/80">
              {post.excerpt}
            </p>
            <p className="mt-6 leading-relaxed text-charcoal/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
              fringilla purus at leo dignissim congue. Mauris elementum accumsan
              leo vel tempor. Sit amet cursus nisl aliquam. Aliquam et elit eu
              nunc rhoncus viverra quis at felis. Sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
              pariatur.
            </p>
            <Link
              href="/blog"
              className="mt-10 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold hover:underline"
            >
              ← Back to Blog
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </article>
  );
}
