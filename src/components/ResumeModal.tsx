import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto thin-scroll glass-card rounded-2xl p-6 sm:p-8 border border-cyan-400/35 my-auto"
          >
            {/* Action Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200/70 dark:border-slate-800/80">
              <div>
                <h2 id="resume-modal-title" className="font-display text-lg font-bold text-ink">
                  Resume · Dhavalkumar Mer
                </h2>
                <p className="text-xs text-ink-muted">
                  Download the official PDF or print this structured overview directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold glass-card text-ink hover:border-cyan-400/50"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg border border-slate-300/70 dark:border-slate-700 text-ink-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Document */}
            <div id="printable-resume" className="space-y-6 text-sm">
              <div className="border-b border-slate-300/60 dark:border-slate-700/70 pb-4">
                <h3 className="font-display text-2xl font-bold text-ink">{PROFILE.name}</h3>
                <p className="text-sm font-semibold text-accent-cyan mt-0.5">{PROFILE.headline}</p>
                <p className="text-xs text-ink-muted mt-2">
                  {PROFILE.location} · {PROFILE.email} · LinkedIn / GitHub / Upwork
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-2">
                  Professional Summary
                </h4>
                <p className="text-ink-muted leading-relaxed">{PROFILE.valueProposition}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-2">
                  Verified Highlights
                </h4>
                <ul className="space-y-1 text-ink-muted">
                  <li>• 5+ years delivering HIPAA-compliant Healthcare SaaS, telehealth, and multi-client web/mobile platforms.</li>
                  <li>• Lead multi-project execution, Scrum ceremonies, UAT sign-offs, and Tier-2/3 production escalation triage.</li>
                  <li>• Coordinated ~20 cross-functional engineering, UI/UX, and QA team members across sprints.</li>
                  <li>• Architected an AI-assisted Layered/Hybrid POM suite (Java, Selenium, TestNG, Maven, Jenkins, GitHub Actions).</li>
                  <li>• Implemented parallel automation execution, cutting CI runtime from 47 minutes to under 20 minutes.</li>
                  <li>• Collaborated directly with U.S. stakeholders and CEO on Clinical, Billing, and RBAC release readiness.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-3">
                  Experience Progression
                </h4>
                <div className="space-y-4">
                  {TIMELINE.map((role) => (
                    <div key={role.id}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong className="text-ink">{role.role}</strong>
                        <span className="text-xs text-ink-muted">{role.period}</span>
                      </div>
                      <p className="text-xs text-accent-blue dark:text-blue-300">{role.context}</p>
                      <p className="text-xs text-ink-muted mt-1">{role.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-2">
                  Technical Expertise
                </h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-ink-muted">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <strong className="text-ink">{cat.title}:</strong>{' '}
                      {cat.items.map((i) => i.name).join(', ')}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-2">
                  Education, Certifications &amp; Languages
                </h4>
                <ul className="space-y-1 text-xs text-ink-muted">
                  {PROFILE.educationAndCertifications.map((item) => (
                    <li key={item.title}>
                      <strong className="text-ink">{item.title}</strong> — {item.institution}
                    </li>
                  ))}
                  <li>
                    <strong className="text-ink">Languages:</strong> {PROFILE.languages}
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
