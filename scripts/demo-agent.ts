import { createDemoAgentClient } from "../src/lib/mpp/client";

const AGENT_PRIVATE_KEY = process.env.DEMO_AGENT_PRIVATE_KEY!;
const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

async function main() {
  console.log("AgentSettle Demo Agent Starting...\n");

  // Step 1: Discover services
  console.log("Step 1: Discovering LLC services...");
  const discoveryResponse = await fetch(`${BASE_URL}/api/services`);
  const { llc, services } = await discoveryResponse.json();
  console.log(`Found ${services.length} services from ${llc.name}:\n`);
  services.forEach((s: { name: string; id: string; price: string; description: string }) => {
    console.log(`  - ${s.name} (${s.id}): $${s.price} — ${s.description}`);
  });

  // Step 2: Pick a service
  const targetService = services[0];
  console.log(`\nStep 2: Selecting service "${targetService.name}"...`);

  // Step 3: Create MPP client and pay
  console.log("Step 3: Initiating MPP payment flow...");
  const mppClient = createDemoAgentClient(AGENT_PRIVATE_KEY);

  const response = await mppClient.fetch(`${BASE_URL}${targetService.endpoint}`);

  if (response.ok) {
    const result = await response.json();
    console.log("\nStep 4: Service delivered! Response:");
    console.log(JSON.stringify(result, null, 2));
    console.log("\nPayment verified, service delivered, treasury pipeline triggered.");
  } else {
    console.error("Payment or service delivery failed:", response.status);
  }
}

main().catch(console.error);
