"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { personalInfo } from "@/data/content";
import MagneticButton from "@/components/MagneticButton";
import { ArrowDown, Download, Mail, ChevronDown } from "lucide-react";

const DOMAIN_PILLS = ["Python", "AI & ML", "OCR", "Full-Stack", "DSA"];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll-driven 3-stage narrative matching reference screenshots
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Mouse parallax drift on portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 26;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  // Portrait movement across the 3 stages: center -> slightly right -> left
  const portraitX = useTransform(
    smoothProgress,
    [0, 0.28, 0.5, 0.72, 1],
    ["0%", "0%", "9%", "-15%", "-15%"]
  );
  const portraitScale = useTransform(
    smoothProgress,
    [0, 0.45, 0.85, 1],
    [1, 1.05, 1.08, 1.08]
  );

  // Stage 1: Centered Name, Italic Violet Title & Tagline (Screenshot 1)
  const stage1Opacity = useTransform(smoothProgress, [0, 0.19, 0.3], [1, 1, 0]);
  const stage1Y = useTransform(smoothProgress, [0, 0.3], [0, -45]);
  const stage1PointerEvents = useTransform(smoothProgress, (v) =>
    v < 0.26 ? "auto" : "none"
  );

  // Stage 2: Left-aligned editorial statement + violet underlined lines + domain pill (Screenshot 2)
  const stage2Opacity = useTransform(
    smoothProgress,
    [0.24, 0.36, 0.56, 0.66],
    [0, 1, 1, 0]
  );
  const stage2Y = useTransform(smoothProgress, [0.24, 0.36, 0.66], [36, 0, -36]);
  const stage2PointerEvents = useTransform(smoothProgress, (v) =>
    v >= 0.28 && v <= 0.63 ? "auto" : "none"
  );

  // Stage 3: Right-aligned editorial statement + description card + actions (Screenshot 4)
  const stage3Opacity = useTransform(smoothProgress, [0.6, 0.74, 1], [0, 1, 1]);
  const stage3Y = useTransform(smoothProgress, [0.6, 0.74, 1], [36, 0, 0]);
  const stage3PointerEvents = useTransform(smoothProgress, (v) =>
    v >= 0.64 ? "auto" : "none"
  );

  // Scroll hint fades out quickly
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  // Split headline into 2 sentences so the second half can be bold white like the reference
  const headlineParts = personalInfo.headline.split(". ");
  const firstSentence = headlineParts[0] ? `${headlineParts[0]}.` : personalInfo.headline;
  const secondSentence = headlineParts[1] || "";

  const jumpToStage2 = () => {
    if (!containerRef.current) return;
    const top = containerRef.current.offsetTop + containerRef.current.offsetHeight * 0.38;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-[300vh] bg-[#050507]"
    >
      {/* Sticky full-viewport cinematic stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#050507]">
        {/* Deep dual-tone ambient studio background glows (Amber left, Cyan/Blue right) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 38% 58%, rgba(234, 88, 12, 0.22) 0%, rgba(124, 45, 18, 0.08) 28%, transparent 55%), radial-gradient(circle at 63% 52%, rgba(14, 165, 233, 0.20) 0%, rgba(30, 64, 175, 0.08) 28%, transparent 55%), radial-gradient(ellipse at 50% 45%, rgba(139, 92, 246, 0.08) 0%, transparent 60%)",
          }}
        />

        {/* Subtle grain/dot texture for depth */}
        <div
          className="absolute inset-0 opacity-[0.18] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        {/* Centered/Scrolling Moody Portrait Layer */}
        <motion.div
          style={{ x: portraitX, scale: portraitScale }}
          className="absolute inset-0 flex items-end justify-center pointer-events-none"
        >
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            className="relative w-[88vw] max-w-[640px] h-[88vh] max-h-[820px] flex items-end justify-center"
          >
            {/* Warm Amber Backlight behind left shoulder/neck */}
            <div className="absolute left-[12%] top-[28%] w-56 sm:w-72 h-72 sm:h-96 rounded-full bg-orange-600/35 blur-[95px]" />

            {/* Cool Cyan Backlight behind right cheek/shoulder */}
            <div className="absolute right-[10%] top-[26%] w-56 sm:w-72 h-72 sm:h-96 rounded-full bg-sky-500/35 blur-[95px]" />

            {/* Portrait Image with seamless radial edge mask + cinematic color grading */}
            <div
              className="relative w-full h-full select-none"
              style={{
                maskImage:
                  "radial-gradient(ellipse 68% 78% at 50% 52%, black 42%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 78% at 50% 52%, black 42%, transparent 94%)",
              }}
            >
              <Image
                src="/images/hero-green.png"
                alt={personalInfo.name}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 640px"
                className="object-contain object-bottom filter brightness-[0.60] contrast-[1.18] saturate-[0.62]"
              />

              {/* Dual-tone studio rim-light color wash blended directly onto portrait */}
              <div
                className="absolute inset-0 mix-blend-color opacity-65"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(249,115,22,0.75) 0%, rgba(234,88,12,0.3) 34%, transparent 50%, rgba(56,189,248,0.35) 66%, rgba(14,165,233,0.75) 100%)",
                }}
              />

              {/* Deep vignette fade at bottom so shirt melts seamlessly into obsidian bg */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(5,5,7,0.35) 0%, transparent 25%, transparent 55%, rgba(5,5,7,0.88) 88%, #050507 100%)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Soft center legibility scrim so text pops sharply at every scroll stage */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(5,5,7,0.28) 0%, rgba(5,5,7,0.12) 60%, rgba(5,5,7,0.55) 100%)",
          }}
        />

        {/* ================================================================
            STAGE 1: CENTERED HERO ENTRANCE (Matches Screenshot 1)
            ================================================================ */}
        <motion.div
          style={{
            opacity: stage1Opacity,
            y: stage1Y,
            pointerEvents: stage1PointerEvents,
          }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pt-12"
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-normal text-5xl sm:text-7xl md:text-8xl lg:text-[6.2rem] tracking-[-0.025em] leading-[1.02] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 sm:mt-3 font-serif italic text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] tracking-[-0.01em] text-[#8B5CF6] drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] max-w-4xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-neutral-300/90 font-body max-w-2xl drop-shadow-md"
          >
            {firstSentence}{" "}
            {secondSentence && (
              <strong className="font-semibold text-white">{secondSentence}</strong>
            )}
          </motion.p>

          {/* Subtle scroll prompt */}
          <motion.button
            type="button"
            onClick={jumpToStage2}
            style={{ opacity: scrollHintOpacity }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
            aria-label="Scroll to explore"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.28em]">
              Scroll
            </span>
            <ChevronDown className="w-4 h-4 text-violet-400 animate-bounce" />
          </motion.button>
        </motion.div>

        {/* ================================================================
            STAGE 2: LEFT-ALIGNED STATEMENT + DOMAIN PILL (Matches Screenshot 2)
            ================================================================ */}
        <motion.div
          style={{
            opacity: stage2Opacity,
            y: stage2Y,
            pointerEvents: stage2PointerEvents,
          }}
          className="absolute inset-0 z-10 flex items-center"
        >
          <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-2xl space-y-7 bg-[#050507]/35 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-0 p-5 sm:p-0 rounded-2xl">
              <h2 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.4rem] tracking-[-0.025em] leading-[1.08] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.8)]">
                I build intelligent
                <br />
                <span className="text-[#8B5CF6] underline decoration-[#8B5CF6]/85 decoration-[2px] underline-offset-[9px]">
                  solutions that solve real-world problems.
                </span>
              </h2>

              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3.5 rounded-2xl bg-[#0B0B10]/80 border border-white/[0.10] backdrop-blur-md shadow-xl">
                {DOMAIN_PILLS.map((pill, idx) => (
                  <span key={pill} className="inline-flex items-center gap-3 text-sm sm:text-base text-neutral-200 font-body">
                    <span>{pill}</span>
                    {idx < DOMAIN_PILLS.length - 1 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================================================================
            STAGE 3: RIGHT-ALIGNED STATEMENT + CARD + CTAs (Matches Screenshot 4)
            ================================================================ */}
        <motion.div
          style={{
            opacity: stage3Opacity,
            y: stage3Y,
            pointerEvents: stage3PointerEvents,
          }}
          className="absolute inset-0 z-10 flex items-center"
        >
          <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-14 flex justify-end">
            <div className="max-w-2xl flex flex-col items-start lg:items-end lg:text-right space-y-6 bg-[#050507]/45 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-0 p-5 sm:p-0 rounded-2xl">
              <h2 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.5rem] tracking-[-0.025em] leading-[1.06] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.8)]">
                Bridging intelligence,
                <br />
                software, and
                <br />
                <span className="text-[#8B5CF6]">engineering.</span>
              </h2>

              <div className="px-6 py-4 rounded-2xl bg-[#0B0B10]/85 border border-white/[0.10] backdrop-blur-md text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-xl shadow-xl">
                {personalInfo.heroDescription}
              </div>

              {/* Availability pill + 3 Magnetic Action Buttons */}
              <div className="flex flex-col items-start lg:items-end gap-4 pt-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B0B10]/80 border border-white/[0.08] text-xs text-neutral-300 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-medium">{personalInfo.availability}</span>
                </div>

                <div className="flex flex-wrap items-center lg:justify-end gap-3">
                  <MagneticButton>
                    <Link
                      href="#projects"
                      className="px-5 py-2.5 rounded-full bg-violet-brand hover:bg-violet-600 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-glow-violet transition-all"
                    >
                      <span>Explore My Work</span>
                      <ArrowDown className="w-3.5 h-3.5" />
                    </Link>
                  </MagneticButton>

                  <MagneticButton>
                    <Link
                      href={personalInfo.resumePath}
                      target="_blank"
                      download="Vikas-S-Mirji-Resume.pdf"
                      className="px-5 py-2.5 rounded-full bg-[#0B0B10]/90 hover:bg-white/[0.08] border border-white/[0.12] hover:border-violet-500/50 text-neutral-200 text-xs sm:text-sm font-medium flex items-center gap-2 transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-violet-400" />
                      <span>Download Resume</span>
                    </Link>
                  </MagneticButton>

                  <MagneticButton>
                    <Link
                      href="#contact"
                      className="px-5 py-2.5 rounded-full bg-[#0B0B10]/90 hover:bg-white/[0.08] border border-white/[0.12] hover:border-violet-500/50 text-neutral-200 text-xs sm:text-sm font-medium flex items-center gap-2 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-violet-400" />
                      <span>Contact Me</span>
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Subtle bottom border transition into About section */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#050507] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
