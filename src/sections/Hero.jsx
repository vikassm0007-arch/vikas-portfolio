import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import TypingEffect from '../components/TypingEffect'

const floatVariants = {
  animate: {
    y: [0, -16, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid-bg"
      style={{ zIndex: 1 }}
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }} />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #bf5af2, transparent)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs tracking-widest uppercase"
          style={{
            border: '1px solid rgba(0,245,255,0.3)',
            background: 'rgba(0,245,255,0.05)',
            color: '#00f5ff',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
          Available for Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight"
          style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '-0.02em' }}
        >
          <span className="gradient-text animate-gradient-x"
            style={{
              background: 'linear-gradient(135deg, #00f5ff 0%, #bf5af2 50%, #ff2d78 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%',
            }}
          >
            Vikas S Mirji
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl mb-4 tracking-wide"
        >
          Aspiring Software Developer &nbsp;|&nbsp; Computer Science Engineer
        </motion.p>

        {/* Typing Skill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl mb-12 h-8"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          <span className="text-slate-500">&gt; </span>
          <TypingEffect />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <Link to="projects" smooth duration={600} offset={-80}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-neon-solid"
            >
              <FaGithub size={16} />
              View Projects
            </motion.button>
          </Link>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#"
            onClick={(e) => { e.preventDefault(); alert('Resume download would be available after deployment!') }}
            className="btn-neon"
          >
            <FiDownload size={16} />
            Download Resume
          </motion.a>

          <Link to="contact" smooth duration={600} offset={-80}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-neon"
              style={{ borderColor: '#bf5af2', color: '#bf5af2' }}
            >
              <FiMail size={16} />
              Contact Me
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center gap-10 flex-wrap"
        >
          {[
            { value: '10+', label: 'Projects Built' },
            { value: '200+', label: 'DSA Problems' },
            { value: '3+', label: 'Tech Stacks' },
            { value: '∞', label: 'Curiosity' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>{value}</div>
              <div className="text-xs text-slate-500 mt-1 tracking-wider uppercase">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
          style={{ cursor: 'none' }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Scroll</span>
          <FiArrowDown className="text-[#00f5ff]" size={20} />
        </motion.div>
      </div>
    </section>
  )
}
