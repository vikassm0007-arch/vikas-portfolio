import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaJava, FaJs, FaHtml5 } from 'react-icons/fa'
import { SiNodedotjs } from 'react-icons/si'

const projects = [
  {
    id: 1,
    title: 'DSA in Java',
    emoji: '⚡',
    description:
      'A comprehensive collection of Data Structures & Algorithms problems solved in Java. Covers the most common patterns with well-commented solutions for interview preparation.',
    tags: ['Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Graphs'],
    tech: [<FaJava key="java" />, <span key="j" className="text-xs font-mono">Java</span>],
    github: 'https://github.com/vikassm0007-arch',
    demo: '#',
    color: '#00f5ff',
    gradient: 'from-[#00f5ff]/10 to-[#007aff]/10',
    number: '01',
  },
  {
    id: 2,
    title: 'Full Stack Web App',
    emoji: '🌐',
    description:
      'A full stack web application demonstrating CRUD operations and RESTful backend APIs. Features user authentication, dynamic UI rendering and database integration.',
    tags: ['CRUD', 'REST API', 'Full Stack'],
    tech: [<FaHtml5 key="html" />, <FaJs key="js" />, <SiNodedotjs key="node" />],
    github: 'https://github.com/vikassm0007-arch',
    demo: '#',
    color: '#bf5af2',
    gradient: 'from-[#bf5af2]/10 to-[#ff2d78]/10',
    number: '02',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    emoji: '🚀',
    description:
      'This very portfolio — a personal developer portfolio website showcasing projects, skills, and achievements, built with cutting-edge web technologies and modern design.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    tech: [<FaHtml5 key="html" />, <FaJs key="js" />],
    github: 'https://github.com/vikassm0007-arch',
    demo: '#',
    color: '#39ff14',
    gradient: 'from-[#39ff14]/10 to-[#007aff]/10',
    number: '03',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="glass-card overflow-hidden group relative"
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Top decorative bar */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

      <div className="relative z-10 p-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{project.emoji}</span>
            <div>
              <div className="text-xs font-mono text-slate-500 mb-0.5"
                style={{ color: project.color }}
              >
                Project {project.number}
              </div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {project.title}
              </h3>
            </div>
          </div>
          {/* Links */}
          <div className="flex gap-3">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: project.color }}
              className="text-slate-500 hover:text-white transition-colors"
              title="GitHub"
            >
              <FaGithub size={20} />
            </motion.a>
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-slate-500 hover:text-white transition-colors"
              title="Live Demo"
            >
              <FaExternalLinkAlt size={16} />
            </motion.a>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-[11px] px-3 py-1 rounded-full font-mono"
              style={{
                background: `${project.color}12`,
                color: project.color,
                border: `1px solid ${project.color}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex gap-3 mt-6">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs px-4 py-2 rounded border transition-all duration-300"
            style={{
              borderColor: `${project.color}40`,
              color: project.color,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = `${project.color}18`
              e.currentTarget.style.boxShadow = `0 0 15px ${project.color}30`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <FaGithub size={14} />
            GitHub
          </a>
          <a
            href={project.demo}
            className="flex items-center gap-2 text-xs px-4 py-2 rounded border border-slate-700 text-slate-400 hover:text-white hover:border-slate-400 transition-all duration-300"
          >
            <FaExternalLinkAlt size={12} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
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
            // 03. PROJECTS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title gradient-text"
          >
            What I've Built
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto text-sm"
          >
            A selection of projects that demonstrate my skills and learning journey.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* More on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/vikassm0007-arch"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon inline-flex"
          >
            <FaGithub size={16} />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
