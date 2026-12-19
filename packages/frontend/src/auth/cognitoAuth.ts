import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const cognitoClient = new CognitoIdentityProviderClient({
  region: "us-east-1",
});

export interface AuthSession {
  email: string;
  accessLevel: "standard" | "privileged";
  idToken: string;
}

function decodeJwtPayload(token: string): Record<string, unknown> {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

export async function signInWithCognito(
  email: string,
  password: string
): Promise<AuthSession> {
  const response = await cognitoClient.send(
    new InitiateAuthCommand({
      AuthFlow: "USER_PASSWORD_AUTH",
      ClientId: import.meta.env.VITE_COGNITO_CLIENT_ID,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    })
  );

  const idToken = response.AuthenticationResult?.IdToken;
  if (!idToken) {
    throw new Error("Authentication succeeded, but no ID token was returned.");
  }

  const payload = decodeJwtPayload(idToken);
  const accessLevel =
    payload["custom:access_level"] === "privileged" ? "privileged" : "standard";

  return {
    email: (payload.email as string) || email,
    accessLevel,
    idToken,
  };
}
