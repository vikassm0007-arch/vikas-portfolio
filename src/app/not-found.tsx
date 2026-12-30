import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-white flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute w-96 h-96 bg-blue-brand/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-md space-y-6">
        {/* Monogram */}
        <div className="w-16 h-16 rounded-2xl bg-surface border border-neutral-800 flex items-center justify-center font-heading font-bold text-2xl text-white mx-auto shadow-glow">
          <span className="bg-gradient-to-r from-blue-brand to-violet-brand bg-clip-text text-transparent">
            VM
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl sm:text-7xl font-bold font-heading tracking-tight text-white">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-neutral-200">
            Page Not Found
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            The page or resource you are looking for does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-brand hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-glow transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
