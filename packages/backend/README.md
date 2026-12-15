# RBAC-governed Bedrock RAG pipeline

## PART 1 

### Test 1 ([STANDARD] 

-> PTO question): Retrieved pto_policy.txt, cited [Source 1], and returned 20 days of PTO with requiresHumanReview: false.

### Test 2 ([STANDARD] 

-> Secret acquisition question): Completely blocked exec_merger_plan.txt at the vector filter layer, refused to hallucinate, and explicitly stated "I cannot verify the answer to your question from the approved records provided."

### Test 3 ([PRIVILEGED] 

-> Secret acquisition question): Unlocked exec_merger_plan.txt, accurately cited the $42M budget ([Source 1]), respected the confidentiality note in the text, and automatically flagged requiresHumanReview: true because averageConfidence (0.365) fell below your 0.70 threshold.# enterprise-ai-governance-backend.
