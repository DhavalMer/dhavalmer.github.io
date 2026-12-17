export type CaseStudyCategory =
  | 'All'
  | 'Quality & Testing'
  | 'Automation & CI/CD'
  | 'Security & Payments'
  | 'Delivery & Leadership';

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  category: Exclude<CaseStudyCategory, 'All'>;
  tagline: string;
  impactPill: string;
  overview: string;
  businessChallenge: string;
  responsibilities: string[];
  approach: string[];
  technologies: string[];
  verifiedOutcomes: string[];
  lessonsLearned: string[];
}

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
  'All',
  'Quality & Testing',
  'Automation & CI/CD',
  'Security & Payments',
  'Delivery & Leadership',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'healthcare-saas-qa',
    number: '01',
    title: 'Healthcare SaaS Quality Engineering',
    category: 'Quality & Testing',
    tagline: 'End-to-end validation across clinical, billing, and HIPAA-governed SaaS workflows.',
    impactPill: 'US Healthcare SaaS · HIPAA & E2E',
    overview:
      'Owned risk-based functional, exploratory, UAT, and regression validation for a HIPAA-governed U.S. Healthcare SaaS platform where Clinical and Billing workflow accuracy, RBAC isolation, and release reliability directly impact daily customer operations.',
    businessChallenge:
      'Healthcare SaaS workflows involve complex multi-role permissions (RBAC), Clinical and Billing data transitions, and strict HIPAA privacy expectations. Frequent updates risked subtle regressions across critical customer journeys.',
    responsibilities: [
      'Reviewed product requirements, acceptance criteria, and customer requests directly with U.S. stakeholders and leadership.',
      'Designed structured risk-based, functional, regression, UAT, and end-to-end test suites.',
      'Managed Tier-2/3 production escalations—reproducing live issues, driving RCA, and converting findings into regression coverage.',
      'Documented clear defect reports in JIRA and verified fixes across Staging, Pre-Prod, and Production.',
    ],
    approach: [
      'Mapped critical customer journeys into prioritized smoke and regression suites.',
      'Paired UI verification with API response inspection and MongoDB state checks to confirm data integrity.',
      'Conducted targeted exploratory sessions on newly modified modules and adjacent workflows.',
    ],
    technologies: ['Manual Testing', 'Exploratory Testing', 'E2E Testing', 'JIRA', 'Postman', 'MongoDB'],
    verifiedOutcomes: [
      'Supported consistent, confident production releases for a US-based healthcare SaaS product.',
      'Improved requirement clarity before development by identifying workflow edge cases early.',
      'Progressed into Scrum Master and Release Manager responsibilities within six months.',
    ],
    lessonsLearned: [
      'Understanding the business workflow behind a requirement catches higher-impact defects than checking UI fields in isolation.',
      'Combining exploratory testing with structured regression checklists balances speed with depth.',
    ],
  },
  {
    id: 'multi-project-delivery',
    number: '02',
    title: 'Multi-Project Delivery & Scope Governance',
    category: 'Delivery & Leadership',
    tagline: 'Coordinating concurrent client projects, shifting priorities, and release readiness.',
    impactPill: 'Project Manager · Multi-Project',
    overview:
      'Managed multiple software development projects simultaneously at Stacklance Infotech LLP—serving as the primary operational bridge between external clients and internal engineering and QA teams.',
    businessChallenge:
      'Running parallel client projects introduces competing deadlines, evolving scope requests, cross-team dependencies, and delivery risks that can easily derail schedules or compromise release quality without proactive governance.',
    responsibilities: [
      'Coordinated project timelines, sprint priorities, and cross-functional deliverables across multiple concurrent projects.',
      'Acted as the primary point of contact between clients and internal engineering teams to clarify business requirements and changing scope.',
      'Proactively tracked delivery risks, inter-team dependencies, and blockers while facilitating requirement reviews and status updates.',
      'Partnered closely with development and QA teams to validate product quality and release readiness prior to client delivery.',
    ],
    approach: [
      'Translated evolving client expectations into clearly scoped, prioritized, and actionable tasks for engineering and QA.',
      'Maintained transparent sprint progress visibility and structured review cadences so stakeholders saw risks early.',
      'Aligned QA validation gates directly with project milestones rather than treating testing as an afterthought.',
    ],
    technologies: ['Project Management', 'Agile & Scrum', 'Jira', 'Asana', 'Stakeholder Alignment', 'Risk Governance'],
    verifiedOutcomes: [
      'Maintained clear client transparency and alignment across multiple concurrent delivery streams.',
      'Improved predictability of handoffs between requirement clarification, engineering execution, QA validation, and release readiness.',
    ],
    lessonsLearned: [
      'Managing changing scope starts with surfacing timeline and quality trade-offs early rather than absorbing silent risk.',
      'A QA background makes a Project Manager much stronger at spotting edge-case gaps and realistic release readiness.',
    ],
  },
  {
    id: 'hybrid-pom-framework',
    number: '03',
    title: 'Hybrid POM Automation Framework',
    category: 'Automation & CI/CD',
    tagline: 'AI-assisted Selenium, Java, TestNG, and Maven framework for maintainable regression.',
    impactPill: 'AI-Assisted Hybrid POM',
    overview:
      'Developed an AI-assisted Hybrid Page Object Model (POM) automation framework to offload repetitive regression checks and create a structured, modular base for UI test execution.',
    businessChallenge:
      'Growing application scope made manual-only regression increasingly time-consuming before releases, while fragile test scripts are difficult for lean teams to maintain.',
    responsibilities: [
      'Designed the Hybrid POM folder structure separating Page Objects, base driver utilities, test suites, and test data.',
      'Used AI coding assistants to accelerate Page Object authoring, locator refactoring, and helper utilities.',
      'Configured Maven build profiles and TestNG XML suites for organized smoke and regression execution.',
    ],
    approach: [
      'Isolated UI locators and page actions inside dedicated Page Object classes to keep test cases readable.',
      'Built reusable wait, configuration, and WebDriver lifecycle hooks in a shared BaseTest layer.',
      'Used AI assistance iteratively for boilerplate generation while manually reviewing assertions and stability.',
    ],
    technologies: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'Hybrid POM', 'AI-Assisted Automation'],
    verifiedOutcomes: [
      'Delivered a working, maintainable Hybrid POM automation suite aligned with release regression needs.',
      'Enabled parallel TestNG execution across CI workflows.',
      'Demonstrated practical, maintainable automation built through QA engineering principles and AI support.',
    ],
    lessonsLearned: [
      'AI accelerates automation scaffolding significantly, but human QA judgment is essential for stable selectors and meaningful assertions.',
      'Clean separation of page logic from test data keeps maintenance manageable as UI evolves.',
    ],
  },
  {
    id: 'stripe-payment-testing',
    number: '04',
    title: 'Stripe Payment & Subscription Testing',
    category: 'Security & Payments',
    tagline: 'Validating billing flows, subscription state transitions, and webhook integrity.',
    impactPill: 'Billing & Subscription QA',
    overview:
      'Validated subscription lifecycle flows, checkout interactions, plan changes, and backend state synchronization for Stripe-powered billing scenarios in a SaaS environment.',
    businessChallenge:
      'Billing and subscription defects create immediate financial and customer-trust risks—such as mismatched plan entitlements, failed webhook updates, or unhandled payment failures.',
    responsibilities: [
      'Tested end-to-end subscription creation, upgrades, cancellations, and renewal edge cases in test environments.',
      'Verified API responses and database subscription records following payment events.',
      'Checked error handling and UI messaging for declined cards, expired sessions, and incomplete checkouts.',
    ],
    approach: [
      'Created scenario matrices covering happy paths, failed payment attempts, retry states, and plan transitions.',
      'Validated backend state updates alongside UI confirmation screens using Postman and MongoDB inspection.',
      'Performed regression checks around billing gates whenever pricing or account logic changed.',
    ],
    technologies: ['Manual Testing', 'E2E Testing', 'Postman', 'REST APIs', 'MongoDB', 'JIRA'],
    verifiedOutcomes: [
      'Caught and helped resolve edge-case discrepancies between payment events and application entitlement states before production release.',
      'Built repeatable billing verification checklists used during release readiness cycles.',
    ],
    lessonsLearned: [
      'Payment testing requires verifying asynchronous backend state transitions—not just the checkout UI confirmation.',
      'Testing negative and interrupted checkout paths prevents silent entitlement bugs.',
    ],
  },
  {
    id: 'api-security-org-auth',
    number: '05',
    title: 'API Security & Organization-Level Authorization',
    category: 'Security & Payments',
    tagline: 'Testing tenant isolation, role boundaries, and cross-organization access controls.',
    impactPill: 'Multi-Tenant Auth QA',
    overview:
      'Focused on verifying organization-scoped authorization rules across REST APIs to ensure users can only view, modify, or act on resources belonging to their permitted organization and role.',
    businessChallenge:
      'In multi-tenant SaaS platforms—especially healthcare—relying solely on frontend UI hiding is insufficient; APIs must strictly enforce organization-level access control against tampered IDs or cross-tenant requests.',
    responsibilities: [
      'Built Postman request scenarios testing cross-organization resource IDs and mismatched user tokens.',
      'Verified role-based permissions across read, create, update, and delete endpoints.',
      'Reported authorization gaps with clear reproduction payloads and expected vs. actual HTTP status codes.',
    ],
    approach: [
      'Tested endpoints directly via Postman independent of UI constraints (IDOR / scope-tampering checks).',
      'Validated proper 401/403 responses and confirmed unauthorized requests left MongoDB records untouched.',
      'Included authorization boundary checks in regular API regression verification.',
    ],
    technologies: ['Postman', 'REST APIs', 'MongoDB', 'Authorization Testing', 'JIRA'],
    verifiedOutcomes: [
      'Strengthened verification coverage around cross-organization access boundaries prior to releases.',
      'Raised team awareness around testing authorization at the API layer rather than trusting UI visibility alone.',
    ],
    lessonsLearned: [
      'Frontend role checks are UX conveniences; real access control must always be verified directly at the API layer.',
      'Keeping reusable Postman environments for multiple roles/orgs makes security regression fast and repeatable.',
    ],
  },
  {
    id: 'production-release-management',
    number: '06',
    title: 'Production Release Management',
    category: 'Delivery & Leadership',
    tagline: 'Structured go/no-go validation, smoke verification, and deployment coordination.',
    impactPill: 'Release Governance',
    overview:
      'Managed end-to-end production release readiness—coordinating between developers, QA checks, and leadership sign-off to keep deployments orderly and low-risk.',
    businessChallenge:
      'Without a disciplined release checklist and clear ownership, unverified tickets, environment mismatches, or rushed merges can destabilize production for active customers.',
    responsibilities: [
      'Compiled release scopes from JIRA and verified every included ticket passed QA validation.',
      'Coordinated deployment windows, staging smoke checks, and post-release production verification.',
      'Communicated release status, blockers, and go/no-go readiness clearly to stakeholders and the CEO.',
    ],
    approach: [
      'Standardized pre-release readiness gates: ticket verification, regression pass, environment config check, and smoke plan.',
      'Executed focused post-deployment sanity checks across core login, API health, and critical customer paths.',
      'Maintained clear rollback/hotfix communication channels during release windows.',
    ],
    technologies: ['Release Management', 'JIRA', 'Smoke Testing', 'Regression Testing', 'GitHub Actions'],
    verifiedOutcomes: [
      'Established predictable, structured production release coordination across engineering and QA.',
      'Reduced last-minute release surprises through clear pre-deployment verification gates.',
    ],
    lessonsLearned: [
      'A repeatable release checklist eliminates guesswork during high-pressure deployment windows.',
      'Post-release verification is just as important as pre-release testing.',
    ],
  },
  {
    id: 'cicd-parallel-execution',
    number: '07',
    title: 'CI/CD & Parallel Automation Execution',
    category: 'Automation & CI/CD',
    tagline: 'Cutting CI automation runtime from 47 minutes to under 20 minutes.',
    impactPill: '47 min -> <20 min CI',
    overview:
      'Optimized automated regression execution in GitHub Actions by introducing parallel test execution, giving the team much faster feedback on builds and release candidates.',
    businessChallenge:
      'Sequential test execution took 47 minutes per CI run, slowing down developer feedback loops and delaying release validation cycles.',
    responsibilities: [
      'Configured TestNG parallel execution strategies and thread-safe WebDriver handling in the Hybrid POM suite.',
      'Updated GitHub Actions workflow execution to run automated test suites concurrently.',
      'Monitored execution stability to eliminate race conditions and shared-state flakiness.',
    ],
    approach: [
      'Ensured thread-local WebDriver management so parallel test threads do not collide.',
      'Split and balanced TestNG suites for concurrent execution in GitHub Actions.',
      'Measured total pipeline duration before and after parallelization across runs.',
    ],
    technologies: ['GitHub Actions', 'CI/CD', 'TestNG', 'Selenium WebDriver', 'Java', 'Maven'],
    verifiedOutcomes: [
      'Reduced CI automation execution time from 47 minutes to under 20 minutes.',
      'Accelerated feedback speed for pull requests and pre-release regression checks.',
    ],
    lessonsLearned: [
      'Parallelism exposes hidden state coupling; thread-safe driver and data isolation must come first.',
      'Faster CI feedback makes teams far more willing to rely on automation before every merge.',
    ],
  },
  {
    id: 'jira-product-delivery',
    number: '08',
    title: 'JIRA Management & Product Delivery',
    category: 'Delivery & Leadership',
    tagline: 'Coordinating ~20 team members and aligning CEO priorities with sprint execution.',
    impactPill: '~20 Members · Agile/Scrum',
    overview:
      'Served as Scrum Master and Project Coordinator managing JIRA workflows, sprint ceremonies, and daily alignment across ~20 team members while collaborating directly with the CEO on product direction.',
    businessChallenge:
      'As product demands and team size scaled (~20 members), keeping priorities clear, tickets well-defined, and engineering output aligned with CEO expectations required structured Agile governance.',
    responsibilities: [
      'Managed JIRA boards, workflow states, sprint backlogs, and task prioritization.',
      'Facilitated Scrum ceremonies (stand-ups, sprint planning, reviews, and retrospectives).',
      'Translated CEO product feedback and customer requests into actionable, QA-ready tickets.',
      'Coordinated blockers and cross-team dependencies across ~20 developers and QA members.',
    ],
    approach: [
      'Enforced clear ticket hygiene: acceptance criteria, priority labels, and explicit QA validation states.',
      'Partnered directly with the CEO to balance urgent customer requests against planned sprint commitments.',
      'Kept communication transparent so developers, QA, and leadership shared the same delivery picture.',
    ],
    technologies: ['JIRA', 'Agile & Scrum', 'Product Delivery', 'Requirement Analysis', 'Stakeholder Alignment'],
    verifiedOutcomes: [
      'Coordinated delivery execution across approximately 20 team members.',
      'Maintained direct alignment between CEO product priorities and sprint-level engineering tasks.',
      'Bridged QA, development, and leadership into a cohesive delivery workflow.',
    ],
    lessonsLearned: [
      'Good JIRA hygiene saves hours of status meetings and prevents miscommunication between dev and QA.',
      'Being both QA-minded and Scrum-focused helps spot scope creep and testing bottlenecks early in sprint planning.',
    ],
  },
];
