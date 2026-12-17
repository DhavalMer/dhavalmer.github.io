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
  location: 'Jamnagar, Gujarat, India (Open to Remote / Relocation)',
  availability: 'Available for Full-Time & Contract Opportunities',
  headline: 'Senior QA Engineer · Project Manager · Scrum Master',
  avatarUrl: './images/dhaval-profile.jpg',
  resumeUrl: './Dhavalkumar_Mer_Resume.pdf',
  resumeFileName: 'Dhavalkumar_Mer_Resume.pdf',
  roles: [
    'Senior QA Engineer',
    'Project Manager',
    'Scrum Master & Release Manager',
    'Project Coordinator',
    'AI-Assisted QA Engineer',
  ],
  valueProposition:
    'With 5+ years in IT across HIPAA-compliant US Healthcare SaaS, telehealth, and multi-client web/mobile platforms, I bridge quality engineering and Agile project delivery—leading multi-project execution, Scrum ceremonies, release readiness sign-offs, and Tier-2/3 escalation triage.',
  email: 'dhavalmer50@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dhaval-mer-2627a2200/',
    github: 'https://github.com/DhavalMer',
    upwork: 'https://www.upwork.com/freelancers/~01418ac815a2da5b9f',
  },
  about: {
    intro:
      'My career began in software quality assurance in June 2021 at Artoon Solutions, where I tested OTT streaming, telehealth, healthcare social, and trading platforms across web, Android, and iOS. Taking ownership of delivery clarity led me into Project Coordination—including iOS/Android build sign-offs and CEO sprint reviews—and then into Multi-Project Management at Stacklance Infotech.',
    collaboration:
      'Today, working remotely with Pro Practice Solutions on a HIPAA-governed U.S. Healthcare SaaS platform, I serve as Project Manager, Scrum Master, and Senior QA Lead—collaborating directly with U.S. stakeholders and leadership across Clinical and Billing releases, Tier-2/3 escalation RCA, and AI-assisted Layered POM automation.',
    philosophy:
      'Quality is not a final gate at the end of a sprint. It starts with shift-left requirement clarity, scope and risk governance, RBAC and HIPAA data validation, transparent JIRA workflows, and disciplined release sign-off—augmented practically with AI-assisted QA workflows.',
    pillars: [
      {
        title: 'Product & Risk-Based Quality',
        text: 'Validating Clinical, Billing, RBAC, and multi-platform workflows across Web, iOS, Android, and REST APIs with edge-case rigor.',
      },
      {
        title: 'Multi-Project & Scrum Delivery',
        text: 'Translating U.S. stakeholder and CEO priorities into structured JIRA/Asana backlogs, clear acceptance criteria, and predictable releases.',
      },
      {
        title: 'Practical AI & Tier-2/3 RCA',
        text: 'Using AI-assisted engineering workflows to maintain Layered POM automation and convert live Tier-2/3 escalations into regression coverage.',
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
      title: 'Agile Scrum Master',
      institution: 'Simplilearn – SkillUP',
      kind: 'Certification',
    },
    {
      title: 'Automation Framework Development with Selenium',
      institution: 'Unicode Technologies',
      kind: 'Certification',
    },
  ] as EducationCertItem[],
  languages: 'English, Hindi, Gujarati (Proficient)',
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'experience',
    numericTarget: 5,
    suffix: '+ yrs',
    label: 'IT Experience',
    detail: 'Progressive ownership across QA engineering, project management, Scrum, and release governance.',
    highlight: 'Since June 2021',
  },
  {
    id: 'team',
    numericTarget: 20,
    prefix: '~',
    label: 'Team Members Coordinated',
    detail: 'Cross-functional engineering, UI/UX, and QA coordination across parallel sprints and projects.',
    highlight: 'Delivery Scale',
  },
  {
    id: 'promotion',
    numericTarget: 6,
    suffix: ' mos',
    label: 'Promoted to Project Manager, Scrum Master & Release Manager',
    detail: 'Advanced rapidly through ownership, clear stakeholder communication, and release execution.',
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
    label: 'Direct Stakeholder & Healthcare SaaS Delivery',
    detail: 'Working remotely with U.S. leadership on Clinical & Billing release readiness and Tier-2/3 triage.',
    highlight: 'Product Impact',
  },
  {
    id: 'hybrid-pom',
    displayValue: 'Layered POM',
    label: 'AI-Assisted Automation Framework',
    detail: 'Scalable Selenium, Java, TestNG, Maven, Jenkins & GitHub Actions regression suite.',
    highlight: 'CI/CD Ready',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'pro-practice',
    period: 'June 2025 – Present',
    role: 'Project Manager | Scrum Master | Senior QA Lead',
    context: 'Pro Practice Solutions · U.S. Healthcare SaaS (Remote)',
    badge: 'Current Role',
    summary:
      'Lead end-to-end project delivery, Agile execution, and quality assurance across the SDLC for a HIPAA-governed U.S. Healthcare SaaS practice management platform—owning release readiness across core Clinical and Billing workflows.',
    highlights: [
      'Serve as the operational bridge between U.S.-based stakeholders, product leadership, and engineering teams.',
      'Facilitate Sprint Planning, Daily Stand-ups, Sprint Reviews, and Retrospectives while removing cross-functional blockers.',
      'Design and execute risk-based, functional, regression, exploratory, UAT, and RBAC suites across multi-role workflows.',
      'Architected and maintain a Layered/Hybrid POM automation suite (Java, Selenium, TestNG, Maven, Jenkins, GitHub Actions) with parallel CI (<20m).',
      'Perform Postman REST API validation, PR & Jira reviews prior to pre-prod deployments, and final production/hotfix sign-offs.',
      'Manage Tier-2/3 customer support escalations—reproducing live issues, driving RCA, and converting findings into regression coverage.',
    ],
    focusAreas: ['Clinical & Billing QA', 'Scrum & Delivery', 'Tier-2/3 RCA', 'Layered POM & CI/CD'],
  },
  {
    id: 'stacklance-pm',
    period: 'July 2024 – June 2025',
    role: 'Project Manager',
    context: 'Stacklance Infotech LLP · Surat, India (Remote)',
    badge: 'Multi-Project Delivery',
    summary:
      'Managed multiple software development projects simultaneously—coordinating project timelines, priorities, cross-functional execution, and deliverables in alignment with client and business objectives.',
    highlights: [
      'Acted as primary point of contact between clients and internal engineering teams to clarify requirements and manage changing scope.',
      'Monitored sprint and project progress while proactively identifying risks, dependencies, and delivery blockers.',
      'Facilitated requirement discussions, progress reviews, and transparent stakeholder status updates.',
      'Partnered closely with development and QA teams to validate product quality and release readiness.',
    ],
    focusAreas: ['Multi-Project Management', 'Scope & Risk Governance', 'Client Communication', 'Release Readiness'],
  },
  {
    id: 'artoon-coordinator',
    period: 'January 2024 – July 2024',
    role: 'Project Coordinator',
    context: 'Artoon Solutions Pvt. Ltd. · Surat, India',
    badge: '~20 Team Members',
    summary:
      'Coordinated end-to-end Agile execution across cross-functional engineering, UI/UX, and QA squads—managing sprint timelines, backlog priorities, inter-team dependencies, and mobile release sign-offs.',
    highlights: [
      'Participated in weekly sprint reviews with the CEO and clients to capture MoM, refine acceptance criteria, and unblock teams.',
      'Owned final release readiness and build sign-off for iOS and Android applications prior to deployment.',
      'Authored structured project documentation, sprint progress reports, UAT sign-off summaries, and executive delivery updates.',
    ],
    focusAreas: ['iOS & Android Sign-Off', 'CEO Sprint Reviews', 'UAT Summaries', 'Cross-Squad Coordination'],
  },
  {
    id: 'artoon-qa',
    period: 'June 2021 – January 2024',
    role: 'Quality Assurance Engineer',
    context: 'Artoon Solutions Pvt. Ltd. · Surat, India',
    badge: 'Web · iOS · Android',
    summary:
      'Built a comprehensive QA foundation designing test plans, managing Jira defect lifecycles, and executing cross-browser, responsive, usability, and UI testing across web and mobile consumer platforms.',
    highlights: [
      'OTT & Event Streaming Platform: Validated video streaming, CMS publishing, ticketing, payment/membership checkout, and screening workflows.',
      'Healthcare Social & Engagement Platform (Web, Android, iOS): Tested patient, doctor, caregiver, and admin roles, messaging, feeds, and push notifications.',
      'Telehealth & Digital Healthcare Platform (Web, Android, iOS): Validated live consultations, doctor-patient-caregiver flows, RBAC, and CMS.',
      'Investment & Trading Simulation App: Validated real-time portfolio calculations, tournament brackets, and order stability under peak load.',
    ],
    focusAreas: ['Manual & E2E QA', 'Web & Mobile Testing', 'Telehealth & OTT', 'Fintech Simulation QA'],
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
    tag: 'AI-Assisted Layered POM',
    description:
      'Leveraging AI coding assistants to scaffold Page Object classes, refine TestNG/Maven configurations, and maintain clean Selenium/Java helpers accurately.',
    exampleUse: 'Accelerating creation of modular Page Objects and GitHub Actions/Jenkins parallel workflows.',
  },
  {
    id: 'defect-investigation',
    title: 'Defect Investigation & RCA',
    tag: 'Tier-2/3 Triage',
    description:
      'Analyzing Chrome DevTools logs, API failure payloads, and stack traces with AI support to speed up Tier-2/3 escalation RCA and bug reports.',
    exampleUse: 'Isolating whether a production issue originates from stale client state, RBAC boundaries, or payload mismatch.',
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
    tag: 'Delivery & Scrum Ops',
    description:
      'Streamlining UAT sign-off summaries, regression checklist structuring, and JIRA/Asana sprint updates while keeping human judgment in control.',
    exampleUse: 'Summarizing sprint readiness status and grouping regression risks cleanly before Pre-Prod sign-off.',
  },
];
