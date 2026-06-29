"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DevOpsForgeLogo from "@/components/DevOpsForgeLogo";
import NetworkBackground from "@/components/NetworkBackground";
import CursorEffect from "@/components/CursorEffect";

export default function PrivacyPolicyPage() {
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
        <h1 className="text-3xl md:text-5xl font-black font-display text-white">Privacy Policy</h1>
        <p className="text-xs font-mono text-slate-500">Last updated: June 2026</p>

        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 space-y-6 text-sm leading-relaxed text-slate-300 font-sans">
          <p>
            At DevOpsForge, we respect your privacy and are committed to protecting it. This Privacy Policy describes how we handle any information when you query our DevOps AI consultant or fill out project inquiries.
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">1. Information We Collect</h2>
          <p>
            We only collect information that you explicitly submit to us via our project contact forms (Name, Email Address, Company Name, and Project Details).
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">2. How We Use Information</h2>
          <p>
            Your information is exclusively used to coordinate direct architecture consultations. We never trade, share, or sell your information to advertising arrays.
          </p>

          <h2 className="text-lg font-bold font-mono text-white pt-4 border-t border-white/5">3. Security</h2>
          <p>
            We implement security-by-design standards across all company workspaces. Information is transmitted encrypted over HTTPS and stored on secure cloud databases protected by least-privilege IAM policies.
          </p>

          <p className="text-slate-400 text-xs mt-8">
            For specific compliance concerns, contact devopsforge99745@gmail.com.
          </p>
        </div>
      </main>

      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono relative z-10">
        <span>© {new Date().getFullYear()} DevOpsForge. All rights reserved.</span>
      </footer>
    </div>
  );
}
