"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/content";
import {
  Code2,
  Cpu,
  Bot,
  Layers,
  Wrench,
  LucideIcon,
} from "lucide-react";

// Category icon mapping
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Programming: Code2,
  "Core CS": Cpu,
  "AI & ML": Bot,
  Development: Layers,
  Tools: Wrench,
};

export default function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="skills" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-violet-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 space-y-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
            Capabilities &amp; Expertise
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Tech Stack<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
            Core technical competencies across programming, artificial intelligence,
            system architecture, and modern development.
          </p>
        </motion.div>

        {/* 5 Category Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.category] || Code2;
            const isWide = idx === 3 || idx === 4; // Balance grid layout

            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className={`p-6 sm:p-7 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all shadow-sm flex flex-col justify-between gap-6 group ${
                  isWide && idx === 3 ? "md:col-span-1 lg:col-span-1" : ""
                }`}
              >
                {/* Header with Icon */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#050507] border border-white/[0.08] flex items-center justify-center text-violet-400 group-hover:border-violet-500/45 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-heading text-white group-hover:text-violet-300 transition-colors">
                        {category.category}
                      </h3>
                      <span className="text-[11px] text-neutral-500 font-mono">
                        {category.skills.length} core competencies
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Skill Tags: NO percentages, hover glow, slight lift */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.07]">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.09] text-xs sm:text-sm text-neutral-200 font-body cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
