export const PROFILE = {
  name: "Alex Zlochevsky",
  title: "Principal AI & Cloud Systems Architect",
  location: "Woodstock / Atlanta, GA (Serving Clients Nationwide)",
  email: "azlochevsky@gmail.com",
  githubUrl: "https://github.com/azlochevsky/enterprise-ai-governance",
  linkedinUrl: "https://www.linkedin.com/in/alex-zlochevsky-b328998/",
  bookingUrl: "mailto:zlochevskyalex@https://gmail.com",
};

export const PAIN_POINTS = [
  {
    title: "Broken RAG Access Controls",
    description:
      "Standard vector search ignores user clearance, risking exposure of executive, HR, or multi-tenant data.",
  },
  {
    title: "Prompt Injection & PII Leakage",
    description:
      "Unfiltered user inputs can override system rules or exfiltrate sensitive customer data and cloud paths.",
  },
  {
    title: "Ungrounded Hallucinations",
    description:
      "Models invent policy or regulatory answers when internal knowledge bases lack verified coverage.",
  },
  {
    title: "Silent Model & Prompt Drift",
    description:
      "Provider updates or unvetted prompt tweaks degrade accuracy without automated CI/CD gates or rollback.",
  },
];

export const AUDIT_WEEKS = [
  {
    phase: "Week 1 • Security & Access Hardening",
    items: [
      "Audit RAG pipelines and implement role-based (RBAC) metadata pre-filtering over approved knowledge.",
      "Configure Amazon Bedrock Guardrails (or middleware) for prompt injection, PII masking, and denied topics.",
      "Implement inline source attribution and confidence thresholds routing low-confidence answers to Human-in-the-Loop review.",
    ],
  },
  {
    phase: "Week 2 • Red-Teaming & LLMOps Observability",
    items: [
      "Build an automated Promptfoo evaluation & red-team suite testing hallucinations, privilege escalation, and bias.",
      "Externalize prompts and model configs into a versioned registry enabling sub-second rollback without code deploys.",
      "Configure structured audit logging and confidence-drift alarms in Amazon CloudWatch.",
    ],
  },
];

export const DELIVERABLES = [
  {
    badge: "Deliverable 01",
    title: "HTML Red-Team & Compliance Scorecard",
    detail: "Interactive Promptfoo pass/fail audit report ready for CISO, Legal, and Compliance sign-off.",
  },
  {
    badge: "Deliverable 02",
    title: "OWASP & NIST Risk Remediation Roadmap",
    detail: "Prioritized architectural findings mapped to OWASP Top 10 for LLMs and NIST AI RMF.",
  },
  {
    badge: "Deliverable 03",
    title: "Production IaC & Guardrail Templates",
    detail: "Reusable AWS CDK / TypeScript modules for RBAC RAG, Guardrails, and instant rollback.",
  },
];

export const CREDENTIALS = [
  "Southwest Airlines (Dante Consulting) — Architected FAR-compliant multi-agent AI rules engine & deterministic regression test standards",
  "College Board — Designed role- and tenant-aware cloud data access controls & audit logging under strict privacy rules",
  "Allied Universal & Symantec — Built high-availability enterprise security platforms & event-driven AWS architectures",
  "UnitedHealth Group — Engineered mission-critical healthcare systems under HIPAA & enterprise compliance standards",
];
