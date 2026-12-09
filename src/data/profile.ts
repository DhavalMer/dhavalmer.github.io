export interface Achievement {
  id: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  displayValue?: string;
  label: string;
  detail: string;
  highlight?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  context: string;
  badge: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
}

export interface AIWorkflowItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  exampleUse: string;
}

export interface EducationCertItem {
  title: string;
  institution: string;
  kind: 'Education' | 'Certification';
}

export const PROFILE = {
  name: 'Dhavalkumar Mer',
  shortLogo: 'DM',
  location: 'Jamnagar, Gujarat, India (Open to Remote)',
  availability: 'Available for Full-Time & Contract Opportunities',
  headline: 'Senior QA Engineer · QA Lead · Release Manager · Scrum Master',
  avatarUrl: './images/dhaval-profile.jpg',
  resumeUrl: './Dhavalkumar_Mer_Senior_QA_Resume.pdf',
  resumeFileName: 'Dhavalkumar_Mer_Senior_QA_Resume.pdf',
  roles: [
    'Senior QA Engineer',
    'QA Lead & Release Manager',
    'Scrum Master',
    'Project Coordinator',
    'AI-Assisted QA Engineer',
  ],
  valueProposition:
    'With 5+ years in IT across HIPAA-compliant US Healthcare SaaS, telehealth, and web/mobile platforms, I bridge quality engineering, Scrum facilitation, and release governance—turning product priorities into predictable, production-ready releases.',
  email: 'dhavalmer50@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dhaval-mer-2627a2200/',
    github: 'https://github.com/DhavalMer',
    upwork: 'https://www.upwork.com/freelancers/~01418ac815a2da5b9f',
  },
  about: {
    intro:
      'My career began in software quality assurance in June 2021 at Artoon Solutions, where I built a strong foundation across web, Android, iOS, telehealth, OTT streaming, and trading platforms. By taking consistent ownership of product quality and cross-team alignment, I grew into Project Coordination and then into Senior QA Lead, Scrum Master, and Release Management responsibilities.',
    collaboration:
      'Working remotely with a US-based HIPAA-governed healthcare SaaS platform (Pro Practice Solutions), I collaborated directly with the CEO and U.S. stakeholders on product improvements, requirements refinement, and priorities—while coordinating approximately 20 team members across engineering and QA.',
    philosophy:
      'Quality is not a final gate at the end of a sprint. It starts with shift-left requirement reviews, edge-case prediction, RBAC and HIPAA data validation, transparent JIRA workflows, and disciplined release verification—augmented practically with AI-assisted QA workflows.',
    pillars: [
      {
        title: 'Product-First Quality',
        text: 'Evaluating workflows across Web, iOS, Android, and APIs the way real healthcare users and organizations experience them.',
      },
      {
        title: 'Cross-Functional Alignment',
        text: 'Translating CEO and U.S. stakeholder priorities into structured JIRA/Asana boards, acceptance criteria, and predictable sprints.',
      },
      {
        title: 'Practical AI Leverage',
        text: 'Using AI-assisted coding and testing workflows to accelerate test design, API validation, defect RCA, and Hybrid/Layered POM maintenance.',
      },
    ],
  },
  educationAndCertifications: [
    {
      title: 'Diploma in Computer Engineering',
      institution: 'A.V.P.T. Institute, Rajkot, Gujarat',
      kind: 'Education',
    },
    {
      title: 'Automation Framework Development with Selenium',
      institution: 'Unicode Technologies',
      kind: 'Certification',
    },
    {
      title: 'Agile Scrum Master',
      institution: 'Simplilearn – SkillUP',
      kind: 'Certification',
    },
  ] as EducationCertItem[],
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'experience',
    numericTarget: 5,
    suffix: '+ yrs',
    label: 'IT Experience',
    detail: 'Progressive ownership across QA, Agile delivery, and release management.',
    highlight: 'Since June 2021',
  },
  {
    id: 'team',
    numericTarget: 20,
    prefix: '~',
    label: 'Team Members Coordinated',
    detail: 'Cross-functional engineering, UI/UX, and QA coordination across sprints.',
    highlight: 'Delivery Scale',
  },
  {
    id: 'promotion',
    numericTarget: 6,
    suffix: ' mos',
    label: 'Promoted to Scrum Master & Release Manager',
    detail: 'Advanced from QA Engineer through ownership, clarity, and execution.',
    highlight: 'Rapid Progression',
  },
  {
    id: 'ci-speed',
    numericTarget: 20,
    prefix: '<',
    suffix: ' min',
    label: 'CI Execution Time (from 47 min)',
    detail: 'Reduced regression pipeline duration using parallel execution in GitHub Actions.',
    highlight: '47m -> <20m',
  },
  {
    id: 'ceo-collab',
    displayValue: 'US HIPAA',
    label: 'Direct CEO & Healthcare SaaS Collaboration',
    detail: 'Worked remotely with a U.S.-based healthcare SaaS CEO on priorities & billing quality.',
    highlight: 'Product Impact',
  },
  {
    id: 'hybrid-pom',
    displayValue: 'Hybrid POM',
    label: 'AI-Assisted Automation Framework',
    detail: 'Layered POM suite using Selenium, Java, TestNG, Maven, Jenkins & GitHub Actions.',
    highlight: 'CI/CD Ready',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'scrum-release',
    period: 'July 2024 – Present',
    role: 'Senior QA Engineer | QA Lead | Agile Scrum Facilitator',
    context: 'Pro Practice Solutions · U.S. Healthcare SaaS (Remote)',
    badge: 'Promoted within 6 months',
    summary:
      'Lead end-to-end quality assurance, Scrum ceremonies, and production release readiness for a HIPAA-governed U.S. Healthcare SaaS practice management platform—collaborating directly with the CEO and U.S. stakeholders.',
    highlights: [
      'Own release quality across core clinical modules, Stripe/Billing workflows, and Role-Based Access Control (RBAC).',
      'Work directly with the CEO and U.S. stakeholders on product improvements, shift-left requirement reviews, and priorities.',
      'Developed and maintained an AI-assisted Layered/Hybrid POM automation suite (Java, Selenium, TestNG, Maven, Jenkins, GitHub Actions).',
      'Implemented parallel execution, reducing CI automation runtime from 47 minutes to under 20 minutes.',
      'Perform Postman REST API validation, PR & JIRA reviews, Pre-Prod checks, production hotfix verification, and Scrum facilitation.',
    ],
    focusAreas: ['HIPAA & RBAC QA', 'Release Governance', 'Scrum Facilitation', 'Hybrid POM & CI/CD'],
  },
  {
    id: 'coordinator',
    period: 'January 2024 – July 2024',
    role: 'Project Coordinator',
    context: 'Artoon Solutions Pvt. Ltd. · Surat, India',
    badge: '~20 Team Members',
    summary:
      'Coordinated end-to-end Agile project execution across cross-functional engineering, UI/UX, and QA squads (~20 team members), managing sprint timelines, backlog priorities, and inter-team dependencies.',
    highlights: [
      'Acted as the primary communication bridge between developers, QA engineers, and business stakeholders.',
      'Clarified business requirements, refined user stories and acceptance criteria, and resolved delivery bottlenecks proactively.',
      'Authored sprint progress reports, UAT sign-off summaries, meeting notes, and client delivery updates.',
    ],
    focusAreas: ['Team Coordination', 'Backlog & Priorities', 'UAT Sign-off', 'Stakeholder Alignment'],
  },
  {
    id: 'qa-engineer',
    period: 'June 2021 – January 2024',
    role: 'Quality Assurance Engineer',
    context: 'Artoon Solutions Pvt. Ltd. · Surat, India',
    badge: 'Web · iOS · Android',
    summary:
      'Started my IT career building a comprehensive testing foundation across web and mobile (Android/iOS) products—delivering test plans, JIRA defect lifecycles, and domain-heavy QA across healthcare, streaming, and fintech.',
    highlights: [
      'Healthcare Social & Telehealth Platforms (Web, Android, iOS): Tested live consultations, doctor-patient-caregiver workflows, RBAC, and CMS.',
      'OTT & Event Streaming Platform: Validated video streaming, CMS publishing, ticketing, membership checkout, and screening workflows.',
      'Investment & Trading Simulation App: Validated real-time portfolio calculations, tournament brackets, and order stability.',
    ],
    focusAreas: ['Manual & E2E QA', 'Web & Mobile Testing', 'Telehealth & OTT', 'JIRA Defect Lifecycle'],
  },
];

export const AI_WORKFLOWS: AIWorkflowItem[] = [
  {
    id: 'test-case-gen',
    title: 'Test Case Generation',
    tag: 'Coverage Acceleration',
    description:
      'Using structured prompts grounded in acceptance criteria to rapidly draft positive, negative, boundary, and RBAC test scenarios for human review.',
    exampleUse: 'Expanding a single user story into edge-case matrices for multi-tenant permissions and billing states.',
  },
  {
    id: 'req-analysis',
    title: 'Requirement Analysis',
    tag: 'Shift-Left Clarity',
    description:
      'Reviewing product specs and user stories with AI assistance to surface missing edge cases, state transitions, and HIPAA/privacy gaps before development starts.',
    exampleUse: 'Flagging missing error-handling rules during requirement reviews with product leadership.',
  },
  {
    id: 'automation-dev',
    title: 'Automation Framework Development',
    tag: 'AI-Assisted Hybrid POM',
    description:
      'Leveraging AI coding assistants to scaffold Page Object classes, refine TestNG/Maven configurations, and maintain clean Selenium/Java helpers accurately.',
    exampleUse: 'Accelerating creation of modular Page Objects and GitHub Actions/Jenkins parallel workflows.',
  },
  {
    id: 'defect-investigation',
    title: 'Defect Investigation & RCA',
    tag: 'Faster Triage',
    description:
      'Analyzing Chrome DevTools logs, API failure payloads, and stack traces with AI support to write sharper, developer-ready bug reports.',
    exampleUse: 'Isolating whether a UI failure originates from stale client state, API authorization, or payload mismatch.',
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    tag: 'Payload & Assertion Design',
    description:
      'Generating mock request variations, JSON schema validation checks, and Postman test assertion scripts to speed up REST endpoint verification.',
    exampleUse: 'Drafting Postman assertion snippets for status codes, tenant IDs, and schema consistency.',
  },
  {
    id: 'productivity',
    title: 'Productivity Improvement',
    tag: 'Release & Scrum Ops',
    description:
      'Streamlining UAT sign-off summaries, regression checklist structuring, and JIRA/Asana ticket summaries while keeping human judgment in control.',
    exampleUse: 'Summarizing sprint readiness status and grouping regression risks cleanly before Pre-Prod sign-off.',
  },
];
