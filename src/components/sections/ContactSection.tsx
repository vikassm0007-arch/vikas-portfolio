"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/content";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "info" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.fallbackToMailto || !data.success) {
        // Construct mailto link fallback
        const subjectEnc = encodeURIComponent(
          formData.subject || `Portfolio Contact from ${formData.name}`
        );
        const bodyEnc = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        const mailtoUrl = `mailto:${personalInfo.email}?subject=${subjectEnc}&body=${bodyEnc}`;

        setStatus({
          type: "info",
          message: "Opening your default email client to send message...",
        });

        // Trigger mailto link
        window.location.href = mailtoUrl;

        // Clear form after a short delay
        setTimeout(() => {
          setFormData({ name: "", email: "", subject: "", message: "" });
        }, 1000);
      } else {
        setStatus({
          type: "success",
          message: data.message || "Thank you! Your message has been sent successfully.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      // In case of network failure, gracefully fall back to mailto
      const subjectEnc = encodeURIComponent(
        formData.subject || `Portfolio Contact from ${formData.name}`
      );
      const bodyEnc = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subjectEnc}&body=${bodyEnc}`;

      setStatus({
        type: "info",
        message: "Network request redirected to your default email client.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#050507] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-violet-500/[0.06] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 max-w-2xl mx-auto"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-neutral-400">
            Initiate Dialogue
          </p>
          <h2 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-white leading-[1.08]">
            Let&apos;s Build Something Extraordinary<span className="text-violet-brand">.</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            Have a project in mind, an opportunity to discuss, or just want to connect?
            Send me a message directly below or reach out on my channels.
          </p>
        </motion.div>

        {/* Two Columns Grid: Contact Info & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Links & Reach Out Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Direct Email Card */}
            <div className="p-6 rounded-2xl bg-[#0B0B10] border border-white/[0.08] space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#050507] border border-white/[0.08] text-violet-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      Direct Email
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-white font-heading">
                      {personalInfo.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-[#050507] border border-white/[0.08] hover:border-violet-500/50 text-neutral-400 hover:text-white transition-colors"
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="pt-2">
                <Link
                  href={`mailto:${personalInfo.email}`}
                  className="w-full text-center py-2.5 rounded-xl bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-xs font-semibold text-violet-300 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Direct Email</span>
                </Link>
              </div>
            </div>

            {/* Social Links Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* GitHub */}
              <Link
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all flex items-center gap-3 group shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-[#050507] border border-white/[0.08] text-neutral-300 group-hover:text-white group-hover:border-violet-500/50 transition-all">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    GitHub
                  </h4>
                  <span className="text-xs font-semibold text-white group-hover:text-violet-300 transition-colors">
                    @vikassm0007-arch
                  </span>
                </div>
              </Link>

              {/* LinkedIn */}
              <Link
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#0B0B10] border border-white/[0.08] hover:border-violet-500/40 transition-all flex items-center gap-3 group shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-[#050507] border border-white/[0.08] text-[#0077B5] group-hover:border-[#0077B5]/50 transition-all">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    LinkedIn
                  </h4>
                  <span className="text-xs font-semibold text-white group-hover:text-[#0077B5] transition-colors">
                    Vikas S Mirji
                  </span>
                </div>
              </Link>
            </div>

            {/* Location & Status Card */}
            <div className="p-5 rounded-2xl bg-[#0B0B10] border border-white/[0.08] space-y-2">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono">{personalInfo.availability}</span>
              </div>
              <p className="text-xs text-neutral-500">
                Based in Karnataka, India &bull; Open to Remote and On-Site Roles
              </p>
            </div>
          </motion.div>

          {/* Right Column: Working Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0B0B10] border border-white/[0.08] shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">
                Send a Direct Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                    >
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/[0.10] focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-white placeholder-neutral-500 transition-colors outline-none"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                    >
                      Your Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/[0.10] focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-white placeholder-neutral-500 transition-colors outline-none"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/[0.10] focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-white placeholder-neutral-500 transition-colors outline-none"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-neutral-400"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Hello Vikas, I came across your portfolio and would like to discuss..."
                    className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/[0.10] focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-white placeholder-neutral-500 transition-colors outline-none resize-none"
                  />
                </div>

                {/* Status Message Notification */}
                {status.type && (
                  <div
                    className={`p-4 rounded-xl flex items-center gap-3 text-xs sm:text-sm ${
                      status.type === "success"
                        ? "bg-emerald-950/40 border border-emerald-800/60 text-emerald-300"
                        : status.type === "info"
                        ? "bg-blue-950/40 border border-blue-800/60 text-blue-300"
                        : "bg-red-950/40 border border-red-800/60 text-red-300"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    ) : status.type === "info" ? (
                      <Mail className="w-4 h-4 shrink-0 text-blue-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-violet-brand hover:bg-violet-600 disabled:opacity-50 text-white text-sm font-semibold tracking-wide flex items-center justify-center gap-2.5 shadow-glow-violet transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
