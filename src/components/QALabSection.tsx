import React, { useMemo, useState } from 'react';
import {
  Bug,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileCode2,
  FlaskConical,
  GitMerge,
  Layers,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  MOCK_API_ENDPOINTS,
  REGRESSION_CHECKLIST_GROUPS,
  RELEASE_STAGES,
  SAMPLE_BUG_REPORT,
  SAMPLE_TEST_CASES,
} from '../data/qaLab';
import { SectionHeader } from './SectionHeader';

type LabTabId =
  | 'bug-report'
  | 'test-cases'
  | 'api-mock'
  | 'architecture'
  | 'release-flow'
  | 'checklist';

const LAB_TABS: { id: LabTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'api-mock', label: 'Mock API Tester', icon: Terminal },
  { id: 'bug-report', label: 'Bug Report', icon: Bug },
  { id: 'test-cases', label: 'Test Cases', icon: FileCode2 },
  { id: 'architecture', label: 'Hybrid POM Architecture', icon: Layers },
  { id: 'release-flow', label: 'Release Lifecycle', icon: GitMerge },
  { id: 'checklist', label: 'Regression Checklist', icon: ClipboardCheck },
];

export const QALabSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTabId>('api-mock');

  // Bug Report copy state
  const [copiedBug, setCopiedBug] = useState(false);

  // Test cases filter
  const [tcFilter, setTcFilter] = useState<string>('All');

  // Mock API tester state
  const [selectedEndpointId, setSelectedEndpointId] = useState(MOCK_API_ENDPOINTS[0].id);
  const [apiResponseShown, setApiResponseShown] = useState(true);
  const [isSimulatingApi, setIsSimulatingApi] = useState(false);

  // Architecture layer state
  const [selectedLayerId, setSelectedLayerId] = useState(ARCHITECTURE_LAYERS[0].id);

  // Release stage state
  const [selectedStageId, setSelectedStageId] = useState(RELEASE_STAGES[0].id);

  // Checklist state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'chk-1': true,
    'chk-2': true,
  });

  const activeEndpoint =
    MOCK_API_ENDPOINTS.find((e) => e.id === selectedEndpointId) ?? MOCK_API_ENDPOINTS[0];
  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[0];
  const activeStage =
    RELEASE_STAGES.find((s) => s.id === selectedStageId) ?? RELEASE_STAGES[0];

  const filteredCases =
    tcFilter === 'All'
      ? SAMPLE_TEST_CASES
      : SAMPLE_TEST_CASES.filter((tc) => tc.type === tcFilter);

  const totalChecklistItems = useMemo(
    () => REGRESSION_CHECKLIST_GROUPS.reduce((acc, g) => acc + g.items.length, 0),
    []
  );
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const readinessPct = Math.round((checkedCount / totalChecklistItems) * 100);

  const handleCopyBug = async () => {
    const markdown = [
      `# ${SAMPLE_BUG_REPORT.id}: ${SAMPLE_BUG_REPORT.title}`,
      `- Severity: ${SAMPLE_BUG_REPORT.severity} | Priority: ${SAMPLE_BUG_REPORT.priority}`,
      `- Environment: ${SAMPLE_BUG_REPORT.environment}`,
      `\n## Steps to Reproduce`,
      ...SAMPLE_BUG_REPORT.steps.map((s, i) => `${i + 1}. ${s}`),
      `\nExpected: ${SAMPLE_BUG_REPORT.expected}`,
      `Actual: ${SAMPLE_BUG_REPORT.actual}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedBug(true);
      setTimeout(() => setCopiedBug(false), 2000);
    } catch {
      setCopiedBug(false);
    }
  };

  const handleRunMockApi = () => {
    setIsSimulatingApi(true);
    setTimeout(() => {
      setIsSimulatingApi(false);
      setApiResponseShown(true);
    }, 280);
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="qa-lab" className="py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <SectionHeader
            eyebrow="06 / Interactive QA Lab"
            title="Inspectable artifacts &"
            highlight="live QA workflows."
            subtitle="Explore practical examples of how I structure bug reports, test cases, REST API validation, Hybrid POM automation, and release gates."
          />

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-medium mb-4 sm:mb-10">
            <FlaskConical className="w-4 h-4 shrink-0" />
            Illustrative Examples — Mock Data Only (No Client Artifacts)
          </div>
        </div>

        {/* Lab Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-6"
          role="tablist"
          aria-label="Interactive QA Lab modules"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'glass-card text-ink-muted hover:text-ink hover:border-cyan-400/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Lab Workspace Card */}
        <div className="glass-card rounded-2xl p-5 sm:p-8 border border-slate-200/80 dark:border-slate-700/70">
          {/* 1. MOCK API TESTER */}
          {activeTab === 'api-mock' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Mock REST API &amp; Authorization Runner
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Simulated Postman-style inspection demonstrating positive, cross-org security (403), and Stripe webhook validation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRunMockApi}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isSimulatingApi ? 'Sending...' : 'Send Mock Request'}
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Select Mock Endpoint
                  </p>
                  {MOCK_API_ENDPOINTS.map((ep) => {
                    const selected = ep.id === selectedEndpointId;
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => {
                          setSelectedEndpointId(ep.id);
                          setApiResponseShown(true);
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                          selected
                            ? 'bg-cyan-500/10 border-cyan-400/50'
                            : 'bg-surface-soft/60 border-slate-200/70 dark:border-slate-800 hover:border-slate-400/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                              ep.method === 'GET'
                                ? 'bg-blue-500/15 text-accent-blue'
                                : 'bg-purple-500/15 text-accent-purple'
                            }`}
                          >
                            {ep.method}
                          </span>
                          <span className="text-xs font-semibold text-ink">{ep.label}</span>
                        </div>
                        <p className="font-mono text-[11px] text-ink-muted truncate">{ep.path}</p>
                      </button>
                    );
                  })}

                  <div className="p-3.5 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                      Request Headers (Mock)
                    </p>
                    <pre className="font-mono text-[11px] text-ink-muted overflow-x-auto thin-scroll">
                      {JSON.stringify(activeEndpoint.requestHeaders, null, 2)}
                    </pre>
                    {activeEndpoint.requestBody && (
                      <>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan pt-2">
                          Request Body
                        </p>
                        <pre className="font-mono text-[11px] text-ink-muted overflow-x-auto thin-scroll">
                          {JSON.stringify(activeEndpoint.requestBody, null, 2)}
                        </pre>
                      </>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-ink-muted">Status:</span>
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          activeEndpoint.expectedStatus === 200
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-amber-500/15 text-amber-500'
                        }`}
                      >
                        {activeEndpoint.expectedStatus}{' '}
                        {activeEndpoint.expectedStatus === 200 ? 'OK' : 'Forbidden'}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      Mock Latency: {activeEndpoint.simulatedLatencyMs} ms
                    </span>
                  </div>

                  {apiResponseShown && (
                    <div className="p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                        Simulated JSON Response
                      </p>
                      <pre className="font-mono text-xs overflow-x-auto thin-scroll leading-relaxed">
                        {JSON.stringify(activeEndpoint.responseBody, null, 2)}
                      </pre>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold">
                      Postman-Style Test Assertions
                    </p>
                    <ul className="space-y-1.5">
                      {activeEndpoint.assertions.map((assertion) => (
                        <li
                          key={assertion.name}
                          className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>PASS · {assertion.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. BUG REPORT */}
          {activeTab === 'bug-report' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-red-500/15 text-red-500 border border-red-500/25">
                      {SAMPLE_BUG_REPORT.id}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-500">
                      Severity: {SAMPLE_BUG_REPORT.severity}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-500/10 text-accent-blue">
                      {SAMPLE_BUG_REPORT.priority}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {SAMPLE_BUG_REPORT.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1">{SAMPLE_BUG_REPORT.environment}</p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyBug}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold glass-card hover:border-cyan-400/50 text-ink"
                >
                  {copiedBug ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedBug ? 'Copied Markdown' : 'Copy Bug Markdown'}
                </button>
              </div>

              <p className="text-sm text-ink-muted">{SAMPLE_BUG_REPORT.summary}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold">
                    Preconditions
                  </h4>
                  <ul className="space-y-1.5 text-sm text-ink-muted">
                    {SAMPLE_BUG_REPORT.preconditions.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-semibold">
                    Steps to Reproduce
                  </h4>
                  <ol className="space-y-1.5 text-sm text-ink-muted list-decimal list-inside">
                    {SAMPLE_BUG_REPORT.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-500 font-semibold mb-1">
                    Expected Behavior
                  </h4>
                  <p className="text-sm text-ink-muted">{SAMPLE_BUG_REPORT.expected}</p>
                </div>
                <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-red-500 font-semibold mb-1">
                    Actual Behavior
                  </h4>
                  <p className="text-sm text-ink-muted">{SAMPLE_BUG_REPORT.actual}</p>
                </div>
              </div>
            </div>
          )}

          {/* 3. TEST CASES */}
          {activeTab === 'test-cases' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Sample Structured Test Cases
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Illustrative examples covering security boundaries, Stripe webhooks, concurrency, and negative inputs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'Security', 'Billing', 'Functional', 'Negative'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTcFilter(type)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        tcFilter === type
                          ? 'bg-cyan-500/20 text-accent-cyan border border-cyan-400/40'
                          : 'bg-surface-soft text-ink-muted hover:text-ink'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {filteredCases.map((tc) => (
                  <article
                    key={tc.id}
                    className="p-4 rounded-xl bg-surface-soft/75 border border-slate-200/70 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-accent-cyan">
                        {tc.id} · {tc.type} · {tc.priority}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          tc.mockStatus.includes('Fail')
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        {tc.mockStatus}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-ink">{tc.title}</h4>
                    <p className="text-xs text-ink-muted">
                      <strong className="text-ink">Precondition:</strong> {tc.precondition}
                    </p>
                    <ol className="text-xs text-ink-muted space-y-1 list-decimal list-inside">
                      {tc.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 pt-1">
                      <strong>Expected:</strong> {tc.expectedResult}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 4. HYBRID POM ARCHITECTURE */}
          {activeTab === 'architecture' && (
            <div className="space-y-5">
              <div className="pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <h3 className="font-display text-xl font-bold text-ink">
                  Interactive Hybrid POM &amp; Parallel CI Architecture
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  Click any layer to see how Selenium WebDriver, Java, TestNG, Maven, and GitHub Actions work together to cut CI runs from 47m to &lt;20m.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5 space-y-2.5">
                  {ARCHITECTURE_LAYERS.map((layer) => {
                    const selected = layer.id === selectedLayerId;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedLayerId(layer.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                          selected
                            ? 'bg-purple-500/10 border-purple-400/50'
                            : 'bg-surface-soft/60 border-slate-200/70 dark:border-slate-800 hover:border-slate-400/40'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                          Layer {layer.step} · {layer.tech}
                        </span>
                        <p className="font-display text-base font-bold text-ink mt-0.5">
                          {layer.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 p-5 rounded-xl bg-surface-soft/75 border border-slate-200/70 dark:border-slate-800 space-y-4">
                  <div>
                    <span className="font-mono text-xs text-accent-purple font-semibold">
                      Layer {activeLayer.step} · {activeLayer.tech}
                    </span>
                    <h4 className="font-display text-xl font-bold text-ink mt-1">
                      {activeLayer.title}
                    </h4>
                    <p className="text-sm text-ink-muted mt-2">{activeLayer.summary}</p>
                  </div>

                  <ul className="space-y-1.5">
                    {activeLayer.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400 mb-2">
                      Illustrative Pattern Snippet
                    </p>
                    <pre className="font-mono text-xs overflow-x-auto thin-scroll">
                      {activeLayer.snippet}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. RELEASE LIFECYCLE */}
          {activeTab === 'release-flow' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <h3 className="font-display text-xl font-bold text-ink">
                  Software Release Lifecycle &amp; Quality Gates
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  Select any stage from JIRA triage through production smoke verification to inspect entry/exit criteria.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {RELEASE_STAGES.map((stage) => {
                  const selected = stage.id === selectedStageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        selected
                          ? 'bg-cyan-500/15 border-cyan-400/60'
                          : 'bg-surface-soft/70 border-slate-200/70 dark:border-slate-800 hover:border-slate-400/40'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-accent-cyan font-semibold">
                        {stage.stage}
                      </span>
                      <p className="font-display text-xs sm:text-sm font-bold text-ink mt-1 leading-snug">
                        {stage.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl bg-surface-soft/80 border border-slate-200/70 dark:border-slate-800 grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs text-accent-cyan uppercase tracking-wider">
                    {activeStage.stage} · Owner: {activeStage.owner}
                  </span>
                  <h4 className="font-display text-xl font-bold text-ink">{activeStage.title}</h4>
                  <ul className="space-y-2">
                    {activeStage.gateCriteria.map((g) => (
                      <li key={g} className="flex items-start gap-2 text-sm text-ink-muted">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                    Key Gate Artifacts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeStage.artifacts.map((art) => (
                      <span
                        key={art}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-blue-500/10 text-accent-blue dark:text-blue-300 border border-blue-500/20"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. REGRESSION CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Sample Pre-Release Regression Checklist
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Interactive release-readiness tracker demonstrating typical smoke and regression gates.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono text-xs text-ink-muted">Readiness</p>
                    <p className="font-display text-lg font-bold text-accent-cyan">
                      {checkedCount}/{totalChecklistItems} ({readinessPct}%)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckedItems({})}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold glass-card text-ink-muted hover:text-ink"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-surface-soft overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {REGRESSION_CHECKLIST_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="p-4 rounded-xl bg-surface-soft/75 border border-slate-200/70 dark:border-slate-800 space-y-3"
                  >
                    <h4 className="font-display text-sm font-bold text-ink">{group.category}</h4>
                    <div className="space-y-2.5">
                      {group.items.map((item) => {
                        const checked = !!checkedItems[item.id];
                        return (
                          <label
                            key={item.id}
                            className="flex items-start gap-2.5 cursor-pointer text-xs text-ink-muted hover:text-ink"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklist(item.id)}
                              className="mt-0.5 rounded border-slate-400 text-cyan-500 focus:ring-cyan-400"
                            />
                            <span className={checked ? 'line-through opacity-75' : ''}>
                              {item.label}
                              {item.critical && (
                                <span className="ml-1.5 font-mono text-[10px] text-amber-500">
                                  [Critical]
                                </span>
                              )}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
