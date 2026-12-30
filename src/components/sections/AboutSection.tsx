"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo, aboutContent } from "@/data/content";
import {
  GraduationCap,
  Building2,
  Award,
  Calendar,
  Compass,
} from "lucide-react";

const PROFILE_ICONS = [
  GraduationCap,
  Building2,
  Award,
  Calendar,
  Compass,
];

function HangingIdBadge() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - py) * 16,
      rotateY: (px - 0.5) * 18,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[440px] h-[540px] sm:h-[580px] rounded-2xl bg-[#08080D] border border-white/[0.06] overflow-hidden flex flex-col items-center justify-start select-none"
      style={{ perspective: 1100 }}
    >
      {/* Top ambient violet glow matching Screenshot 8 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% 0%, rgba(139, 92, 246, 0.20) 0%, transparent 72%)",
        }}
      />

      {/* 4 L-shaped subtle violet corner brackets */}
      <span className="absolute top-4 left-4 w-7 h-7 border-t border-l border-violet-500/45 rounded-tl-sm pointer-events-none" />
      <span className="absolute top-4 right-4 w-7 h-7 border-t border-r border-violet-500/45 rounded-tr-sm pointer-events-none" />
      <span className="absolute bottom-4 left-4 w-7 h-7 border-b border-l border-violet-500/45 rounded-bl-sm pointer-events-none" />
      <span className="absolute bottom-4 right-4 w-7 h-7 border-b border-r border-violet-500/45 rounded-br-sm pointer-events-none" />

      {/* Pendulum Swinging Lanyard + Holographic Badge */}
      <motion.div
        initial={{ rotate: -2 }}
        animate={{ rotate: [1.6, -1.6, 1.6] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top center" }}
        className="relative flex flex-col items-center pt-0"
      >
        {/* Black woven lanyard strap dropping from top */}
        <div className="relative w-7 h-36 sm:h-40 bg-gradient-to-b from-[#0b0b0e] via-[#17171d] to-[#0b0b0e] border-x border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">
          <div className="rotate-90 whitespace-nowrap font-mono text-[7px] tracking-[0.26em] text-white/65 uppercase font-semibold">
            VIKAS S MIRJI &bull; CSE &bull; VTU &bull;
          </div>
          {/* Soft strap highlight */}
          <div className="absolute inset-y-0 left-1 w-px bg-white/10" />
        </div>

        {/* Metallic clasp clip */}
        <div className="relative -mt-1 flex flex-col items-center z-20">
          <div className="w-8 h-3 rounded-sm bg-gradient-to-b from-neutral-600 to-neutral-900 border border-white/15 shadow-md" />
          <div className="w-2.5 h-5 rounded-full bg-gradient-to-b from-neutral-400 to-neutral-800 border border-white/20 -mt-1 shadow-lg" />
        </div>

        {/* Holographic Glass ID Card */}
        <motion.div
          animate={{
            rotateX: tilt.rotateX,
            rotateY: tilt.rotateY,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative -mt-2 w-[238px] sm:w-[258px] h-[340px] sm:h-[360px] rounded-xl overflow-hidden border border-white/20 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-12px_rgba(139,92,246,0.35)] bg-gradient-to-br from-[#23232f] via-[#111118] to-[#1d152c]"
        >
          {/* Holographic iridescent shimmer sheen */}
          <div
            className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28) 0%, rgba(167,139,250,0.16) 28%, rgba(56,189,248,0.10) 48%, transparent 70%)`,
            }}
          />

          {/* Metallic subtle diagonal foil lines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30 z-10"
            style={{
              background:
                "linear-gradient(125deg, transparent 20%, rgba(139,92,246,0.32) 38%, rgba(56,189,248,0.25) 50%, rgba(244,114,182,0.18) 62%, transparent 78%)",
            }}
          />

          {/* Card Top Row: Slot hole & Amber Chip Badge */}
          <div className="relative z-10 px-4 pt-3 pb-2 flex items-center justify-between">
            <span className="text-[8px] font-mono tracking-[0.2em] uppercase text-white/55">
              ID // VTU
            </span>
            <div className="w-8 h-1.5 rounded-full bg-[#050507] border border-white/15" />
            <div className="w-6 h-4 rounded-sm bg-gradient-to-br from-amber-300 to-amber-500/90 border border-amber-200/60 shadow-sm flex items-center justify-center">
              <div className="w-3 h-2 border border-amber-900/40 rounded-[1px]" />
            </div>
          </div>

          {/* Portrait Container inside ID card (uses real /images/about-suit.jpg) */}
          <div className="relative z-10 mx-4 h-[196px] sm:h-[212px] rounded-lg overflow-hidden border border-white/15 bg-gradient-to-b from-violet-950/60 to-[#0B0B10]">
            <Image
              src={personalInfo.aboutPhoto}
              alt={personalInfo.name}
              fill
              sizes="240px"
              priority
              className="object-cover object-[50%_22%]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(11,11,16,0.85) 0%, transparent 45%, rgba(139,92,246,0.14) 100%)",
              }}
            />
          </div>

          {/* Name & Credentials Footer inside ID Card */}
          <div className="relative z-10 px-4 pt-3 flex flex-col gap-2">
            <div className="text-center">
              <p className="font-heading font-extrabold text-sm tracking-[0.12em] text-white uppercase">
                {personalInfo.name}
              </p>
              <p className="text-[9px] font-mono tracking-[0.18em] text-violet-300 uppercase mt-0.5">
                B.E. CSE &bull; 2023–Present
              </p>
            </div>

            {/* Bottom Barcode & Emblem Row */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              {/* Decorative pure CSS barcode */}
              <div className="flex items-end gap-[2px] h-6 opacity-80" aria-hidden="true">
                {[3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3].map((w, i) => (
                  <span
                    key={i}
                    className="bg-white/85 h-full rounded-[0.5px]"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>

              {/* Minimal VM mark box */}
              <div className="w-7 h-7 rounded bg-white text-[#050507] flex items-center justify-center font-heading font-black text-[10px] tracking-tighter">
                VM
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function AboutSection() {
  // Exact content from content.ts presented in clean scannable paragraphs matching Screenshot 8
  return (
    <section
      id="about"
      className="py-24 lg:py-36 bg-[#050507] relative border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle violet right ambient aura */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-violet-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Hanging Interactive Lanyard ID Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <HangingIdBadge />
          </motion.div>

          {/* Right Column: Editorial Heading, Highlighted Bio Paragraphs, 5 Profile Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-7"
          >
            <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
              About Me<span className="text-violet-brand">.</span>
            </h2>

            {/* Split bio strictly using Vikas's real text from content.ts */}
            <div className="space-y-5 text-[15px] sm:text-base text-neutral-400 leading-[1.85] font-body">
              <p>
                I am <strong className="text-white font-semibold">Vikas S Mirji</strong>, a{" "}
                <strong className="text-white font-semibold">
                  Computer Science and Engineering
                </strong>{" "}
                student at{" "}
                <strong className="text-white font-semibold">
                  Visvesvaraya Technological University
                </strong>
                . My primary interests include{" "}
                <span className="text-violet-400 font-medium">Python development</span>,{" "}
                <span className="text-violet-400 font-medium">
                  Artificial Intelligence
                </span>
                ,{" "}
                <span className="text-violet-400 font-medium">Machine Learning</span>,{" "}
                <strong className="text-white font-semibold">Data Structures</strong> and{" "}
                <strong className="text-white font-semibold">
                  Full-Stack Development
                </strong>
                .
              </p>

              <p>
                I enjoy developing practical applications that{" "}
                <strong className="text-white font-semibold">improve accessibility</strong>
                , simplify workflows and solve real-world problems. Through internships and
                independent projects, I have gained experience in programming, application
                development,{" "}
                <span className="text-violet-400 font-medium">AI-powered solutions</span>{" "}
                and problem-solving.
              </p>

              <p>
                My ambition is to grow into a skilled{" "}
                <strong className="text-white font-semibold">software engineer</strong> and
                contribute to innovative technology projects.
              </p>
            </div>

            {/* 5 Profile Info Cards strictly from aboutContent.profileCards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3">
              {aboutContent.profileCards.map((card, idx) => {
                const Icon = PROFILE_ICONS[idx % PROFILE_ICONS.length];
                const isWide = idx === 4;

                return (
                  <motion.div
                    key={card.label}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    className={`p-4 rounded-xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/45 transition-all group ${
                      isWide ? "sm:col-span-2 lg:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5 text-violet-400">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-500 group-hover:text-neutral-400 transition-colors">
                        {card.label}
                      </span>
                    </div>
                    <p className="text-sm font-semibold font-heading text-white leading-snug">
                      {card.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
