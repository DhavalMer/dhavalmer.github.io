import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Bug, FileSearch, ListChecks, Terminal, Zap } from 'lucide-react';
import { AI_WORKFLOWS } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const WORKFLOW_ICONS = [ListChecks, FileSearch, Bot, Bug, Terminal, Zap];

export const AIWorkflowSection: React.FC = () => {
  return (
    <section id="ai-qe" className="py-14 sm:py-16 bg-surface-soft/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="07 / AI-Assisted Quality Engineering"
          title="Human judgment multiplied by"
          highlight="AI workflows."
          subtitle="How I integrate AI tools responsibly across test planning, automation development, defect triage, and API testing—with human verification at every gate."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {AI_WORKFLOWS.map((workflow, idx) => {
            const Icon = WORKFLOW_ICONS[idx % WORKFLOW_ICONS.length];
            return (
              <motion.article
                key={workflow.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between hover:border-purple-400/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-purple-500/10 text-accent-purple border border-purple-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-accent-cyan border border-cyan-500/20">
                      {workflow.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-ink">{workflow.title}</h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
                    {workflow.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan mb-1">
                    Practical Application
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed">{workflow.exampleUse}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
