import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiServer, FiCpu, FiBookOpen, FiGlobe } from 'react-icons/fi'

const skills = [
  { icon: <FiCode size={22} />, title: 'DSA & Problem Solving', desc: 'Mastering algorithms in Java — Arrays, Trees, Graphs, DP and more.', color: '#00f5ff' },
  { icon: <FiServer size={22} />, title: 'Backend Development', desc: 'Building REST APIs and server-side logic with Node.js basics.', color: '#bf5af2' },
  { icon: <FiCpu size={22} />, title: 'System Design', desc: 'Learning scalable architectures, databases and distributed systems.', color: '#39ff14' },
  { icon: <FiBookOpen size={22} />, title: 'Core CS Fundamentals', desc: 'DBMS, OS, CN and OOP — the bedrock of every great engineer.', color: '#ff2d78' },
  { icon: <FiGlobe size={22} />, title: 'Web Development', desc: 'Crafting fullstack experiences with HTML, CSS, JS and React.', color: '#007aff' },
]

function SkillCard({ icon, title, desc, color, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass-card p-6 flex gap-4 items-start group"
    >
      <div
        className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center mt-1 transition-all duration-300 group-hover:scale-110"
        style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
      >
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-white mb-1 text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

function Terminal() {
  return (
    <div className="glass-card overflow-hidden">
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,245,255,0.1)]"
        style={{ background: 'rgba(0,0,0,0.3)' }}>
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-slate-500 font-mono">about_vikas.sh</span>
      </div>
      {/* Terminal body */}
      <div className="p-5 font-mono text-sm space-y-2">
        {[
          { prompt: '$ ', text: 'cat about.txt', color: '#00f5ff' },
          { divider: true },
          { label: 'Name', value: 'Vikas S Mirji', color: '#00f5ff' },
          { label: 'Degree', value: 'B.E. Computer Science (Pre-Final Year)', color: '#bf5af2' },
          { label: 'College', value: 'SGBIT, Belagavi', color: '#39ff14' },
          { label: 'Location', value: 'Karnataka, India', color: '#ff2d78' },
          { label: 'Focus', value: 'DSA · Backend · System Design', color: '#007aff' },
          { label: 'Status', value: '🟢 Learning & Building', color: '#39ff14' },
          { divider: true },
          { prompt: '$ ', text: 'echo "Turning ideas into code, one commit at a time."', color: '#00f5ff' },
          { text: '"Turning ideas into code, one commit at a time."', color: '#e2e8f0' },
        ].map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={`flex gap-2 text-xs md:text-sm ${line.divider ? 'my-3 border-b border-slate-700/50' : ''}`}
          >
            {line.prompt && <span style={{ color: '#39ff14' }}>{line.prompt}</span>}
            {line.label && <span className="text-slate-500 w-24 flex-shrink-0">{line.label}:</span>}
            {line.text && !line.divider && <span style={{ color: line.color || '#e2e8f0' }}>{line.text}</span>}
            {line.value && <span style={{ color: line.color || '#e2e8f0' }}>{line.value}</span>}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs mb-5"
            style={{
              border: '1px solid rgba(0,245,255,0.2)',
              background: 'rgba(0,245,255,0.05)',
              color: '#00f5ff',
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.15em',
            }}
          >
            // 01. ABOUT_ME
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title gradient-text"
          >
            Who Am I?
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Terminal />

            {/* Bio text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-slate-400 leading-relaxed text-sm md:text-base"
            >
              I'm a <span className="text-[#00f5ff] font-medium">Pre-Final Year Computer Science</span> student at SGBIT with a strong passion for building <span className="text-[#bf5af2] font-medium">scalable software</span> and real-world applications. I love solving complex problems and constantly pushing my limits through code.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-slate-400 leading-relaxed text-sm md:text-base"
            >
              Currently sharpening my <span className="text-[#39ff14] font-medium">Data Structures & Algorithms in Java</span> while exploring Backend Development and System Design fundamentals. My goal is to become a world-class Software Engineer.
            </motion.p>
          </motion.div>

          {/* Skill cards */}
          <div className="grid gap-4">
            {skills.map((s, i) => (
              <SkillCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
