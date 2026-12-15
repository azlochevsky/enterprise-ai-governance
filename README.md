# Enterprise AI Governance & Grounded RAG Reference Architecture

[![TypeScript](https://shields.io)](https://typescriptlang.org)
[![AWS CDK](https://shields.io)](https://amazon.com)
[![Amazon Bedrock](https://shields.io)](https://amazon.com)
[![React](https://shields.io)](https://react.dev)

A production-grade, full-stack reference architecture demonstrating how to deploy **non-deterministic Generative AI models into regulated enterprise environments** with deterministic security, role-based knowledge governance, inline attribution, and human oversight.

Built with **AWS CDK (TypeScript)**, **AWS Lambda (Node.js 24 / ARM64)**, **Amazon Bedrock (Knowledge Bases & Guardrails)**, **React**, and **Vitest**.

---

## Architecture Overview

```mermaid
flowchart LR
    User["Enterprise User<br/>(Standard / Privileged)"] --> UI["React Governance Console<br/>(Attribution & HITL Queue)"]
    UI -->|"POST /api/query"| APIGW["Amazon API Gateway<br/>(HTTP API)"]
    APIGW --> Lambda["AWS Lambda Handler<br/>(TypeScript / Node.js 24)"]

    subgraph GovernancePipeline ["Enterprise AI Governance Pipeline"]
        Lambda -->|"1. RBAC & Verified Filter"| KB["Amazon Bedrock<br/>Knowledge Base"]
        KB -->|"2. Approved Chunks + Scores"| Lambda
        Lambda -->|"3. Grounded Prompt + Guardrails"| Guardrail["Amazon Bedrock<br/>Guardrails (v1)"]
        Guardrail -->|"4. Verified Inference"| LLM["Anthropic Claude<br/>(Cross-Region Inference)"]
    end

    Lambda -->|"Audit Telemetry"| CW["Amazon CloudWatch<br/>Logs & Traces"]
    Lambda -->|"Grounded Response + Confidence"| UI
```

---

## Enterprise Governance Controls Implemented

| Governance Domain | Implementation Details |
| :--- | :--- |
| **Approved Knowledge Controls (RBAC)** | Enforces metadata pre-filtering (`approved_status == "verified"` and role-based `access_level` matching `standard` vs. `privileged`) via S3 `.metadata.json` sidecars before retrieval. Draft or unauthorized documents never reach the LLM context window. |
| **Source Attribution & Confidence** | Separates retrieval (`RetrieveCommand`) from generation (`ConverseCommand`) to compute exact similarity confidence scores (`0.00–1.00`) and enforce inline `[Source N]` citations without leaking internal S3 bucket URIs. |
| **Prompt Injection Defense** | Configures **Amazon Bedrock Guardrails** (`PROMPT_ATTACK` filter set to `HIGH`) to detect and block jailbreak and instruction-override attempts prior to model generation. |
| **Data Exfiltration & PII Protection** | Blocks sensitive entities (`US_SOCIAL_SECURITY_NUMBER`, `CREDIT_DEBIT_CARD_NUMBER`, `AWS_ACCESS_KEY`, `AWS_SECRET_KEY`), anonymizes email addresses and internal project codes (`PROJ-\d{4}`), and strips full S3 paths from API responses. |
| **Prohibited Outputs & Grounding** | Enforces custom **Denied Topics** (e.g., unauthorized legal/financial advice, internal cloud architecture disclosure) alongside **Contextual Grounding** thresholds (`Grounding >= 0.75`, `Relevance >= 0.70`) to prevent unverified speculation. |
| **Human-in-the-Loop (HITL) Review** | Automatically flags guardrail interventions, zero-retrieval queries, and low-confidence outputs (`< 0.70`) for compliance sign-off in the React HITL Audit Queue. |
| **Least-Privilege Infrastructure as Code** | Provisioned via **AWS CDK** with granular, resource-scoped IAM statements (`bedrock:Retrieve`, `bedrock:InvokeModel`, `bedrock:ApplyGuardrail`) and explicit CloudWatch log retention policies. |

---

## Repository Structure

```text
enterprise-ai-governance/
├── infra/                          # AWS CDK (TypeScript) Infrastructure as Code
│   ├── bin/app.ts                  # CDK application entrypoint
│   └── lib/ai-governance-stack.ts  # Bedrock Guardrail, Lambda, IAM & HTTP API stack
├── packages/
│   ├── backend/                    # Serverless TypeScript API & Unit Tests
│   │   └── src/handlers/
│   │       ├── queryKnowledge.ts   # Split Retrieve + Converse + Guardrail handler
│   │       └── queryKnowledge.test.ts # Vitest unit tests for RBAC & governance rules
│   └── frontend/                   # React + TypeScript + Tailwind Governance UI
│       └── src/App.tsx             # Role simulator, citation inspector & HITL queue
├── .env.example                    # Environment variable template
└── README.md
```

---

## Quick Start & Deployment

### Prerequisites
* Node.js 20+ (tested on Node.js 24) and AWS CLI configured
* An existing **Amazon Bedrock Knowledge Base** in `us-east-1` synced with S3 documents and `.metadata.json` sidecars (`access_level`, `approved_status`)

### 1. Configure Environment Variables
Copy `.env.example` to `.env` at the repository root and set your Knowledge Base ID:
```bash
cp .env.example .env
# Edit .env and set BEDROCK_KB_ID=your_knowledge_base_id
```

### 2. Deploy AWS Infrastructure (CDK)
```bash
cd infra
npm install
npx cdk bootstrap   # Required once per AWS account/region
npx cdk deploy
```
Copy the `EnterpriseAiGovernanceStack.ApiEndpointUrl` printed in the terminal output.

### 3. Run Backend Unit Tests
```bash
cd packages/backend
npm install
npm test
```

### 4. Launch the React Governance Console
```bash
cd packages/frontend
npm install
echo "VITE_API_ENDPOINT_URL=<YOUR_API_ENDPOINT_URL>" > .env.local
npm run dev
```

---

## Roadmap
* [x] **Phase 1:** Role-aware RAG with S3 metadata sidecars, inline citations, and confidence scoring
* [x] **Phase 2:** AWS CDK-managed Bedrock Guardrails (Prompt Attack, PII masking/blocking, Denied Topics, Contextual Grounding) & React HITL Console
* [ ] **Phase 3:** Automated CI/CD red-teaming, hallucination, and bias evaluation suite with **Promptfoo**
* [ ] **Phase 4:** DynamoDB versioned prompt registry with instant rollback and CloudWatch drift metrics
