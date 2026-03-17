import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'
import { Link } from 'react-scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative py-10 px-6 border-t border-[rgba(0,245,255,0.08)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="text-xl font-black gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          &lt;VM /&gt;
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-600 font-mono text-center">
          © {year} Vikas S Mirji — Built with React & Framer Motion
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-5">
          {[
            { href: 'https://www.linkedin.com/in/vikas-sm-5469013a1/', icon: <FaLinkedin size={18} />, color: '#007aff', label: 'LinkedIn' },
            { href: 'mailto:vikassm0007@gmail.com', icon: <FaEnvelope size={18} />, color: '#00f5ff', label: 'Email' },
            { href: 'https://github.com/vikassm0007-arch', icon: <FaGithub size={18} />, color: '#bf5af2', label: 'GitHub' },
          ].map(({ href, icon, color, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color }}
              className="text-slate-600 hover:text-slate-200 transition-colors"
              aria-label={label}
            >
              {icon}
            </motion.a>
          ))}
        </div>

        {/* Back to top */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0,245,255,0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-[#00f5ff]"
          style={{
            background: 'rgba(0,245,255,0.08)',
            border: '1px solid rgba(0,245,255,0.3)',
          }}
          aria-label="Back to top"
        >
          <FiArrowUp size={18} />
        </motion.button>
      </div>
    </footer>
  )
}
