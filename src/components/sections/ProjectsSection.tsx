"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { projectsList, Project } from "@/data/content";
import { GithubIcon } from "@/components/icons";
import {
  Sparkles,
  ShieldCheck,
  Search,
  MessageSquareCode,
  ExternalLink,
  X,
  CheckCircle2,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";

interface ProjectMeta {
  icon: LucideIcon;
  badgeType: "Collaborative / Internship" | "Individual";
  accent: string;
  cover: string;
}

const PROJECT_META: Record<string, ProjectMeta> = {
  accessai: {
    icon: Sparkles,
    badgeType: "Individual",
    accent: "#38BDF8",
    cover: "/images/projects/accessai-v2.jpg",
  },
  "digital-subsidy-platform": {
    icon: ShieldCheck,
    badgeType: "Collaborative / Internship",
    accent: "#34D399",
    cover: "/images/projects/digital-subsidy-platform-v2.jpg",
  },
  "scheme-check-app": {
    icon: Search,
    badgeType: "Individual",
    accent: "#F59E0B",
    cover: "/images/projects/scheme-check-app-v2.jpg",
  },
  "intervue-ai": {
    icon: MessageSquareCode,
    badgeType: "Individual",
    accent: "#A78BFA",
    cover: "/images/projects/intervue-ai-v2.jpg",
  },
};

function ProjectThumbnail({
  cover,
  alt,
  accent,
  large = false,
}: {
  cover: string;
  alt: string;
  accent: string;
  large?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#07070B] border-b border-white/[0.06] ${
        large ? "h-56 sm:h-64" : "aspect-[16/9]"
      }`}
    >
      <Image
        src={cover}
        alt={alt}
        fill
        sizes={large ? "(max-width: 768px) 100vw, 672px" : "(max-width: 768px) 100vw, 560px"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle accent sheen on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accent}22 0%, transparent 70%)`,
        }}
      />

      {/* Bottom fade into dark card body */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B10] via-[#0B0B10]/45 to-transparent pointer-events-none" />
    </div>
  );
}

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const meta = PROJECT_META[project.id] || {
    icon: Sparkles,
    badgeType: "Individual",
    accent: "#8B5CF6",
    cover: "/images/projects/intervue-ai-v2.jpg",
  };
  const Icon = meta.icon;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);
  const glareBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(139,92,246,0.14) 0%, transparent 55%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="relative rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/45 transition-colors overflow-hidden cursor-pointer flex flex-col justify-between group"
    >
      {/* Subtle glare overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{ background: glareBg }}
      />

      <div>
        {/* Thumbnail area with top-left mini icon chip (matches Screenshot 5) */}
        <div className="relative">
          <ProjectThumbnail cover={meta.cover} alt={project.name} accent={meta.accent} />
          <div className="absolute top-3.5 left-3.5 z-10 w-8 h-8 rounded-lg bg-[#050507]/85 backdrop-blur-md border border-white/10 flex items-center justify-center">
            <Icon className="w-4 h-4 text-white" />
          </div>
          {meta.badgeType === "Collaborative / Internship" && (
            <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-[#050507]/85 backdrop-blur-md border border-emerald-500/35 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
              Internship
            </span>
          )}
        </div>

        {/* Body matching Screenshot 5 */}
        <div className="p-6 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white group-hover:text-[#A78BFA] transition-colors leading-snug">
              {project.name}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
          </div>

          <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer: Pill tech tags + conditional links */}
      <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.10] text-[11px] font-body text-neutral-300"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.github || project.live) && (
          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub`}
                className="p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:border-violet-500/50 text-neutral-300 hover:text-white transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </Link>
            )}
            {project.live && (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/15 border border-violet-500/40 hover:bg-violet-500/25 text-[11px] font-medium text-violet-200 transition-colors"
              >
                <span>Live</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const meta = PROJECT_META[project.id] || {
    icon: Sparkles,
    badgeType: "Individual",
    accent: "#8B5CF6",
    cover: "/images/projects/intervue-ai-v2.jpg",
  };
  const Icon = meta.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 18 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 18 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl bg-[#0B0B10] border border-white/15 shadow-2xl overflow-hidden my-8"
      >
        {/* Top visual preview */}
        <div className="relative">
          <ProjectThumbnail cover={meta.cover} alt={project.name} accent={meta.accent} large />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[#050507]/85 border border-white/15 text-neutral-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 z-20 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#050507]/90 border border-white/15 flex items-center justify-center">
              <Icon className="w-5 h-5" style={{ color: meta.accent }} />
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#050507]/90 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-neutral-300">
              {meta.badgeType}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif text-white leading-tight">
              {project.name}
            </h3>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              Key Features
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#050507] border border-white/[0.07] text-xs sm:text-sm text-neutral-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-neutral-200 font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer buttons */}
        <div className="px-6 sm:px-8 py-4 border-t border-white/[0.07] bg-[#08080D] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/15 hover:border-violet-500/50 text-xs font-semibold text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Code</span>
              </Link>
            )}
            {project.live && (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-brand hover:bg-violet-600 text-xs font-semibold text-white shadow-glow-violet transition-colors"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-14 relative z-10">
        {/* Header matching Screenshot 5 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
            Featured Work<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
            A curated selection of projects exploring artificial intelligence,
            accessibility, full-stack platforms, and problem-solving.
          </p>
        </motion.div>

        {/* 2-Column Editorial Card Grid matching Screenshot 5 */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
          style={{ perspective: 1200 }}
        >
          {projectsList.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
