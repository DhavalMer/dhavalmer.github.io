import React from 'react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/70 dark:border-slate-800/80 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <a href="#home" className="font-display text-lg font-bold text-ink">
          {PROFILE.shortLogo}
          <span className="text-accent-cyan">.</span>
        </a>
        <p>Built around quality engineering, release confidence, and clear product delivery.</p>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
      </div>
    </footer>
  );
};
