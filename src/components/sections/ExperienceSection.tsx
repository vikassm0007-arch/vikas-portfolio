"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { experienceList } from "@/data/content";
import { Calendar, Terminal, Code2, Laptop } from "lucide-react";

// Factual skill tags strictly reflecting each internship's content.ts text
const EXPERIENCE_TAGS: Record<string, string[]> = {
  "Infosys Springboard": ["Python", "Full-Stack", "SQL", "Scheme Discovery", "Verification"],
  "Cognifyz Technologies": ["Java", "OOP", "Data Structures", "Debugging", "Testing"],
  "Prodigy InfoTech": ["Software Development", "Hands-On Projects", "Problem Solving"],
};

const EXPERIENCE_ICON_STYLE = [
  { bg: "bg-cyan-500/10 border-cyan-500/25 text-cyan-400", icon: Terminal },
  { bg: "bg-violet-500/10 border-violet-500/30 text-violet-400", icon: Code2 },
  { bg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400", icon: Laptop },
];

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Glowing orb position along the 3-card curved S-wave SVG (viewBox 0 0 120 1000)
  // SVG path: M 60 0 C 16 170, 104 330, 60 500 C 16 670, 104 830, 60 1000
  const orbY = useTransform(smoothProgress, [0, 1], [0, 990]);
  const orbX = useTransform(
    smoothProgress,
    [0, 0.16, 0.34, 0.5, 0.66, 0.84, 1],
    [60, 46, 74, 60, 46, 74, 60]
  );

  return (
    <section
      id="experience"
      className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden"
    >
      {/* Subtle violet ambiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 space-y-20 relative z-10">
        {/* Centered Header matching Screenshot 6 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 max-w-2xl mx-auto"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
            Career Pathway &amp; Internships
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Experience<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            A chronological track of software engineering internships,
            application development, and structured problem-solving.
          </p>
        </motion.div>

        {/* Alternating Curved Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Desktop Curved Glowing Violet Spine (center S-wave, Screenshots 6 & 7) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[120px] pointer-events-none">
            <svg
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              fill="none"
            >
              <defs>
                <filter id="exp-violet-glow" x="-100%" y="-10%" width="300%" height="120%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="exp-stroke-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="55%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#C4B5FD" />
                </linearGradient>
              </defs>

              {/* Base faint track */}
              <path
                d="M 60 0 C 16 170, 104 330, 60 500 C 16 670, 104 830, 60 1000"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />

              {/* Scroll-drawn glowing violet spline */}
              <motion.path
                d="M 60 0 C 16 170, 104 330, 60 500 C 16 670, 104 830, 60 1000"
                stroke="url(#exp-stroke-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#exp-violet-glow)"
                style={{ pathLength: smoothProgress }}
              />

              {/* Glowing traveling bead orb */}
              <motion.circle
                cx={orbX}
                cy={orbY}
                r="6"
                fill="#FFFFFF"
                filter="url(#exp-violet-glow)"
              />
              <motion.circle
                cx={orbX}
                cy={orbY}
                r="11"
                fill="#8B5CF6"
                opacity="0.35"
              />
            </svg>
          </div>

          {/* Mobile left vertical track */}
          <div className="md:hidden absolute top-2 bottom-2 left-4 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="md:hidden absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-violet-600 to-violet-300 shadow-glow-violet"
          />

          {/* Cards */}
          <div className="space-y-12 md:space-y-16">
            {experienceList.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const styleMeta = EXPERIENCE_ICON_STYLE[index % EXPERIENCE_ICON_STYLE.length];
              const Icon = styleMeta.icon;
              const tags = EXPERIENCE_TAGS[exp.company] || [];

              return (
                <div
                  key={exp.company}
                  className="relative pl-11 md:pl-0 md:grid md:grid-cols-2 md:gap-20 items-start"
                >
                  {/* Desktop spine ring node opposite card */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 w-5 h-5 rounded-full bg-[#050507] border border-violet-500/50 items-center justify-center z-10 shadow-glow-violet"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  </div>

                  {/* Mobile node */}
                  <div
                    className="md:hidden absolute left-[9px] top-7 w-4 h-4 rounded-full bg-[#050507] border border-violet-500/60 flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  </div>

                  {/* Card placed left (even) or right (odd) on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 16 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`${isLeft ? "md:col-start-1" : "md:col-start-2"}`}
                  >
                    <div className="p-6 sm:p-7 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all space-y-5 shadow-xl">
                      {/* Header: Icon + Company + Role + Modality pill */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${styleMeta.bg}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg sm:text-xl text-white leading-snug">
                              {exp.company}
                            </h3>
                            <p className="text-sm font-medium text-violet-400">
                              {exp.role}
                            </p>
                          </div>
                        </div>

                        <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-400">
                          {exp.modality}
                        </span>
                      </div>

                      {/* Period */}
                      {exp.period && (
                        <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400">
                          <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                          <span>{exp.period}</span>
                        </div>
                      )}

                      {/* Summary */}
                      <p className="text-sm text-neutral-300 leading-relaxed pt-4 border-t border-white/[0.07]">
                        {exp.summary}
                      </p>

                      {/* Bullet Highlights with crisp violet dots (matches Screenshot 6) */}
                      <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3 leading-relaxed">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mini tags row */}
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md bg-[#050507] border border-white/[0.08] text-[11px] font-mono text-neutral-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
