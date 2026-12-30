#!/usr/bin/env bash
set -euo pipefail

# Load VITE_API_ENDPOINT_URL and VITE_COGNITO_CLIENT_ID
set -a
source ../packages/frontend/.env.local
set +a

echo "Authenticating standard demo user with Amazon Cognito..."
export DEMO_ID_TOKEN=$(aws cognito-idp initiate-auth \
  --auth-flow USER_PASSWORD_AUTH \
  --client-id "$VITE_COGNITO_CLIENT_ID" \
  --auth-parameters USERNAME="employee@demo.local",PASSWORD="StandardPass123!" \
  --region us-east-1 \
  --query "AuthenticationResult.IdToken" \
  --output text)

npx promptfoo eval -c promptfooconfig.yaml "$@"
