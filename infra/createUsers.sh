# Replace with your deployed User Pool ID
USER_POOL_ID="us-east-1_DVuPtgKnO"

# 1. Create Standard Employee User
aws cognito-idp admin-create-user \
  --user-pool-id "$USER_POOL_ID" \
  --username "employee@demo.local" \
  --user-attributes Name=email,Value="employee@demo.local" Name=email_verified,Value="true" Name="custom:access_level",Value="standard" \
  --message-action SUPPRESS \
  --region us-east-1

aws cognito-idp admin-set-user-password \
  --user-pool-id "$USER_POOL_ID" \
  --username "employee@demo.local" \
  --password "StandardPass123!" \
  --permanent \
  --region us-east-1

# 2. Create Privileged Executive User
aws cognito-idp admin-create-user \
  --user-pool-id "$USER_POOL_ID" \
  --username "exec@demo.local" \
  --user-attributes Name=email,Value="exec@demo.local" Name=email_verified,Value="true" Name="custom:access_level",Value="privileged" \
  --message-action SUPPRESS \
  --region us-east-1

aws cognito-idp admin-set-user-password \
  --user-pool-id "$USER_POOL_ID" \
  --username "exec@demo.local" \
  --password "PrivilegedPass123!" \
  --permanent \
  --region us-east-1
