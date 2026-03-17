import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

const STATS_IMGS = [
  {
    label: 'GitHub Stats',
    src: 'https://github-readme-stats.vercel.app/api?username=vikassm0007-arch&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1f3c&title_color=00f5ff&icon_color=bf5af2&text_color=e2e8f0',
  },
  {
    label: 'Top Languages',
    src: 'https://github-readme-stats.vercel.app/api/top-langs/?username=vikassm0007-arch&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1f3c&title_color=00f5ff&text_color=e2e8f0',
  },
  {
    label: 'Streak Stats',
    src: 'https://streak-stats.demolab.com/?user=vikassm0007-arch&theme=tokyonight&hide_border=true&background=0d1f3c&ring=00f5ff&fire=bf5af2&currStreakLabel=00f5ff',
  },
]

export default function GitHubStats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="github" className="relative py-28 px-6">
      <div className="absolute inset-0 cyber-grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs mb-5"
            style={{
              border: '1px solid rgba(0,245,255,0.2)',
              background: 'rgba(0,245,255,0.05)',
              color: '#00f5ff',
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.15em',
            }}
          >
            // 04. GITHUB_STATS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title gradient-text"
          >
            GitHub Activity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto text-sm"
          >
            My contributions, streaks, and language breakdown — live from GitHub.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATS_IMGS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card p-4 flex flex-col items-center gap-3"
            >
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{stat.label}</span>
              <img
                src={stat.src}
                alt={stat.label}
                loading="lazy"
                className="w-full rounded-lg"
                style={{ border: '1px solid rgba(0,245,255,0.1)' }}
              />
            </motion.div>
          ))}
        </div>

        {/* GitHub profile link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/vikassm0007-arch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono text-slate-400 hover:text-[#00f5ff] transition-colors underline underline-offset-4"
          >
            github.com/vikassm0007-arch ↗
          </a>
        </motion.div>
      </div>
    </section>
  )
}
