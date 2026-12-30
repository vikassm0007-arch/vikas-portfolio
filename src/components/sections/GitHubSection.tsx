"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/content";
import { GithubIcon } from "@/components/icons";
import {
  ExternalLink,
  FolderGit2,
  AlertCircle,
  Code2,
} from "lucide-react";

interface RepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Java: "#B07219",
  HTML: "#E34C26",
  CSS: "#563D7C",
  SQL: "#E38C00",
  C: "#555555",
  "C++": "#F34B7D",
};

export default function GitHubSection() {
  const [repos, setRepos] = useState<RepoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchRepos() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          "https://api.github.com/users/vikassm0007-arch/repos?sort=updated&per_page=12",
          {
            headers: {
              Accept: "application/vnd.github.v3+json",
            },
          }
        );

        if (!res.ok) {
          throw new Error(`GitHub API returned status ${res.status}`);
        }

        const data: RepoItem[] = await res.json();
        if (isMounted) {
          // Filter out forks
          const nonForks = data.filter((r) => !r.fork);
          setRepos(nonForks);
          setLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load GitHub repositories"
          );
          setLoading(false);
        }
      }
    }

    fetchRepos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="github" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-violet-500/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
              Open Source &amp; Codebase
            </p>
            <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white">
              Live GitHub Activity<span className="text-violet-brand">.</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
              Real-time repository feed fetched directly from GitHub (excluding forks),
              showcasing open-source implementations and ongoing engineering projects.
            </p>
          </motion.div>

          {/* GitHub Profile Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0B0B10] border border-white/[0.10] hover:border-violet-500/50 text-xs sm:text-sm font-medium text-white transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Explore GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
          </motion.div>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface border border-neutral-800 space-y-4 animate-pulse"
              >
                <div className="flex items-center justify-between">
                  <div className="h-5 w-32 bg-neutral-800 rounded" />
                  <div className="h-4 w-4 bg-neutral-800 rounded" />
                </div>
                <div className="space-y-2">
                  <div className="h-3.5 w-full bg-neutral-800/80 rounded" />
                  <div className="h-3.5 w-4/5 bg-neutral-800/80 rounded" />
                </div>
                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                  <div className="h-4 w-20 bg-neutral-800 rounded" />
                  <div className="h-4 w-12 bg-neutral-800 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error Fallback */}
        {error && !loading && (
          <div className="p-8 rounded-2xl bg-surface border border-red-900/30 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-red-950/50 border border-red-800/50 flex items-center justify-center mx-auto text-red-400">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white font-heading">
                Unable to load live repositories
              </h3>
              <p className="text-xs text-neutral-400">
                GitHub API rate limits may be temporarily reached. You can view all repositories
                directly on GitHub.
              </p>
            </div>
            <Link
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-brand hover:bg-violet-600 text-xs font-semibold text-white transition-all shadow-glow-violet"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Visit @vikassm0007-arch</span>
            </Link>
          </div>
        )}

        {/* Live Repositories Grid */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => {
              const langColor = repo.language
                ? LANGUAGE_COLORS[repo.language] || "#8B5CF6"
                : null;

              return (
                <Link
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/45 transition-all flex flex-col justify-between gap-5 group shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <FolderGit2 className="w-4 h-4 text-violet-400 shrink-0" />
                        <h3 className="text-base font-bold font-heading text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                          {repo.name}
                        </h3>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors shrink-0" />
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                      {repo.description || "Open-source software project by Vikas S Mirji."}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400">
                    {/* Language Badge */}
                    {repo.language ? (
                      <div className="flex items-center gap-1.5 font-mono text-[11px]">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: langColor || "#477BFF" }}
                        />
                        <span>{repo.language}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
                        <Code2 className="w-3 h-3" />
                        <span>Code</span>
                      </div>
                    )}

                    <span className="text-[10px] font-mono text-neutral-500">
                      View on GitHub &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty state fallback */}
        {!loading && !error && repos.length === 0 && (
          <div className="text-center py-12 text-neutral-400 text-sm">
            No public non-fork repositories found. Visit{" "}
            <Link
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 hover:underline"
            >
              GitHub profile
            </Link>{" "}
            to see all activity.
          </div>
        )}
      </div>
    </section>
  );
}
