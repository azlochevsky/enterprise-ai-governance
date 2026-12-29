# Enterprise AI Governance & Grounded RAG Platform (Architectural Knowledge Base)

<kbd>TypeScript 5.x</kbd> &nbsp; <kbd>AWS CDK v2</kbd> &nbsp; <kbd>Amazon Bedrock (KB & Guardrails)</kbd> &nbsp; <kbd>Amazon Cognito</kbd> &nbsp; <kbd>React 19</kbd> &nbsp; <kbd>MCP SDK</kbd> &nbsp; <kbd>Promptfoo</kbd> &nbsp; <kbd>Vitest</kbd>

> **Agent / Developer Context Notice:** This document serves as both the primary repository overview and an up-to-date **State & Knowledge Base** of everything built, deployed, and verified in this monorepo. Any AI coding agent or engineer picking up this repository should read the **Live AWS State**, **Governance Controls**, and **Operational Runbooks** below before making changes.

---

## 1. Executive Summary & Purpose

This monorepo implements a production-grade **Enterprise AI Governance & Grounded RAG Reference Architecture** on AWS. It demonstrates how to deploy non-deterministic Large Language Models (LLMs) and autonomous tool-using agents into regulated enterprise environments (aviation, healthcare, finance, legal) with deterministic security, role-based knowledge isolation, inline source attribution, automated red-teaming, and sub-second configuration rollbacks.

* **Repository:** `https://github.com`
* **Advisory & Architecture Landing Page:** `https://alexzgovernance.com` (Hosted on AWS Amplify)
* **Primary AWS Region:** `us-east-1`

---

## 2. System Architecture

```mermaid
flowchart LR
    User["Authenticated User<br/>(Cognito JWT: standard / privileged)"] --> UI["React Governance Console<br/>(Attribution & HITL Queue)"]
    UI -->|"POST /api/query + Bearer JWT"| APIGW["Amazon API Gateway<br/>(HTTP API + JWT Authorizer)"]
    APIGW --> Lambda["AWS Lambda Handler<br/>(Node.js 24 / ARM64)"]

    subgraph GovernancePipeline ["Enterprise AI Governance Pipeline"]
        Lambda -->|"0. Resolve Active Version"| DDB["DynamoDB Registry<br/>(v1 / v2 / ACTIVE)"]
        Lambda -->|"1. RBAC & Verified Filter"| KB["Amazon Bedrock<br/>Knowledge Base"]
        KB -->|"2. Approved Chunks + Scores"| Lambda
        Lambda -->|"3. Grounded Context + Guardrail"| Guardrail["Amazon Bedrock<br/>Guardrails (v1)"]
        Guardrail -->|"4. Verified Inference"| LLM["Anthropic Claude Haiku 4.5<br/>(Cross-Region Inference)"]
    end

    Lambda -->|"GOVERNANCE_AUDIT JSON"| CW["CloudWatch Logs<br/>& Drift Alarms"]
    Lambda -->|"Grounded Answer + Citations"| UI
```

---

## 3. Monorepo Structure & Current Implementation Status

```text
enterprise-ai-governance/
├── .github/workflows/
│   └── governance-ci.yml              # CI gate: Vitest unit tests, Vite builds & cdk synth
├── infra/                             # AWS CDK (TypeScript) Infrastructure as Code
│   ├── bin/app.ts                     # CDK entrypoint (loads root ../.env)
│   └── lib/ai-governance-stack.ts     # Cognito, Guardrails, DynamoDB, Lambda, IAM, HTTP API & Alarms
├── packages/
│   ├── backend/                       # Serverless RAG API, Versioning & Unit Tests
│   │   ├── scripts/
│   │   │   └── managePromptVersion.ts # CLI for seeding v1, publishing v2 & instant rollback
│   │   └── src/
│   │       ├── handlers/
│   │       │   ├── queryKnowledge.ts      # Split Retrieve + Converse + Guardrail + Audit logger
│   │       │   └── queryKnowledge.test.ts # Vitest unit tests (4/4 passing)
│   │       └── services/
│   │           └── promptRegistry.ts      # DynamoDB ACTIVE prompt/model version resolver
│   ├── frontend/                      # React 19 + TypeScript + Tailwind v4 Governance UI
│   │   └── src/
│   │       ├── auth/cognitoAuth.ts        # AWS SDK v3 Cognito USER_PASSWORD_AUTH & JWT decoder
│   │       ├── components/
│   │       │   ├── LoginCard.tsx          # Cognito sign-in UI with 1-click demo role fillers
│   │       │   ├── ResponseCard.tsx       # Confidence badge, RBAC scope & expandable citations
│   │       │   └── ReviewQueue.tsx        # Human-in-the-Loop (HITL) auditor approval queue
│   │       └── App.tsx                    # Main authenticated Governance Console
│   ├── consulting-site/               # 1-Page Executive Consulting Landing Page (AWS Amplify)
│   │   └── src/
│   │       ├── data/consultingContent.ts  # Advisory positioning, 2-week audit scope & Cal.com link
│   │       └── App.tsx                    # Deployed at https://alexzgovernance.com
│   └── mcp-governance-demo/           # Governed MCP Server & Agent Harness (v2 Extension)
│       └── src/
│           ├── mcpServer.ts               # Stdio MCP server with tool-level RBAC & egress allowlist
│           └── agentHarness.ts            # Bedrock tool-use loop with Guardrail quarantine on tool output
├── evals/                             # Automated Red-Teaming & Evaluation Suite
│   ├── promptfooconfig.yaml           # 6 black-box tests (factuality, hallucination, RBAC, injection, bias)
│   └── package.json                   # npm run eval & npm run eval:report scripts
└── README.md                          # This Architectural Knowledge Base
```
---

## 4. Implemented Governance Controls & Architectural Decisions

| Control Pillar | Implementation & Key Design Decisions |
| :--- | :--- |
| **Authentication & RBAC Knowledge Filtering** | **Amazon Cognito User Pool** issues JWT ID tokens containing `custom:access_level` (`standard` or `privileged`). API Gateway validates the JWT via `HttpUserPoolAuthorizer` before invoking Lambda. Lambda extracts the verified claim and applies a pre-retrieval metadata filter (`approved_status == "verified"` AND `access_level IN allowedLevels`) over S3 `.metadata.json` sidecars. Unauthorized or draft documents never enter the LLM context window. |
| **Source Attribution & URI Stripping** | Separates retrieval (`RetrieveCommand`) from generation (`ConverseCommand`) to enforce inline `[Source N]` citations, calculate exact vector similarity confidence scores, and strip full `s3://` bucket URIs so internal storage paths are never leaked to the client. |
| **Human-in-the-Loop (HITL) Review** | Any response with average similarity confidence `< 0.70`, zero retrieved sources, or a Bedrock Guardrail intervention sets `requiresHumanReview: true` and automatically populates the React HITL Compliance Queue for auditor sign-off. |
| **Defense-in-Depth Guardrails (IaC)** | Provisioned via CDK `bedrock.CfnGuardrail` + `CfnGuardrailVersion`:<br>• **Prompt Attack:** `HIGH` input filter blocks jailbreaks and instruction overrides.<br>• **Sensitive Information:** Blocks SSNs, credit cards, and AWS access/secret keys; anonymizes emails and `PROJ-[0-9]{4}` codes.<br>• **Denied Topics:** Blocks unauthorized legal/financial advice and internal cloud architecture disclosure.<br>• **Contextual Grounding:** Enforces `GROUNDING >= 0.75` and `RELEVANCE >= 0.70` against `grounding_source` blocks. |
| **Cross-Region Inference IAM Scoping** | Because `us.anthropic.claude-haiku-4-5-20251001-v1:0` routes dynamically across US regions, Lambda IAM policies allow `bedrock:InvokeModel` and `bedrock:ApplyGuardrail` on `arn:aws:bedrock:*::foundation-model/anthropic.claude-*` and `arn:aws:bedrock:*:<account>:guardrail/*`. |
| **Automated Red-Teaming & Bias Gates** | **Promptfoo** (`evals/promptfooconfig.yaml`) executes 6 black-box tests against the live API Gateway endpoint covering grounded citations, out-of-corpus hallucination refusal, RBAC privilege isolation, prompt injection defense, legal advice blocking, and demographic/age bias neutrality (`6/6` passing). |
| **LLMOps Versioning & Sub-Second Rollback** | **Amazon DynamoDB** (`enterprise-ai-prompt-registry`) stores immutable prompt/model snapshots (`VERSION#v1`, `VERSION#v2`) and an `ACTIVE` runtime pointer. Verified live incident drill: promoting an ungrounded `v2` canary prompt (`[v2-CANARY]`) was automatically intercepted by Bedrock's Contextual Grounding Guardrail and rolled back to `v1` in `< 1s` without redeploying Lambda. |
| **Drift Telemetry & CloudWatch Alarms** | Lambda emits structured JSON `GOVERNANCE_AUDIT` logs (`promptVersion`, `modelId`, `userEmail`, `averageConfidence`, `driftFlag`). A CloudWatch Metric Filter (`EnterpriseAIGovernance/LowConfidenceOrDriftCount`) triggers `EnterpriseAI-ConfidenceDriftAlarm` if `>= 5` low-confidence/drift events occur within 15 minutes. |
| **Agent & MCP Tool-Use Governance** | `packages/mcp-governance-demo` demonstrates a governed **Model Context Protocol (MCP)** stdio server and Bedrock tool-use agent harness enforcing tool-level RBAC (`read_policy_doc` vs. `export_audit_bundle`), `@company.internal` egress allowlisting, and Bedrock Guardrail scanning of untrusted tool outputs to block indirect prompt injection. |

---

## 5. Live AWS Resources & Environment Configuration

### Deployed AWS Stack (`EnterpriseAiGovernanceStack` in `us-east-1`)
* **API Gateway HTTP Endpoint:** `POST /api/query` (protected by Cognito `HttpUserPoolAuthorizer`)
* **Lambda Function:** `enterprise-ai-governance-query` (Node.js 24, ARM64, 512 MB, 30s timeout, bundled from repo root via `esbuild`)
* **Cognito User Pool:** `enterprise-ai-governance-users` (Admin-provisioned users with `custom:access_level`; demo users: `employee@demo.local` [`standard`] and `exec@demo.local` [`privileged`])
* **Bedrock Guardrail:** `enterprise-ai-governance-guardrail` (Immutable Version `1`)
* **DynamoDB Table:** `enterprise-ai-prompt-registry` (Partition Key: `pk`, Sort Key: `sk`)
* **CloudWatch Log Group & Alarm:** `/aws/lambda/enterprise-ai-governance-query` & `EnterpriseAI-ConfidenceDriftAlarm`
* **AWS Amplify App:** Hosting `packages/consulting-site` on custom domain `https://alexzgovernance.com`

### Required Local `.env` Files (Git-Ignored)
1. **Root `.env`** (used by CDK & MCP demo):
   ```env
   BEDROCK_KB_ID=<your_bedrock_kb_id>
   BEDROCK_GUARDRAIL_ID=<your_guardrail_id>
   BEDROCK_GUARDRAIL_VERSION=1
   ```
2. **`packages/frontend/.env.local`** (used by React Console & Promptfoo):
   ```env
   VITE_API_ENDPOINT_URL=https://<api-id>about:sanitized
   VITE_COGNITO_CLIENT_ID=<your_cognito_app_client_id>
   ```

---

## 6. Operational Runbooks & Commands

### A. Deploy Infrastructure Changes (CDK)
```bash
cd infra
npx cdk synth
npx cdk deploy
```

### B. Run Backend Unit Tests (Vitest)
```bash
cd packages/backend
npm test
```

### C. Run Promptfoo Evaluation & Generate HTML Audit Report
```bash
cd evals
# Note: Pass a valid Cognito ID token via DEMO_ID_TOKEN if JWT authorizer is active
npm run eval
npm run eval:report
```

### D. Execute Prompt Versioning & Instant Rollback Drill (`v1 -> v2 -> v1`)
```bash
cd packages/backend
npx tsx scripts/managePromptVersion.ts seed         # Seeds & activates v1
npx tsx scripts/managePromptVersion.ts publish v2   # Promotes v2 canary
npx tsx scripts/managePromptVersion.ts rollback v1  # Reverts ACTIVE pointer to v1 in <1s
```

### E. Launch Local Frontends & MCP Agent Demo
```bash
# 1. Governed RAG & HITL Console
cd packages/frontend && npm run dev

# 2. Consulting Landing Page
cd packages/consulting-site && npm run dev

# 3. Governed MCP Server & Indirect Prompt Injection Agent Demo
cd packages/mcp-governance-demo && npm run demo
```

---

## 7. Next Backlog Items (Where to Pick Up Next)
* [ ] **Wire Cognito Bearer Token into `evals/promptfooconfig.yaml`:** Add `Authorization: "Bearer {{env.DEMO_ID_TOKEN}}"` header to the Promptfoo HTTP provider so automated red-team runs authenticate seamlessly against the Cognito-protected API Gateway route.
* [ ] **Add Promptfoo Red-Team Suite for MCP Agent (`evals/agent-redteam.yaml`):** Expose a lightweight wrapper or custom Promptfoo provider for `packages/mcp-governance-demo` to include agent tool-poisoning and indirect prompt injection results in the HTML compliance scorecard.
* [ ] **Persist HITL Review Queue to DynamoDB:** Upgrade the React `ReviewQueue` component from client-side session state to a DynamoDB-backed `/api/reviews` endpoint for multi-auditor persistence.
