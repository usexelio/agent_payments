import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

const services = [
  {
    serviceId: "kyc-verify",
    name: "KYC Verification",
    description: "Verify identity and sanctions screening for a wallet address",
    price: "0.50",
    currency: "USDC",
    endpoint: "/api/services/kyc-verify",
    category: "compliance",
  },
  {
    serviceId: "incorporation-status",
    name: "Incorporation Status Check",
    description: "Check the incorporation status and registered agent details of the LLC",
    price: "0.25",
    currency: "USDC",
    endpoint: "/api/services/incorporation-status",
    category: "legal",
  },
  {
    serviceId: "treasury-report",
    name: "Treasury Report",
    description: "Get a real-time treasury report with asset breakdown and yield metrics",
    price: "1.00",
    currency: "USDC",
    endpoint: "/api/services/treasury-report",
    category: "finance",
  },
  {
    serviceId: "compliance-check",
    name: "Travel Rule Compliance Check",
    description: "Validate a transaction against FATF Travel Rule requirements",
    price: "0.75",
    currency: "USDC",
    endpoint: "/api/services/compliance-check",
    category: "compliance",
  },
];

async function seed() {
  for (const service of services) {
    await convex.mutation(api.services.create, service);
    console.log(`Created: ${service.name}`);
  }
  console.log("Seeding complete!");
}

seed().catch(console.error);
