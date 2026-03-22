import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET() {
  const services = await convex.query(api.services.list);

  return NextResponse.json({
    llc: {
      name: "StableCorp LLC",
      description: "Institutional stablecoin infrastructure services",
      wallet: process.env.MPP_RECIPIENT_ADDRESS,
    },
    services: services.map((s: { serviceId: string; name: string; description: string; price: string; currency: string; endpoint: string; category: string }) => ({
      id: s.serviceId,
      name: s.name,
      description: s.description,
      price: s.price,
      currency: s.currency,
      endpoint: s.endpoint,
      category: s.category,
    })),
    paymentProtocol: "MPP",
    paymentMethods: ["tempo"],
    acceptedCurrencies: ["USDC", "USX"],
  });
}
