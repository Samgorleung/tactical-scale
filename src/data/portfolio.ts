export type PortfolioTrack = 'ai-systems' | 'enterprise-delivery';

export type PortfolioCategoryTag =
  | 'AI Product & Agile Governance'
  | 'Agentic AI & Cybersecurity Compliance'
  | 'Real-Time Multimodal AI'
  | 'RegTech & Financial Compliance'
  | 'MCP Security & Non-Custodial AI'
  | 'Enterprise Stage-Gate Assurance'
  | 'Technical Advisory & Production Support'
  | 'Financial Market Infrastructure & Clearing Operations'
  | 'Insurance & Healthcare Financial Services'
  | 'Actuarial Systems & Cloud Infrastructure'
  | 'Private Banking & GSI Infrastructure Governance'
  | 'Global Cloud Readiness & Infrastructure Assessment'
  | 'Microsoft Hybrid Cloud & Enterprise Voice (18 Mandates)';

export type FilterTabId =
  | 'all'
  | 'ai-systems'
  | 'enterprise-delivery'
  | 'regtech-security'
  | 'agile-advisory'
  | 'multimodal-web';

export type BlueprintVariant = 'flagship-hybrid-cloud' | 'ai-pipeline' | 'infra-stack';

export interface ArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface TopologyLayer {
  layer: string;
  label: string;
  nodes: string[];
  emphasis?: 'dark' | 'light';
  focusSummary?: string;
  governanceControls?: string[];
}

export interface ClientTestimonial {
  quote: string;
  authorRole: string;
}

export interface TriageMatrixRow {
  incident: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Needs Review';
  team: string;
}

export interface EvidenceFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle?: string;
  track: PortfolioTrack;
  trackLabel: string;
  role: string;
  collaborator?: string;
  category: PortfolioCategoryTag;
  filterGroups: FilterTabId[];
  techOrSectorLabel: string;
  techStack: string[];
  overview: string;
  cardHeadline?: string;
  cardSummary?: string;
  blueprintVariant: BlueprintVariant;
  architectureFlow: ArchitectureStage[];
  impactStats?: ImpactStat[];
  topologyLayers?: TopologyLayer[];
  testimonials?: ClientTestimonial[];
  triageMatrix?: TriageMatrixRow[];
  evidenceGallery?: EvidenceFigure[];
  highlightMetric?: string;
  organizationOrEvent?: string;
  videoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  devpostUrl?: string;
}

export const FILTER_TABS: {
  id: FilterTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'All Portfolio & Mandates',
    shortLabel: 'All (16)',
    description: 'Complete track record across applied AI systems and tier-one enterprise transformation.',
  },
  {
    id: 'ai-systems',
    label: 'Applied AI Systems & Technical Builds',
    shortLabel: 'Part A: Applied AI (10)',
    description: 'Production-grade agentic workflows, Trust Workstations, and AI coaching engagements.',
  },
  {
    id: 'enterprise-delivery',
    label: 'Enterprise Transformation & Regulatory',
    shortLabel: 'Part B: Enterprise & Reg (6)',
    description: 'High-stakes IT programme delivery across capital markets, private banking, insurance, and enterprise cloud.',
  },
  {
    id: 'regtech-security',
    label: 'RegTech, Audit & Compliance',
    shortLabel: 'RegTech & Compliance',
    description: 'Autonomous security auditing, dual-market governance analytics, and regulated financial services risk controls.',
  },
  {
    id: 'agile-advisory',
    label: 'Agile Governance & AI Coaching',
    shortLabel: 'Agile & AI Advisory',
    description: 'Schema-enforced backlog engineering, AI Studio-to-production synchronization, and delivery governance.',
  },
  {
    id: 'multimodal-web',
    label: 'Multimodal & Vision Systems',
    shortLabel: 'Multimodal & Vision',
    description: 'Computer vision safety triage workflows and real-time voice/text interview agents.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // Part A: Applied AI Systems & Technical Builds
  {
    id: 'production-ai-coaching',
    title: 'Commercial AI SaaS Engineering & Advisory',
    subtitle: 'AI Architecture Partner for BetterPresenting.ai (AskMerv: Speech Evaluator & PIA) & UK SME Advisory',
    track: 'ai-systems',
    trackLabel: 'Part A: Technical Advisory',
    role: 'Principal Consultant & Technical Advisor',
    collaborator: 'Technical Engineering Partner',
    category: 'Technical Advisory & Production Support',
    filterGroups: ['all', 'ai-systems', 'agile-advisory'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'Gemini Fallback Chains',
      'FinOps Token Caps',
      'React 19 & TypeScript',
      'Firebase Auth & Share Gates',
      'Automated PPTX Export',
      'UK SME AI Advisory',
    ],
    overview:
      'Co-architected and advised on live partner AI platform tools powering BetterPresenting.ai (AskMerv), including Presentation Impact Analyst (PIA) and AI Speech Evaluator, with model fallback chains, FinOps token caps, and automated PPTX exports, alongside executive PMBOK and AI coaching for UK SMEs.',
    cardHeadline: 'A talk finished, a clear evaluation straight away.',
    cardSummary:
      'Turns a presentation or speech into a clear, usable evaluation summary right away, instead of waiting days.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Speech & Deck Intake',
        detail: 'Captures speaker audio, transcripts, and slide decks behind staff auth gates or public share links.',
      },
      {
        step: '02',
        title: 'Guarded Gemini Engine',
        detail: 'Enforces strict model allowlists, automatic fallback chains, and output token caps for FinOps cost control.',
      },
      {
        step: '03',
        title: 'UK Cloud & Observability',
        detail: 'Runs containerized TypeScript APIs in UK cloud regions with per-request model telemetry and state sync.',
      },
      {
        step: '04',
        title: 'Branded PPTX & Coaching',
        detail: 'Exports unified themed PowerPoint decks, Q&A coaching cards, and actionable operational AI playbooks.',
      },
    ],
    testimonials: [
      {
        quote:
          'A truly transformational 6-month mentoring journey from task execution to PMBOK portfolio oversight and leadership, exploring practical AI workflows that led directly to an introduction to our senior management team for operational automation.',
        authorRole: 'PMI UK Mentoring Programme Mentee (UK Design Studio)',
      },
    ],
    highlightMetric:
      'Live Partner AI Platform Advisory & Co-Architecture (BetterPresenting.ai) with FinOps Guardrails & UK SME Coaching',
    liveUrl: 'https://www.betterpresenting.ai/home?ref=tactical-scale',
    liveLabel: 'Live: BetterPresenting.ai',
  },
  {
    id: 'clearingpulse',
    title: 'ClearingPulse',
    subtitle: 'Hybrid AI Post-Trade Settlement Exception & CSDR Article 7 Triage Workstation',
    track: 'ai-systems',
    trackLabel: 'Part A: Trust Workstation',
    role: 'Co-Creator & Lead Architect',
    collaborator: 'Technical Engineering Partner',
    category: 'RegTech & Financial Compliance',
    filterGroups: ['all', 'ai-systems', 'regtech-security'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'Firebase AI Logic Hybrid SDK',
      'Chrome Built-in AI (Gemini Nano 4)',
      'Cloud Gemini 4 Hydrogen',
      'Gemini 3.8 Flash Lite TTS',
      'ISO 20022 sese.023 & MV3 Extension',
    ],
    overview:
      'Hybrid AI post-trade settlement exception and CSDR Article 7 penalty triage workstation for SWIFT MT548 and ISO 20022 workflows. Uses the Firebase AI Logic Hybrid SDK with on-device Chrome Built-in AI (Gemini Nano 4) as a Zero-Trust Airlock for local triage, malformed payload repair, and PII masking with zero data egress, escalating only tokenized payloads to Cloud Gemini 4 Hydrogen for multi-leg netting notices and custody PDF parsing. Includes Gemini 3.8 Flash Lite TTS briefings, one-click ISO 20022 sese.023 XML cure exports, and a 380px Manifest V3 Chrome Extension side-panel.',
    cardHeadline: 'Trade settlement errors, caught before they cost you.',
    cardSummary:
      'Catches mismatched trades early, so your team stops chasing errors by hand and avoids penalties.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Zero-Trust Local Airlock',
        detail:
          'On-device Chrome Built-in AI (Gemini Nano 4) runs local SWIFT MT548 and ISO 20022 triage, malformed payload repair, and PII masking with zero data egress.',
      },
      {
        step: '02',
        title: 'Tokenized Cloud Escalation',
        detail:
          'Firebase AI Logic Hybrid SDK escalates only tokenized payloads to Cloud Gemini 4 Hydrogen for multi-leg netting notices and custody PDF parsing.',
      },
      {
        step: '03',
        title: 'CSDR Triage & TTS Briefings',
        detail:
          'Assesses CSDR Article 7 penalty exposure and produces executive audio briefings through Gemini 3.8 Flash Lite TTS.',
      },
      {
        step: '04',
        title: 'XML Cure & MV3 Side-Panel',
        detail:
          'Exports one-click ISO 20022 sese.023 XML cure messages inside a 380px Manifest V3 Chrome Extension side-panel.',
      },
    ],
    highlightMetric:
      'Zero-Egress Local Airlock (Gemini Nano 4) to Cloud Gemini 4 Hydrogen with ISO 20022 sese.023 Cure Exports',
    repoUrl: 'https://github.com/Samgorleung/clearingpulse-hybrid-ai',
    liveUrl: 'https://clearingpulse.ai.studio/',
    liveLabel: 'Live App',
    devpostUrl: 'https://devpost.com/software/clearingpulse-hybrid-ai-post-trade-settlement-triage',
    videoUrl: 'https://youtu.be/QJqWkYsHA9k?si=uyHfqIP1M1GUyJHb',
  },
  {
    id: 'tangem-mcp-prototype',
    title: 'Tangem MCP Prototype',
    subtitle: 'Non-Custodial MCP Trust Workstation with GoPlus Pre-Flight Risk Gate',
    track: 'ai-systems',
    trackLabel: 'Part A: Trust Workstation',
    role: 'Creator & Lead Architect',
    category: 'MCP Security & Non-Custodial AI',
    filterGroups: ['all', 'ai-systems', 'regtech-security'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'Tangem MCP Beta Schemas',
      'GoPlus Security API',
      'TypeScript & React',
      'Non-Custodial Intent Flow',
      '6-Step Dry-Run Autopilot',
    ],
    overview:
      'Auditable non-custodial MCP workstation built on live Tangem MCP beta schemas with a Portfolio Health Dashboard, a GoPlus Security pre-flight risk gate (RED/AMBER/GREEN), a 6-step dry-run Autopilot Demo, and a strict hardware-signing intent flow that keeps private keys off the model.',
    cardHeadline: 'Risky crypto transfers blocked before you sign.',
    cardSummary:
      'Checks wallet holdings and screens target tokens for scams in a safe dry run, while keeping private keys strictly on your physical hardware card.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Tangem MCP Schema Intake',
        detail:
          'Reads live Tangem MCP beta schemas and multi-chain wallet state into the Portfolio Health Dashboard.',
      },
      {
        step: '02',
        title: 'GoPlus Pre-Flight Risk Gate',
        detail:
          'Screens target tokens, contracts, and addresses against GoPlus Security API into deterministic RED/AMBER/GREEN verdicts.',
      },
      {
        step: '03',
        title: '6-Step Dry-Run Autopilot',
        detail:
          'Simulates transaction intent step-by-step in an auditable dry-run Autopilot Demo before signing.',
      },
      {
        step: '04',
        title: 'Non-Custodial Hardware Intent',
        detail:
          'Emits a verified signing intent payload for physical Tangem hardware confirmation without exposing private keys.',
      },
    ],
    highlightMetric:
      'Deterministic RED/AMBER/GREEN Security Gate & Non-Custodial Hardware Signing Intent',
    liveUrl: 'https://tangem-mcp-prototype.vercel.app',
    liveLabel: 'Live Demo (Autopilot)',
    repoUrl: 'https://github.com/Samgorleung/tangem-mcp-prototype',
  },
  {
    id: 'gatekeeper-enterprise',
    title: 'Gatekeeper Enterprise',
    subtitle: 'Stage-Gate Project Assurance & Compliance Intelligence Workstation',
    track: 'ai-systems',
    trackLabel: 'Part A: Trust Workstation',
    role: 'Creator & Lead Architect',
    category: 'Enterprise Stage-Gate Assurance',
    filterGroups: ['all', 'ai-systems', 'regtech-security', 'agile-advisory'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'TypeScript & React',
      'UK IPA Scout Foundations',
      'Firestore & Security Rules',
      'GDPR / Security / AI Ethics',
      'Structured PDF Assurance',
    ],
    overview:
      'Enterprise stage-gate project assurance and compliance intelligence workstation covering GDPR, Security, AI Ethics, and PMO governance. Adapted from open-source UK IPA Scout foundations into TypeScript with persistent Firestore project sessions, strict security rules, and structured PDF assurance reporting.',
    cardHeadline: 'Project risks spotted before a steering committee meets.',
    cardSummary:
      'Reviews delivery documents against GDPR, security, AI ethics, and PMO checklists, producing a clear PDF sign-off report for each stage gate.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Project Evidence Intake',
        detail:
          'Captures stage-gate documentation, business cases, and delivery artefacts inside persistent Firestore project sessions.',
      },
      {
        step: '02',
        title: '4-Domain Assurance Engine',
        detail:
          'Evaluates governance readiness across GDPR, Security, AI Ethics, and PMO delivery controls adapted from UK IPA Scout foundations.',
      },
      {
        step: '03',
        title: 'Rule-Guarded Workspace',
        detail:
          'Enforces strict Firestore security rules, role-scoped TypeScript state, and traceable review history per gate.',
      },
      {
        step: '04',
        title: 'Structured PDF Reporting',
        detail:
          'Exports board-ready PDF stage-gate assurance reports with prioritized risk flags and sign-off criteria.',
      },
    ],
    highlightMetric: '4-Domain Stage-Gate Assurance (GDPR, Security, AI Ethics & PMO) with PDF Reporting',
    repoUrl: 'https://github.com/Samgorleung/gatekeeper-enterprise',
  },
  {
    id: 'concourse-triage',
    title: 'Automated Matchday Concourse Safety & Dispatch Triage',
    subtitle: 'Event-Driven Computer Vision & UK Fire Safety Order 2005 Triage Workflow',
    track: 'ai-systems',
    trackLabel: 'Part A: Trust Workstation',
    role: 'Creator & Lead Architect',
    category: 'Real-Time Multimodal AI',
    filterGroups: ['all', 'ai-systems', 'multimodal-web', 'regtech-security'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'Viso Now',
      'Make.com',
      'Slack',
      'monday.com',
      'Computer Vision',
      'Operational Governance',
    ],
    overview:
      'High-footfall stadium concourses require rapid detection of physical hazards, particularly obstructed fire exits under the UK Regulatory Reform (Fire Safety) Order 2005, without overwhelming operations teams with false alerts. Tactical Scale designed an event-driven computer vision triage workflow that evaluates periodic concourse snapshots and short clips across four operational categories, applying strict confidence guardrails so ambiguous footage routes to human review instead of triggering false alarms.',
    cardHeadline: 'Crowded stadium, blocked exits spotted in seconds.',
    cardSummary:
      'Spots blocked exits and crowd bottlenecks during busy events, and alerts the control room without flooding it with false alarms.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Capture',
        detail: 'Discrete concourse snapshots and short video clips.',
      },
      {
        step: '02',
        title: 'Viso Now Triage Engine',
        detail:
          'Classifies hazards against UK Fire Safety Order rules and emits a strict 5-field JSON payload (incident, severity, team, zone, summary) only for confirmed incidents.',
      },
      {
        step: '03',
        title: 'Make.com Orchestration',
        detail:
          'Receives the webhook and applies a Confirmed Incident Only filter to drop clear or unconfirmed uploads.',
      },
      {
        step: '04',
        title: 'Dispatch & Audit',
        detail:
          'Posts instant formatted alerts to Slack (#concourse-ops-alerts) and logs trackable tasks on monday.com (Matchday Concourse Ops).',
      },
    ],
    triageMatrix: [
      { incident: 'Blocked Exit', severity: 'Critical', team: 'Safety' },
      { incident: 'Unattended Bag', severity: 'Critical', team: 'Security' },
      { incident: 'Floor Spill', severity: 'High', team: 'Cleaning / Bar' },
      { incident: 'Queue Surge', severity: 'Medium', team: 'Venue Ops' },
      {
        incident: 'Unclear Evidence',
        severity: 'Needs Review',
        team: 'Human Triage (no automated dispatch)',
      },
    ],
    evidenceGallery: [
      {
        src: '/images/concourse-triage/visonow-activity.png',
        alt: 'Viso Now Activity Board showing triaged concourse hazards and filtered clear footage',
        caption:
          'Viso Now Activity Board: 3 confirmed hazards triaged by severity alongside 1 clear clip filtered as No Incident.',
      },
      {
        src: '/images/concourse-triage/make-scenario.png',
        alt: 'Make.com orchestration scenario with Confirmed Incident Only webhook filter',
        caption:
          'Make.com orchestration with a Confirmed Incident Only filter preventing empty payloads.',
      },
      {
        src: '/images/concourse-triage/slack-alerts.png',
        alt: 'Slack dispatch alerts in #concourse-ops-alerts with timestamps and camera zones',
        caption:
          'Real-time floor dispatch alerts routed to #concourse-ops-alerts with timestamps and camera zones.',
      },
      {
        src: '/images/concourse-triage/monday-board.png',
        alt: 'monday.com Matchday Concourse Ops board logging severity, category, and dispatch team',
        caption:
          'Automated incident audit trail on monday.com mapped by severity, category, and dispatch team.',
      },
    ],
    highlightMetric: '4-Category Vision Triage with Confirmed-Incident Filter & Human Review Guardrail',
  },
  {
    id: 'forgeclarify',
    title: 'ForgeClarify',
    subtitle: 'Atlassian Forge Custom UI & Native Rovo Agent Requirement Auditor',
    track: 'ai-systems',
    trackLabel: 'Part A: Trust Workstation',
    role: 'Creator & Lead Architect',
    category: 'AI Product & Agile Governance',
    filterGroups: ['all', 'ai-systems', 'agile-advisory'],
    techOrSectorLabel: 'Tech Stack',
    techStack: [
      'Atlassian Forge Custom UI',
      'Native Rovo Agent',
      'Gemini 4-Tier Fallback Chain',
      'Confluence & Jira APIs',
      'TypeScript & React',
    ],
    overview:
      'Solo Atlassian Codegeist 2026 build engineered on Atlassian Forge Custom UI with a native Rovo Agent exposing audit-requirement-spec and create-jira-backlog-issue actions directly inside Confluence and Jira. Routes structured requirement audits through a resilient Gemini fallback chain (gemini-helium -> gemini-4-hydrogen -> gemini-3.8-flash -> gemini-3.6-flash) with 21s timeout resilience, explicit human approval gates before issue creation, and real tenant Jira URL resolution.',
    cardHeadline: 'Vague specs caught inside Confluence, before dev starts.',
    cardSummary:
      'Audits requirements directly in Confluence and Jira via a native Rovo Agent, flagging gaps and drafting backlog tickets with human approval before anything is created.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Confluence Spec Intake',
        detail:
          'Atlassian Forge Custom UI and native Rovo Agent action (audit-requirement-spec) ingest Confluence requirement specs directly inside the tenant workspace.',
      },
      {
        step: '02',
        title: '4-Tier Gemini Fallback',
        detail:
          'Runs structured requirement audits across gemini-helium -> gemini-4-hydrogen -> gemini-3.8-flash -> gemini-3.6-flash with 21s timeout resilience.',
      },
      {
        step: '03',
        title: 'Human Approval Gate',
        detail:
          'Surfaces ambiguity flags, edge cases, and drafted backlog tickets for explicit human approval before any Jira issue is created.',
      },
      {
        step: '04',
        title: 'Tenant Jira Dispatch',
        detail:
          'Native Rovo Agent action (create-jira-backlog-issue) creates approved Jira backlog tickets with real tenant Jira URL resolution.',
      },
    ],
    organizationOrEvent: 'Atlassian Codegeist 2026',
    highlightMetric:
      'Native Forge & Rovo Agent (audit-requirement-spec & create-jira-backlog-issue) with 4-Tier Gemini Fallback & 21s Timeout Resilience',
    videoUrl: 'https://youtu.be/fQaHFPCmQVw',
    repoUrl: 'https://github.com/Samgorleung/forgeclarify',
    devpostUrl: 'https://devpost.com/software/forgeclarify',
  },
  {
    id: 'sprint-clarify',
    title: 'SprintClarify',
    subtitle: 'Agile Backlog & Dependency Decomposition Engine',
    track: 'ai-systems',
    trackLabel: 'Part A: Applied AI Build',
    role: 'Co-Creator & Lead Architect',
    collaborator: 'Technical Engineering Partner',
    category: 'AI Product & Agile Governance',
    filterGroups: ['all', 'ai-systems', 'agile-advisory'],
    techOrSectorLabel: 'Tech Stack',
    techStack: ['Gemini 3.8 Flash', 'React 19', 'TypeScript', 'Tailwind CSS', 'Typed JSON Schemas'],
    overview:
      'Decomposes product requirements into sprint-ready stories, acceptance criteria, dependency graphs, and risk flags. Enforces strict Gemini JSON schemas to eliminate vague backlogs.',
    cardHeadline: 'Rough notes turned into clean sprint tickets, fast.',
    cardSummary:
      'Standalone web tool for teams scoping work outside Jira, turning messy briefs into structured requirements and edge-case checks.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Product Spec Input',
        detail: 'Ingests raw PRDs, scope briefs, and technical constraints.',
      },
      {
        step: '02',
        title: 'Gemini Schema Engine',
        detail: 'Gemini 3.8 Flash decomposes epics under strict JSON schemas.',
      },
      {
        step: '03',
        title: 'TypeScript UI Runtime',
        detail: 'React 19 validates dependencies and flags technical delivery risks.',
      },
      {
        step: '04',
        title: 'Sprint-Ready Output',
        detail: 'Exports deterministic user stories, AC criteria, and DAG graphs.',
      },
    ],
    highlightMetric: 'Schema-Enforced Sprint Decomposition & Dependency Graphs',
    videoUrl: 'https://www.youtube.com/watch?v=X1Wsjzx7cpM',
    repoUrl: 'https://github.com/Samgorleung/sprint-clarify',
    devpostUrl: 'https://devpost.com/software/sprintclarify',
  },
  {
    id: 'guardian-ai',
    title: 'GuardianAI',
    subtitle: 'Autonomous Compliance & Security Auditing Agent',
    track: 'ai-systems',
    trackLabel: 'Part A: Applied AI Build',
    role: 'Co-Creator & Security Architect',
    category: 'Agentic AI & Cybersecurity Compliance',
    filterGroups: ['all', 'ai-systems', 'regtech-security'],
    techOrSectorLabel: 'Tech Stack',
    techStack: ['Gemma 4', 'Gemini 3.7 Flash', 'Google Cloud Run', 'Containerized Microservices'],
    overview:
      'Autonomous Cloud Run auditing agent combining Gemma 4 and Gemini 3.7 Flash. Evaluates system configurations against cybersecurity frameworks and generates automated remediation logs.',
    cardHeadline: 'Security and GDPR gaps caught before an audit does.',
    cardSummary:
      'Reviews system setups and policies against cybersecurity and GDPR rules automatically, generating a prioritised list of fixes for engineering teams.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Config & Policy Intake',
        detail: 'Parses system configurations, documentation, and security workflows.',
      },
      {
        step: '02',
        title: 'Dual-Model Agent Core',
        detail: 'Routes reasoning across open-weights Gemma 4 and Gemini 3.7 Flash.',
      },
      {
        step: '03',
        title: 'Cloud Run Containers',
        detail: 'Executes stateless compliance checks on containerized microservices.',
      },
      {
        step: '04',
        title: 'Remediation Audit Log',
        detail: 'Outputs prioritized security gaps and structured remediation fixes.',
      },
    ],
    organizationOrEvent: '#AllThingsAgentic Hackathon',
    highlightMetric: 'Autonomous Multi-Model Security & Compliance Auditing on Cloud Run',
    videoUrl: 'https://www.youtube.com/watch?v=4gXi8fSt7gA',
    repoUrl: 'https://github.com/Samgorleung/guardian-ai-gdpr-agent',
    devpostUrl: 'https://devpost.com/software/guardianai-0uhawp',
  },
  {
    id: 'echohire',
    title: 'EchoHire',
    subtitle: 'Adaptive Dual-Mode AI Career Coach & Interviewer',
    track: 'ai-systems',
    trackLabel: 'Part A: Applied AI Build',
    role: 'Co-Creator & AI Systems Lead',
    collaborator: 'Technical Engineering Partner',
    category: 'Real-Time Multimodal AI',
    filterGroups: ['all', 'ai-systems', 'multimodal-web'],
    techOrSectorLabel: 'Tech Stack',
    techStack: ['Gemini 3.1 Pro', 'Gemini 2.5 Live', 'Firebase', 'React', 'Tailwind CSS'],
    overview:
      'Low-latency voice and text interview simulator built for the Google Gemini Live Agent Challenge. Pairs adaptive interviewing with structured rubric coaching analytics.',
    cardHeadline: 'Realistic interview practice with clear, structured feedback.',
    cardSummary:
      'Runs live voice and text mock interviews that adapt to your answers, then scores your responses against clear role competencies so you know what to improve.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Live Voice & Text Input',
        detail: 'Streams candidate audio and responses via real-time React client.',
      },
      {
        step: '02',
        title: 'Gemini Live + Pro Agents',
        detail: 'Gemini 2.5 Live conducts interviews; Gemini 3.1 Pro scores rubrics.',
      },
      {
        step: '03',
        title: 'Firebase Runtime',
        detail: 'Manages low-latency sessions, transcripts, and state persistence.',
      },
      {
        step: '04',
        title: 'Rubric Coaching Report',
        detail: 'Outputs scored competency breakdowns and tailored follow-ups.',
      },
    ],
    organizationOrEvent: 'Google Gemini Live Agent Challenge',
    highlightMetric: 'Low-Latency Bidirectional Voice & Competency Rubric Evaluation',
    videoUrl: 'https://youtu.be/vVuzmVtWq84?si=8l651Z7YqxeEW5ut',
    devpostUrl: 'https://devpost.com/software/festival-card-agent',
  },
  {
    id: 'dual-market-compliance',
    title: 'Dual-Market Corporate Compliance Analytics',
    subtitle: 'Cross-Jurisdiction Governance & Statutory Verification',
    track: 'ai-systems',
    trackLabel: 'Part A: Applied AI Build',
    role: 'Co-Creator & Compliance Lead',
    category: 'RegTech & Financial Compliance',
    filterGroups: ['all', 'ai-systems', 'regtech-security'],
    techOrSectorLabel: 'Tech Stack',
    techStack: ['Gemini API', 'React', 'TypeScript', 'Tailwind CSS'],
    overview:
      'Cross-references corporate governance disclosures across dual-market jurisdictions using Gemini APIs. Extracts statutory obligations and flags regulatory filing discrepancies automatically.',
    cardHeadline: 'Cross-border filing gaps flagged without manual line checks.',
    cardSummary:
      'Compares corporate disclosures against rulebooks across two jurisdictions side by side, pulling out statutory duties and highlighting mismatches automatically.',
    blueprintVariant: 'ai-pipeline',
    architectureFlow: [
      {
        step: '01',
        title: 'Filing & Rulebook Intake',
        detail: 'Loads dual-jurisdiction corporate disclosures and statutory clauses.',
      },
      {
        step: '02',
        title: 'Gemini Cross-Mapping',
        detail: 'Extracts statutory obligations and aligns clause parity.',
      },
      {
        step: '03',
        title: 'React Web Runtime',
        detail: 'Executes structured TypeScript diffing across regulatory rules.',
      },
      {
        step: '04',
        title: 'Discrepancy Matrix',
        detail: 'Outputs deterministic compliance flags and audit summaries.',
      },
    ],
    highlightMetric: 'Automated Dual-Jurisdiction Statutory Obligation Extraction',
    videoUrl: 'https://youtu.be/36Xfl-hmO9M?si=6ZawpjZ4yYWJ_XhT',
    devpostUrl: 'https://devpost.com/software/dual-market-corporate-compliance-analytics',
  },

  // Part B: Enterprise Transformation & Regulatory Delivery
  {
    id: 'multinational-health-insurer',
    title: 'Multinational Insurer: Hong Kong Health & General Transformation',
    subtitle:
      '~HKD$ 100M Hong Kong Core Claims Modernization, Group Operations Infrastructure & Group Security Sign-Off',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Enterprise Delivery',
    role: 'Project Manager / Delivery Lead',
    category: 'Insurance & Healthcare Financial Services',
    filterGroups: ['all', 'enterprise-delivery', 'agile-advisory'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'AWS Pre-Prod CI/CD',
      'Azure UAT/Prod Migration',
      'AD 2016 to 2019 Upgrade',
      'VHIS & Interim TPA Portals',
      'Azure DevOps / JIRA / ServiceNow',
      'Power BI & FWA Controls',
    ],
    overview:
      'Rescued a troubled ~HKD$ 100M Hong Kong core Health & General Insurance claims transformation (4 workstreams, 40+ specialists, 1.55M+ records), coordinating across an India offshore delivery vendor, Group Operations multi-country infrastructure teams, and Hong Kong CSO up to Group Security governance sign-offs. Burned down 1,500+ issues in 6 months, built AWS Pre-Prod CI/CD, closed 200+ vulnerabilities, and migrated UAT/Prod to Azure with Power BI (99.9% uptime, ~30% IT cost savings, 80% claims automation).',
    blueprintVariant: 'flagship-hybrid-cloud',
    impactStats: [
      { value: '1,500+', label: 'Post-Live Issues Cleared in 6 Months' },
      { value: '80%', label: 'Manual Claims Automated & Faster BI Reporting' },
      { value: '99.9%', label: 'Azure Prod Uptime (20% Lower Infra Cost)' },
      { value: '~30%', label: 'IT Cost Cut & 200+ Vulnerabilities Closed' },
    ],
    topologyLayers: [
      {
        layer: 'TIER 01',
        label: 'Digital Channels & Partner Ecosystems',
        nodes: [
          'Customer Mobile Claims App',
          'Salesforce CRM API',
          'Hospital Provider Portal',
          'Interim Bancassurance TPA Portal',
        ],
        emphasis: 'light',
        focusSummary:
          'Connects the standalone Hospital Provider Portal to the core claims platform alongside the Digital Claims submission journey across the customer mobile app and Salesforce CRM, plus an interim bancassurance TPA routing portal prior to core integration.',
        governanceControls: ['API Contract Validation', 'Hospital Provider Onboarding', 'Interim TPA Sync'],
      },
      {
        layer: 'TIER 02',
        label: 'AWS Pre-Prod CI/CD, Identity & Governance',
        nodes: [
          'AWS Pre-Production Staging',
          'CI/CD & Change Forums',
          'Active Directory (2016 to 2019)',
          'Azure DevOps / JIRA / ServiceNow',
        ],
        emphasis: 'light',
        focusSummary:
          'Coordinates an India offshore delivery vendor and Group Operations multi-country infrastructure teams to build AWS Pre-Prod CI/CD staging from scratch, upgrade Active Directory (2016 to 2019), and govern MoSCoW Scrum across 40+ specialists.',
        governanceControls: ['AWS Pre-Prod Release Gates', 'Change Management Forums', 'L1 Scrum Escalation SLA'],
      },
      {
        layer: 'TIER 03',
        label: 'Azure Production Core, Risk & Analytics',
        nodes: [
          'Azure Core Claims & DB (1.55M+ Records)',
          'FWA & Security Controls (200+ Fixes)',
          'Power BI Reporting (80% Faster)',
          '99.9% Production SLA',
        ],
        emphasis: 'dark',
        focusSummary:
          'Executes zero-downtime On-Prem to Azure UAT/Prod core migration for the Hong Kong business, clears 200+ cybersecurity fixes from Hong Kong CSO through Group Security governance sign-off, and powers Power BI reporting.',
        governanceControls: ['99.9% Production SLA', '20% Infra Cost Reduction', '80% Faster Power BI Reporting'],
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Phase 1: India Vendor Reset & 4 Workstreams',
        detail:
          'Stabilised 1.55M+ Hong Kong Life policy records and General Insurance claims alongside the standalone Hospital Provider Portal connected to the core claims platform and the Digital Claims submission journey across the customer mobile app and Salesforce CRM with the India offshore vendor, burning down 1,500+ post-live issues in 6 months.',
      },
      {
        step: '02',
        title: 'Phase 2: AWS CI/CD, VHIS & L1 Scrum',
        detail:
          'Built AWS Pre-Prod CI/CD staging from scratch, delivered VHIS Phase 2, embedded MoSCoW Scrum (Azure DevOps/JIRA/ServiceNow), and transitioned L1 Support.',
      },
      {
        step: '03',
        title: 'Phase 3: HK CSO to Group Security, FWA & TPA',
        detail:
          'Mitigated 200+ security vulnerabilities cleared from Hong Kong CSO up to Group Security governance sign-offs, strengthened FWA controls, launched VHIS Revamp, and built an interim bancassurance TPA portal.',
      },
      {
        step: '04',
        title: 'Phase 4: Group Ops Azure Cloud & Power BI',
        detail:
          'Partnered with Group Operations multi-country infrastructure teams to migrate Hong Kong UAT/Prod claims and AD (2016 to 2019) to Azure with Power BI (20% lower infra cost, 99.9% uptime, 80% faster reporting).',
      },
    ],
    testimonials: [
      {
        quote:
          'Overcame numerous offshore delivery difficulties on a strategic health claims solution and completed the programme with high business satisfaction.',
        authorRole: 'Client IT Transformation Lead',
      },
      {
        quote:
          'Adeptly facilitated the security vulnerability remediation process, meticulously attending to every detail and ensuring prompt resolution.',
        authorRole: 'Enterprise Cyber Security Manager (CISSP, Azure Solutions Architect Expert)',
      },
    ],
    organizationOrEvent: 'Hong Kong Core Mandate | Group Operations & India Offshore',
    highlightMetric: '~30% IT Cost Cut, 20% Infra Savings, 99.9% Uptime & 80% Claims Automation (1.55M+ Records)',
  },
  {
    id: 'uk-market-infrastructure',
    title: 'Tier-1 UK Financial Market Infrastructure & Clearing House',
    subtitle: 'UK-Led EOL Remediation & Cross-Border Audit Governance (UK, Paris & Romania)',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Enterprise Delivery',
    role: 'Senior IT Project Manager',
    category: 'Financial Market Infrastructure & Clearing Operations',
    filterGroups: ['all', 'enterprise-delivery', 'regtech-security', 'agile-advisory'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'Financial Market Infrastructure',
      'UK / Paris / Romania Teams',
      '300+ EOL Server Remediation',
      'Firewall Rule Hardening',
      'Executive Risk Forums',
    ],
    overview:
      'UK-led IT delivery chairing weekly executive risk forums and coordinating across UK, Paris, and Romania teams to remediate 300+ EOL servers, harden firewall rules, and enforce vendor security controls for a Tier-1 UK clearing house, clearing 100% of audit milestones on schedule.',
    blueprintVariant: 'infra-stack',
    topologyLayers: [
      {
        layer: 'ZONE 01',
        label: 'Legacy Estate & Exposure Baseline',
        nodes: ['300+ EOL Servers', 'Legacy Clearing Dependencies', 'Third-Party Vendor Interfaces'],
        emphasis: 'light',
        focusSummary:
          'Catalogues 300+ end-of-life server dependencies, clearing operational pathways, and third-party vendor interfaces to establish an audit-ready remediation baseline.',
      },
      {
        layer: 'ZONE 02',
        label: 'Risk Governance & Hardening Controls',
        nodes: [
          'Weekly Executive Risk Forums',
          'UK, Paris & Romania Delivery Teams',
          'Firewall Rule Hardening',
          'Vendor Security Gates',
        ],
        emphasis: 'light',
        focusSummary:
          'Leads UK-based weekly executive risk forums with Senior Operations and Risk Directors while coordinating cross-border UK, Paris, and Romania engineering teams on firewall rule hardening and multi-path server remediation.',
      },
      {
        layer: 'ZONE 03',
        label: 'Audit Assurance & Clearing Service Transition',
        nodes: ['100% Audit Milestone Clearance', 'Zero-Breach Cutover', 'Operational Runbook Sign-Off'],
        emphasis: 'dark',
        focusSummary:
          'Completes zero-breach clearing service transition with formal operational runbook sign-off and 100% on-schedule audit milestone clearance.',
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: '300+ EOL Estate Audit',
        detail: 'Mapped legacy server dependencies, firewall exposures, and vendors across UK operations.',
      },
      {
        step: '02',
        title: 'Executive Risk Forums',
        detail: 'Chaired weekly UK-led RAID reviews with Senior Operations and Risk Directors.',
      },
      {
        step: '03',
        title: 'UK, Paris & Romania Execution',
        detail: 'Coordinated cross-border UK, Paris, and Romania engineering teams on firewall and server hardening.',
      },
      {
        step: '04',
        title: '100% Audit Clearance',
        detail: 'Delivered zero-breach service transition on regulatory schedule.',
      },
    ],
    testimonials: [
      {
        quote:
          'Dedicated in addressing End of Life remediation plans, connecting Business and IT Owners with strong communication and an audit-ready information trail.',
        authorRole: 'Portfolio Manager, Tier-1 UK Financial Market Infrastructure',
      },
    ],
    organizationOrEvent: 'UK-Led | UK, Paris & Romania Delivery Teams',
    highlightMetric: '100% On-Schedule Governance Gate & Audit Control Compliance',
  },
  {
    id: 'pan-asian-life-insurer',
    title: 'Pan-Asian Life Insurance Group (18 Regional Markets)',
    subtitle: 'Group Global Office (HQ) Led 18-Market APAC Azure Migration & Multi-Function Governance',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Enterprise Delivery',
    role: 'IT Project Manager',
    category: 'Actuarial Systems & Cloud Infrastructure',
    filterGroups: ['all', 'enterprise-delivery'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'Microsoft Azure',
      'Prophet Professional',
      'Group HQ | 18 APAC Offices',
      'IT/Security/Reg/Risk/Legal Gates',
      'Full Production Cutover',
    ],
    overview:
      'Led from the Group Global Office (HQ), delivering full production migration of Prophet Professional actuarial systems across all 18 APAC offices onto Microsoft Azure while clearing formal IT, Security, Regulatory, Risk, and Legal governance gates.',
    blueprintVariant: 'infra-stack',
    topologyLayers: [
      {
        layer: 'ZONE 01',
        label: '18-Office APAC Actuarial Estate (HQ-Led)',
        nodes: ['Group Global Office (HQ)', '18 APAC Offices', 'Prophet Professional Workloads'],
        emphasis: 'light',
        focusSummary:
          'Directed from the Group Global Office (HQ) to inventory local Prophet Professional actuarial workloads, compute requirements, and valuation datasets across all 18 APAC offices.',
      },
      {
        layer: 'ZONE 02',
        label: 'Azure Landing Zone & Multi-Function Governance',
        nodes: [
          'Azure Compute Pools',
          'IT & Security Sign-Off',
          'Regulatory, Risk & Legal Gates',
        ],
        emphasis: 'light',
        focusSummary:
          'Provisions standardized Microsoft Azure compute pools while clearing formal cross-functional IT, Security, Regulatory, Risk, and Legal governance gates prior to regional go-live.',
      },
      {
        layer: 'ZONE 03',
        label: 'Full 18-Office Production Cloud Cutover',
        nodes: ['18 APAC Offices Live on Azure', 'Centralized Actuarial Modeling', 'Audit-Ready Governance'],
        emphasis: 'dark',
        focusSummary:
          'Completes full production migration across all 18 APAC offices onto centralized Microsoft Azure actuarial modeling infrastructure within time, scope, and budget.',
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Group HQ Baseline Assessment',
        detail: 'Led from Group Global Office (HQ) across all 18 APAC actuarial workloads and local datasets.',
      },
      {
        step: '02',
        title: 'Azure Landing Zone Build',
        detail: 'Provisioned standardized Prophet Professional cloud compute environments on Microsoft Azure.',
      },
      {
        step: '03',
        title: '5-Function Governance Clearance',
        detail: 'Cleared formal IT, Security, Regulatory, Risk, and Legal governance gates plus cross-market UAT.',
      },
      {
        step: '04',
        title: 'Full 18-Office Prod Cutover',
        detail: 'Completed full production migration across all 18 APAC offices within time, scope, and budget.',
      },
    ],
    testimonials: [
      {
        quote:
          'Managed vendors across APAC and business users across 18 markets, removing critical roadblocks and highlighting risks early to deliver within time, scope, and budget.',
        authorRole: 'Enterprise Solutions Architect, Pan-Asian Life Insurance Group',
      },
    ],
    organizationOrEvent: 'Group Global Office (HQ) | 18 APAC Offices',
    highlightMetric: 'HQ-Led Full Production Azure Migration Across All 18 APAC Offices',
  },
  {
    id: 'swiss-private-bank-governance',
    title: 'Swiss Private Bank: Regulated Infrastructure Migration & GSI Governance',
    subtitle: 'Private-Banking Confidentiality, Change-Control Compliance & Controlled Cutover (Hong Kong & Singapore)',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Enterprise Delivery',
    role: 'Deputy Project Manager (Microsoft Gold Partner / GSI)',
    category: 'Private Banking & GSI Infrastructure Governance',
    filterGroups: ['all', 'enterprise-delivery', 'regtech-security', 'agile-advisory'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'Private Banking Governance',
      'GSI Subcontracting',
      'Change-Control Compliance',
      'Data Confidentiality Controls',
      'Microsoft Exchange Infrastructure',
    ],
    overview:
      'Coordinated a 9-month cross-border regulated messaging infrastructure migration across Hong Kong and Singapore offices for a Swiss private bank as Deputy Project Manager at a Microsoft Gold Partner working alongside a Global System Integrator (GSI) lead. Deployed two technical consultants to Singapore while enforcing private-banking data confidentiality, formal change-control gates, and readiness rehearsals for a controlled production cutover.',
    blueprintVariant: 'infra-stack',
    topologyLayers: [
      {
        layer: 'ZONE 01',
        label: 'Private-Banking Confidentiality & Baseline',
        nodes: [
          'Hong Kong & Singapore Offices',
          'Data Confidentiality Boundaries',
          'GSI & Partner Scope Alignment',
        ],
        emphasis: 'light',
        focusSummary:
          'Establishes strict private-banking data confidentiality boundaries, stakeholder responsibilities, and infrastructure baselines across Hong Kong and Singapore offices with Microsoft Gold Partner engineers and Global System Integrator leadership.',
      },
      {
        layer: 'ZONE 02',
        label: 'Change-Control & Cross-Border Readiness',
        nodes: [
          'Formal Change-Control Gates',
          'Milestone & RAID Tracking',
          '2 Consultants Deployed to Singapore',
        ],
        emphasis: 'light',
        focusSummary:
          'Drives disciplined milestone tracking, RAID remediation, formal change-board approvals, on-site deployment of two technical consultants to Singapore, and pre-cutover verification between GSI programme management and private-banking IT owners.',
      },
      {
        layer: 'ZONE 03',
        label: 'Controlled Cutover & Service Handover',
        nodes: [
          'Controlled Cutover Execution',
          'Audit-Ready Handover Records',
          'Verified GSI PM Sign-Off',
        ],
        emphasis: 'dark',
        focusSummary:
          'Executes a controlled production cutover and formal operational handover across Hong Kong and Singapore with verified Global System Integrator Project Manager sign-off.',
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Confidentiality & Scope Baseline',
        detail:
          'Aligned private-banking data handling rules, engineering dependencies, and GSI workstream plans across Hong Kong and Singapore.',
      },
      {
        step: '02',
        title: 'Change-Control Governance',
        detail:
          'Maintained structured schedules, RAID tracking, and formal change-control approvals across stakeholders.',
      },
      {
        step: '03',
        title: 'Singapore Deployment & Cutover Readiness',
        detail:
          'Coordinated and deployed two technical consultants to Singapore, verifying transition runbooks, fallback procedures, and readiness prior to production windows.',
      },
      {
        step: '04',
        title: 'Controlled Cutover & Handover',
        detail:
          'Completed the 9-month cross-border regulated migration smoothly with verified GSI Project Manager endorsement.',
      },
    ],
    testimonials: [
      {
        quote:
          'Very well organized, takes initiative beyond the expected parameters of his job, and runs an efficient project with no unpleasant surprises.',
        authorRole: 'Project Manager, Global System Integrator',
      },
    ],
    organizationOrEvent: 'Hong Kong & Singapore | Microsoft Gold Partner & Global System Integrator Delivery',
    highlightMetric: '9-Month Cross-Border Hong Kong & Singapore Private-Banking Migration with Zero-Surprise Execution',
  },
  {
    id: 'global-media-cloud-assessment',
    title: 'Global Cloud Assessment (Assessment Only) | Global Media Network',
    subtitle: 'Azure Cloud Readiness & Capacity Right-Sizing Across 1,000+ Servers (APAC, EMEA & AMER)',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Cloud Assessment (Assessment Only)',
    role: 'Project Manager, Cloud Assessment',
    category: 'Global Cloud Readiness & Infrastructure Assessment',
    filterGroups: ['all', 'enterprise-delivery', 'agile-advisory'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'Assessment Only Scope',
      'Microsoft Azure',
      '1,000+ Servers (65 Offices)',
      'APAC / EMEA / AMER',
      'Capacity Right-Sizing & FinOps',
    ],
    overview:
      'Directed a global Azure cloud readiness and capacity right-sizing assessment (Assessment Only, pre-migration scope) across 65 offices and 1,000+ servers spanning APAC, EMEA, and AMER, delivering a board-approved target SKU and wave migration blueprint.',
    blueprintVariant: 'infra-stack',
    topologyLayers: [
      {
        layer: 'ZONE 01',
        label: 'APAC, EMEA & AMER Telemetry Discovery (Assessment Only)',
        nodes: ['65 Global Offices', '1,000+ Server Inventory', 'APAC / EMEA / AMER Baselines'],
        emphasis: 'light',
        focusSummary:
          'Collects automated infrastructure telemetry across 65 global offices and 1,000+ servers spanning APAC, EMEA, and AMER to establish utilization baselines strictly under an Assessment Only discovery scope.',
      },
      {
        layer: 'ZONE 02',
        label: 'Dependency & FinOps Capacity Modelling',
        nodes: ['Application Coupling Matrix', 'Latency & Region Mapping', 'Azure SKU Right-Sizing'],
        emphasis: 'light',
        focusSummary:
          'Models cross-application coupling, regional network latency across APAC, EMEA, and AMER, and FinOps target Azure SKUs to eliminate over-provisioning prior to migration.',
      },
      {
        layer: 'ZONE 03',
        label: '6-Region Azure Migration Blueprint (Pre-Migration Handover)',
        nodes: ['6 Cloud Regions', 'Wave Execution Sequencing', 'Board-Approved TCO Blueprint'],
        emphasis: 'dark',
        focusSummary:
          'Synthesizes Assessment Only findings into a sequenced 6-region Azure migration wave blueprint and board-approved total cost of ownership roadmap for downstream migration teams.',
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'APAC, EMEA & AMER Discovery',
        detail: 'Catalogued 1,000+ servers across 65 global offices under an Assessment Only scope.',
      },
      {
        step: '02',
        title: 'Dependency Mapping',
        detail: 'Profiled application coupling, cross-region latency, and peak utilization.',
      },
      {
        step: '03',
        title: 'Azure Right-Sizing Model',
        detail: 'Calculated target Azure SKUs, FinOps TCO, and migration wave sequencing.',
      },
      {
        step: '04',
        title: 'Assessment Blueprint Handover',
        detail: 'Delivered board-approved pre-migration Azure roadmap and readiness scorecard.',
      },
    ],
    organizationOrEvent: 'UK-Led | APAC, EMEA & AMER (Assessment Only)',
    highlightMetric: '1,000+ Servers Assessed Across 65 Offices in APAC, EMEA & AMER (Assessment Only)',
  },
  {
    id: 'microsoft-partner-hybrid-voice',
    title: 'Microsoft Gold Partner Hybrid Cloud & Enterprise Voice Programme (18 Global Mandates)',
    subtitle:
      'O365 Cloud PBX (CCE), High Availability Skype for Business Pools & Global MPLS Voice Rollouts',
    track: 'enterprise-delivery',
    trackLabel: 'Part B: Enterprise Delivery',
    role: 'Project Manager (18 Concurrent Mandates)',
    category: 'Microsoft Hybrid Cloud & Enterprise Voice (18 Mandates)',
    filterGroups: ['all', 'enterprise-delivery', 'agile-advisory'],
    techOrSectorLabel: 'Sector & Mandate',
    techStack: [
      'O365 Cloud PBX (CCE)',
      'HA SfB / Teams Precursor Pools',
      'SQL Mirroring & F5 Load Balancers',
      'AudioCodes / Sonus / Cisco / Avaya / Mitel / ShoreTel SIP',
      'Global MPLS Voice',
    ],
    overview:
      'Led 18 concurrent O365 Cloud PBX and HA Skype for Business mandates across Big-4, utilities, and banking. Delivered 10-country MPLS (+20% QoS), 163-day 12-city PABX decommissions, 1,000+ user pools, and VXML IVRs.',
    blueprintVariant: 'infra-stack',
    topologyLayers: [
      {
        layer: 'ZONE 01',
        label: 'DMZ F5, Edge & Global MPLS Perimeter',
        nodes: ['Dual F5 Reverse Proxy NAT', 'SfB Edge Server Pools', '10-Country MPLS QoS (+20%)'],
        emphasis: 'light',
        focusSummary:
          'Secures external voice and federation traffic behind dual F5 reverse proxy NAT load balancers, Skype for Business Edge pools, and 10-country MPLS QoS routing (+20% QoS).',
      },
      {
        layer: 'ZONE 02',
        label: 'HA Front-End, Cloud PBX & SQL Mirroring',
        nodes: ['11-Server HA Pools', 'O365 Cloud PBX (CCE x2)', 'SQL 2014 Mirroring + Witness'],
        emphasis: 'light',
        focusSummary:
          'Operates 11-server High Availability Front-End pools, Office 365 Cloud PBX (CCE x2) appliances, and SQL 2014 mirroring with witness servers for resilient enterprise voice.',
      },
      {
        layer: 'ZONE 03',
        label: 'SBC / SIP Trunking & Global Cutovers',
        nodes: [
          'AudioCodes / Sonus E1/T1 SBC',
          'Cisco / Avaya / Mitel / ShoreTel',
          '10-Port VXML IVR & 18 Mandates',
        ],
        emphasis: 'dark',
        focusSummary:
          'Integrates AudioCodes and Sonus E1/T1 SBC gateways with Cisco, Avaya, Mitel, ShoreTel, and 10-port VXML IVRs across 18 concurrent global cutovers.',
      },
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'DMZ F5 & Edge Perimeter',
        detail: 'Dual F5 reverse proxy NAT, Edge pools, and MPLS QoS routing (+20%).',
      },
      {
        step: '02',
        title: 'HA Front-End & SQL Mirror',
        detail: 'Multi-node SfB Front-End pools, CCE appliances, and SQL Witness.',
      },
      {
        step: '03',
        title: 'SBC & SIP Trunking',
        detail: 'AudioCodes/Sonus E1/T1 integration with Cisco, Avaya, Mitel & VXML.',
      },
      {
        step: '04',
        title: '18 Global Cutovers',
        detail: 'Executed zero-downtime migrations across 12 Greater China cities & 10 hubs.',
      },
    ],
    testimonials: [
      {
        quote:
          'Organises and manages complex project pipelines in a highly structured way, keeping cross-functional tasks aligned to schedule across multi-year engagements.',
        authorRole: 'Senior Distributed Systems Engineer, Microsoft Partner Delivery',
      },
    ],
    organizationOrEvent: 'APAC, Greater China, Europe & Americas',
    highlightMetric: '18 Concurrent Enterprise Hybrid Cloud & Global Voice Transformations',
  },
];

export interface DiagnosticScenario {
  id: string;
  scenarioNumber: string;
  shortTitle: string;
  title: string;
  badge: string;
  days30: string;
  days60: string;
  days90: string;
  proof: string;
}

export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    id: 'stalled-programme',
    scenarioNumber: 'Scenario 01',
    shortTitle: 'Stalled Core Programme',
    title: 'Stalled Core Platform, Cloud Migration, or Multi-Vendor Programme',
    badge: 'Enterprise Programme Delivery',
    days30:
      'Rapid RAID forensic audit, critical-path re-baselining, vendor accountability reset, and SteerCo governance alignment.',
    days60:
      'Introduce pre-production quality gates, structured agile/hybrid sprint cadences, and cross-functional defect triage across workstreams.',
    days90:
      'Stabilised production cutover, service transition sign-off, and measurable operational turnaround.',
    proof:
      'Track Record Proof: Directed UK-led EOL remediation across UK, Paris, and Romania for a Tier-1 UK Financial Market Infrastructure & Clearing House; rescued a ~HKD$ 100M Hong Kong core Health & General Insurance transformation across Group Operations, India offshore vendor, and Group Security sign-offs; led HQ-level full production migration across 18 APAC offices onto Azure; directed a Global Cloud Assessment (Assessment Only) across 1,000+ servers in APAC, EMEA, and AMER; and delivered 18 concurrent Microsoft Gold Partner hybrid cloud & enterprise voice mandates.',
  },
  {
    id: 'ai-poc-to-prod',
    scenarioNumber: 'Scenario 02',
    shortTitle: 'AI PoC to Governed Production',
    title: 'Moving Generative AI from Fragile Prototype to Schema-Enforced Production',
    badge: 'Applied AI & Agentic Systems',
    days30:
      'Architecture & security review (SC-100 aligned), typed JSON schema design, and model routing selection (Microsoft Foundry SDK, Gemini, ADK 2.0, Gemma).',
    days60:
      'Build and containerize multi-agent workflows on Azure AI, Google Cloud Run, Firebase, or Cloudflare Workers with deterministic validation.',
    days90:
      'Full integration into operational workflows with automated compliance auditing, CI/CD pipelines, and team handover.',
    proof:
      'Engineering Proof: Architected SprintClarify (Gemini 3.8 Flash + React 19), GuardianAI (Gemma 4 + Gemini 3.7 Flash on Cloud Run), CineFact AI (Serverless Video Intelligence), and EchoHire (Gemini 3.1 Pro + 2.5 Live).',
  },
  {
    id: 'ai-coaching-sync',
    scenarioNumber: 'Scenario 03',
    shortTitle: 'AI Studio Sync & Coaching',
    title: 'Rescuing Stalled Prototypes & Synchronizing AI Studio with Production',
    badge: 'AI Coaching & Technical Advisory',
    days30:
      'Diagnose staging-vs-production drift, environment variable bottlenecks, prompt degradation, and CI/CD deployment blockers.',
    days60:
      'Establish governed prompt/context engineering workflows, M365 Copilot governance, and repeatable Cloud Run / Cloudflare release pipelines.',
    days90:
      'Upskill leadership and internal builders for sustainable self-service operation without ongoing agency dependency.',
    proof:
      'Advisory Proof: Ongoing principal consultancy synchronizing Google AI Studio prototypes into stable Cloud Run production pipelines with hands-on stakeholder enablement.',
  },
  {
    id: 'regulatory-compliance',
    scenarioNumber: 'Scenario 04',
    shortTitle: 'Audit, Risk & Regulated Delivery',
    title: 'High-Stakes Technology Risk Remediation & Private-Banking Governance',
    badge: 'Regulated Financial Services & GSI Governance',
    days30:
      'Comprehensive baseline audit across financial market IT risk controls, private-banking confidentiality boundaries, and cross-vendor change-control gates.',
    days60:
      'Establish formal change-board approvals, multi-jurisdiction compliance mappings, cutover dry runs, and structured technical remediation waves.',
    days90:
      'Audit-ready handover verification, controlled production cutover, and 100% on-schedule compliance sign-off.',
    proof:
      'Compliance Proof: Cleared Tier-1 UK Exchange EOL risk gates on schedule, coordinated a 9-month Hong Kong and Singapore Swiss private bank migration alongside a Global System Integrator with controlled cutover governance, and built Dual-Market Compliance Analytics.',
  },
];
