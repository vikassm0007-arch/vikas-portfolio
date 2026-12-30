"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { personalInfo, experienceList } from "@/data/content";
import { LinkedinIcon } from "@/components/icons";
import { ExternalLink, CheckCircle2, UserPlus, Building2 } from "lucide-react";

export default function LinkedInSection() {
  return (
    <section id="linkedin" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-violet-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 space-y-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
            Professional Network
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Connect on LinkedIn<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
            Let&apos;s expand our network. View my professional journey, recommendations,
            and verified internship milestones directly on LinkedIn.
          </p>
        </motion.div>

        {/* LinkedIn Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="p-6 sm:p-8 rounded-2xl bg-[#0B0B10] border border-white/[0.08] space-y-6 shadow-xl"
        >
          {/* Card Top: Profile overview & Connect Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-neutral-800/80 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0077B5]/10 border border-[#0077B5]/30 flex items-center justify-center text-[#0077B5] shadow-glow">
                <LinkedinIcon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-white">
                  {personalInfo.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400">
                  {personalInfo.title}
                </p>
              </div>
            </div>

            {/* Direct Connect / View Profile Button */}
            <Link
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs sm:text-sm font-semibold transition-all shadow-glow self-start sm:self-auto"
            >
              <UserPlus className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Internship Highlights from content.ts (no fake data) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-neutral-300">
              <Building2 className="w-4 h-4 text-violet-400" />
              <h4 className="text-sm font-semibold font-heading uppercase tracking-wider text-neutral-300">
                Verified Internship Highlights
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experienceList.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#050507] border border-white/[0.07] space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white font-heading">
                      {exp.role}
                    </span>
                    {exp.period && (
                      <span className="text-[10px] font-mono text-neutral-500">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  <span className="block text-xs text-violet-400 font-medium">
                    {exp.company}
                  </span>
                  <ul className="space-y-1.5 pt-1 text-xs text-neutral-400">
                    {exp.highlights.slice(0, 3).map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
