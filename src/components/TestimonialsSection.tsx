import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Quote } from 'lucide-react';
import { SHOW_TESTIMONIALS, TESTIMONIALS } from '../data/testimonials';

export const TestimonialsSection: React.FC = () => {
  if (!SHOW_TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  const isSingleFeatured = TESTIMONIALS.length === 1;

  return (
    <section id="testimonials" className="pt-2 pb-10 sm:pt-3 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {isSingleFeatured ? (
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden glass-card rounded-3xl p-6 sm:p-9 border border-cyan-400/35 shadow-glow"
          >
            {/* Subtle highlight gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 text-xs font-semibold">
                  <BadgeCheck className="w-4 h-4" />
                  Client &amp; Executive Endorsement
                </div>

                {TESTIMONIALS[0].contextTag && (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan font-semibold">
                    {TESTIMONIALS[0].contextTag}
                  </span>
                )}
              </div>

              <div className="flex gap-4 items-start">
                <div className="hidden sm:flex p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-accent-cyan shrink-0 mt-1">
                  <Quote className="w-6 h-6" />
                </div>

                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-medium text-ink leading-relaxed tracking-tight">
                  “{TESTIMONIALS[0].quote}”
                </blockquote>
              </div>

              <footer className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    SB
                  </div>
                  <div>
                    <p className="font-display font-bold text-ink text-base">
                      {TESTIMONIALS[0].author}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-muted">
                      {TESTIMONIALS[0].role},{' '}
                      <span className="text-accent-cyan font-medium">
                        {TESTIMONIALS[0].company}
                      </span>
                    </p>
                  </div>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-lg bg-surface-soft border border-slate-200/70 dark:border-slate-800 text-ink-muted">
                  Quality Engineer · Dev Lead · Scrum Master
                </span>
              </footer>
            </div>
          </motion.article>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="glass-card rounded-2xl p-6 space-y-4">
                <p className="text-sm text-ink-muted leading-relaxed">“{item.quote}”</p>
                <footer>
                  <p className="font-display font-bold text-ink text-sm">{item.author}</p>
                  <p className="text-xs text-ink-muted">
                    {item.role} · {item.company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
