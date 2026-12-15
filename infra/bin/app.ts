#!/usr/bin/env node
import * as path from "path";
import * as dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

import * as cdk from "aws-cdk-lib";
import { AiGovernanceStack } from "../lib/ai-governance-stack";

const app = new cdk.App();

const knowledgeBaseId = process.env.BEDROCK_KB_ID;
if (!knowledgeBaseId) {
  throw new Error("Missing required environment variable: BEDROCK_KB_ID");
}

new AiGovernanceStack(app, "EnterpriseAiGovernanceStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || "us-east-1",
  },
  knowledgeBaseId,
  guardrailId: process.env.BEDROCK_GUARDRAIL_ID,
  guardrailVersion: process.env.BEDROCK_GUARDRAIL_VERSION || "1",
});
