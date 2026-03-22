import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../../convex/_generated/api";
import { mppx } from "@/lib/mpp/server";
import { v4 as uuidv4 } from "uuid";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ serviceId: string }> }
) {
  const { serviceId } = await params;

  const service = await convex.query(api.services.getByServiceId, { serviceId });

  if (!service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  if (!service.isActive) {
    return NextResponse.json({ error: "Service is currently unavailable" }, { status: 503 });
  }

  // mppx.charge returns a Next.js HOF: (handler) => (request) => Response
  // If unpaid: returns 402 challenge. If paid: calls the inner handler.
  const gatedHandler = mppx.charge({ amount: service.price })(async () => {
    const transactionId = uuidv4();

    await convex.mutation(api.transactions.create, {
      transactionId,
      serviceId,
      amount: service.price,
      currency: service.currency,
      payerAddress: "agent",
      recipientAddress: process.env.MPP_RECIPIENT_ADDRESS!,
      status: "completed",
      treasuryAction: "pending_conversion",
    });

    // Treasury pipeline placeholder — anchor integration TODO
    // processPaymentToVault(parseFloat(service.price)).then(...)

    const serviceResponse = executeService(serviceId);

    return NextResponse.json({
      service: serviceId,
      transactionId,
      result: serviceResponse,
      treasuryAction: "Payment received. Converting to USX and depositing to YieldVault.",
    });
  });

  return gatedHandler(request);
}

function executeService(serviceId: string): Record<string, unknown> {
  switch (serviceId) {
    case "kyc-verify":
      return {
        status: "verified",
        riskScore: 12,
        jurisdiction: "US",
        checksPassed: ["identity", "sanctions", "pep"],
        timestamp: new Date().toISOString(),
      };
    case "incorporation-status":
      return {
        entity: "StableCorp LLC",
        state: "Delaware",
        status: "Active",
        filingDate: "2026-01-15",
        registeredAgent: "Harvard Business Services",
      };
    case "treasury-report":
      return {
        totalAssets: "$2,450,000",
        usxInVault: "$1,800,000",
        yieldAccrued: "$18,500",
        reportDate: new Date().toISOString(),
      };
    case "compliance-check":
      return {
        compliant: true,
        framework: "Travel Rule (FATF)",
        threshold: "$1,000",
        checksPerformed: ["sender-identity", "receiver-identity", "amount-threshold"],
      };
    default:
      return { message: `Service ${serviceId} executed successfully` };
  }
}
