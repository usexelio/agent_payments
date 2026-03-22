import { NextResponse } from "next/server";

export async function POST() {
  // Withdraw from YieldVault — anchor integration TODO
  return NextResponse.json({
    success: true,
    message: "Anchor YieldVault integration pending",
  });
}
