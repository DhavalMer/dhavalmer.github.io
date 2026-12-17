export type TechIconKey =
  | 'qa'
  | 'exploratory'
  | 'regression'
  | 'e2e'
  | 'postman'
  | 'rest'
  | 'mongodb'
  | 'selenium'
  | 'java'
  | 'testng'
  | 'maven'
  | 'pom'
  | 'github-actions'
  | 'cicd'
  | 'jira'
  | 'agile'
  | 'scrum'
  | 'release'
  | 'team'
  | 'ceo'
  | 'ai';

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'cyan' | 'purple';
  span?: 'wide' | 'normal';
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'quality-engineering',
    title: 'Quality Engineering',
    subtitle: 'Risk-based, functional, exploratory, UAT, mobile, HIPAA/RBAC validation & Tier-2/3 triage.',
    accent: 'cyan',
    items: [
      { name: 'End-to-End Functional & Regression', icon: 'regression' },
      { name: 'Exploratory & Risk-Based Testing', icon: 'exploratory' },
      { name: 'UAT & Release Sign-Off', icon: 'e2e' },
      { name: 'Web & Mobile (iOS/Android)', icon: 'qa' },
      { name: 'Cross-Browser Compatibility', icon: 'qa' },
      { name: 'RBAC & HIPAA Data Privacy', icon: 'regression' },
      { name: 'Tier-2/3 Defect Triage', icon: 'exploratory' },
    ],
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    subtitle: 'REST API validation, JSON payload checks, tenant authorization, and database verification.',
    accent: 'blue',
    items: [
      { name: 'Postman', icon: 'postman' },
      { name: 'REST API Testing', icon: 'rest' },
      { name: 'JSON & Payload Assertions', icon: 'rest' },
      { name: 'MongoDB Verification', icon: 'mongodb' },
    ],
  },
  {
    id: 'test-automation',
    title: 'Test Automation',
    subtitle: 'AI-assisted Layered/Hybrid POM framework focused on practical regression coverage & parallel CI runs.',
    accent: 'purple',
    items: [
      { name: 'Selenium WebDriver', icon: 'selenium' },
      { name: 'Java', icon: 'java' },
      { name: 'TestNG', icon: 'testng' },
      { name: 'Maven', icon: 'maven' },
      { name: 'Layered / Hybrid POM', icon: 'pom' },
    ],
  },
  {
    id: 'cicd-tools',
    title: 'CI/CD and Tools',
    subtitle: 'Pipelines, version control, Chrome DevTools diagnostics, and Staging/Pre-Prod/Prod workflows.',
    accent: 'cyan',
    items: [
      { name: 'GitHub Actions', icon: 'github-actions' },
      { name: 'Jenkins & CI/CD Pipelines', icon: 'cicd' },
      { name: 'Git & GitHub', icon: 'e2e' },
      { name: 'Jira, Asana & Slack', icon: 'jira' },
      { name: 'Chrome DevTools (Network & Console)', icon: 'rest' },
      { name: 'Staging, Pre-Prod & Prod Verification', icon: 'regression' },
    ],
  },
  {
    id: 'product-delivery',
    title: 'Product Delivery',
    subtitle: 'Multi-project delivery, scope & risk governance, release readiness, and escalation RCA.',
    accent: 'blue',
    items: [
      { name: 'Multi-Project Delivery', icon: 'agile' },
      { name: 'Release Readiness Sign-Off', icon: 'release' },
      { name: 'Agile & Scrum Ceremonies', icon: 'scrum' },
      { name: 'Scope, Risk & Dependency Governance', icon: 'qa' },
      { name: 'Tier-2/3 Escalation & RCA', icon: 'exploratory' },
    ],
  },
  {
    id: 'team-leadership',
    title: 'Team Leadership',
    subtitle: 'Cross-functional coordination across engineering, UI/UX, QA, and U.S. executive stakeholders.',
    accent: 'purple',
    items: [
      { name: 'Project Management', icon: 'team' },
      { name: 'Coordinating ~20 Team Members', icon: 'team' },
      { name: 'Scrum Facilitation & Sprint Planning', icon: 'scrum' },
      { name: 'U.S. Stakeholder & CEO Alignment', icon: 'ceo' },
    ],
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Engineering',
    subtitle: 'Practical AI workflows augmenting test design, Layered POM maintenance, and defect RCA.',
    accent: 'cyan',
    span: 'wide',
    items: [
      { name: 'AI-Assisted Test Automation', icon: 'ai' },
      { name: 'AI Test Case Generation', icon: 'ai' },
      { name: 'Shift-Left Requirement Edge-Case Review', icon: 'ai' },
      { name: 'Tier-2/3 Defect Investigation & RCA', icon: 'ai' },
      { name: 'API Assertion Assistance', icon: 'ai' },
    ],
  },
];
