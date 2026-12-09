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
    subtitle: 'Full-lifecycle manual, functional, exploratory, UAT, mobile, and HIPAA/RBAC validation.',
    accent: 'cyan',
    items: [
      { name: 'Manual & Functional Testing', icon: 'qa' },
      { name: 'Integration & Regression', icon: 'regression' },
      { name: 'Exploratory & Edge-Case QA', icon: 'exploratory' },
      { name: 'Smoke, Sanity & UAT', icon: 'e2e' },
      { name: 'Cross-Browser & Mobile (iOS/Android)', icon: 'qa' },
      { name: 'RBAC & HIPAA Data Privacy', icon: 'regression' },
    ],
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    subtitle: 'Request/response validation, JSON schemas, authorization checks, and database verification.',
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
    subtitle: 'AI-assisted Layered/Hybrid POM framework focused on practical regression coverage & parallel runs.',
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
    subtitle: 'Pipeline execution, version control, browser diagnostics, and project tracking.',
    accent: 'cyan',
    items: [
      { name: 'GitHub Actions', icon: 'github-actions' },
      { name: 'Jenkins & CI/CD Pipelines', icon: 'cicd' },
      { name: 'Git & GitHub', icon: 'e2e' },
      { name: 'JIRA & Asana', icon: 'jira' },
      { name: 'Slack & Chrome DevTools', icon: 'rest' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    id: 'product-delivery',
    title: 'Product Delivery',
    subtitle: 'Shift-left requirements, Pre-Prod/Prod release verification, and root cause analysis.',
    accent: 'blue',
    items: [
      { name: 'Release Management', icon: 'release' },
      { name: 'Agile & Scrum', icon: 'scrum' },
      { name: 'Acceptance Criteria & Test Docs', icon: 'qa' },
      { name: 'Root Cause Analysis (RCA)', icon: 'exploratory' },
      { name: 'Pre-Prod & Prod Verification', icon: 'regression' },
    ],
  },
  {
    id: 'team-leadership',
    title: 'Team Leadership',
    subtitle: 'Cross-functional coordination across engineering, UI/UX, QA, and U.S. executive leadership.',
    accent: 'purple',
    items: [
      { name: 'Coordinating ~20 Team Members', icon: 'team' },
      { name: 'Scrum Facilitation', icon: 'scrum' },
      { name: 'CEO & U.S. Stakeholder Collab', icon: 'ceo' },
      { name: 'Project Coordination', icon: 'team' },
    ],
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Engineering',
    subtitle: 'Practical AI workflows augmenting test design, framework maintenance, and defect triage.',
    accent: 'cyan',
    span: 'wide',
    items: [
      { name: 'AI-Assisted Automation Frameworks', icon: 'ai' },
      { name: 'AI Test Case Generation', icon: 'ai' },
      { name: 'Shift-Left Requirement Edge-Case Review', icon: 'ai' },
      { name: 'Defect Investigation & RCA Support', icon: 'ai' },
      { name: 'API Assertion Assistance', icon: 'ai' },
    ],
  },
];
