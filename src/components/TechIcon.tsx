import React from 'react';
import {
  Bot,
  Boxes,
  Bug,
  CheckCircle2,
  Compass,
  Crown,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Workflow,
} from 'lucide-react';
import type { TechIconKey } from '../data/skills';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14.5 9.5L9.5 14.5M14.5 9.5L16.5 7.5M14.5 9.5L11.5 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="14.5" cy="9.5" r="2" fill="currentColor" />
        </svg>
      );
    case 'selenium':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12.5L11 15L16 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M6 14H15.5V16C15.5 18.2 13.7 20 11.5 20H10C7.8 20 6 18.2 6 16V14Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.5 14.5H17.5C18.6 14.5 19.5 15.4 19.5 16.5C19.5 17.6 18.6 18.5 17.5 18.5H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 10.5C9 9 10.5 8.5 10.5 7C10.5 5.8 9.5 5 9.5 4M13 10.5C13 9 14.5 8.5 14.5 7C14.5 5.8 13.5 5 13.5 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'github-actions':
      return <PlayCircle className={className} aria-hidden="true" />;
    case 'mongodb':
      return <Database className={className} aria-hidden="true" />;
    case 'jira':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12.2 3.2L20.8 11.8L16.5 16.1L12.2 11.8L7.9 16.1L3.6 11.8L12.2 3.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12.2 14.8L15.4 18L12.2 21.2L9 18L12.2 14.8Z" fill="currentColor" />
        </svg>
      );
    case 'testng':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'maven':
      return <Boxes className={className} aria-hidden="true" />;
    case 'pom':
      return <Layers className={className} aria-hidden="true" />;
    case 'cicd':
      return <Workflow className={className} aria-hidden="true" />;
    case 'rest':
      return <Terminal className={className} aria-hidden="true" />;
    case 'qa':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'exploratory':
      return <Compass className={className} aria-hidden="true" />;
    case 'regression':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'e2e':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'agile':
    case 'scrum':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'release':
      return <Rocket className={className} aria-hidden="true" />;
    case 'team':
      return <Users className={className} aria-hidden="true" />;
    case 'ceo':
      return <Crown className={className} aria-hidden="true" />;
    case 'ai':
      return <Bot className={className} aria-hidden="true" />;
    default:
      return <Bug className={className} aria-hidden="true" />;
  }
};
