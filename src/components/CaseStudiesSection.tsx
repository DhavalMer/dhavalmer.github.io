import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Lightbulb, ShieldAlert, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  type CaseStudy,
  type CaseStudyCategory,
} from '../data/caseStudies';
import { SectionHeader } from './SectionHeader';

export const CaseStudiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CaseStudyCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filtered =
    activeCategory === 'All'
      ? showAll
        ? CASE_STUDIES
        : CASE_STUDIES.slice(0, 4)
      : CASE_STUDIES.filter((cs) => cs.category === activeCategory);

  useEffect(() => {
    if (!selectedStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStudy]);

  return (
    <section id="case-studies" className="py-14 sm:py-16 bg-surface-soft/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="05 / Detailed Case Studies"
          title="Real engineering &"
          highlight="delivery case studies."
          subtitle="Click any case study to inspect the business challenge, my responsibilities, testing approach, verified outcomes, and lessons learned. Client specifics are generalized to protect confidentiality."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter case studies by category">
          {CASE_STUDY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'glass-card text-ink-muted hover:text-ink hover:border-cyan-400/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            activeCategory === 'All' && !showAll ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filtered.map((study, idx) => (
            <motion.button
              key={study.id}
              type="button"
              onClick={() => setSelectedStudy(study)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="group text-left glass-card rounded-2xl p-5 flex flex-col justify-between hover:border-cyan-400/50 hover:translate-y-[-3px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan font-semibold">
                    Case Study {study.number}
                  </span>
                  <span className="p-1.5 rounded-lg bg-surface-soft text-accent-cyan group-hover:bg-cyan-500/15 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-blue-500/10 text-accent-blue dark:text-blue-300 border border-blue-500/20 mb-2.5">
                  {study.impactPill}
                </span>

                <h3 className="font-display text-lg sm:text-xl font-bold text-ink group-hover:text-accent-cyan transition-colors leading-snug">
                  {study.title}
                </h3>

                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{study.tagline}</p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2.5 w-full">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded bg-surface-soft text-ink-muted border border-slate-200/70 dark:border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cyan">
                  Read full breakdown <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {activeCategory === 'All' && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass-card text-ink hover:border-cyan-400/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {showAll
                ? 'Show Top 4 Featured Case Studies'
                : 'Show All 8 Case Studies (+ API Security, Release Mgmt, CI/CD 47m → <20m, JIRA Delivery)'}
            </button>
          </div>
        )}

        <p className="mt-5 text-xs text-ink-muted">
          Note: All case studies describe generalized architectures, QA workflows, and verified responsibilities while excluding confidential client data.
        </p>
      </div>

      {/* Deep-Dive Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto thin-scroll glass-card rounded-2xl p-6 sm:p-8 border border-cyan-400/35 space-y-6 my-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold">
                      Case Study {selectedStudy.number} · {selectedStudy.category}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-accent-blue dark:text-blue-300 border border-blue-500/20">
                      {selectedStudy.impactPill}
                    </span>
                  </div>
                  <h3 id="case-study-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    {selectedStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close case study details"
                  className="p-2 rounded-lg border border-slate-300/70 dark:border-slate-700 text-ink-muted hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold mb-1.5">
                    Project Overview
                  </h4>
                  <p className="text-ink-muted">{selectedStudy.overview}</p>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-500 font-semibold mb-1.5 inline-flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Business Challenge
                  </h4>
                  <p className="text-ink-muted">{selectedStudy.businessChallenge}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-2">
                      My Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {selectedStudy.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-ink-muted">
                          <CheckCircle2 className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-2">
                      Testing &amp; Implementation Approach
                    </h4>
                    <ul className="space-y-2">
                      {selectedStudy.approach.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-ink-muted">
                          <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudy.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-surface-soft border border-slate-200/80 dark:border-slate-700 text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-500 font-semibold mb-2">
                    Verified Outcomes
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedStudy.verifiedOutcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-ink-muted">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-purple font-semibold mb-2 inline-flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Lessons Learned
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedStudy.lessonsLearned.map((item) => (
                      <li key={item} className="text-ink-muted">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
