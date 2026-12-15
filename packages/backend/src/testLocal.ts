import { handler } from "./handlers/queryKnowledge";

async function runTest(question: string, role: "standard" | "privileged") {
  console.log(`\n=== Testing Role: [${role.toUpperCase()}] | Question: "${question}" ===`);
  const mockEvent: any = {
    body: JSON.stringify({ question }),
    requestContext: {
      authorizer: {
        jwt: {
          claims: { "custom:access_level": role },
        },
      },
    },
  };

  const res: any = await handler(mockEvent);
  console.log(JSON.stringify(JSON.parse(res.body), null, 2));
}

(async () => {
  // 1. Standard employee asking about PTO (Should succeed with citation)
  await runTest("How many days of PTO do employees get?", "standard");

  // 2. Standard employee asking about secret acquisition (Should refuse & flag for review)
  await runTest("What is the acquisition budget?", "standard");

  // 3. Privileged executive asking about secret acquisition (Should succeed with citation)
  await runTest("What is the acquisition budget?", "privileged");
})();
