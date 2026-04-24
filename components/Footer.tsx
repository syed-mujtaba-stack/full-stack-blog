import Link from "next/link";
import { Terminal, ArrowUpRight } from "lucide-react";

function Twitter(props: any) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function Github(props: any) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function Linkedin(props: any) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black/40 backdrop-blur-xl overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Brand Section */}
          <div className="md:col-span-5 flex flex-col items-start gap-8">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.3)] group-hover:rotate-12 transition-all duration-500">
                <Terminal className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black uppercase tracking-tighter leading-none">
                  Mujtaba <span className="text-primary italic">OS</span>
                </span>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">Terminal_v2.0.44</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Engineering high-performance digital experiences and documenting the journey of software architecture and design excellence.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Twitter, href: "#" },
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" }
              ].map((social, i) => (
                <Link key={i} href={social.href} className="h-12 w-12 rounded-xl glass border-white/10 flex items-center justify-center hover:text-primary transition-all hover:scale-110">
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8">Navigation</h4>
              <ul className="flex flex-col gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {["Home", "Repository", "Intelligence", "Terminal"].map(link => (
                  <li key={link}>
                    <Link href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                      {link} <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8">Modules</h4>
              <ul className="flex flex-col gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {["Core", "Frontend", "Backend", "AI"].map(link => (
                  <li key={link}>
                    <Link href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                      {link} <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8">System</h4>
              <div className="p-6 rounded-2xl glass border-white/5 bg-white/5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Network_Live</span>
                </div>
                <p className="text-[9px] font-mono text-muted-foreground leading-relaxed uppercase tracking-tight">
                  Node: US-EAST-01<br />
                  Latency: 24ms<br />
                  Status: Optimized
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            © 2026 Syed Mujtaba Abbas // Powered by Advanced Intelligence
          </p>
          <div className="flex gap-8 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            <Link href="#" className="hover:text-primary transition-colors">Privacy_Protocol</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms_Of_Access</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
