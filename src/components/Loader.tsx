"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onFinish }: { onFinish?: () => void }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      onFinish?.();
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      onFinish?.();
    }, 1700);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] select-none"
        >
          {/* Ambient violet glow */}
          <div className="absolute w-72 h-72 rounded-full bg-violet-500/15 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6">
            {/* VM Monogram SVG Drawing */}
            <svg
              className="w-24 h-24 sm:w-28 sm:h-28"
              viewBox="0 0 140 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="loader-vm-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <filter id="loader-vm-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <motion.path
                d="M 22 25 L 47 78 L 72 25"
                stroke="url(#loader-vm-gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#loader-vm-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 1.05,
                  ease: [0.65, 0, 0.35, 1] as const,
                  opacity: { duration: 0.2 },
                }}
              />

              <motion.path
                d="M 72 78 L 72 25 L 95 56 L 118 25 L 118 78"
                stroke="url(#loader-vm-gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#loader-vm-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0.12,
                  ease: [0.65, 0, 0.35, 1] as const,
                  opacity: { duration: 0.2, delay: 0.12 },
                }}
              />
            </svg>

            {/* Progress line */}
            <div className="w-36 sm:w-44 h-0.5 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-400 to-violet-600 rounded-full shadow-glow-violet"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as const }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-[10px] tracking-[0.3em] text-neutral-400 uppercase font-mono"
            >
              Loading Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
