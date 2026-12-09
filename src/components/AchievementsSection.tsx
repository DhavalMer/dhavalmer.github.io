import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS, type Achievement } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const CounterValue: React.FC<{ item: Achievement; inView: boolean }> = ({ item, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || item.numericTarget === undefined) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(item.numericTarget);
      return;
    }

    const target = item.numericTarget;
    const duration = 900;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, item.numericTarget]);

  if (item.displayValue) {
    return <span>{item.displayValue}</span>;
  }

  return (
    <span>
      {item.prefix ?? ''}
      {count}
      {item.suffix ?? ''}
    </span>
  );
};

export const AchievementsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="py-12 sm:py-14 border-y border-slate-200/70 dark:border-slate-800/70 bg-surface-soft/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <SectionHeader
          eyebrow="01 / Verified Outcomes"
          title="Measurable career"
          highlight="achievements."
          subtitle="Grounded milestones across quality engineering, release leadership, and CI execution speed—with zero inflated claims."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="font-display text-2xl sm:text-3xl font-bold gradient-text tracking-tight">
                    <CounterValue item={item} inView={inView} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-accent-cyan border border-cyan-500/20 shrink-0">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="font-display text-sm sm:text-base font-semibold text-ink">
                  {item.label}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
