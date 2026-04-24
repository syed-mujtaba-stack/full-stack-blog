import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Terminal, Copy, Hash } from "lucide-react";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <div className="relative w-full aspect-video my-16 rounded-[2.5rem] overflow-hidden border border-white/5 group shadow-2xl">
        <Image
          src={urlFor(value).url()}
          alt={value.alt || "Technical schematics"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-6 left-6 flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-mono text-white/50 uppercase tracking-[0.4em]">Img_Capture_{Math.floor(Math.random() * 1000)}</span>
        </div>
      </div>
    ),
  },
  block: {
    h1: ({ children }) => (
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter mt-24 mb-10 uppercase flex items-center gap-4">
        <span className="text-primary/20">#</span> {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl md:text-4xl font-black tracking-tighter mt-20 mb-8 uppercase flex items-center gap-4">
        <div className="h-1 w-8 bg-primary/40 rounded-full" /> {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl md:text-3xl font-black tracking-tighter mt-16 mb-6 uppercase flex items-center gap-3">
        <Hash className="h-6 w-6 text-primary/40" /> {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="text-lg md:text-xl leading-relaxed text-muted-foreground mb-8 font-medium">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="relative border-l-4 border-primary pl-10 my-16 italic text-2xl text-foreground font-black bg-primary/5 py-12 pr-12 rounded-r-[2rem] overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Terminal className="h-20 w-20" />
        </div>
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-none mb-12 space-y-4 text-lg md:text-xl text-muted-foreground">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-none mb-12 space-y-4 text-lg md:text-xl text-muted-foreground">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-4">
        <div className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
        <span>{children}</span>
      </li>
    ),
    number: ({ children, index }) => (
      <li className="flex items-start gap-4">
        <span className="font-mono text-primary font-black mt-1 text-sm">0{index + 1}</span>
        <span>{children}</span>
      </li>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;
      return (
        <a
          href={value.href}
          rel={rel}
          className="text-primary hover:text-foreground transition-colors font-black decoration-primary/40 decoration-2 underline-offset-8 underline"
        >
          {children}
        </a>
      );
    },
    code: ({ children }) => (
      <code className="bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-lg text-sm font-mono text-primary font-black mx-1">
        {children}
      </code>
    ),
  },
};

export default function PortableTextContent({ value }: { value: any }) {
  return <PortableText value={value} components={components} />;
}
