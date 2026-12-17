import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="08 / Contact & Availability"
          title="Let's build reliable"
          highlight="releases together."
          subtitle="Available for full-time roles and contract engagements in Quality Engineering, Project Management, Release Management, Scrum Leadership, and AI-Assisted QA."
          align="center"
        />

        <div className="glass-card rounded-2xl p-6 sm:p-10 text-center space-y-7 border border-cyan-400/25">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {PROFILE.availability}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow hover:translate-y-[-2px] transition-transform"
            >
              <Mail className="w-4 h-4" />
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold glass-card text-ink hover:border-cyan-400/50 transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-accent-cyan" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold glass-card text-ink hover:border-purple-400/50 transition-colors"
            >
              <Download className="w-4 h-4 text-accent-purple" />
              Download Resume PDF
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              Quick View
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap justify-center gap-4">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent-cyan transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent-cyan transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PROFILE.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent-cyan transition-colors"
            >
              Upwork
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
