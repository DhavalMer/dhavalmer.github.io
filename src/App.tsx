import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { SkillsSection } from './components/SkillsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { QALabSection } from './components/QALabSection';
import { AIWorkflowSection } from './components/AIWorkflowSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('dm-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBootDone(true);
      return;
    }
    const timer = window.setTimeout(() => setBootDone(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    try {
      localStorage.setItem('dm-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-surface text-ink precision-grid">
        {/* Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 z-50"
        />

        {/* Fast Non-Blocking Initial Reveal Bar */}
        {!bootDone && (
          <div
            aria-hidden="true"
            className="fixed inset-x-0 top-0 z-50 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse"
          />
        )}
        {/* Subtle ambient gradient orbs */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
          <div className="ambient-orb absolute -top-40 -left-32 w-[460px] h-[460px] rounded-full bg-blue-600/15 blur-[110px]" />
          <div className="ambient-orb absolute top-1/3 -right-36 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[110px]" />
          <div className="ambient-orb absolute -bottom-40 left-1/3 w-[420px] h-[420px] rounded-full bg-purple-600/10 blur-[120px]" />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-slate-950 focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <TestimonialsSection />
          <AchievementsSection />
          <AboutSection />
          <TimelineSection />
          <SkillsSection />
          <CaseStudiesSection />
          <QALabSection />
          <AIWorkflowSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
