"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, Terminal, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import SearchBar from "./SearchBar";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`glass rounded-2xl md:rounded-3xl transition-all duration-500 px-6 md:px-10 flex h-16 md:h-20 items-center justify-between border border-white/10 ${
          scrolled ? "bg-background/80" : "bg-transparent"
        }`}>
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(var(--primary),0.4)] group-hover:rotate-12 transition-all duration-500">
                <Terminal className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black uppercase tracking-tighter leading-none group-hover:text-primary transition-colors">
                  Mujtaba <span className="text-primary italic">OS</span>
                </span>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">v2.0.44_stable</span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-[11px] font-black uppercase tracking-[0.2em]">
            {["Home", "Repository", "Intelligence", "Terminal"].map((item) => (
              <Link 
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                className="hover:text-primary transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-hover:w-full shadow-[0_0_10px_rgba(var(--primary),0.5)]"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <SearchBar />
            </div>
            
            <AnimatePresence mode="wait">
              {mounted && (
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-xl h-12 w-12 glass border-white/10 hover:bg-primary/10 transition-colors"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  >
                    {theme === "dark" ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-primary" />}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            <Button variant="ghost" size="icon" className="h-12 w-12 glass border-white/10 hidden sm:flex">
              <Share2 className="h-5 w-5" />
            </Button>

            <div className="md:hidden">
              <Button variant="ghost" size="icon" className="h-12 w-12 glass border-white/10" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden container mx-auto px-4 mt-4"
          >
            <div className="glass rounded-[2rem] border border-white/10 p-8 flex flex-col gap-6">
              <SearchBar />
              <nav className="flex flex-col gap-6 font-black uppercase tracking-widest text-sm">
                {["Home", "Repository", "Intelligence", "Terminal"].map((item) => (
                  <Link 
                    key={item}
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                    className="hover:text-primary transition-colors flex items-center justify-between group"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                    <div className="h-2 w-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

