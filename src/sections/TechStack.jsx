import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import {
  FaJava, FaPython, FaJs, FaHtml5, FaCss3Alt, FaReact, FaNodeJs,
  FaGitAlt, FaGithub, FaLinux,
} from 'react-icons/fa'
import { SiC, SiMysql, SiPostman, SiIntellijidea } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { FiCpu, FiDatabase, FiMonitor, FiWifi, FiLayers } from 'react-icons/fi'

const categories = [
  {
    label: 'Languages',
    color: '#00f5ff',
    items: [
      { icon: <FaJava />, name: 'Java', level: 75 },
      { icon: <FaPython />, name: 'Python', level: 60 },
      { icon: <FaJs />, name: 'JavaScript', level: 65 },
      { icon: <SiC />, name: 'C', level: 55 },
      { icon: <SiMysql />, name: 'SQL', level: 60 },
    ],
  },
  {
    label: 'Web Dev',
    color: '#bf5af2',
    items: [
      { icon: <FaHtml5 />, name: 'HTML', level: 80 },
      { icon: <FaCss3Alt />, name: 'CSS', level: 75 },
      { icon: <FaJs />, name: 'JavaScript', level: 65 },
      { icon: <FaReact />, name: 'React', level: 45, badge: 'Learning' },
      { icon: <FaNodeJs />, name: 'Node.js', level: 40, badge: 'Basics' },
    ],
  },
  {
    label: 'Tools',
    color: '#39ff14',
    items: [
      { icon: <FaGitAlt />, name: 'Git', level: 70 },
      { icon: <FaGithub />, name: 'GitHub', level: 70 },
      { icon: <FaLinux />, name: 'Linux', level: 55 },
      { icon: <VscVscode />, name: 'VS Code', level: 85 },
      { icon: <SiIntellijidea />, name: 'IntelliJ', level: 65 },
      { icon: <SiPostman />, name: 'Postman', level: 50 },
    ],
  },
  {
    label: 'CS Concepts',
    color: '#ff2d78',
    items: [
      { icon: <FiLayers />, name: 'DSA', level: 75 },
      { icon: <FiCpu />, name: 'OOP', level: 80 },
      { icon: <FiDatabase />, name: 'DBMS', level: 65 },
      { icon: <FiMonitor />, name: 'OS', level: 60 },
      { icon: <FiWifi />, name: 'CN', level: 55 },
    ],
  },
]

function TechCard({ icon, name, level, badge, accentColor }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      className="glass-card p-4 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl" style={{ color: accentColor }}>{icon}</span>
          <span className="text-sm font-medium text-slate-200">{name}</span>
        </div>
        {badge && (
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono"
            style={{ background: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}30` }}>
            {badge}
          </span>
        )}
      </div>
      {/* Progress bar */}
      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)` }}
        />
      </div>
      <span className="text-xs text-slate-500 font-mono self-end">{level}%</span>
    </motion.div>
  )
}

function CategorySection({ label, color, items, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-2 h-6 rounded-full" style={{ background: color }} />
        <h3 className="font-bold tracking-widest text-xs uppercase text-slate-400"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          {label}
        </h3>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color}30, transparent)` }} />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map(item => (
          <TechCard key={item.name} {...item} accentColor={color} />
        ))}
      </div>
    </motion.div>
  )
}

export default function TechStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="techstack" className="relative py-28 px-6">
      {/* Background accent */}
      <div className="absolute inset-0 cyber-grid-bg opacity-50 pointer-events-none" />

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
            // 02. TECH_STACK
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title gradient-text"
          >
            Technologies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto text-sm"
          >
            My current toolkit — constantly expanding as I learn and build.
          </motion.p>
        </div>

        <div className="space-y-14">
          {categories.map((cat, i) => (
            <CategorySection key={cat.label} {...cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
