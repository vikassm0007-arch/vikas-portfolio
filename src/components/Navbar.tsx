"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/content";
import { Menu, X, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 180;

      if (window.scrollY < 300) {
        setActiveSection("");
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          if (scrollPos >= el.offsetTop) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#050507]/90 backdrop-blur-md border-white/[0.07] py-3.5"
            : "bg-[#050507]/40 backdrop-blur-sm border-white/[0.04] py-4"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-4">
          {/* Brand Logo: Clean bold uppercase + electric violet dot */}
          <Link
            href="#home"
            className="group flex items-center outline-none shrink-0"
            aria-label={`${personalInfo.name} Home`}
          >
            <span className="font-heading font-extrabold text-[17px] sm:text-[18px] tracking-[0.22em] text-white uppercase">
              VIKAS
              <span className="text-violet-brand inline-block ml-0.5 transition-transform duration-200 group-hover:scale-125">
                .
              </span>
            </span>
          </Link>

          {/* Right Cluster: Plain text nav links + 3D WORLD pill + divider + social icons */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            <nav className="flex items-center gap-5 lg:gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-[12px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavDot"
                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-brand shadow-glow-violet"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Subtle vertical divider */}
            <span className="w-px h-4 bg-white/15" aria-hidden="true" />

            {/* Minimal bare social icons */}
            <div className="flex items-center gap-4">
              <Link
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <GithubIcon className="w-[17px] h-[17px]" />
              </Link>
              <Link
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-[17px] h-[17px]" />
              </Link>
            </div>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-neutral-300 hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 p-6 bg-[#050507]/95 backdrop-blur-xl border-b border-white/10 md:hidden shadow-2xl"
          >
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-violet-500/15 text-white border border-violet-500/40"
                        : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-brand shadow-glow-violet" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-5">
                  <Link
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-neutral-300 hover:text-white"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </Link>
                  <span className="w-px h-4 bg-white/15" />
                  <Link
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-neutral-300 hover:text-white"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </Link>
                </div>

                <Link
                  href={personalInfo.resumePath}
                  target="_blank"
                  download="Vikas-S-Mirji-Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl bg-violet-brand hover:bg-violet-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
