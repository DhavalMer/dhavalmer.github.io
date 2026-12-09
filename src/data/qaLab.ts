export interface BugReportExample {
  id: string;
  title: string;
  severity: 'High' | 'Critical' | 'Medium';
  priority: string;
  module: string;
  environment: string;
  summary: string;
  preconditions: string[];
  steps: string[];
  expected: string;
  actual: string;
  evidenceNote: string;
}

export interface TestCaseExample {
  id: string;
  title: string;
  type: 'Functional' | 'Security' | 'Negative' | 'Billing';
  priority: 'P1' | 'P2';
  precondition: string;
  steps: string[];
  expectedResult: string;
  mockStatus: 'Pass' | 'Fail (Caught in QA)' | 'Verified';
}

export interface MockApiEndpoint {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  label: string;
  description: string;
  requestHeaders: Record<string, string>;
  requestBody?: Record<string, unknown>;
  expectedStatus: number;
  simulatedLatencyMs: number;
  responseBody: Record<string, unknown>;
  assertions: { name: string; passed: boolean }[];
}

export interface ArchitectureLayer {
  id: string;
  step: string;
  title: string;
  tech: string;
  summary: string;
  responsibilities: string[];
  snippet: string;
}

export interface ReleaseStage {
  id: string;
  stage: string;
  title: string;
  owner: string;
  gateCriteria: string[];
  artifacts: string[];
}

export interface ChecklistGroup {
  id: string;
  category: string;
  items: { id: string; label: string; critical?: boolean }[];
}

export const SAMPLE_BUG_REPORT: BugReportExample = {
  id: 'BUG-EXAMPLE-1042',
  title: 'Cross-Organization Resource Query Returns 200 Instead of 403 When Org Header Is Tampered',
  severity: 'High',
  priority: 'P1 — Release Blocker',
  module: 'API Authorization / Organization Scope (Mock Example)',
  environment: 'Staging Mock Environment · REST API v1',
  summary:
    'Illustrative example demonstrating how authorization defects are documented with clear payloads, status expectations, and developer-ready triage context.',
  preconditions: [
    'User A is authenticated and belongs exclusively to Organization A (org_101).',
    'Record ID rec_998 belongs to Organization B (org_202).',
  ],
  steps: [
    'Authenticate as User A and capture valid Bearer token.',
    'Send GET /api/v1/orgs/org_202/records/rec_998 with User A Bearer token.',
    'Inspect HTTP status code and JSON payload returned.',
  ],
  expected: 'API must reject cross-organization access with HTTP 403 Forbidden and no record data.',
  actual: 'Endpoint returned HTTP 200 OK with record metadata because route checked user token validity without matching org_202 membership.',
  evidenceNote: 'Verified via Postman collection run; confirmed MongoDB record belongs to org_202.',
};

export const SAMPLE_TEST_CASES: TestCaseExample[] = [
  {
    id: 'TC-EX-01',
    title: 'Verify organization-scoped member cannot access another tenant record via API',
    type: 'Security',
    priority: 'P1',
    precondition: 'Valid JWT for Org-A user; target resource belongs to Org-B.',
    steps: [
      'Send GET request with Org-A token to Org-B resource endpoint.',
      'Check HTTP response status and body schema.',
    ],
    expectedResult: 'HTTP 403 Forbidden returned; zero cross-tenant fields exposed.',
    mockStatus: 'Pass',
  },
  {
    id: 'TC-EX-02',
    title: 'Verify Stripe subscription status updates to past_due on failed renewal webhook',
    type: 'Billing',
    priority: 'P1',
    precondition: 'Active test subscription in mock billing environment.',
    steps: [
      'Trigger simulated invoice.payment_failed webhook event.',
      'Inspect subscription document state and UI billing banner.',
    ],
    expectedResult: 'Subscription state transitions to past_due; user sees payment retry prompt.',
    mockStatus: 'Verified',
  },
  {
    id: 'TC-EX-03',
    title: 'Verify concurrent appointment/record edits display conflict warning instead of silent overwrite',
    type: 'Functional',
    priority: 'P2',
    precondition: 'Two browser sessions open the same record simultaneously.',
    steps: [
      'Save changes in Session 1.',
      'Attempt to save stale version from Session 2.',
    ],
    expectedResult: 'User receives validation prompt to refresh latest version.',
    mockStatus: 'Fail (Caught in QA)',
  },
  {
    id: 'TC-EX-04',
    title: 'Verify declined test card displays accessible inline error without creating orphan record',
    type: 'Negative',
    priority: 'P1',
    precondition: 'User is on mock checkout screen with Stripe test decline card.',
    steps: [
      'Submit checkout form using mock declined card number.',
      'Verify UI alert and inspect backend subscription collection.',
    ],
    expectedResult: 'Clear error shown; no active subscription document created.',
    mockStatus: 'Pass',
  },
];

export const MOCK_API_ENDPOINTS: MockApiEndpoint[] = [
  {
    id: 'org-auth-check',
    method: 'GET',
    path: '/api/v1/orgs/org_101/records?limit=2',
    label: 'Org-Scoped Records (Authorized)',
    description: 'Simulates an authorized organization member querying scoped records.',
    requestHeaders: {
      Authorization: 'Bearer mock_jwt_org101_qa_user',
      'X-Org-Context': 'org_101',
      Accept: 'application/json',
    },
    expectedStatus: 200,
    simulatedLatencyMs: 142,
    responseBody: {
      status: 'ok',
      organizationId: 'org_101',
      count: 2,
      records: [
        { id: 'rec_01', workflowStatus: 'validated', updatedAt: '2026-01-12T09:15:00Z' },
        { id: 'rec_02', workflowStatus: 'pending_review', updatedAt: '2026-01-12T10:02:00Z' },
      ],
    },
    assertions: [
      { name: 'Status code is 200 OK', passed: true },
      { name: 'organizationId matches X-Org-Context (org_101)', passed: true },
      { name: 'Response contains records array', passed: true },
    ],
  },
  {
    id: 'cross-org-block',
    method: 'GET',
    path: '/api/v1/orgs/org_202/records',
    label: 'Cross-Org Isolation Check (403)',
    description: 'Negative security test: Org-101 token attempting to read Org-202 data.',
    requestHeaders: {
      Authorization: 'Bearer mock_jwt_org101_qa_user',
      'X-Org-Context': 'org_202',
      Accept: 'application/json',
    },
    expectedStatus: 403,
    simulatedLatencyMs: 96,
    responseBody: {
      error: 'FORBIDDEN_ORG_SCOPE',
      message: 'Token organization scope does not match requested tenant.',
      httpStatus: 403,
    },
    assertions: [
      { name: 'Status code is 403 Forbidden', passed: true },
      { name: 'No tenant records leaked in payload', passed: true },
      { name: 'Error code equals FORBIDDEN_ORG_SCOPE', passed: true },
    ],
  },
  {
    id: 'stripe-webhook-mock',
    method: 'POST',
    path: '/api/v1/billing/webhooks/stripe-mock',
    label: 'Stripe Subscription Webhook',
    description: 'Simulates validating subscription upgrade synchronization via webhook payload.',
    requestHeaders: {
      'Content-Type': 'application/json',
      'Stripe-Signature': 't=1700000000,v1=mock_signature_verified',
    },
    requestBody: {
      event: 'customer.subscription.updated',
      customerId: 'cus_mock_441',
      planTier: 'enterprise_monthly',
      status: 'active',
    },
    expectedStatus: 200,
    simulatedLatencyMs: 184,
    responseBody: {
      received: true,
      syncedEntitlement: 'enterprise_monthly',
      subscriptionState: 'active',
      idempotencyKey: 'evt_mock_9821',
    },
    assertions: [
      { name: 'Status code is 200 OK', passed: true },
      { name: 'Webhook received flag is true', passed: true },
      { name: 'Entitlement synced to enterprise_monthly', passed: true },
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'ci-runner',
    step: '01',
    title: 'GitHub Actions CI & Parallel Matrix',
    tech: 'GitHub Actions · Maven · TestNG XML',
    summary:
      'Triggers smoke and regression runs on builds and executes test suites in parallel, reducing runtime from 47 minutes to under 20 minutes.',
    responsibilities: [
      'Executes headless browser runs cleanly in CI containers.',
      'Distributes TestNG classes/methods across parallel threads.',
      'Publishes pass/fail summaries and failure artifacts for quick triage.',
    ],
    snippet: `<suite name="RegressionSuite" parallel="tests" thread-count="4">\n  <test name="AuthAndOrgScopeTests">...</test>\n  <test name="CoreWorkflowTests">...</test>\n</suite>`,
  },
  {
    id: 'base-driver',
    step: '02',
    title: 'BaseTest & ThreadLocal WebDriver Factory',
    tech: 'Java · Selenium WebDriver · ThreadLocal',
    summary:
      'Manages isolated browser sessions per thread so parallel tests run concurrently without cross-test session leakage.',
    responsibilities: [
      'Initializes and tears down WebDriver safely via @BeforeMethod / @AfterMethod.',
      'Applies explicit wait helpers and environment configuration loading.',
      'Captures failure context for fast defect investigation.',
    ],
    snippet: `private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();\npublic static WebDriver getDriver() {\n  return DRIVER.get();\n}`,
  },
  {
    id: 'page-objects',
    step: '03',
    title: 'Hybrid Page Object Model (POM)',
    tech: 'Java · Encapsulated Page Classes',
    summary:
      'Separates UI locators and screen interactions from test assertions, making UI updates easy to maintain.',
    responsibilities: [
      'Encapsulates element locators and reusable user actions per page.',
      'Uses AI-assisted scaffolding reviewed manually for locator stability.',
      'Keeps test specs clean, readable, and business-focused.',
    ],
    snippet: `public DashboardPage loginAs(String email, String pass) {\n  type(emailInput, email);\n  type(passwordInput, pass);\n  click(submitButton);\n  return new DashboardPage(driver);\n}`,
  },
  {
    id: 'utilities-data',
    step: '04',
    title: 'Data Providers, Config & API Helpers',
    tech: 'TestNG DataProvider · JSON · REST Helpers',
    summary:
      'Supplies clean test inputs, role credentials from environment variables, and hybrid API pre-checks.',
    responsibilities: [
      'Externalizes test inputs from test code for easy coverage expansion.',
      'Supports hybrid UI + API setup/teardown patterns to keep tests faster.',
      'Keeps sensitive tokens outside source control via environment secrets.',
    ],
    snippet: `@DataProvider(name = "roleAccessCases", parallel = true)\npublic Object[][] roleAccessCases() {\n  return JsonReader.loadCases("mock-role-cases.json");\n}`,
  },
];

export const RELEASE_STAGES: ReleaseStage[] = [
  {
    id: 'backlog',
    stage: 'Stage 01',
    title: 'Requirement & JIRA Triage',
    owner: 'CEO / Stakeholders + Scrum Master',
    gateCriteria: [
      'Clear acceptance criteria and edge cases reviewed',
      'Priority and sprint scope aligned in JIRA',
    ],
    artifacts: ['Refined JIRA Story', 'Edge-Case Notes'],
  },
  {
    id: 'dev',
    stage: 'Stage 02',
    title: 'Implementation & PR Review',
    owner: 'Engineering Team',
    gateCriteria: [
      'Feature implemented against acceptance criteria',
      'Unit/PR checks green and linked to JIRA ticket',
    ],
    artifacts: ['Pull Request', 'JIRA Status: Ready for QA'],
  },
  {
    id: 'qa-validation',
    stage: 'Stage 03',
    title: 'Functional, API & Exploratory QA',
    owner: 'QA Engineer',
    gateCriteria: [
      'Positive, negative & org-authorization cases verified',
      'API payloads & MongoDB states checked',
    ],
    artifacts: ['Test Evidence', 'Bug Reports (if any)'],
  },
  {
    id: 'regression-ci',
    stage: 'Stage 04',
    title: 'Parallel CI Regression Gate',
    owner: 'GitHub Actions + QA',
    gateCriteria: [
      'Hybrid POM parallel regression (<20m) passing',
      'Zero open P1/release-blocker defects',
    ],
    artifacts: ['TestNG Report', 'Staging Sign-off'],
  },
  {
    id: 'release-prep',
    stage: 'Stage 05',
    title: 'Release Readiness & Go/No-Go',
    owner: 'Release Manager',
    gateCriteria: [
      'Release notes & deployment checklist verified',
      'Stakeholder / CEO deployment window confirmed',
    ],
    artifacts: ['Release Manifest', 'Deployment Runbook'],
  },
  {
    id: 'prod-smoke',
    stage: 'Stage 06',
    title: 'Production Deploy & Smoke Check',
    owner: 'Release Manager + Engineering',
    gateCriteria: [
      'Production smoke tests pass across auth, billing & core flows',
      'Release communicated and JIRA tickets closed',
    ],
    artifacts: ['Post-Release Verification', 'Release Summary'],
  },
];

export const REGRESSION_CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'auth-security',
    category: 'Authentication & Tenant Isolation',
    items: [
      { id: 'chk-1', label: 'Verify login, session refresh, and role-based landing views', critical: true },
      { id: 'chk-2', label: 'Validate organization-level API authorization (cross-org returns 403)', critical: true },
    ],
  },
  {
    id: 'billing-core',
    category: 'Billing & Core Workflows',
    items: [
      { id: 'chk-3', label: 'Verify Stripe test checkout, plan update, and webhook state sync', critical: true },
      { id: 'chk-4', label: 'Run end-to-end smoke across primary customer creation/update flows', critical: true },
    ],
  },
  {
    id: 'ci-infra',
    category: 'CI/CD & Release Readiness',
    items: [
      { id: 'chk-5', label: 'Confirm parallel Hybrid POM suite passes in GitHub Actions (<20 min)' },
      { id: 'chk-6', label: 'Confirm all JIRA release tickets are verified and environment configs match' },
    ],
  },
];
