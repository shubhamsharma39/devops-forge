"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import WaveBackground from "@/components/WaveBackground";
import DevOpsForgeLogo from "@/components/DevOpsForgeLogo";
import CursorEffect from "@/components/CursorEffect";
import InteractiveTerminal from "@/components/InteractiveTerminal";

export default function Home() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onFinished={() => setLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden flex flex-col justify-between selection:bg-purple-500/30 selection:text-white">
      {/* Glow Cursor Follower */}
      <CursorEffect />

      {/* Mathematical flowing sine-wave ribbon background */}
      <WaveBackground />

      {/* Top Navbar matching the reference image layout */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 py-8 flex items-center justify-between">
        <DevOpsForgeLogo showText={true} />
        
        <div className="flex items-center gap-6 sm:gap-8 md:gap-12">
          <nav className="hidden sm:flex items-center gap-8 text-[11px] font-mono tracking-widest text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
            <Link href="/website#about" className="hover:text-white transition-colors">ABOUT</Link>
            <Link href="/website#services" className="hover:text-white transition-colors">SERVICE</Link>
            <Link href="/website#contact" className="hover:text-white transition-colors">CONTACT US</Link>
          </nav>
          
          <Link
            href="/website"
            className="px-6 py-2.5 bg-white text-slate-950 font-mono text-[10px] font-bold tracking-widest rounded-full hover:bg-slate-100 hover:scale-105 transition-all duration-200 shadow-lg shadow-white/5"
          >
            SIGN UP
          </Link>
        </div>
      </header>

      {/* Main Section Content matching the reference image layout */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 sm:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6">
          {/* Section Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono tracking-widest text-cyan-400"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            ENTERPRISE DEVOPS & INFRASTRUCTURE
          </motion.div>

          {/* Big Typography Headings */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-1"
          >
            <h1 className="text-6xl md:text-7xl font-extrabold font-sans tracking-tight text-white leading-none">
              DevOps
            </h1>
            <h1 className="text-6xl md:text-7xl font-extrabold font-sans tracking-tight text-white leading-none">
              Forge
            </h1>
          </motion.div>

          {/* Subtitle / Paragraph */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans max-w-md"
          >
            We construct self-healing, automated, security-hardened cloud architectures for startups and enterprises. Cut cloud bills by 40% and scale configurations worth millions.
          </motion.p>

          {/* MORE Button linking to the portal page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-4 flex gap-4"
          >
            <Link
              href="/website"
              className="px-8 py-3 bg-white text-slate-950 font-mono text-[10px] font-bold tracking-widest rounded-full hover:bg-slate-100 hover:scale-105 transition-all duration-200 inline-block shadow-lg shadow-white/5"
            >
              MORE
            </Link>
            <a
              href="/website#contact"
              className="px-8 py-3 bg-white/5 text-white border border-white/10 hover:bg-white/10 font-mono text-[10px] font-bold tracking-widest rounded-full hover:scale-105 transition-all duration-200 inline-block"
            >
              CONTACT US
            </a>
          </motion.div>
        </div>

        {/* Right column: Interactive Terminal CLI */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full"
        >
          <InteractiveTerminal />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 py-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono">
        <span>© {new Date().getFullYear()} DevOpsForge. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
          <Link href="/terms-of-service" className="hover:text-white transition-colors">TERMS OF SERVICE</Link>
        </div>
      </footer>
    </div>
  );
}
