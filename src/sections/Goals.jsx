import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { FiTarget, FiCode, FiGitPullRequest, FiBriefcase, FiCheckCircle } from 'react-icons/fi'

const goals = [
  {
    icon: <FiTarget size={20} />,
    title: 'Master Data Structures & Algorithms',
    desc: 'Solve 500+ problems across major patterns — arrays, trees, graphs, DP — to ace technical interviews.',
    color: '#00f5ff',
    status: 'In Progress',
    progress: 40,
  },
  {
    icon: <FiCode size={20} />,
    title: 'Build Full Stack Projects',
    desc: 'Develop 3+ production-ready applications using React, Node.js, and databases like PostgreSQL or MongoDB.',
    color: '#bf5af2',
    status: 'Planning',
    progress: 20,
  },
  {
    icon: <FiGitPullRequest size={20} />,
    title: 'Contribute to Open Source',
    desc: 'Make meaningful contributions to OSS projects, raise PRs, and collaborate with global developers.',
    color: '#39ff14',
    status: 'Exploring',
    progress: 10,
  },
  {
    icon: <FiBriefcase size={20} />,
    title: 'Prepare for SDE Roles',
    desc: 'Crack top product-based company interviews with strong CS fundamentals and problem-solving skills.',
    color: '#ff2d78',
    status: 'Ongoing',
    progress: 30,
  },
]

function GoalCard({ goal, index }) {
  const isEven = index % 2 === 0
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div className={`relative flex items-center gap-6 md:gap-10 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Timeline dot & line */}
      <div className="hidden md:flex flex-col items-center gap-0" style={{ width: 40, flexShrink: 0 }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="w-10 h-10 rounded-full flex items-center justify-center z-10 relative"
          style={{
            background: `${goal.color}18`,
            border: `2px solid ${goal.color}`,
            color: goal.color,
            boxShadow: `0 0 20px ${goal.color}40`,
          }}
        >
          {goal.icon}
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -4 }}
        className="glass-card p-6 flex-1"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 md:hidden">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: `${goal.color}18`, color: goal.color, border: `1px solid ${goal.color}40` }}
            >
              {goal.icon}
            </div>
            <h3 className="font-bold text-white text-base" style={{ fontFamily: 'Orbitron, sans-serif' }}>{goal.title}</h3>
          </div>
          <h3 className="hidden md:block font-bold text-white text-base" style={{ fontFamily: 'Orbitron, sans-serif' }}>{goal.title}</h3>
          <span
            className="flex-shrink-0 text-[11px] px-3 py-1 rounded-full font-mono"
            style={{ background: `${goal.color}15`, color: goal.color, border: `1px solid ${goal.color}30` }}
          >
            {goal.status}
          </span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{goal.desc}</p>

        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={inView ? { width: `${goal.progress}%` } : {}}
              transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
              style={{ background: `linear-gradient(90deg, ${goal.color}, ${goal.color}80)` }}
            />
          </div>
          <span className="text-xs font-mono text-slate-500">{goal.progress}%</span>
        </div>
      </motion.div>
    </div>
  )
}

export default function Goals() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="goals" className="relative py-28 px-6">
      <div className="max-w-4xl mx-auto">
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
            // 05. CURRENT_GOALS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title gradient-text"
          >
            What I'm Chasing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto text-sm"
          >
            My current road map — ambitious goals tracked with honest progress.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-[18px] top-5 bottom-5 w-0.5"
            style={{ background: 'linear-gradient(to bottom, #00f5ff, #bf5af2, #ff2d78, transparent)' }} />

          <div className="space-y-8">
            {goals.map((goal, i) => (
              <GoalCard key={goal.title} goal={goal} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
