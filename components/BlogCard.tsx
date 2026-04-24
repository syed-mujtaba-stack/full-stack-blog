"use client";

import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { urlFor } from "@/sanity/lib/image";
import { Post } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Terminal, Cpu, Clock } from "lucide-react";
import React from "react";

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/post/${post.slug.current}`} className="block perspective-1000">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="h-full group"
      >
        <Card className="h-full overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl rounded-3xl transition-all duration-700 group-hover:border-primary/50 shadow-2xl relative">
          {/* Technical Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/20 rounded-tl-3xl z-20 group-hover:border-primary transition-colors" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/20 rounded-br-3xl z-20 group-hover:border-primary transition-colors" />

          <div className="relative aspect-[16/10] overflow-hidden m-2 rounded-2xl">
            {post.mainImage ? (
              <Image
                src={urlFor(post.mainImage).url()}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted/20">
                <Terminal className="h-12 w-12 text-primary/20" />
              </div>
            )}
            
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
              {post.categories?.map((cat) => (
                <Badge key={cat.title} className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-black uppercase tracking-widest border border-primary/30 px-3 py-1">
                  {cat.title}
                </Badge>
              ))}
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <span className="text-white text-[10px] font-black uppercase tracking-[0.3em] bg-primary/80 px-4 py-2 rounded-lg backdrop-blur-md">
                Access Module
              </span>
              <Cpu className="h-4 w-4 text-primary" />
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-6 bg-primary/40 rounded-full" />
              <span className="text-[10px] font-mono text-primary uppercase tracking-widest">Segment_{post._id.slice(-4)}</span>
            </div>
            
            <h3 className="text-2xl font-black leading-[1.1] mb-4 group-hover:text-primary transition-colors uppercase tracking-tight">
              {post.title}
            </h3>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-6 font-medium leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
              {post.excerpt || "Technical documentation and analysis regarding the implementation of high-performance digital systems."}
            </p>
            
            <div className="h-px w-full bg-linear-to-r from-white/10 to-transparent mb-6" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {post.author?.image ? (
                  <div className="relative h-8 w-8 rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={urlFor(post.author.image).url()}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-8 w-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="text-primary text-[10px] font-black">S</span>
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-foreground leading-none mb-1">
                    {post.author?.name || "Mujtaba"}
                  </span>
                  <span className="text-[9px] font-mono text-muted-foreground uppercase">Verified Author</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span className="text-[10px] font-mono">
                  {format(new Date(post.publishedAt), "MM.dd.yyyy")}
                </span>
              </div>
            </div>
          </div>
          
          {/* Hover Glow Effect */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </Card>
      </motion.div>
    </Link>
  );
}

