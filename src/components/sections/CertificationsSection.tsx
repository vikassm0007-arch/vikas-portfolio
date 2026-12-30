"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { certificationsList, CertificationItem } from "@/data/content";
import {
  Award,
  Bot,
  Sparkles,
  Cpu,
  Cloud,
  BarChart3,
  Code,
  Laptop,
  Layout,
  ExternalLink,
  LucideIcon,
  ShieldCheck,
} from "lucide-react";

const CERT_ICONS: Record<number, LucideIcon> = {
  1: Bot,
  2: Sparkles,
  3: Cpu,
  4: Cloud,
  5: BarChart3,
  6: Code,
  7: Laptop,
  8: Layout,
};

export default function CertificationsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="certifications" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-violet-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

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
            Credentials &amp; Recognition
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Achievements<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
            Verified credentials and specialized certifications completed across
            Artificial Intelligence, Cloud Computing, Software Development, and Data Science.
          </p>
        </motion.div>

        {/* 8 Certification Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {certificationsList.map((cert: CertificationItem) => {
            const Icon = CERT_ICONS[cert.id] || Award;

            return (
              <motion.div
                key={cert.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all shadow-sm flex flex-col justify-between gap-5 group"
              >
                {/* Header with Icon & Name */}
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#050507] border border-white/[0.08] flex items-center justify-center text-violet-400 group-hover:border-violet-500/45 transition-all shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold font-heading text-white leading-snug group-hover:text-violet-300 transition-colors">
                    {cert.name}
                  </h3>
                </div>

                {/* Footer: Issuer & Verify Button (renders ONLY when verifyUrl is set) */}
                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                      Issuer
                    </span>
                    <span className="font-medium text-neutral-300">
                      {cert.issuer}
                    </span>
                  </div>

                  {/* Render Verify button ONLY when verifyUrl is set */}
                  {cert.verifyUrl ? (
                    <Link
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/30 hover:bg-violet-500/20 text-xs font-semibold text-violet-300 transition-colors"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  ) : (
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#050507] border border-white/[0.08] text-[10px] font-mono text-neutral-500">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>Certified</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
