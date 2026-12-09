import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';

const ACCENT_RING: Record<'blue' | 'cyan' | 'purple', string> = {
  blue: 'hover:border-blue-400/50',
  cyan: 'hover:border-cyan-400/50',
  purple: 'hover:border-purple-400/50',
};

const ACCENT_BADGE: Record<'blue' | 'cyan' | 'purple', string> = {
  blue: 'text-accent-blue bg-blue-500/10 border-blue-500/20',
  cyan: 'text-accent-cyan bg-cyan-500/10 border-cyan-500/20',
  purple: 'text-accent-purple bg-purple-500/10 border-purple-500/20',
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="expertise" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="04 / Technical Expertise"
          title="Structured capabilities across"
          highlight="quality & delivery."
          subtitle="Organized by practical domain—representing real tools and responsibilities without arbitrary skill percentages. Automation is positioned accurately as AI-assisted Hybrid POM."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`glass-card rounded-2xl p-5 transition-colors ${ACCENT_RING[category.accent]} ${
                category.span === 'wide' ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <h3 className="font-display text-base sm:text-lg font-bold text-ink">{category.title}</h3>
                <span className="font-mono text-[11px] text-ink-muted">0{idx + 1}</span>
              </div>
              <p className="text-xs text-ink-muted mb-3.5 leading-relaxed">
                {category.subtitle}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${ACCENT_BADGE[category.accent]}`}
                  >
                    <TechIcon name={item.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-ink">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
