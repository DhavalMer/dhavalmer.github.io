import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, CheckCircle2, ChevronRight } from 'lucide-react';
import { TIMELINE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export const TimelineSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(TIMELINE[0].id);
  const activeEntry = TIMELINE.find((t) => t.id === selectedId) ?? TIMELINE[0];

  return (
    <section id="experience" className="py-14 sm:py-16 bg-surface-soft/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 / Career Progression"
          title="From QA foundation to"
          highlight="release leadership."
          subtitle="Select any milestone to explore how ownership expanded from foundational quality assurance to Scrum Master and Release Manager."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Milestone Selector */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Career milestones">
            {TIMELINE.map((entry, idx) => {
              const isSelected = entry.id === selectedId;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(entry.id)}
                  className={`w-full text-left rounded-2xl p-5 transition-all border focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'glass-card border-cyan-400/60 shadow-glow'
                      : 'bg-surface-card/40 border-slate-200/60 dark:border-slate-800/70 hover:border-slate-400/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan font-semibold">
                          0{TIMELINE.length - idx} · {entry.period}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-500/10 text-accent-purple border border-purple-500/20 font-medium">
                          {entry.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink">{entry.role}</h3>
                      <p className="text-xs text-ink-muted">{entry.context}</p>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-accent-cyan translate-x-0.5' : 'text-ink-muted'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeEntry.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-cyan-500/25"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-slate-800/80">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-cyan mb-2">
                      <Briefcase className="w-3.5 h-3.5" />
                      {activeEntry.period}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-ink">{activeEntry.role}</h3>
                    <p className="text-sm text-accent-blue dark:text-blue-300 font-medium mt-1">
                      {activeEntry.context}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
                    {activeEntry.badge}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {activeEntry.summary}
                </p>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                    Key Responsibilities &amp; Impact
                  </h4>
                  <ul className="space-y-2.5">
                    {activeEntry.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  {activeEntry.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="text-xs font-medium px-3 py-1 rounded-lg bg-surface-soft border border-slate-200/80 dark:border-slate-700/70 text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
