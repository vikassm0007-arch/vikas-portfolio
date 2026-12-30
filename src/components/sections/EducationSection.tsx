"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { educationList } from "@/data/content";
import { GraduationCap, Calendar, Award } from "lucide-react";

export default function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="education" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-violet-brand/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 space-y-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
            Academic Foundation
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Education<span className="text-violet-brand">.</span>
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Static Background Vertical Line */}
          <div className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-0.5 bg-neutral-800/80 rounded-full" />

          {/* Animated Scroll-Drawn Gradient Line */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-violet-600 via-violet-400 to-violet-200 rounded-full shadow-glow-violet"
          />

          {/* Timeline Items */}
          <div className="space-y-10 sm:space-y-12">
            {educationList.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30, y: 15 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline Node Dot */}
                <div className="absolute -left-6 sm:-left-10 top-6 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[#050507] border-2 border-violet-500/70 flex items-center justify-center shadow-glow-violet">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  </div>
                </div>

                {/* Card Container */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all shadow-sm group">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#050507] border border-white/[0.08] text-violet-400">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                        {item.degree}
                      </h3>
                    </div>

                    {/* Grade Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-xs font-mono font-semibold text-violet-300 self-start sm:self-auto">
                      <Award className="w-3.5 h-3.5" />
                      <span>{item.grade}</span>
                    </div>
                  </div>

                  {/* Institution */}
                  <p className="text-sm sm:text-base text-neutral-300 font-medium">
                    {item.institution}
                  </p>

                  {/* Period if available */}
                  {item.period && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-neutral-800/80 text-xs text-neutral-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{item.period}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
