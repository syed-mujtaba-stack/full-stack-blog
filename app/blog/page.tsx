import { client } from "@/sanity/lib/client";
import { postsQuery, categoriesQuery } from "@/sanity/lib/queries";
import { Post, Category } from "@/lib/types";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";

async function getData() {
  const [posts, categories] = await Promise.all([
    client.fetch(postsQuery),
    client.fetch(categoriesQuery),
  ]);
  return { posts, categories };
}

export default async function BlogPage() {
  const { posts, categories } = await getData();

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-4">The Archive</h1>
          <p className="text-zinc-500">
            A complete collection of my writings, thoughts, and technical deep dives.
          </p>
        </div>

        {/* Category Filter (Static for now, could be dynamic) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <Button variant="secondary" className="rounded-full px-6">All Posts</Button>
          {categories.map((category: Category) => (
            <Button key={category.title} variant="outline" className="rounded-full px-6">
              {category.title}
            </Button>
          ))}
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: Post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-500">No posts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
