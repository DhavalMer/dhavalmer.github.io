import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS = [Compass, Layers, Sparkles];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 / About Me"
          title="Quality-first mindset."
          highlight="Product-level ownership."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4"
          >
            <p className="text-base text-ink leading-relaxed">{PROFILE.about.intro}</p>
            <p className="text-base text-ink-muted leading-relaxed">{PROFILE.about.collaboration}</p>
            <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-cyan mb-2">
                Core Philosophy
              </p>
              <p className="text-sm sm:text-base text-ink font-medium leading-relaxed">
                {PROFILE.about.philosophy}
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid gap-3.5">
            {PROFILE.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="glass-card rounded-2xl p-4 sm:p-5 flex gap-4 items-start hover:border-blue-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-accent-cyan border border-cyan-500/20 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{pillar.title}</h3>
                    <p className="text-sm text-ink-muted mt-1 leading-relaxed">{pillar.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-6 grid sm:grid-cols-3 gap-3.5">
          {PROFILE.educationAndCertifications.map((item) => {
            const Icon = item.kind === 'Education' ? GraduationCap : Award;
            return (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-4 flex items-start gap-3 border border-slate-200/70 dark:border-slate-800/80"
              >
                <div className="p-2 rounded-lg bg-purple-500/10 text-accent-purple border border-purple-500/20 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan font-semibold">
                    {item.kind}
                  </span>
                  <h3 className="font-display text-sm font-bold text-ink leading-snug mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">{item.institution}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
