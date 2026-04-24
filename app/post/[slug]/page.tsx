import { client } from "@/sanity/lib/client";
import { postBySlugQuery } from "@/sanity/lib/queries";
import { Post } from "@/lib/types";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import { format } from "date-fns";
import PortableTextContent from "@/components/PortableTextContent";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getPost(slug: string) {
  return await client.fetch(postBySlugQuery, { slug });
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post: Post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen pb-32">
      {/* Dynamic Header / Hero */}
      <div className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
        {/* Tech Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-neon-purple/10 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-12 group glass rounded-xl px-6 h-12 border-white/10 hover:border-primary/30">
              <ArrowLeft className="mr-3 h-4 w-4 transition-transform group-hover:-translate-x-2 text-primary" />
              <span className="text-xs font-black uppercase tracking-widest">Return to Base</span>
            </Button>
          </Link>

          <div className="max-w-5xl">
            <div className="flex flex-wrap gap-3 mb-8">
              {post.categories?.map((cat) => (
                <span key={cat.title} className="px-4 py-1.5 rounded-lg glass border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                  {cat.title}
                </span >
              ))}
              <span className="px-4 py-1.5 rounded-lg glass border-white/10 text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                <Clock className="h-3 w-3" /> 8 MIN READ
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9] uppercase">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-4 p-2 pr-6 rounded-2xl glass border-white/5">
                {post.author?.image ? (
                  <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={urlFor(post.author.image).url()}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-primary uppercase tracking-widest mb-0.5">Operator</span>
                  <span className="text-sm font-black uppercase tracking-tight">
                    {post.author?.name || "Syed Mujtaba Abbas"}
                  </span>
                </div>
              </div>

              <div className="h-10 w-px bg-white/10 hidden md:block" />

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl glass border-white/10 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-0.5">Timestamp</span>
                  <span className="text-sm font-black uppercase">
                    {format(new Date(post.publishedAt), "dd.MM.yyyy")}
                  </span>
                </div>
              </div>
              
              <div className="ml-auto flex gap-4">
                <Button size="icon" variant="ghost" className="h-12 w-12 glass border-white/10 rounded-xl hover:text-primary transition-colors">
                  <Bookmark className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-12 w-12 glass border-white/10 rounded-xl hover:text-primary transition-colors">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Image with Glitch Effect */}
      {post.mainImage && (
        <div className="container mx-auto px-4 mb-24">
          <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden group shadow-2xl">
            <Image
              src={urlFor(post.mainImage).url()}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-12 left-12 flex items-center gap-4">
              <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.5em] text-white mix-blend-overlay">Stream_Active</span>
            </div>
          </div>
        </div>
      )}

      {/* Content Layout */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Side Info */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-32 h-fit space-y-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Index</h4>
              <nav className="flex flex-col gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-3">
                  <span className="text-primary/30">01</span> Introduction
                </a>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-3">
                  <span className="text-primary/30">02</span> Core Concepts
                </a>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-3">
                  <span className="text-primary/30">03</span> Implementation
                </a>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-3">
                  <span className="text-primary/30">04</span> Summary
                </a>
              </nav>
            </div>
            
            <div className="p-8 rounded-3xl glass border-primary/20 bg-primary/5">
              <h4 className="text-xs font-black uppercase tracking-widest mb-4">Support Dev</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                If you find this content valuable, consider supporting the continued development of this OS.
              </p>
              <Button className="w-full bg-primary text-white font-black uppercase tracking-widest text-[10px] h-12 rounded-xl">
                Donate_Gas
              </Button>
            </div>
          </aside>

          {/* Body Content */}
          <div className="lg:col-span-9 max-w-4xl">
            <div className="prose prose-invert prose-lg max-w-none prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tighter prose-p:text-muted-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-a:text-primary prose-code:text-primary prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl">
              <PortableTextContent value={post.body} />
            </div>
            
            {/* Author Footer */}
            <div className="mt-32 p-12 rounded-[3rem] glass border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -mr-32 -mt-32" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                {post.author?.image && (
                  <div className="relative h-32 w-32 rounded-[2rem] overflow-hidden shrink-0 border border-white/10 group-hover:rotate-6 transition-transform duration-500">
                    <Image
                      src={urlFor(post.author.image).url()}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="text-center md:text-left">
                  <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-2 block">Chief Architect</span>
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">
                    {post.author?.name || "Syed Mujtaba Abbas"}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl">
                    {post.author?.bio?.[0]?.children?.[0]?.text || "Pushing the boundaries of digital design and software engineering through modern technical architectures."}
                  </p>
                  <div className="flex justify-center md:justify-start gap-6">
                    {["Github", "LinkedIn", "X", "Portfolio"].map(social => (
                      <Link key={social} href="#" className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-foreground transition-colors">
                        {social}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
