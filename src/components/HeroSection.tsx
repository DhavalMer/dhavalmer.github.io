import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const UpworkMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M18.56 14.37c-1.18 0-2.29-.48-3.17-1.27l.31-1.46.01-.06c.29-1.61 1.19-4.32 3.96-4.32 1.85 0 3.35 1.5 3.35 3.36 0 2.07-1.56 3.75-4.46 3.75zm0-9.11c-2.66 0-4.72 1.73-5.57 4.58-.99-1.49-1.73-3.27-2.16-4.76H8.62v5.69c0 1.48-1.2 2.68-2.68 2.68s-2.68-1.2-2.68-2.68V5.08H1.05v5.69c0 2.7 2.19 4.89 4.89 4.89s4.89-2.19 4.89-4.89V9.82c.49 1.02 1.11 2.08 1.87 3.04l-1.59 7.45h2.26l1.15-5.38c1 .64 2.18 1.02 3.45 1.02 3.37 0 6.08-2.69 6.08-6.01 0-3.33-2.55-5.68-5.49-5.68z" />
  </svg>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 5, y: px * 5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="home" className="relative pt-10 pb-8 sm:pt-14 sm:pb-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-cyan font-semibold">
                {PROFILE.headline}
              </p>

              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-[1.05]">
                Dhavalkumar <span className="gradient-text">Mer</span>
              </h1>

              {/* Animated Role Line */}
              <div className="flex flex-wrap items-baseline gap-2 pt-1 text-lg sm:text-xl font-display font-medium text-ink-muted">
                <span>Operating as</span>
                <div className="relative inline-flex items-baseline min-w-[260px] sm:min-w-[300px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="text-blue-600 dark:text-cyan-300 font-semibold"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
              {PROFILE.valueProposition}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-glow hover:translate-y-[-2px] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold glass-card text-ink hover:border-cyan-400/50 hover:translate-y-[-2px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-4 h-4 text-accent-cyan" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-medium text-ink-muted hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FileText className="w-4 h-4 text-accent-purple" />
                Quick View
              </button>
            </div>

            {/* Social & Meta Row */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium glass-card text-ink-muted hover:text-ink hover:border-blue-400/50 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-accent-blue" />
                LinkedIn
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium glass-card text-ink-muted hover:text-ink hover:border-cyan-400/50 transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-accent-cyan" />
                GitHub
              </a>
              <a
                href={PROFILE.links.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium glass-card text-ink-muted hover:text-ink hover:border-emerald-400/50 transition-colors"
              >
                <UpworkMark className="w-3.5 h-3.5 text-emerald-500" />
                Upwork
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted sm:ml-2">
                <MapPin className="w-3.5 h-3.5 text-accent-purple" />
                {PROFILE.location} · Remote US Healthcare SaaS
              </span>
            </div>
          </motion.div>

          {/* Right Column: Original Quality Command & Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div
              className="relative"
              style={{ perspective: '1000px' }}
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
            >
              {/* Subtle glow behind card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-cyan-400/15 to-purple-500/20 blur-2xl opacity-70"
              />

              <div
                className="relative glass-card rounded-2xl p-6 space-y-5 border border-slate-200/80 dark:border-slate-700/70 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                {/* Top Header Bar */}
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-ink-muted pb-3 border-b border-slate-200/70 dark:border-slate-800/80">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-accent-cyan" />
                    QA &amp; Delivery Snapshot
                  </span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-accent-cyan font-semibold">
                    5+ YRS IT
                  </span>
                </div>

                {/* Portrait Image + Role Summary */}
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-24 rounded-2xl shrink-0 border border-cyan-400/45 bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-purple-600/20 overflow-hidden shadow-md">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} — Senior QA Engineer and Release Manager`}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                    />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h2 className="font-display text-lg font-bold text-ink">
                      QA, PM &amp; Release Lead
                    </h2>
                    <p className="text-xs text-ink-muted leading-snug">
                      Bridging QA rigor, multi-project delivery &amp; reliable SaaS releases.
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 pt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Clinical &amp; Billing · ~20 Team Scale
                    </div>
                  </div>
                </div>

                {/* Verified Telemetry Snapshot */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl p-3 bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800/80">
                    <p className="text-[11px] font-mono text-ink-muted uppercase">CI Optimization</p>
                    <p className="font-display text-lg font-bold text-ink mt-0.5">
                      47m <span className="text-accent-cyan">→ &lt;20m</span>
                    </p>
                    <p className="text-[11px] text-ink-muted">Parallel GitHub Actions</p>
                  </div>

                  <div className="rounded-xl p-3 bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800/80">
                    <p className="text-[11px] font-mono text-ink-muted uppercase">Collaboration</p>
                    <p className="font-display text-lg font-bold text-ink mt-0.5">
                      US <span className="text-accent-purple">CEO Direct</span>
                    </p>
                    <p className="text-[11px] text-ink-muted">Healthcare SaaS Remote</p>
                  </div>
                </div>

                {/* Focus Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Manual & E2E QA', 'API Security', 'Hybrid POM', 'JIRA & Scrum', 'Release Gates'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-blue-500/10 text-accent-blue dark:text-blue-300 border border-blue-500/20"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
