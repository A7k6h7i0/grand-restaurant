import { PageHero } from "@/components/ui/PageHero";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogPosts } from "@/lib/data";
import { images } from "@/lib/images";

export const metadata = {
  title: "Blog | Grand Restaurant",
  description: "Latest news, recipes, and stories from Grand Restaurant.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero image={images.blogHero} title="Blog" subtitle="Latest" />
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2">
            {blogPosts.map((post, i) => (
              <BlogCard key={post.id} {...post} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
