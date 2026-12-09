import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-2xl mb-7 sm:mb-9 ${alignClass}`}>
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-cyan font-semibold mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};
