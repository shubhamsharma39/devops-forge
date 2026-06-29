"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DevOpsForgeLogo from "@/components/DevOpsForgeLogo";
import NetworkBackground from "@/components/NetworkBackground";
import CursorEffect from "@/components/CursorEffect";

export default function CookiePolicyPage() {
  return (
    <div className="relative min-h-screen bg-[#050816] text-[#ededed] overflow-x-hidden flex flex-col justify-between selection:bg-cyan-500/20 selection:text-white">
      <CursorEffect />
      <NetworkBackground />

      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10 border-b border-white/5 bg-[#050816]/30 backdrop-blur-sm">
        <Link href="/">
          <DevOpsForgeLogo />
        </Link>
        <Link
          href="/website"
          className="flex items-center gap-1 text-xs font-mono tracking-widest text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4.5 h-4.5" /> BACK TO PORTAL
        </Link>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-6 py-16 relative z-10 space-y-6">
        <h1 className="text-3xl md:text-5xl font-black font-display text-white">Cookie Policy</h1>
        <p className="text-xs font-mono text-slate-500">Last updated: June 2026</p>

        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 space-y-6 text-sm leading-relaxed text-slate-300 font-sans">
          <p>
            This Cookie Policy describes how DevOpsForge uses cookies and similar tracking layers on our website to enhance visitor experiences and record dashboard metrics.
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">1. What are Cookies?</h2>
          <p>
            Cookies are small text strings saved on your browser directory to collect state information. They let the site identify your system when you return.
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">2. Cookies We Use</h2>
          <p>
            We use essential cookies to maintain sessions (e.g. tracking whether you completed the loader sequence) and optional analytics cookies to measure page latency speeds.
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">3. Managing Choices</h2>
          <p>
            You can decline analytics tracking at any time using our bottom consent banner, or block cookies directly via your browser preferences settings.
          </p>

          <p className="text-slate-400 text-xs mt-8">
            Reach out via devopsforge99745@gmail.com for additional cookie compliance details.
          </p>
        </div>
      </main>

      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono relative z-10">
        <span>© {new Date().getFullYear()} DevOpsForge. All rights reserved.</span>
      </footer>
    </div>
  );
}
