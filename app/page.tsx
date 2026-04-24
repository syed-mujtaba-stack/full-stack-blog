"use client";

import { client } from "@/sanity/lib/client";
import { postsQuery } from "@/sanity/lib/queries";
import { Post } from "@/lib/types";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    client.fetch(postsQuery).then(setPosts);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    },
  };

  return (
    <div className="flex flex-col overflow-hidden tech-grid">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32">
        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-primary/20 text-primary text-xs font-black uppercase tracking-[0.3em] mb-12"
          >
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>System Status: Operational</span>
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, filter: "blur(20px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-7xl md:text-9xl lg:text-[12rem] font-black tracking-[calc(-0.05em)] mb-8 leading-[0.8] uppercase max-w-7xl select-none"
          >
            Digital <span className="gradient-text italic">Frontiers</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="h-px w-12 bg-primary/40" />
            <p className="text-xl md:text-2xl font-mono text-muted-foreground uppercase tracking-widest">
              Author: <span className="text-foreground">Syed Mujtaba Abbas</span>
            </p>
            <div className="h-px w-12 bg-primary/40" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="text-lg md:text-2xl text-muted-foreground mb-16 leading-relaxed max-w-3xl font-medium"
          >
            Engineering premium digital experiences through the lens of <span className="text-primary font-bold">modern tech</span> and <span className="text-primary font-bold">aesthetic perfection</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex flex-wrap justify-center gap-8"
          >
            <Button size="lg" className="rounded-2xl px-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest h-20 shadow-[0_0_50px_-10px_rgba(var(--primary),0.5)] transition-all hover:scale-105 active:scale-95 text-lg">
              Initialize Data
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl px-16 border-primary/30 glass font-black uppercase tracking-widest h-20 transition-all hover:scale-105 text-lg">
              Contact_Dev
            </Button>
          </motion.div>
        </div>
        
        {/* Background Tech Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] border border-primary/5 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -left-1/4 w-[1000px] h-[1000px] border border-primary/5 rounded-full"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial from-primary/5 to-transparent blur-3xl opacity-50" />
        </div>
      </section>

      {/* Stats/Quick Info Bento */}
      <section className="pb-32 container mx-auto px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Articles", value: "50+", icon: "01" },
            { label: "Experience", value: "5Y", icon: "02" },
            { label: "Projects", value: "100+", icon: "03" },
            { label: "Uptime", value: "99.9%", icon: "04" },
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="bento-card flex flex-col items-center justify-center text-center group">
              <span className="text-xs font-mono text-primary/40 mb-2">{stat.icon}</span>
              <h3 className="text-4xl font-black mb-1">{stat.value}</h3>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Blog List Section */}
      <section id="posts" className="py-32 relative border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
          >
            <motion.div variants={itemVariants} className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary font-black uppercase tracking-[0.4em] text-xs">Repository</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
                LATEST <span className="text-primary">CORE</span> MODULES
              </h2>
              <p className="text-muted-foreground text-xl">Technical deep-dives into software architecture and design.</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Button variant="ghost" className="group text-primary font-black uppercase tracking-[0.2em] text-sm glass px-8 h-14 rounded-xl">
                View Access Log <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </motion.div>
          </motion.div>

          {posts.length > 0 ? (
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
            >
              {posts.map((post) => (
                <motion.div key={post._id} variants={itemVariants}>
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 text-center glass rounded-[3rem]">
              <Sparkles className="h-16 w-16 text-primary animate-pulse mb-8" />
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">No Data Segments Found</h3>
              <p className="text-muted-foreground max-w-sm text-lg">
                The content server is currently populating. Synchronize again shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-40 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="max-w-7xl mx-auto rounded-[4rem] overflow-hidden bg-primary/5 border border-primary/10 p-2"
          >
            <div className="bg-background/40 backdrop-blur-3xl rounded-[3.5rem] px-8 py-24 md:px-24 flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1 text-center lg:text-left">
                <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Communication</span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
                  STAY <br />CONNECTED.
                </h2>
                <p className="text-muted-foreground text-xl leading-relaxed max-w-md">
                  Join the elite circle of developers. Get raw insights directly to your terminal.
                </p>
              </div>
              <div className="flex-1 w-full max-w-lg">
                <form className="flex flex-col gap-6">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="USER_EMAIL_ADDRESS"
                      className="w-full h-20 px-8 rounded-3xl bg-black/40 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono text-lg uppercase placeholder:opacity-30"
                      required
                    />
                  </div>
                  <Button size="lg" className="w-full h-20 rounded-3xl bg-primary text-white font-black uppercase tracking-[0.2em] text-lg hover:opacity-90 shadow-[0_20px_50px_rgba(var(--primary),0.3)] transition-all active:scale-95">
                    Authorize Subscription
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

