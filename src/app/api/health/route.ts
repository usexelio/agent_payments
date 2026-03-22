import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "AgentSettle",
    version: "0.1.0",
    network: process.env.SOLANA_NETWORK || "devnet",
    timestamp: new Date().toISOString(),
  });
}
