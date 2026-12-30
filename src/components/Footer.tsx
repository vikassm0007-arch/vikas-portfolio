"use client";

import Link from "next/link";
import { personalInfo } from "@/data/content";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.07] bg-[#050507] text-neutral-400 text-xs py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & Headline */}
          <div className="flex items-center gap-3.5">
            <span className="font-heading font-extrabold text-lg tracking-[0.2em] text-white uppercase">
              VIKAS<span className="text-violet-brand">.</span>
            </span>
            <span className="w-px h-5 bg-white/10" aria-hidden="true" />
            <p className="text-[11px] text-neutral-500 font-mono">
              CS Engineer &bull; Python &bull; AI/ML
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <Link
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-lg bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/50 text-neutral-400 hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </Link>
            <Link
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-lg bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/50 text-neutral-400 hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </Link>
            <Link
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-lg bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/50 text-neutral-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </Link>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-lg bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/50 text-neutral-400 hover:text-white transition-colors ml-1"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono">
            <span>Next.js</span>
            <span>&bull;</span>
            <span>TypeScript</span>
            <span>&bull;</span>
            <span>Tailwind CSS</span>
            <span>&bull;</span>
            <span>Three.js</span>
            <span>&bull;</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
