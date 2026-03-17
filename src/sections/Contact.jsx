import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import { FiSend, FiUser, FiAtSign, FiMessageSquare } from 'react-icons/fi'

const socials = [
  {
    icon: <FaLinkedin size={22} />,
    label: 'LinkedIn',
    handle: 'vikas-sm-5469013a1',
    href: 'https://www.linkedin.com/in/vikas-sm-5469013a1/',
    color: '#007aff',
  },
  {
    icon: <FaEnvelope size={22} />,
    label: 'Email',
    handle: 'vikassm0007@gmail.com',
    href: 'mailto:vikassm0007@gmail.com',
    color: '#00f5ff',
  },
  {
    icon: <FaGithub size={22} />,
    label: 'GitHub',
    handle: 'vikassm0007-arch',
    href: 'https://github.com/vikassm0007-arch',
    color: '#bf5af2',
  },
]

function SocialCard({ icon, label, handle, href, color, index }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass-card p-6 flex items-center gap-5 group"
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
        style={{
          background: `${color}18`,
          color,
          border: `1px solid ${color}30`,
          boxShadow: `0 0 20px ${color}20`,
        }}
      >
        {icon}
      </div>
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-widest mb-0.5 font-mono">{label}</div>
        <div className="text-slate-200 font-medium text-sm group-hover:text-white transition-colors">{handle}</div>
      </div>
      <div className="ml-auto text-slate-600 group-hover:text-slate-300 transition-colors text-lg">↗</div>
    </motion.a>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submitting
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="absolute inset-0 cyber-grid-bg opacity-40 pointer-events-none" />

      {/* Gradient orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff, #bf5af2)' }} />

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
            // 06. CONTACT
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title gradient-text"
          >
            Let's Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-slate-400 max-w-xl mx-auto text-sm"
          >
            Open to internship opportunities, collaborations, or just a friendly tech chat. Reach out!
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-6">
              Find me on
            </h3>
            {socials.map((s, i) => (
              <SocialCard key={s.label} {...s} index={i} />
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-6">
                Send a message
              </h3>

              {sent ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <div className="text-5xl">🎉</div>
                  <div className="text-[#00f5ff] font-bold text-lg" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    Message Sent!
                  </div>
                  <p className="text-slate-400 text-sm">Thanks for reaching out! I'll get back to you soon.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 text-xs text-slate-500 underline underline-offset-4 hover:text-slate-300 transition-colors"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      className="form-input pl-11"
                    />
                  </div>

                  <div className="relative">
                    <FiAtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      required
                      className="form-input pl-11"
                    />
                  </div>

                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-4 text-slate-500" size={16} />
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Your Message..."
                      required
                      rows={5}
                      className="form-input pl-11 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-neon-solid flex items-center justify-center gap-2 py-4"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-dark border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
